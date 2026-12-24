/**
 * Visual QA helper — captures key routes at desktop (1440) and mobile (390)
 * into an output folder and reports console errors.
 *
 *   node scripts/shots.mjs [outDir] [baseUrl]
 *
 * Defaults: outDir=%TEMP%/opencode/qa, baseUrl=http://localhost:3000
 * Start the server first (`pnpm dev` or `pnpm build && pnpm start`).
 */
import { mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { chromium } from "@playwright/test";

const outDir = process.argv[2] || path.join(os.tmpdir(), "opencode", "qa");
const base = (process.argv[3] || "http://localhost:3000").replace(/\/$/, "");

const routes = [
  { name: "home", path: "/", sections: ["#belief", "#builds", "#fix", "#route", "#process", "#company", "#wall"] },
  { name: "work", path: "/work" },
  { name: "case-lovenvows", path: "/work/lovenvows" },
  { name: "case-lamide", path: "/work/lamide-johnson" },
  { name: "case-nfaware", path: "/work/nf-aware-nigeria" },
  { name: "case-aquatec", path: "/work/aquatec" },
  { name: "case-ntier", path: "/work/n-tier" },
  { name: "case-raum", path: "/work/raum" },
  { name: "services", path: "/services" },
  { name: "process", path: "/process" },
  { name: "studio", path: "/studio" },
  { name: "teardown", path: "/teardown" },
  { name: "start", path: "/start" },
  { name: "privacy", path: "/privacy" },
];

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(2000) });
      if (response.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server at ${base} did not respond.`);
}

async function run() {
  await waitForServer();
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const problems = [];

  const profiles = [
    { label: "desktop", viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false },
    { label: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  ];

  for (const profile of profiles) {
    const context = await browser.newContext({
      viewport: profile.viewport,
      deviceScaleFactor: 1,
      isMobile: profile.isMobile,
      hasTouch: profile.hasTouch,
      reducedMotion: "reduce",
    });

    for (const route of routes) {
      const page = await context.newPage();
      const errors = [];
      page.on("console", (message) => {
        if (message.type() === "error" && !message.text().includes("Failed to load resource")) {
          errors.push(`console: ${message.text()}`);
        }
      });
      page.on("response", (res) => {
        const url = res.url();
        if (res.status() >= 400 && !url.includes("/_vercel/")) {
          errors.push(`HTTP ${res.status()} ${url.replace(base, "")}`);
        }
      });
      page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

      const response = await page.goto(`${base}${route.path}`, {
        waitUntil: "networkidle",
        timeout: 45_000,
      });
      const status = response?.status() ?? 0;
      if (status >= 400) errors.push(`HTTP ${status}`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(350);

      if (route.sections) {
        await page.screenshot({ path: path.join(outDir, `${profile.label}-${route.name}-hero.png`) });
        for (const selector of route.sections) {
          const element = page.locator(selector).first();
          if ((await element.count()) === 0) {
            errors.push(`missing section ${selector}`);
            continue;
          }
          await element.scrollIntoViewIfNeeded().catch(() => {});
          await page.waitForTimeout(250);
          const id = selector.replace(/[#.]/g, "");
          await element.screenshot({ path: path.join(outDir, `${profile.label}-home-${id}.png`) });
        }
      } else {
        // Scroll through once so lazy images / reveals settle before the full-page shot.
        await page.evaluate(async () => {
          const step = Math.round(window.innerHeight * 0.75);
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 160));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(450);
        await page.screenshot({ path: path.join(outDir, `${profile.label}-${route.name}.png`), fullPage: true });
      }

      if (errors.length) {
        problems.push(`${profile.label} ${route.path}: ${errors.join(" | ")}`);
        console.log(`✗ ${profile.label} ${route.path}`);
      } else {
        console.log(`✓ ${profile.label} ${route.path}`);
      }
      await page.close();
    }
    await context.close();
  }

  await browser.close();
  console.log(`\nScreenshots → ${outDir}`);
  if (problems.length) {
    console.log(`\nProblems (${problems.length}):\n- ${problems.join("\n- ")}`);
    process.exitCode = 1;
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
