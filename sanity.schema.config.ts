import { defineConfig } from "sanity";

import { schemaTypes } from "./sanity/schemas";

/**
 * Schema-only Studio config used by `sanity schema extract` / TypeGen.
 *
 * The runtime Studio (`sanity.config.ts`) has two workspaces (Content +
 * Briefs) with different datasets, which the extraction CLI can't merge in a
 * single pass. This config exposes the combined schema so `schema.json` and
 * `sanity.types.ts` keep both public content and brief types.
 */
export default defineConfig({
  name: "wu-studios-schema",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  schema: {
    types: schemaTypes,
  },
});
