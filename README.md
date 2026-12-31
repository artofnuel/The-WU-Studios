# The WU Studios — website

**Status:** v1.4 — built and passing production build (Next.js 16.5 · React 19 · Tailwind v4 · Sanity 7 · pnpm). The site runs at https://wu-studios.vercel.app with emmanuelinua.work@gmail.com as the contact until there is a custom domain and mailbox. Client facts (metrics, testimonials, before-shots, founder bio/socials) are still placeholders — see §14.5 of the foundation doc.

The WU Studios (With Us) builds and grows websites, stores and digital foundations for startups, ecommerce sellers and small brands. **With Us is With You, every step of the way.**

## Quickstart

```bash
pnpm install
cp .env.example .env.local   # fill in what you have; Sanity/Resend/Upstash keys are optional for local dev
pnpm dev                     # http://localhost:3000 · Studio at /admin (Content + Briefs workspaces)
```

Scripts:

| Script | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | Next.js dev server / production build / serve |
| `pnpm lint` · `typecheck` · `test` · `format` | ESLint · `tsc --noEmit` · Vitest · Prettier |
| `pnpm seed` | Upsert the 7 seed documents (site settings + 6 projects) into Sanity `production` (needs `.env.local` write token) |
| `pnpm schema:extract` | Extract combined Studio schema → `schema.json` (then `pnpm exec sanity typegen generate`) |
| `pnpm capture` | Playwright screenshots of the live works (all `seed.json` projects, or pass slugs) → `public/img/work/<slug>/{cover,tall,full}.png` |
| `pnpm captures:upload` | Upload `cover` + `tall` images to the matching Sanity project docs |
| `pnpm og` | Render static 1200×630 OG cards from brand fonts → `public/og/` (run after `capture`) |
| `pnpm shots [outDir] [baseUrl]` | Visual QA at 1440 + 390 across all public routes; reports console/network errors |

## Stack

- **Next.js 16.5.3** App Router with Cache Components (`cacheComponents`, `partialPrefetching`), React 19.3.1, TypeScript strict.
- **Tailwind CSS v4** CSS-first: tokens as `@theme` variables and `@utility` helpers in `app/globals.css`; `cn()` = clsx + tailwind-merge.
- **Motion:** GSAP + ScrollTrigger, Lenis via `components/motion/MotionProvider.tsx` (respects `prefers-reduced-motion`).
- **State:** zustand (`lib/store/brief.ts` persists the brief draft to `sessionStorage` as `wu-brief-draft`; `lib/store/currency.ts` keeps the budget currency choice shared via `localStorage`, both shared by the `/start` 4-step form and the compact footer form).
- **Content:** Sanity 7 + next-sanity; embedded Studio at `/admin` with two workspaces: **Content** (`/admin/content`, public `production` dataset: site settings, testimonials, 6 projects incl. Lovenvows, Lamide Johnson, NF Aware Nigeria, Aquatec, n-Tier, Raum Africa) and **Briefs** (`/admin/briefs`, private `briefs` dataset; requires Sanity sign-in). `lib/content` queries `production` with a `seed.json` fallback.
- **Brief:** Zod validation, honeypot + Upstash/memory rate limit, Resend notify + auto-reply (briefs are still stored when `RESEND_API_KEY` is unset or a send fails; teardown requests are email-only, so `/api/teardown` returns an error instead), shareable `/brief/[id]` page + `@react-pdf/renderer` PDF. Includes `projectType` and multi-select `packages` (Ideation, Web, Marketing, all three, or Not sure), shared by `/start` and the footer form. Budget ranges are canonical tiers shown in **₦ NGN** (Nigeria), **€ EUR** (eurozone) or **$ USD** (rest of world), detected via `/api/geo` with a manual switcher; the brief stores the tier + currency shown.
- **Fonts:** self-hosted in `app/fonts/` via `next/font/local` — Anton 400, Barlow Condensed 800 italic, Archivo variable, JetBrains Mono variable. The full Archivo TTF in `lib/brief/fonts/` supplies the ₦ glyph in the brief PDF (the Latin subsets have no U+20A6).

## Routes

