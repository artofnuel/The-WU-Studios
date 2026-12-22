/**
 * Render static Open Graph images (1200×630 JPEG) from the brand system.
 *
 *   pnpm og
 *
 * Output:
 *   public/og/default.jpg        → site-wide OG / Twitter card
 *   public/og/<slug>.jpg         → per-build OG image (cover + title + type)
 *
 * Uses the self-hosted fonts in app/fonts (inlined as data URIs) so the social
 * card carries the same Anton / Barlow Condensed italic lockup as the site.
 * Re-run after changing a project's title, tagline or cover in seed.json.
 */
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
const seed = require("../lib/content/seed.json");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const fontFile = (name) => path.join(root, "app", "fonts", name);
const dataUri = async (file, mime) =>
  `data:${mime};base64,${(await readFile(file)).toString("base64")}`;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: #0F1013;
    color: #FAF9F4;
    font-family: "Archivo", "Helvetica Neue", Arial, sans-serif;
    position: relative;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(250,249,244,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(250,249,244,0.05) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .glow-indigo {
    position: absolute; right: -160px; bottom: -240px;
    width: 780px; height: 780px; border-radius: 50%;
    background: radial-gradient(circle, rgba(59,59,245,0.42) 0%, rgba(59,59,245,0) 64%);
  }
  .glow-lime {
    position: absolute; left: -180px; top: -260px;
    width: 620px; height: 620px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,242,78,0.12) 0%, rgba(200,242,78,0) 66%);
  }
  .frame { position: relative; z-index: 2; height: 100%; padding: 54px 64px 48px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 14px; }
  .mark {
    display: inline-flex; align-items: center; justify-content: center;
    background: #C8F24E; color: #0F1013; border-radius: 7px;
    padding: 8px 9px 6px; font-family: "Anton", Impact, sans-serif;
    font-size: 22px; line-height: 0.8; letter-spacing: 0.01em;
  }
  .brand-name { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 15px; font-weight: 500; letter-spacing: 0.16em; color: #FAF9F4; }
  .top-meta { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: #A5A59D; display: flex; align-items: center; gap: 10px; }
  .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: #C8F24E; box-shadow: 0 0 0 5px rgba(200,242,78,0.14); }
  .foot { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(250,249,244,0.16); padding-top: 20px; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: #A5A59D; }
  .foot .lime { color: #C8F24E; }
  .display { font-family: "Anton", Impact, "Arial Narrow", sans-serif; font-weight: 400; }
  .cond { font-family: "Barlow Condensed", "Arial Narrow", sans-serif; font-weight: 800; font-style: italic; }
`;

async function fontsCss() {
  const anton = await dataUri(fontFile("anton-400.woff2"), "font/woff2");
  const barlow = await dataUri(fontFile("barlow-condensed-800-italic.woff2"), "font/woff2");
  const archivo = await dataUri(fontFile("archivo-var.woff2"), "font/woff2");
  const mono = await dataUri(fontFile("jetbrains-mono-var.woff2"), "font/woff2");
  return `
    @font-face { font-family: "Anton"; font-weight: 400; font-style: normal; src: url(${anton}) format("woff2"); }
    @font-face { font-family: "Barlow Condensed"; font-weight: 800; font-style: italic; src: url(${barlow}) format("woff2"); }
    @font-face { font-family: "Archivo"; font-weight: 100 900; font-style: normal; src: url(${archivo}) format("woff2"); }
    @font-face { font-family: "JetBrains Mono"; font-weight: 400 500; font-style: normal; src: url(${mono}) format("woff2"); }
  `;
}

function html({ body, css }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}${SHARED_CSS}</style></head><body>${body}</body></html>`;
}

function defaultCard(fonts) {
  return html({
    css: fonts,
    body: `
      <div class="grid"></div>
      <div class="glow-lime"></div>
      <div class="glow-indigo"></div>
      <div class="frame">
        <div class="top">
          <div class="brand"><span class="mark">WU</span><span class="brand-name">THE WU STUDIOS</span></div>
          <div class="top-meta"><span class="dot"></span> Open for builds</div>
        </div>

        <div>
          <div class="display" style="font-size:136px; line-height:0.86; letter-spacing:-0.005em;">WITH US</div>
          <div class="display" style="font-size:136px; line-height:0.86; letter-spacing:-0.005em;">IS WITH YOU.</div>
          <div class="cond" style="margin-top:10px; font-size:64px; line-height:0.9; color:#C8F24E;">every step of the way.</div>
        </div>

        <div class="foot">
          <span>Strategy · Web · Commerce · Content · SEO</span>
          <span class="lime">From first idea to long after launch</span>
        </div>
      </div>
    `,
  });
}

async function caseCard(fonts, project, index, total, coverDataUri) {
  const pad = (n) => String(n).padStart(2, "0");
  const screenshot = coverDataUri
    ? `<img src="${coverDataUri}" alt="" style="display:block; width:100%; height:100%; object-fit:cover; object-position:top center;" />`
    : `<div style="display:flex; align-items:center; justify-content:center; width:100%; height:100%; color:#A5A59D; font-family:'JetBrains Mono',monospace; font-size:12px; letter-spacing:0.14em; text-transform:uppercase;">Screenshot coming soon</div>`;

  return html({
    css: fonts,
    body: `
      <div class="grid"></div>
      <div class="glow-lime"></div>
      <div class="glow-indigo"></div>
      <div class="frame">
        <div class="top">
          <div class="brand"><span class="mark">WU</span><span class="brand-name">THE WU STUDIOS</span></div>
          <div class="top-meta"><span style="color:#C8F24E;">Build log</span> ${pad(index + 1)} / ${pad(total)}</div>
        </div>

        <div style="display:flex; align-items:center; gap:48px;">
          <div style="flex:0 0 500px; min-width:0;">
            <div style="display:inline-flex; align-items:center; gap:9px; border:1px solid rgba(250,249,244,0.22); border-radius:999px; padding:7px 14px; font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:500; letter-spacing:0.14em; text-transform:uppercase; color:#FAF9F4;">
              <span class="dot" style="width:7px;height:7px;box-shadow:none;"></span> ${escapeHtml(project.type)}
            </div>
            <div class="display" style="margin-top:18px; font-size:82px; line-height:0.88; letter-spacing:-0.005em; overflow-wrap:anywhere;">${escapeHtml(project.title)}</div>
            <div style="margin-top:16px; font-size:20px; line-height:1.4; color:rgba(250,249,244,0.78); max-width:460px;">${escapeHtml(project.tagline)}</div>
          </div>

          <div style="flex:1 1 auto; min-width:0;">
            <div style="border-radius:14px; overflow:hidden; border:1px solid rgba(250,249,244,0.2); background:#17181D; box-shadow:0 40px 80px -30px rgba(0,0,0,0.8);">
              <div style="display:flex; align-items:center; gap:6px; height:30px; padding:0 12px; background:#17181D; border-bottom:1px solid rgba(250,249,244,0.1);">
                <span style="width:8px;height:8px;border-radius:50%;background:rgba(250,249,244,0.28);"></span>
                <span style="width:8px;height:8px;border-radius:50%;background:rgba(250,249,244,0.28);"></span>
                <span style="width:8px;height:8px;border-radius:50%;background:rgba(250,249,244,0.28);"></span>
                <span style="margin-left:8px; font-family:'JetBrains Mono',monospace; font-size:10px; letter-spacing:0.06em; color:#A5A59D; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml((project.liveUrl || "").replace(/^https?:\/\//, "").replace(/\/$/, ""))}</span>
              </div>
              <div style="height:330px;">${screenshot}</div>
            </div>
          </div>
        </div>

        <div class="foot">
          <span>${escapeHtml(project.client)} · ${escapeHtml(project.sector)} · ${escapeHtml(project.year)}</span>
          <span class="lime">Read the build log →</span>
        </div>
      </div>
    `,
  });
}

async function main() {
  const outDir = path.join(root, "public", "og");
  await mkdir(outDir, { recursive: true });
  const fonts = await fontsCss();
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

    await page.setContent(defaultCard(fonts), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, "default.jpg"), type: "jpeg", quality: 90 });
    console.log("✓ public/og/default.jpg");

    const projects = seed.projects;
    for (let i = 0; i < projects.length; i += 1) {
      const project = projects[i];
      let coverDataUri;
      const coverPath = path.join(root, "public", "img", "work", project.slug, "cover.png");
      try {
        const bytes = await readFile(coverPath);
        coverDataUri = `data:image/png;base64,${bytes.toString("base64")}`;
      } catch {
        coverDataUri = undefined;
      }
      await page.setContent(await caseCard(fonts, project, i, projects.length, coverDataUri), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(outDir, `${project.slug}.jpg`), type: "jpeg", quality: 90 });
      console.log(`✓ public/og/${project.slug}.jpg`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
