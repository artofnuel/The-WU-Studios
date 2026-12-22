/**
 * Upload the captured screenshots in public/img/work/<slug>/ to Sanity and
 * attach them to each project doc as `cover` (desktop 1440×900 @2×) and
 * `tall` (mobile 390×844 @2×).
 *
 *   pnpm capture                 # fresh captures first (optional)
 *   pnpm captures:upload         # uploads + patches every project in the seed
 *   pnpm captures:upload lovenvows
 *
 * Safe to re-run: assets get fresh ids and the project doc is patched to the
 * latest upload. Requires .env.local (NEXT_PUBLIC_SANITY_PROJECT_ID +
 * SANITY_API_WRITE_TOKEN). full.png stays local (reference only).
 */
import { createReadStream, existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { createClient } = require("@sanity/client");
const seed = require("../lib/content/seed.json");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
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

const only = process.argv.slice(2).filter((arg) => !arg.startsWith("-"));
const targets = seed.projects.filter((p) => only.length === 0 || only.includes(p.slug));

async function main() {
  if (!targets.length) {
    console.error("No matching projects. Check the slug(s):", only.join(", "));
    process.exit(1);
  }

  for (const project of targets) {
    const dir = path.join(root, "public", "img", "work", project.slug);
    const coverPath = path.join(dir, "cover.png");
    const tallPath = path.join(dir, "tall.png");

    if (!existsSync(coverPath) || !existsSync(tallPath)) {
      console.error(`✗ ${project.slug}: missing capture — run \`pnpm capture ${project.slug}\` first.`);
      process.exitCode = 1;
      continue;
    }

    const cover = await client.assets.upload("image", createReadStream(coverPath), {
      filename: `${project.slug}-cover.png`,
      title: `${project.title} — desktop homepage`,
    });
    const tall = await client.assets.upload("image", createReadStream(tallPath), {
      filename: `${project.slug}-tall.png`,
      title: `${project.title} — mobile homepage`,
    });

    await client
      .patch(project._id)
      .set({
        cover: {
          _type: "image",
          asset: { _type: "reference", _ref: cover._id },
          alt: `${project.title} homepage — ${project.tagline}`,
        },
        tall: {
          _type: "image",
          asset: { _type: "reference", _ref: tall._id },
          alt: `${project.title} mobile homepage — ${project.tagline}`,
        },
      })
      .commit();

    console.log(`✓ ${project.title}: cover + tall attached (${project._id})`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
