import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { businessTypes, countries, normalizeLeadSearchInput, searchLiveLeads, serviceCategories } from "@/lib/lead-engine";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";
export const maxDuration = 60;

const SCAN_LIMIT = 5;
const SCAN_WINDOW_SECONDS = 600;
const MAX_REQUEST_BYTES = 2048;

async function consumeScanAllowance(request: Request) {
  const ip = request.headers.get("x-real-ip")?.trim()
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return { allowed: false, unavailable: true, retryAfter: SCAN_WINDOW_SECONDS };

  const admin = getSupabaseAdmin();
  if (!admin) return { allowed: false, unavailable: true, retryAfter: SCAN_WINDOW_SECONDS };

  const salt = process.env.MARKETVIBE_SCAN_RATE_LIMIT_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!salt) return { allowed: false, unavailable: true, retryAfter: SCAN_WINDOW_SECONDS };

  const keyHash = createHash("sha256").update(`${salt}:${ip}`).digest("hex");
  const { data, error } = await admin.rpc("consume_marketvibe_public_scan_rate_limit", {
    p_key_hash: keyHash,
    p_limit: SCAN_LIMIT,
    p_window_seconds: SCAN_WINDOW_SECONDS,
  });

  if (error) {
    console.error("Public scanner rate-limit check failed:", error.message);
    return { allowed: false, unavailable: true, retryAfter: SCAN_WINDOW_SECONDS };
  }

  const result = Array.isArray(data) ? data[0] : data;
  if (!result || typeof result.allowed !== "boolean") {
    return { allowed: false, unavailable: true, retryAfter: SCAN_WINDOW_SECONDS };
  }
  return {
    allowed: result.allowed,
    unavailable: false,
    retryAfter: Math.max(1, Number(result.retry_after_seconds) || SCAN_WINDOW_SECONDS),
  };
}

async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  const declaredLength = Number(request.headers.get("content-length") || "0");
  if (declaredLength > MAX_REQUEST_BYTES) throw new Error("REQUEST_TOO_LARGE");

  const reader = request.body?.getReader();
  if (!reader) throw new Error("INVALID_JSON");
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_REQUEST_BYTES) {
      await reader.cancel();
      throw new Error("REQUEST_TOO_LARGE");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const parsed: unknown = JSON.parse(new TextDecoder().decode(body));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("INVALID_JSON");
  return parsed as Record<string, unknown>;
}

export async function POST(request: Request) {
  const allowance = await consumeScanAllowance(request);
  if (allowance.unavailable) {
    return NextResponse.json(
      { error: "The scanner is temporarily unavailable while its shared abuse protection is checked. Please try again shortly." },
      { status: 503, headers: { "cache-control": "no-store", "retry-after": String(allowance.retryAfter) } },
    );
  }
  if (!allowance.allowed) {
    return NextResponse.json(
      { error: "Scan limit reached. Please try again in a few minutes." },
      { status: 429, headers: { "cache-control": "no-store", "retry-after": String(allowance.retryAfter) } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = await readJsonBody(request);
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "REQUEST_TOO_LARGE";
    return NextResponse.json(
      { error: tooLarge ? "The scan request is too large." : "Please submit a valid scan request." },
      { status: tooLarge ? 413 : 400, headers: { "cache-control": "no-store" } },
    );
  }

  const country = typeof payload.country === "string" ? payload.country.trim() : "";
  const city = typeof payload.city === "string" ? payload.city.trim() : "";
  const businessType = typeof payload.businessType === "string" ? payload.businessType.trim() : "";
  const serviceCategory = typeof payload.serviceCategory === "string" ? payload.serviceCategory.trim() : "";

  if (!countries.includes(country)) return NextResponse.json({ error: "Choose a supported country." }, { status: 400 });
  if (city.length < 2 || city.length > 80 || /[\u0000-\u001F\u007F]/.test(city)) return NextResponse.json({ error: "Enter a valid city or area (2–80 characters)." }, { status: 400 });
  if (!businessTypes.includes(businessType)) return NextResponse.json({ error: "Choose a supported business category." }, { status: 400 });
  if (!serviceCategories.includes(serviceCategory)) return NextResponse.json({ error: "Choose a supported service category." }, { status: 400 });

  try {
    const input = normalizeLeadSearchInput({ country, city, businessType, serviceCategory });
    const result = await searchLiveLeads(input, 3);
    const leads = result.leads.map((lead) => ({
      ...lead,
      publicEmail: undefined,
      phone: undefined,
      contactPageUrl: undefined,
    }));
    return NextResponse.json({
      leads,
      sourceStatus: "live",
      sourceNote: result.leads.length
        ? "Results were discovered from public OpenStreetMap business listings and each returned website was scanned during this request. MarketVibe does not infer that these businesses are actively buying."
        : "The public source returned no businesses that met the scanner's website and public-contact checks for this search. No sample or invented businesses were substituted.",
    }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.error("Public opportunity scan failed:", error);
    return NextResponse.json(
      { error: "The public data source or a business website is temporarily unavailable. Please try again shortly." },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  }
}
