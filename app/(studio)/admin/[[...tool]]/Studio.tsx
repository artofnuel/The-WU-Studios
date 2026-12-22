"use client";

import { NextStudio } from "next-sanity/studio";

import config from "@/sanity.config";

/**
 * Client-only Studio mount. Kept separate from page.tsx so the page can stay a
 * Server Component and export metadata (and so sanity.config.ts is never pulled
 * into the RSC graph, which trips react-i18next's react-server build).
 */
export function Studio() {
  return <NextStudio config={config} />;
}
