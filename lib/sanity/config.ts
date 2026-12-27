/**
 * Sanity environment (public values). All optional so the site builds and runs
 * from the typed seed data before a Sanity project is linked.
 */

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  /** Public content dataset — readable via the CDN */
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  /** Private dataset for brief submissions (server token writes; Briefs Studio reads require Sanity sign-in) */
  briefsDataset: process.env.NEXT_PUBLIC_SANITY_BRIEFS_DATASET || "briefs",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-21",
} as const;

export const hasSanityEnv = /^[a-z0-9-]+$/.test(sanityConfig.projectId);
