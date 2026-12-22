import "./globals.css";

import Link from "next/link";

import { archivo, anton, barlowCondensed, jetbrainsMono } from "@/lib/fonts";

/**
 * Global 404 — required because the app has two root layouts: (site) and (studio).
 * Runs outside both layouts, so it brings its own html/body, fonts and styles.
 */
export const metadata = {
  title: "Page not found — The WU Studios",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="gridlines flex min-h-screen flex-col items-center justify-center bg-ink px-pad py-16 text-center font-body text-chalk antialiased">
        <Link
          href="/"
          className="inline-flex items-center gap-3 no-underline"
          aria-label="The WU Studios — home"
        >
          <span
            aria-hidden
            className="inline-flex items-center rounded-md bg-lime px-[9px] pb-[5px] pt-[7px] font-display text-[26px] leading-[0.8] text-ink"
          >
            WU
          </span>
          <span className="font-display text-[17px] uppercase tracking-[0.02em] text-chalk">
            The WU Studios
          </span>
        </Link>

        <p className="mt-14 font-display text-[clamp(96px,24vw,320px)] uppercase leading-[0.8] text-chalk">
          4<span className="text-lime">0</span>4
        </p>
        <p className="mt-6 font-cond text-[clamp(26px,4vw,56px)] font-extrabold lowercase italic leading-none text-lime">
          this step isn&rsquo;t on the map.
        </p>
        <p className="mt-6 max-w-[42ch] text-lead text-chalk/80">
          The page you were looking for has moved, launched, or never existed. Let&rsquo;s get you
          back to solid ground.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-full bg-chalk px-6 font-body text-[12px] font-extrabold uppercase tracking-[0.1em] text-ink no-underline transition-colors hover:bg-lime"
          >
            Back home
          </Link>
          <Link
            href="/work"
            className="inline-flex h-12 items-center rounded-full border-[1.5px] border-chalk/40 px-6 font-body text-[12px] font-extrabold uppercase tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
          >
            See the work
          </Link>
        </div>
      </body>
    </html>
  );
}
