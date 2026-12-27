import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { briefSchemaTypes, contentSchemaTypes } from "./sanity/schemas";
import { briefsStructure, structure } from "./sanity/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id";
const contentDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const briefsDataset = process.env.NEXT_PUBLIC_SANITY_BRIEFS_DATASET || "briefs";

/**
 * Embedded Studio (served at /admin) with two workspaces:
 *
 * - /admin/content — public `production` dataset (projects, testimonials, site settings).
 * - /admin/briefs — private `briefs` dataset. Briefs are written server-side by
 *   /api/brief; the browser Studio reads them through the signed-in project
 *   member's Sanity session (never a server token) so PII stays gated by dataset ACLs.
 *
 * `/admin` redirects to the first visible workspace. The public site already
 * uses `/studio` for the "About the studio" page (foundation §6.1).
 */
export default defineConfig([
  {
    name: "content",
    title: "Content",
    basePath: "/admin/content",
    projectId,
    dataset: contentDataset,
    schema: {
      types: contentSchemaTypes,
    },
    plugins: [structureTool({ structure })],
    document: {
      actions: (actions, { schemaType }) => {
        // Singleton: site settings can't be duplicated or deleted from the Studio.
        if (schemaType === "siteSettings") {
          return actions.filter(
            ({ action }) => !["duplicate", "delete", "unpublish"].includes(action ?? ""),
          );
        }
        return actions;
      },
    },
  },
  {
    name: "briefs",
    title: "Briefs",
    basePath: "/admin/briefs",
    projectId,
    dataset: briefsDataset,
    schema: {
      types: briefSchemaTypes,
    },
    plugins: [structureTool({ structure: briefsStructure })],
    document: {
      actions: (actions) => actions.filter(({ action }) => action !== "duplicate"),
    },
  },
]);
