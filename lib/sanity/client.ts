import { createClient } from "next-sanity";

import { hasSanityEnv, sanityConfig } from "./config";

/** Read client for the public dataset (CDN-backed, published perspective). */
export const sanityClient = createClient({
  projectId: sanityConfig.projectId || "placeholder",
  dataset: sanityConfig.dataset,
  apiVersion: sanityConfig.apiVersion,
  useCdn: hasSanityEnv,
  perspective: "published",
  stega: false,
});

/**
 * Server-only write client for the private briefs dataset.
 * Requires SANITY_API_WRITE_TOKEN. Never import this from a Client Component.
 */
export function getBriefsWriteClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!hasSanityEnv || !token) {
    throw new Error(
      "Sanity briefs dataset is not configured (NEXT_PUBLIC_SANITY_PROJECT_ID + SANITY_API_WRITE_TOKEN).",
    );
  }
  return createClient({
    projectId: sanityConfig.projectId,
    dataset: sanityConfig.briefsDataset,
    apiVersion: sanityConfig.apiVersion,
    token,
    useCdn: false,
    perspective: "raw",
  });
}
