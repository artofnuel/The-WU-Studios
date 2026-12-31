/**
 * Capture real 2× screenshots of every live build for the site.
 *
 *   pnpm exec playwright install chromium   # one-time
 *   pnpm capture                             # all featured works
 *   pnpm capture lovenvows                   # one slug
 *
 * Output (public/img/work/<slug>/):
 *   cover.png   1440×900 viewport @2x  → hero browser frame (16:10 crop: 2880×1800)
 *   tall.png    390×844 mobile @2x     → wall / mobile tiles (9:19.5)
 *   full.png    full page @1x          → case-study reference
 *
 * Banners, chat widgets and fixed headers are hidden or unfixed before capture.
 * Re-running overwrites. Upload the picks to Sanity Studio → Project → Cover / Tall.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seed = JSON.parse(
  await import("node:fs/promises").then((fs) =>
    fs.readFile(path.join(root, "lib/content/seed.json"), "utf8"),
  ),
);

const only = process.argv.slice(2).filter((arg) => !arg.startsWith("-"));
const targets = seed.projects.filter((p) => only.length === 0 || only.includes(p.slug));

const NOISE = [
  "[id*='cookie' i]",
  "[class*='cookie' i]",
  "[id*='consent' i]",
  "[class*='consent-banner' i]",
  "[id*='intercom' i]",
  "[class*='intercom' i]",
  "[id*='crisp' i]",
  "[class*='chat-widget' i]",
  "[id*='tawk' i]",
  "[class*='whatsapp' i]",
];

async function settle(page) {
  // Scroll through the page once so lazy images/fonts load, then back to top.
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
  await page.evaluate((selectors) => {
    for (const sel of selectors) {
      document.querySelectorAll(sel).forEach((el) => {
        if (el instanceof HTMLElement) el.style.setProperty("display", "none", "important");
      });
    }
    document.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
        v.currentTime = 0;
      } catch {}
    });
  }, NOISE);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(350);
}

/**
 * Unfix sticky headers so they don't repeat mid-page in the full-page capture.
 * Never run this before a viewport shot: it pushes the header into the flow and
 * leaves a blank band above it on sites that pad for a fixed header.
 */
async function unfixHeaders(page) {
  await page.evaluate(() => {
    document.querySelectorAll("header, nav").forEach((el) => {
      const pos = getComputedStyle(el).position;
      if (pos === "fixed" || pos === "sticky") {
        el.style.setProperty("position", "static", "important");
        el.style.setProperty("transform", "none", "important");
      }
    });
  });
}

async function run() {
  if (targets.length === 0) {
    console.error("No matching projects. Check the slug(s):", only.join(", "));
    process.exit(1);
  }

  const browser = await chromium.launch();
  try {
    for (const project of targets) {
      const slug = project.slug;
      const outDir = path.join(root, "public/img/work", slug);
      await mkdir(outDir, { recursive: true });
      console.log(`\n→ ${project.title} (${project.liveUrl})`);

      // Desktop 1440×900 @2× → cover
      const desktop = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
        reducedMotion: "reduce",
        colorScheme: "light",
      });
      const page = await desktop.newPage();
      await page.goto(project.liveUrl, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
      await settle(page);
      await page.screenshot({ path: path.join(outDir, "cover.png"), type: "png" });
      await unfixHeaders(page);
      await page.screenshot({ path: path.join(outDir, "full.png"), type: "png", fullPage: true });
      await desktop.close();

      // Mobile 390×844 @2× → tall
      const mobile = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      const mpage = await mobile.newPage();
      await mpage.goto(project.liveUrl, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
      await settle(mpage);
      await mpage.screenshot({ path: path.join(outDir, "tall.png"), type: "png" });
      await mobile.close();

      console.log(`   saved public/img/work/${slug}/cover.png · tall.png · full.png`);
    }
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
