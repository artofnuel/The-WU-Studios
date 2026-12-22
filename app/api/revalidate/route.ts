import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { SANITY_CACHE_TAG } from "@/lib/content";

function secretMatches(provided: string | null, expected: string) {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * POST /api/revalidate — Sanity webhook target.
 * Configure the webhook (create/update/delete on project, testimonial and
 * siteSettings) with a custom header `x-wu-secret: <SANITY_REVALIDATE_SECRET>`.
 * (A `?secret=` query param is also accepted for quick manual tests.)
 */
export async function POST(request: Request) {
  const expected = process.env.SANITY_REVALIDATE_SECRET;
  if (!expected) {
    return NextResponse.json({ error: "Revalidation secret is not configured." }, { status: 503 });
  }

  const url = new URL(request.url);
  const provided = request.headers.get("x-wu-secret") ?? url.searchParams.get("secret");
  if (!secretMatches(provided, expected)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // Next.js 16: two-argument form — stale-while-revalidate with the longest window.
  revalidateTag(SANITY_CACHE_TAG, "max");

  return NextResponse.json({ revalidated: true, tag: SANITY_CACHE_TAG, at: new Date().toISOString() });
}
