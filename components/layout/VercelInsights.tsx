"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** A brief's URL is its only access key, so nothing about those pages may reach analytics. */
function dropBriefPages<T extends { url: string }>(event: T): T | null {
  return /\/brief\//.test(event.url) ? null : event;
}

export function VercelInsights() {
  return (
    <>
      <Analytics beforeSend={dropBriefPages} />
      <SpeedInsights beforeSend={dropBriefPages} />
    </>
  );
}