| Route | What it is |
|---|---|
| `/` | Home: Hero → TrustStrip → HomeIndex → Belief → SelectedBuilds → TheFix → TheRoute → ProcessBand → Company → TheWall → Footer (compact brief form) |
| `/work` · `/work/[slug]` | The Index (list/grid + filters) and 6 static case studies (`lovenvows`, `lamide-johnson`, `nf-aware-nigeria`, `aquatec`, `n-tier`, `raum`) |
| `/services` · `/process` · `/studio` | Packages + stations + FAQ · how a build runs · the studio story |
| `/start` · `/teardown` | 4-step brief (request a quote) · 3-field free teardown request |
| `/brief/[id]` · `/brief/[id]/pdf` | Read-only shareable brief (`noindex`) and its A4 PDF |
| `/privacy` | Plain-language privacy policy |
| `/admin` · `/admin/content` · `/admin/briefs` | Sanity Studio (bare layout, no site chrome); `/admin` redirects to Content. Briefs lists incoming briefs with status filters (Received / Quoted / Booked / Archived) |
| `/api/brief` · `/api/teardown` · `/api/geo` · `/api/revalidate` | Route handlers (`/api/geo` maps the platform country header to a budget currency; the last is the Sanity webhook → `revalidateTag("sanity", "max")`) |
| `/sitemap.xml` · `/robots.txt` | Sitemap (static routes + case slugs, no `/brief/*`); robots disallows `/admin`, `/api/`, `/brief/` |

## SEO & sharing

- Metadata via the Next Metadata API; canonicals per route; titles/descriptions from `lib/site.ts` and content.
- Static OG JPEGs (1200×630) in `public/og/`: `default.jpg` wired into the site layout `openGraph`/`twitter` images; each case page overrides with `/og/<slug>.jpg`.
- JSON-LD (`components/seo/JsonLd.tsx`): `Organization` (layout), `WebSite` (home), `Service` + `FAQPage` (`/services`), `CreativeWork` + `BreadcrumbList` (`/work/[slug]`).

## Environment

Copy `.env.example` to `.env.local` (git-ignored). Nothing in `.env.local` is required to build or run locally — missing keys fall back to the seed content, no email, and an in-memory rate limiter. Placeholder values are ignored too: a localhost `NEXT_PUBLIC_SITE_URL` in a production build falls back to the live URL, and `*.example` addresses fall back to the contact email in `lib/site.ts`.

| Group | Keys |
|---|---|
| Site | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` |
| Sanity | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_BRIEFS_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `SANITY_API_WRITE_TOKEN`, `SANITY_API_READ_TOKEN` (optional), `SANITY_REVALIDATE_SECRET` |
| Email (Resend) | `RESEND_API_KEY`, `BRIEF_FROM_EMAIL`, `BRIEF_NOTIFY_EMAIL` |
| Rate limit (Upstash) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (optional) |

Content edits: change schemas in `sanity/schemas/`, then run `pnpm schema:extract`, `pnpm exec sanity typegen generate`, and `pnpm seed` if seed data changed.

> **Briefs access:** new submissions are written server-side by `/api/brief` to the private `briefs` dataset and trigger the Resend notification to `BRIEF_NOTIFY_EMAIL` (once `RESEND_API_KEY` is set). Read them in the Studio at **`/admin/briefs`** — sign in with a Sanity account that has access to the `briefs` dataset. Only the workflow status field is editable there; everything else is read-only. Make sure the deployment origin (in addition to `http://localhost:3000`) is listed under Sanity project → API → CORS origins so Studio sign-in works in production.

## Documents

| Doc | What it is |
|---|---|
| [`docs/02-wu-studios-foundation.md`](docs/02-wu-studios-foundation.md) | The foundation/spec (v1.4): positioning, brand, design system, page specs, brief, technical plan, SEO, roadmap, and **§14 As built** (routes, content pipeline, scripts, env, launch checklist). |
| [`docs/01-bushkoppies-findings.md`](docs/01-bushkoppies-findings.md) | Teardown of the reference site (bushkoppies.com) that informed the palette, type scale, section anatomy and motion. |
| [`design/style-tile.html`](design/style-tile.html) | One-page visual style tile: palette A, typefaces, locked hero lockup, components, colour rhythm, motion tokens. |
