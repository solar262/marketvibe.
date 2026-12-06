import { NextResponse } from "next/server";

/**
 * Vercel Cron sends CRON_SECRET as an Authorization: Bearer header.
 * Do not accept secrets in query strings: URLs can be retained in logs,
 * analytics, browser history, and upstream request metadata.
 */
export function isCronAuthorized(request: Request) {
  const secret = (process.env.CRON_SECRET || "").trim();
  if (!secret) return process.env.NODE_ENV !== "production";

  const authorization = request.headers.get("authorization") || "";
  return authorization === `Bearer ${secret}`;
}

export function requireCron(request: Request) {
  if (isCronAuthorized(request)) return null;
  return NextResponse.json({ error: "Cron authentication required." }, { status: 401 });
}
