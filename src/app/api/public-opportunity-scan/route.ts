import { NextResponse } from "next/server";
import { businessTypes, countries, normalizeLeadSearchInput, searchLiveLeads, serviceCategories } from "@/lib/lead-engine";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please submit a valid scan request." }, { status: 400 });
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
    });
  } catch (error) {
    console.error("Public opportunity scan failed:", error);
    return NextResponse.json({ error: "The public data source or a business website is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
}
