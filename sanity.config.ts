import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "./sanity/schemas";
import { structure } from "./sanity/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/**
 * Embedded Studio (served at /admin). Edits the PUBLIC dataset only.
 * The private `briefs` dataset is written server-side by /api/brief and never
 * mounted in the browser Studio (it needs a server token).
 *
 * Why /admin and not /studio: the public site already uses /studio for the
 * "About the studio" page (foundation §6.1).
 */
const config = defineConfig({
  name: "wu-studios",
  title: "The WU Studios",
  basePath: "/admin",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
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
});

export default config;
