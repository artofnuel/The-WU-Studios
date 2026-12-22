/**
 * Seed the PUBLIC Sanity dataset (`production`) from lib/content/seed.json.
 *
 *   pnpm seed            # = node --env-file=.env.local scripts/seed.mjs
 *
 * Uses createOrReplace, so it is safe to re-run. Images are NOT seeded (the
 * capture script + Studio handle those). Briefs live in the separate private
 * `briefs` dataset and are never seeded from here.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createClient } = require("@sanity/client");
const seed = require("../lib/content/seed.json");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-21";

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN. Fill .env.local first.",
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

function slug(value) {
  return { _type: "slug", current: value };
}

async function main() {
  const transactions = [];

  for (const project of seed.projects) {
    transactions.push({
      createOrReplace: {
        _id: project._id,
        _type: "project",
        title: project.title,
        slug: slug(project.slug),
        client: project.client,
        sector: project.sector,
        type: project.type,
        filter: project.filter,
        year: project.year,
        liveUrl: project.liveUrl,
        featured: Boolean(project.featured),
        order: project.order,
        tagline: project.tagline,
        summary: project.summary,
        outcome: project.outcome,
        situation: project.situation,
        constraint: project.constraint,
        changes: project.changes ?? [],
        result: project.result,
        services: project.services,
        metrics: project.metrics ?? [],
        permission: Boolean(project.permission),
      },
    });
  }

  transactions.push({
    createOrReplace: {
      _id: "siteSettings",
      _type: "siteSettings",
      ...seed.siteSettings,
    },
  });

  let tx = client.transaction();
  for (const op of transactions) tx = tx.createOrReplace(op.createOrReplace);
  const result = await tx.commit();
  console.log(`Seeded ${result.results.length} documents → ${dataset} (${projectId}).`);
}

main().catch((error) => {
  console.error("Seed failed:", error.message ?? error);
  process.exit(1);
});
