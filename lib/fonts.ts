import localFont from "next/font/local";

/**
 * Four families, self-hosted (DECIDED v1.2). No fifth family.
 * Files live in app/fonts/ and are OFL-licensed — see app/fonts/README.md.
 * Variables consumed by app/globals.css (--display, --display-italic, --body, --mono).
 */

export const anton = localFont({
  src: [{ path: "../app/fonts/anton-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-anton",
  display: "swap",
  fallback: ["Arial Narrow", "Impact", "Arial", "Segoe UI", "Noto Sans", "sans-serif"],
  preload: true,
});

export const barlowCondensed = localFont({
  src: [
    {
      path: "../app/fonts/barlow-condensed-800-italic.woff2",
      weight: "800",
      style: "italic",
    },
  ],
  variable: "--font-barlow",
  display: "swap",
  fallback: ["Arial Narrow", "Arial", "Segoe UI", "Noto Sans", "sans-serif"],
  preload: true,
});

export const archivo = localFont({
  src: [{ path: "../app/fonts/archivo-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "Segoe UI", "Noto Sans", "sans-serif"],
  preload: true,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const jetbrainsMono = localFont({
  src: [{ path: "../app/fonts/jetbrains-mono-var.woff2", weight: "400 500", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["ui-monospace", "SF Mono", "Consolas", "Arial", "Noto Sans", "monospace"],
  preload: true,
});
