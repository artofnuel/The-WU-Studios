import { NextResponse } from "next/server";

import { currencyFromCountry, type Currency } from "@/lib/brief/schema";

/**
 * GET /api/geo — resolve the visitor's budget currency from the hosting
 * platform's country header. Returns `currency: null` when no country is
 * available (local dev, non-Vercel) so the client can fall back to locale.
 * No IP or country is stored.
 */
export function GET(request: Request) {
  const headers = request.headers;
  const raw =
    headers.get("x-vercel-ip-country") ??
    headers.get("cf-ipcountry") ??
    headers.get("x-country-code") ??
    "";
  const country = /^[A-Za-z]{2}$/.test(raw.trim()) ? raw.trim().toUpperCase() : "";
  const currency: Currency | null = country ? currencyFromCountry(country) : null;

  return NextResponse.json(
    { country: country || null, currency },
    { headers: { "Cache-Control": "private, no-store", Vary: "x-vercel-ip-country, cf-ipcountry" } },
  );
}
