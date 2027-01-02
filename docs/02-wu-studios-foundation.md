# 02 — The WU Studios: Brand & Website Foundation

**Brand:** The WU Studios (The With Us Studios)
**Document status:** v1.4 — built, QA'd and passing production build (v1.3 spec below retained as the brief; §9.1–9.2, §10.3 and the new §14 reflect what shipped)
**Locked:** Palette A · hero "With Us is With You, every step of the way." · type Anton + Barlow Condensed 800 Italic + Archivo + JetBrains Mono · published "from" prices with fixed quotes and shareable briefs · packages: Ideation & Consultation / Web Building & Management / Digital Marketing & Growth · Next.js · first 3 works supplied (lovenvows.com, lamidejohnson.com, nfaware.vercel.app) · domain/email TBD
**Style tile:** `design/style-tile.html`
**Reference analysis:** `docs/01-bushkoppies-findings.md` (all measured values live there; this document adapts them)
**Audience for this doc:** you (founder), any designer/developer joining, and future copywriters

---

## 0. How to use this document

This is the single source of truth before a line of code is written. It covers positioning, the creative concept, the design system, every page, the content and asset plan, the technical approach, and the decisions still needed.

Read in this order if you're short on time:

1. §1 Executive summary
2. §4 Creative concept (the big idea + what changes from the reference)
3. §5 Design system (palette, type, motifs)
4. §6.2 Home page spec
5. §13 Open questions (what I need from you)

Everything marked **PROPOSED** is a recommendation you can accept, swap or reject. Everything marked **DECIDED** is locked and should not be reopened without a reason.

**Constraints carried in from your brief**

| Constraint | Implication |
|---|---|
| Wider niche: startups, ecommerce sellers, small brands | Copy, proof and services must speak to "start / fix / grow", not sport or culture |
| "Improve, fix or start their digital journey" | The site needs a *fix* story, not just a portfolio story — before/after and metrics matter |
| No video yet | Hero and case studies must work on screenshots; components must accept video later without redesign |
| Existing live websites from prior work | Screenshot-led proof system; capture, permission and framing plan required |
| Palette similar to Bushkoppies, slightly altered, keep dark tones | Same structure (paper / ink / one loud colour / one signal), new hues and a distinct accent |
| Layouts very similar | Keep the section rhythm and interaction mechanics; change the metaphor, vocabulary and a few structures |
| Not building yet | This doc only; no code, no assets, no commitments |

**Locked decisions (v1.3)**

| Decision | Choice | Where it lives |
|---|---|---|
| Palette | **A** — bone / ink / indigo / lime | §5.1 |
| Hero headline | **"With Us is With You, every step of the way."** — rooted in Emmanuel, God with us | §6.2, §7.1 |
| Type | **Anton** (display) + **Barlow Condensed 800 Italic** (display italic) + **Archivo** (body) + **JetBrains Mono** (metadata) | §5.2 |
| Pricing | **Published "from" prices, fixed quotes** (prices live in `lib/site.ts`), with a "what affects your quote" explainer | §2.4, §6.5 |
| Brief | Multi-step, submitted **and shareable** (link + PDF) | §6.11 |
| Packages | **Ideation & Consultation** · **Web Building & Management** · **Digital Marketing & Growth** | §2.4, §6.5 |
| Stack | **Next.js (App Router) + TypeScript** | §9 |
| Work | **3 live sites supplied:** lovenvows.com · lamidejohnson.com · nfaware.vercel.app | §8.5 |
| Domain & email | **TBD** — placeholders and env vars until purchased | §9.4 |

**Defaulted (see §13):** concept names, core service cut (full menu in §2.4), package display, payment terms, brand monogram, brief fields, storage/email, work metadata & permissions, domain, timeline. Nothing there blocks the style tile or the build — trim as you review.

**Also produced:** `design/style-tile.html` — the one-page visual style tile (palette, type, hero lockup, components, section rhythm, motion tokens).

---

## 1. Executive summary

**The WU Studios is a digital studio for the people building something small and serious.** Startups before launch, ecommerce sellers who have traffic but not sales, and small brands whose website is either missing, outdated or quietly costing them customers. The studio starts, fixes and grows the digital foundation: positioning, brand, website, store, content and search.

**The creative concept is "The Build."** The whole site behaves like a well-run build project: a live build in the hero, a reel of shipped builds, an index of everything delivered, a "fix" section that shows problems being solved, a route through the services, a process you can see, and a wall of proof. It borrows the *mechanics* of the reference site — pinned horizontal reel, scrubbed manifesto, hover-preview index, signature lens interaction, draggable wall, velocity marquee, custom cursor, loader ident, page wipe — and re-skins them in a palette and vocabulary that belong to The WU Studios.

**The one-line pitch:** *Websites, stores and digital foundations for small brands — with you, every step of the way.*

**The name:** WU = **With Us**, rooted in **Emmanuel — "God with us"** (Isaiah 7:14 / Matthew 1:23). The studio's promise is *presence*: as God is with us, we are with you through the build and long after launch. The hero states it plainly: **With Us is With You — every step of the way.** The rest of the site stays commercial, so the belief is a foundation, not a theme.

**Three packages, three modes.** Clients enter through one of three packages — **Ideation & Consultation**, **Web Building & Management**, **Digital Marketing & Growth** — and every service, case study and CTA maps to the **Start · Fix · Grow** spine inside them.

**The proof engine (no video needed):** live-site screenshots in a consistent browser frame, auto-scrolling "pseudo-video", before/after comparisons, outcome metrics, testimonials and live links. Video slots in later without a redesign.

---

## 2. Business & audience

### 2.1 Who we serve

| Segment | Their situation | What they say | What they actually need | What convinces them |
|---|---|---|---|---|
| **Pre-launch startup** | Building a product, raising, launching soon | "We need a site before we launch / raise." | Credibility fast: 3–6 pages, clear story, deck-ready brand | Speed, clarity, a visible process, fixed quote |
| **Ecommerce seller** | Traffic exists, sales don't; store looks homemade | "People visit but don't buy." | Conversion work: product pages, checkout, speed, trust signals | Before/after, metrics, store screenshots, reviews |
| **Small brand / local service** | Old site, invisible on Google, no content rhythm | "Our site is outdated and nobody finds us." | Redesign + local SEO + content that keeps going | Proof of ranking/traffic, testimonials, plain language |
| **Creator / side business** | Needs a shop or landing page, fast | "I just need something simple that works." | Efficient build: landing page, payments, email capture | Packages, timeline, price transparency |

**Primary buyer:** the owner or founder. They are time-poor, sceptical of agencies, and have usually been burned by a freelancer who disappeared or a template that looked fine but did nothing.

### 2.2 What they are really buying

Not "a website". They are buying:

1. **Certainty** — a fixed scope, a fixed price, a date.
2. **Relief** — someone who will handle the technical decisions and explain them plainly.
3. **Momentum** — something live that they can show customers/investors next month.
4. **Evidence** — proof it will work, ideally with numbers.

Implication for the site: **clarity and proof beat cleverness.** The reference site can afford to be enigmatic because its brand is famous in its niche. The WU Studios cannot — the hero must say what you do and what to do next.

### 2.3 Positioning

> For startups, ecommerce sellers and small brands who need a digital foundation that actually works, **The WU Studios** is the studio that starts, fixes and grows it — one team from strategy to search, in plain language, with measurable outcomes, **with you every step of the way**.

**The emotional differentiator is presence.** Clients don't just buy output; they buy knowing someone is still there when the launch gets messy. Every touchpoint should answer the unspoken question — *"Will you stay with me through this?"* — with an honest yes.

**Against the alternatives:**

| Alternative | Their weakness | WU's edge |
|---|---|---|
| Template builders (Wix, Squarespace) | Looks fine, performs badly, no strategy, no conversion thinking | Built properly, measured, designed around one job |
| Freelancer | Cheap, but disappears, no breadth, no SEO | One accountable team across build + growth |
| Big agency | Slow, expensive, junior handoff, jargon | Senior attention, fixed scope, small-brand pricing |

Never punch down in copy. The tone is "we'll do this properly, with you", not "everyone else is rubbish".

### 2.4 Packages & engagement models

**DECIDED:** three packages, matching how clients actually ask for help ("I have an idea", "I need a site", "I need people to find/buy from it"). Starting ("from") prices are published for Ideation and Web on the homepage cards and `/services`, in naira for Nigeria and dollars elsewhere; Marketing is quoted to scope. Every project still gets a fixed written quote. Prices are edited in `lib/site.ts`.

| # | Package | For | Includes | Typical shape |
|---|---|---|---|---|
| 01 | **Ideation & Consultation** | "I have an idea / I'm not sure what's wrong." | Discovery + strategy session, positioning, sitemap and scope, audit of the current site, brand basics, a written roadmap you can keep and action even without us | Fixed engagement, 1–3 weeks; **free teardown** as the entry |
| 02 | **Web Building & Management** | "I need a site / store that works — and someone to keep it working." | Design + build (3–10 pages or store), copy guidance, Next.js or Shopify/Woo build, launch SEO + analytics, plus optional **management**: hosting, updates, backups, monitoring, content edits, support | Fixed project, 3–8 weeks; management monthly (3-month minimum) |
| 03 | **Digital Marketing & Growth** | "It's live — now I need people to find it and buy." | SEO (technical + local), content plan and production, email flows, social templates/scheduling, CRO tests, analytics + monthly reporting | Monthly retainer, 3-month minimum |

**How the packages map to the site's six route stations (§6.2, §6.5)**

| Package | Route stations | Spine mode |
|---|---|---|
| 01 Ideation & Consultation | 01 START (Strategy & positioning) · 02 DEFINE (Brand & identity) | **Start** — and the teardown/audit arm of **Fix** |
| 02 Web Building & Management | 03 BUILD (Website design & build) · 04 SELL (Ecommerce) + Management | **Build / Fix** |
| 03 Digital Marketing & Growth | 05 TELL (Content & social) · 06 GROW (SEO & growth) | **Grow** |

**Two entry products (both sit under Ideation & Consultation):**

- **Teardown (free):** up to five fixes on one page, ranked by impact, emailed within two working days, with an optional free 20-minute call. Lead magnet; also produces before/after material.
- **Fix sprint:** a one-week, fixed-price intervention (speed, checkout, homepage, SEO basics) for people who aren't ready for a full build — delivered under Web Building & Management.

**Package names on the site (DECIDED display treatment):**

| Full name (body, brief chips, nav lists) | Display lockup (condensed headings) | Short slug |
|---|---|---|
| Ideation & Consultation | `IDEATION / & CONSULTATION.` | `ideation` |
| Web Building & Management | `WEB BUILDING / & MANAGEMENT.` | `web` |
| Digital Marketing & Growth | `DIGITAL MARKETING / & GROWTH.` | `marketing` |

> "& Growth" replaces "& Such": it is still plain-spoken, but it tells the buyer the outcome (growth), not a shrug. The package section lists exactly what's inside, and the Services page expands it.

**Service menu — reasonable options to offer (pick what's real; trim the rest before build)**

This is the full menu, not the final list. Each package card on the site shows a **core 5–7**, with "see everything in this package →" expanding the rest. You remove anything you don't want to deliver; nothing here is a commitment until it ships.

| Package | Options we can offer |
|---|---|
| **01 Ideation & Consultation** | Discovery & strategy workshop · brand positioning & messaging · naming & tagline support · website/store audit & teardown · competitor & market review · customer/audience research · sitemap, user journey & scope definition · brand identity basics (logo, type, colour, guidelines) · content strategy & calendar · analytics/tracking review · digital roadmap & quote-ready brief · fractional advisory / monthly strategy retainer |
| **02 Web Building & Management** | Marketing website design & build · landing pages & campaign pages · ecommerce store build (Shopify, WooCommerce, Next.js commerce) · store migration / replatform · WordPress/Webflow/Next.js builds · copywriting & content migration · art direction & photography direction · payments & integrations (Paystack, Flutterwave, Stripe, CRM, email) · domain, hosting & DNS setup · speed & performance optimisation · accessibility & technical SEO foundations · analytics, consent & tracking setup · **management retainer:** hosting, updates, backups, security & uptime monitoring, content edits, new pages, bug fixes, monthly health report · one-week fix sprints (speed, checkout, homepage, SEO basics) |
| **03 Digital Marketing & Growth** | **SEO:** technical SEO, on-page, local SEO, keyword research, Google Business Profile, content briefs, digital PR/link outreach · **Content:** copywriting, blog articles, content calendar, newsletters, content repurposing, social templates, UGC-style content · **Social:** strategy, scheduling, community management, short-form video/Reels editing, paid social (Meta, TikTok, LinkedIn), creator/influencer collaborations · **Email & CRM:** welcome/abandoned-cart/post-purchase flows, campaigns, list growth, segmentation, automation, WhatsApp marketing · **Paid ads:** Google Search & Shopping, Performance Max, Meta ads, retargeting, ad creative, landing-page tests · **CRO:** audits, A/B testing, checkout optimisation, heatmaps/session review · **Analytics & reporting:** GA4, Search Console, dashboards, monthly reports, attribution · **Local:** Google Business Profile, review generation |

**How to display it (the rule):** the site never dumps the whole menu. Each package card shows the core offer in plain language, then a short "Also available" line with 3–4 extras. The Services page has the full grouped list under each package. The brief's "What do you need?" chips mirror the core options only — extras live in the message field.

> **If you want a shorter public list at launch, use this core cut:** 01 — strategy, positioning, audit, roadmap; 02 — website build, store build, landing pages, management; 03 — SEO, content, email, social, ads, analytics. Everything else stays "available on request" until it's proven.

> **How request-a-quote works without feeling like a black hole**
>
> 1. Every package card ends in **Request a quote** and opens the brief with that package preselected (`/start?package=ideation|web|marketing`).
> 2. Each package lists exactly what's included, a typical timeline, and a shared **"What affects your quote"** block — scope, number of pages/products, integrations, content readiness, timeline.
> 3. The brief is the quote request. It can be **shared** (link or PDF), so a founder can pass it to a partner or investor before you reply.
> 4. You reply within one working day with either a fixed quote or a 30-minute call. The site promises the reply time and a starting price; the quote sets the final one.

### 2.5 Proof strategy without video

The reference site leans on film. You have live sites. That is not a downgrade — **for a web studio, a live site is better proof than a film about a site.** The system:

1. **Live-site screenshots in a consistent browser frame** — the frame is drawn in HTML (crisp, consistent), the screenshot inside is real.
2. **Auto-scroll "pseudo-video"** — the screenshot pans top-to-bottom on a loop (hero) or on hover (reel cards). Reads as motion, costs nothing, works on any connection.
3. **Before / after** — the same viewport, same crop, same device, labelled with dates. This is the single most persuasive asset for a "fix" studio.
4. **Outcome metrics** — 2–4 numbers per case: conversion, enquiries, load time, Lighthouse, ranking, revenue where shareable.
5. **Build-log case studies** — brief → constraints → what we changed → result. Screenshots annotated like a design review (small numbered callouts), which demonstrates thinking, not just taste.
6. **Testimonials** — one quote per case, with name, business and a result chip.
7. **Live link + "Visit live site →"** — trust by click-through.
8. **Audit snapshots** — Lighthouse/PageSpeed panels presented as evidence, not decoration.

### 2.6 Success measures for the site itself

| Metric | Target |
|---|---|
| Enquiries (form + email) per month | Baseline in month 1, +50% by month 3 |
| Free teardown bookings | 8–12/month |
| Quote requests (briefs) | Baseline in month 1, +50% by month 3 |
| Brief share rate (copy link or PDF opened) | > 20% of submitted briefs |
| Case study → live-site click-through | > 15% |
| Bounce on home | < 55% |
| LCP (mobile 4G) | < 2.5s |
| Lighthouse performance / accessibility | ≥ 90 / ≥ 95 |

---

## 3. Brand platform

### 3.1 Name & story

**The WU Studios** — "WU" = **With Us**. The name is the promise: you are not handing your brand to a black box; you're building it *with* a studio.

**The root (DECIDED direction):** *With Us* is biblically inspired — **Emmanuel**, "God with us" (Isaiah 7:14; Matthew 1:23). The name is the brand's quiet manifesto: as God is with us, so we are with you. Not a vendor who disappears after launch, but a team that stays — through the first call, the messy middle, the launch and every day after.

**The hero line (DECIDED, your words):** **"With Us is With You, every step of the way."** — the name and the promise in one sentence. It sits on top of the Emmanuel root; the root is explained once, in the manifesto and the Studio page.

**How the story shows up on the site**

- **Hero:** the promise, stated once and clearly: *"With Us is With You — every step of the way."*
- **Manifesto:** explains the name ("WU is short for With Us — and With Us comes from Emmanuel…") and turns it into how the studio works: weekly drops, one thread, no vanishing.
- **Studio page:** the fuller version — why the studio was founded, what "with you" means in practice, and the Emmanuel root carried through.
- **Everywhere else:** commercial, warm and plain. Service descriptions, case studies and forms don't preach; they prove the promise by being present, clear and responsive.

**Naming rules**

- Written: **The WU Studios** in body copy; **THE WU.** or **WU STUDIOS** in display contexts.
- Never "WU Studios Ltd" in the wordmark; legal name only in the footer small print if needed.
- The monogram is **WU** (W and U interlocked or stacked). It should work as a 24px favicon and a 200px loader mark.
- Say "The With Us Studios" once in the manifesto and once in the footer; everywhere else "The WU Studios".
- No religious clip-art, crosses or stock "light rays". The faith is carried by the words and the way the studio behaves.

### 3.2 Taglines

| Line | Tone | Use |
|---|---|---|
| **With Us is With You, every step of the way.** | Warm, assured, the brand in one sentence | **DECIDED** — hero H1; brand line |
| **Every step of the way.** | Short echo of the hero | Footer, social, loader end-card, email sign-off |
| **Built with us.** | Ties to name | Secondary; buttons, social |
| **Start. Fix. Grow.** | Operational, clear | Service spine; section labels |
| **Ideate. Build. Market.** | Matches the 3 packages | Services page, package section |
| **With you, where you are.** | Empathetic | Teardown / consultation pages |
| Small brands, built properly. | Direct, positioning | Ads, meta descriptions |

**Brand line usage:** the hero line is stated once in full. Don't repeat it verbatim in every section. The footer and email love "Every step of the way." — the short half of the promise. The Emmanuel root ("God with us") stays in the manifesto and Studio page, not the hero.

### 3.3 Voice & tone

**Voice:** plain-spoken, specific, warm, quietly confident. We explain, we don't lecture. We use numbers instead of adjectives. We never use agency jargon.

| Do | Don't |
|---|---|
| "Your checkout is losing sales at the last step. Here's how we'd fix it." | "We leverage synergistic digital solutions to unlock growth." |
| "A 4-page site, live in three weeks. Here's what a quote looks like." | "Bespoke digital experiences tailored to your unique journey." |
| "Most small brands don't need a rebrand. They need a site that loads in under two seconds." | "We are passionate storytellers disrupting the digital landscape." |
| "Here's what we'd do first, and why." | "Let's hop on a call to align on deliverables." |
| Short sentences. Concrete nouns. Active verbs. | Stacked abstractions, three adjectives in a row. |

**On faith language:** the brand is openly faith-rooted, but the site is not a sermon. The hero line is universal on purpose; the Emmanuel root is said once, in the manifesto and Studio page, then the site speaks commercially. No scripture-quoting in service descriptions, no religious imagery. Clients of any belief should come away with the promise: *someone is with me, every step of the way.*

**Microcopy principles:** buttons say what happens ("Send the brief", "Request a quote", "See the work", "Visit live site"); errors say what to do next; forms ask only what's needed.

### 3.4 Messaging pillars

| Pillar | Promise | Proof on site |
|---|---|---|
| **START** | "Get live, properly." | Pre-launch builds, launch timelines, brand basics |
| **FIX** | "Stop losing customers to a fixable problem." | Before/after, teardowns, speed and checkout fixes |
| **GROW** | "Keep it earning after launch." | SEO, content, CRO, retainers, reporting |
| **WITH YOU** (the root of all three) | "We stay for the whole journey." | The name, the hero, the process, weekly drops, testimonials |

### 3.5 Boilerplate

> **Short (25 words):** The WU Studios is a digital studio for startups, ecommerce sellers and small brands. We ideate, build, manage and market websites, stores and content — with you, every step of the way.
>
> **Long (70 words):** The WU Studios (The With Us Studios) helps startups, ecommerce sellers and small brands start, fix and grow their digital presence. Our name comes from "With Us" — rooted in Emmanuel, "God with us" — and it shapes how we work: present from the first call to long after launch. Ideation and consultation, web building and management, digital marketing and growth: plain language, fixed scopes, measurable outcomes. With Us is With You, every step of the way.
>
> **One-liner for social bios:** Websites, stores and digital foundations for small brands. With Us is With You — every step of the way.

---

## 4. Creative concept: "The Build"

### 4.1 Concept statement

> **Everything on this site is framed as a build.** A build in progress (hero), builds shipped (reel), the build index (work table), the fix (before/after), the route (services), how a build runs (process), and the proof wall (screenshots). The studio doesn't present "projects"; it presents **builds you can inspect**.

Why this works for your audience:

- "Build" is how founders and ecommerce sellers already talk ("we're building", "the build", "ship it").
- It covers all three modes: you can **start** a build, **fix** a build, or **grow** a build.
- It justifies a screenshot-led site: a build is inspected, not admired.
- It gives you a natural content engine later: build logs, changelogs, teardowns.

**Design consequences**

- Browser windows are the recurring object (frames, URL bars, scrollbars) — the site looks like it was made by people who make websites.
- Mono metadata ("BUILD 014 / SHOPIFY / 2025") gives an engineering-inspection feel and differentiates from the reference's pure grotesk labels.
- The loud accent becomes a "signal" colour for live/active/growth states.
- The divider motif is a **staircase** (progress), not a mountain ridge.

### 4.2 Section vocabulary

| # | Section | Role | Reference equivalent |
|---|---|---|---|
| — | **Hero** | One build, live, auto-scrolling + "With Us is With You, every step of the way." + CTA | Hero film |
| — | **Trust strip** | 6 client logos, greyscale | (new) |
| 01 | **The belief** | Manifesto + Start/Fix/Grow trio | Manifesto |
| 02 | **Selected builds** | Pinned horizontal reel of 5 builds | Highlight reel |
| — | **The index** | Filterable table of all work | Fixtures |
| 03 | **The fix** | Before/after lens with 4 fix categories | Playbook / The Lens |
| 04 | **The route** | Services as stations on a journey map | The line-up (pitch) |
| — | **How a build runs** | 5-step process band | (new) |
| 05 | **In good company** | Client marquee + testimonials | Played with |
| 06 | **The wall** | Draggable field of screenshots and UI crops | The wall |
| — | **Footer** | "Let's build." + brief form + staircase divider | Footer / Kick-off |

### 4.3 Reference → WU mapping (what stays, what changes, why)

| Reference element | WU version | Change & reason |
|---|---|---|
| Hand-cut "B" loader ident, 000→100 counter | WU monogram assembling stroke by stroke; counter reads **BUILD 000→100**; tagline "DIGITAL, WITH US." | Same mechanic, own identity; the counter now reads like a build progress |
| Koppie ridge page wipe (blue) | **Staircase** wipe (indigo), steps rising left→right | Progress motif; avoids the most recognisable reference signature |
| Nav: cream, difference blend, "● ON AIR" | Same blend behaviour, **"● OPEN FOR BUILDS"** + a "Request a quote" pill CTA | The CTA is required for a small-brand audience; "open" is honest and human |
| Hero: full-bleed film, "Now showing", sound toggle | **Auto-scrolling live-site screenshot** in a browser frame + headline **"With Us is With You — every step of the way."** + two CTAs + "● NOW LIVE / CLIENT / PROJECT →" + progress bar tied to scroll | No video; clarity + conversion above the fold; a promise position instead of a mood; the progress bar tracks the screenshot pan |
| Hero ticker (clients) + SAST clock | **Capabilities ticker** (Shopify builds · Redesigns · SEO · …) + studio clock | For a new brand, capability clarity beats name-dropping; clock stays as a human detail |
| Manifesto word-by-word scrub | Same mechanic, copy about foundations vs marketing | The single most reusable, cheapest "wow" |
| Reel: 5 full-bleed photos, outlined numerals | **5 builds**: browser-framed screenshots, parallax inside the frame, outcome metric chip, title + client + type | Screenshots replace photos; metrics add persuasion |
| Fixtures table + cursor-following preview | **The index**: same table, added **Type** and **Result** columns, filter chips, preview in browser frame | Startups/ecom buyers filter by need; results sell |
| Playbook halftone lens (WebGL) | **The fix**: halftone/desaturated "before", cursor lens reveals the colour "after"; 4 rules = Speed / Clarity / Conversion / Search | Turns the signature interaction into the core sales argument |
| Line-up pitch + 6 draggable pins | **The route**: 6 stations on a journey line (Start → Define → Build → Sell → Tell → Grow), sticky, pins float/drag, active glows lime | A football pitch doesn't fit the audience; a journey map does, with the same interaction |
| Clients marquee with velocity | **In good company**: same marquee, plus a testimonial band | Small clients buy from other small clients' words |
| The wall (cream, draggable, difference title) | **The wall** on ink: screenshots + UI detail crops, title "PROOF IS IN THE BUILD." | Dark wall makes screens glow; detail crops show craft without video |
| Footer ridge, "Let's make culture." | **Staircase divider**, "LET'S BUILD.", brief form with project-type + budget + timeline chips | Same conversion mechanic, audience-appropriate qualifiers |
| Cursor labels "Watch / View / Open / Drag" | **"Visit / Open / Drag / Fix"** | Verbs that match the work |
| Grain overlay | Grain **plus a faint blueprint grid** in selected sections | Lighter grain (screenshots need clarity); grid reinforces the build idea |
| Nudge + Nudge Wide | **Anton + Archivo + JetBrains Mono** (or licensed alternative) | Own type voice; mono metadata is a differentiator |

### 4.4 What we deliberately keep

These are the mechanics that make the reference feel expensive; they are not "sport" and they transfer cleanly:

1. Paper/ink alternation with one loud full-bleed colour section.
2. Oversized condensed display + wide body + tiny tracked labels.
3. One organising metaphor labelling every section (no "Portfolio"/"Services").
4. Line-split headline reveals, scrubbed manifesto, one pinned horizontal reel.
5. One signature interactive moment (the lens).
6. Hover-preview index, draggable endless field, velocity marquee.
7. Custom cursor with contextual labels, film grain, loader ident, page wipe.
8. Hairline borders, pill buttons only, generous section padding.
9. Reduced-motion and low-power fallbacks for every effect.

### 4.5 What we deliberately change (anti-clone checklist)

- [x] Own concept vocabulary ("build / fix / route / index"), zero sports language.
- [x] Own hues: bone instead of cream, indigo instead of azure, lime instead of flare/gold.
- [x] Mono metadata labels — a second typographic voice the reference doesn't have.
- [x] Staircase divider and staircase wipe instead of the mountain ridge.
- [x] Browser-frame motif as a structural element.
- [x] Metrics-first proof and before/after — a different argument, not just a different skin.
- [x] Hero has a headline, subline and CTAs (reference hero is media-only).
- [x] Added sections the audience needs: trust strip, process, testimonials, packages.
- [x] A faith-rooted hero statement and a "presence" promise — the reference has no belief position.
- [x] Own copy, own logo, own screenshots, own type licence.

---

## 5. Design system

### 5.1 Palette

#### Palette A — **Bone / Ink / Indigo / Lime** (DECIDED — locked)

| Token | Hex | Role | Share of page |
|---|---|---|---|
| `--ink` | `#0F1013` | Near-black, cool undertone; hero, reel, route, wall, footer | ~35% |
| `--ink-2` | `#17181D` | Raised dark surfaces, cards on dark, process band | ~5% |
| `--bone` | `#F3F1E9` | Page paper; belief, index, company, trust strip | ~45% |
| `--chalk` | `#FAF9F4` | Text on dark, lightest fills | — |
| `--indigo` | `#3B3BF5` | The loud section (The fix), hover fills, links, focus | ~8% |
| `--indigo-deep` | `#2323C9` | Pressed/hover state for indigo | — |
| `--lime` | `#C8F24E` | Live/active/growth signal: dots, active stations, metric chips, selection | ~2% |
| `--smoke` | `#6F6F69` | Meta text on light | — |
| `--ash` | `#A5A59D` | Meta text on dark | — |
| `--sand` | `#E6E1D3` | Subtle fills, disabled, screenshot backing on light | — |
| `--line` | `rgba(15,16,19,.12)` | Hairlines on light | — |
| `--line-l` | `rgba(250,249,244,.16)` | Hairlines on dark | — |
| `--alert` | `#E5543B` | Form errors only | — |

**Contrast (approx.):** ink on bone 18:1 · chalk on indigo 6.3:1 · lime on ink 14.9:1 · smoke on bone 4.6:1 · **lime on bone ≈ 1.1:1 — never use lime text on bone.** On light sections, accents are indigo or ink; lime lives on dark and on indigo.

**What changed vs the reference and why**

| Reference | WU | Reason |
|---|---|---|
| `#FFFEE2` warm cream | `#F3F1E9` cooler bone | Same paper feel, less yellow, more "studio" than "vintage programme" |
| `#161615` warm black | `#0F1013` cool black | Screenshots and indigo sit better on a neutral-cool black |
| `#2E64F8` azure | `#3B3BF5` electric indigo | Clearly related, more distinct, reads "digital" not "sports" |
| `#F96D3D` flare + `#E4B21F` gold | One signal: `#C8F24E` lime | Fewer accents, one meaning: live / active / growth. Deliberately not warm |
| Three accents | Two accents + neutrals | Calmer, more premium, easier to keep consistent |

#### Rejected alternatives (kept for the record)

~~A2 — closest to the reference: ink `#121317` · bone `#F6F2E2` · cobalt `#3355F0` · amber `#E8B23A` · alert `#F4713F`.~~ (not chosen)
~~B — cooler/tech: ink `#0B0D10` · paper `#EEF0F3` · cobalt `#2F5BFF` · mint `#7DF9C4`.~~ (not chosen)
~~C — warmer/editorial: ink `#14110F` · paper `#F5EFE3` · ember `#E4572E` · brass `#E8B23A`.~~ (not chosen)

**Locked:** Palette A. Do not introduce new hues; all UI states derive from these tokens (§Appendix A).

**Recommendation:** A for the site, A2 only if you want maximum resemblance. Test both against real screenshots before committing — screenshots are mostly white/colour, so the surrounding paper colour matters more than it does on a photo-led site.

#### Colour rhythm (home)

```
Hero            ink
Trust strip     bone
01 The belief   bone
02 Builds       ink
The index       bone
03 The fix      indigo   ← the one loud section
04 The route    ink
How a build runs ink-2   ← subtle dark band
05 In good co.  bone
06 The wall     ink
Footer          ink (with bone staircase divider)
```

Dark sections carry the drama and the work; bone sections carry reading and filtering. The single indigo section is the sales argument.

### 5.2 Typography

#### Pairing (DECIDED — locked, all free)

| Role | Font | Weights | Notes |
|---|---|---|---|
| Display | **Anton** | 400 (it is already heavy) | Condensed poster gothic, closest free cousin to the reference's display; uppercase, tight |
| Display italic accent | **Barlow Condensed** 800 Italic | 800 italic | For the one emotional word per headline; if it clashes, skew Anton `-7deg` instead |
| Body / UI | **Archivo** (variable) | 400 / 500 / 700 / 800 | Wide-ish grotesk; supports `wdth` 62–125 if you want a "wide" cut for body |
| Metadata / labels | **JetBrains Mono** | 400 / 500 | Eyebrows, table headers, metric chips, build numbers, footer base — the differentiator |

```css
--display: "Anton", "Arial Narrow", Impact, sans-serif;
--display-italic: "Barlow Condensed", "Anton", sans-serif; /* 800 italic */
--body:    "Archivo", "Helvetica Neue", Arial, sans-serif;
--mono:    "JetBrains Mono", ui-monospace, "SF Mono", monospace;
```

**Licensed upgrade path (optional, later):** if you ever want a more bespoke display, license a condensed gothic with real italics — e.g. **Druk Condensed** (Commercial Type) or **Roc Grotesk Condensed**. Avoid licensing **Nudge** itself; it is the reference's signature and would undercut the differentiation. Not needed for v1 — the approved pairing ships free and self-hosted via `next/font/local`.

**Locked:** Anton + Barlow Condensed 800 Italic + Archivo + JetBrains Mono. Do not add a fifth family.

#### Type scale (fluid, tuned slightly tighter than the reference)

| Element | Clamp | @1440px | Treatment |
|---|---|---|---|
| Hero H1 | Line 1–2: `clamp(44px, 7.6vw, 140px)` · Line 3: `clamp(26px, 4.2vw, 76px)` | 109 / 60 | `.d`, line-height .88, ls −.005em, word-spacing .04em; line 3 in Barlow Condensed 800 Italic, lime |
| Manifesto | `clamp(36px, 6.8vw, 120px)` | 98 | max-width 16ch |
| Section H2 | `clamp(48px, 8.4vw, 156px)` | 121 | |
| Reel title | `clamp(36px, 5.6vw, 104px)` | 81 | |
| Reel numeral | `clamp(64px, 9.6vw, 168px)` | 138 | outlined, 1.5px stroke |
| Index client cell | `clamp(22px, 2.4vw, 40px)` | 35 | |
| Service name | `clamp(26px, 3vw, 52px)` | 43 | |
| Route station label | `clamp(14px, 1.2vw, 18px)` | 17 | mono, .12em |
| Marquee word | `clamp(44px, 7.6vw, 132px)` | 109 | |
| Wall title | `clamp(52px, 9vw, 176px)` | 130 | |
| Footer CTA | `clamp(56px, 9.6vw, 176px)` | 138 | |
| Hero credit title | `clamp(20px, 2vw, 32px)` | 29 | |
| Testimonial quote | `clamp(22px, 2.4vw, 36px)` | 35 | |
| Lead paragraph | `clamp(16px, 1.25vw, 19px)` | 18 | max 520px |
| Body | 16px / 1.55 | 16 | max 560px |
| Eyebrow / labels | 11–12px mono, .12–.14em | | uppercase |
| Nav links | 13px Archivo 500, .06em | | uppercase |
| Buttons / chips | 13px Archivo 800, .1em | | uppercase |
| Metric chip | 11px mono 500, .08em | | |
| Table header | 11px mono, .12em, smoke | | |
| Footer base | 11px mono, .1em | | |

**Rules**

- Display is always uppercase, never letterspaced positively, line-height .88–.92. Use `<br>` / block spans to control the break; never let the browser decide a hero line.
- Italic display (Barlow Condensed 800 Italic) is reserved for the promise line / one emphasis per headline and is always the accent colour (lime on dark, indigo on light).
- Mono is for *metadata*, never for reading copy. It should feel like a spec sheet, not a terminal.
- Numbers in display use tabular figures where they animate (counters, metrics).
- `text-wrap: balance` on H1/H2, `pretty` on paragraphs.
- Max two weights of any family per view.

### 5.3 Layout, grid, spacing

- `--pad: clamp(16px, 2.4vw, 40px)` — one gutter everywhere.
- Section padding: `clamp(88px, 11vw, 168px)` vertical (slightly tighter than the reference because WU has more content: metrics, forms, filters).
- 12-column mental grid; content sections use 2- or 3-column compositions (`7fr/5fr`, `1fr/1.2fr`, `1.4fr/1fr/1fr/1fr`).
- Hairlines: 1px only, `--line` / `--line-l`. Primary borders 1.5px.
- Radius: **pills** for buttons/chips (40–60px); **12px** for browser frames and screenshot cards only; **8px** for metric chips. Content images stay square — the only rounded things are "windows" and controls, which reinforces the build metaphor.
- Shadows: only on browser frames and floating previews: `0 40px 80px -40px rgba(15,16,19,.55)`; plus `0 0 0 1px var(--line)` for definition on light.
- Max content width: none (full-bleed is part of the language), but text measures are capped (520–560px).
- Vertical rhythm: 8px base; section heads get 48–64px below.

### 5.4 Texture & motifs

1. **Grain** — fixed SVG noise overlay, opacity **.05** (lighter than the reference so screenshots stay crisp), `steps(6)` 1s animation.
2. **Blueprint grid** — 1px lines every 64px at `rgba(250,249,244,.045)` on dark and `rgba(15,16,19,.035)` on light; used in The belief, The route and the footer only. Never behind screenshots.
3. **Browser frame** — the signature object. Spec:
   - Header 34–38px, background `--ink-2` (on dark) or `--chalk` (on light), 1px border.
   - Three 8px dots (or a single monogram dot — avoid literal macOS traffic lights if you want to be less generic; a small WU mark + URL pill is more ownable).
   - URL pill: mono 10–11px, real domain, `--smoke` text, 1px border, 20px radius.
   - Body: screenshot, `object-fit: cover`, aspect 16/10 (desktop) or 4/5 (mobile capture).
   - 12px radius, 1px border, shadow. Hover: screenshot auto-scrolls.
4. **Staircase** — 5–7 step silhouette used as the footer divider, the page-transition wipe and the loader exit. Steps rise left→right. Implemented as an SVG path or `clip-path: polygon(...)`.
5. **Metric chip** — small pill, mono 11px, `--lime` background with ink text on dark, or `--ink` background with lime text; always paired with a label ("+38% checkout completion").
6. **Redline callouts** — small numbered circles + 1px leader lines over a screenshot in case studies (design-review language). Use sparingly, 2–4 per case.

### 5.5 Imagery system

Since there is no video, imagery is the product. Rules:

| Asset | Spec | Use |
|---|---|---|
| Desktop full-page capture | 1440×900 viewport, DPR 2, full page | Hero (tall pan), case hero, index preview |
| Mobile full-page capture | 390×844, DPR 3 | Case gallery, device mockups |
| Viewport crop | 1440×900 at top, and at 2–3 scroll depths | Reel cards, wall tiles |
| Detail crops | 4:3 or 1:1, 2× | Wall, service thumbnails, "craft" proof |
| Before / after pair | Identical viewport, crop and device; labels + dates | The fix, case studies |
| Device mockup | Laptop + phone, consistent angle/background | Ecommerce cases |
| Logo files | SVG preferred, mono version | Trust strip, case meta |
| Metric snapshots | Lighthouse / analytics panels, cropped cleanly | Case proof |

**Framing rules**

- Screenshots always sit in the browser frame, never raw on the page (except full-bleed hero pan).
- Consistent background behind frames: `--sand` on light, `--ink-2` on dark.
- Never upscale a screenshot; capture at 2× and downscale.
- Hide cookie banners, chat widgets and sticky headers before capture.
- Freeze carousels/animations on the first frame; load lazy images by scrolling the page first.
- Crop out browser chrome you didn't design; the HTML frame provides it.

**Device/browser framing is also a differentiation lever:** a consistent frame across every piece of work makes a set of unrelated sites look like one studio's portfolio.

### 5.6 Motion system

Same engine and philosophy as the reference, tuned calmer and cheaper to run.

**Easing & duration**

| Token | Value | Use |
|---|---|---|
| `--ease` | `cubic-bezier(.7,0,.2,1)` | General CSS transitions |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | Hover fills, underlines, lens, accordion |
| GSAP `expo.out` | — | Reveals, parallax settle |
| GSAP `expo.inOut` | — | Loader exit, staircase wipe |
| GSAP `power3` | — | Cursor/preview follow (`quickTo`) |
| GSAP `back.out(2)` | — | Route stations entering |
| GSAP `elastic.out(1,.5)` | — | Active station pop |

Micro .25–.5s · reveals .8–1s · transitions 1–1.2s · pinned scrub .6–1 · loader 2.2s total · staggers .04 (rows), .07 (lines/stations), .1 (manifesto words).

**Motion inventory (max one of each)**

| Moment | Interaction | Mobile |
|---|---|---|
| Loader | Monogram assembles; counter 0→100 (2.2s); staircase collapse | Same, shorter |
| Page transition | Staircase panel rises in indigo (.9s), exits (1s) | Same, or instant on save-data |
| Headline reveals | Masked lines rise from 110%, 1s, stagger .07 | Same |
| Manifesto | Words opacity .12→1 on scrub | Same (or static) |
| Hero pan | Screenshot translateY loop, 18s + 2s holds; progress bar mirrors it | Static top crop |
| Reel | Pin + horizontal scrub; image parallax inside frame; hover auto-scroll | Vertical stack, no pin |
| Index | Row hover: indigo fill up, arrow −45°, floating frame preview | No preview; tap to open |
| The fix | Cursor lens reveals "after" over halftone "before"; rules auto-advance 4.2s | Drag slider, no auto-advance |
| Route | Stations float, drag, glow lime; accordion `0fr→1fr` | Vertical route, tap to open |
| Marquee | Base 1.2px/frame + 0.25× scroll velocity, direction flips | Same, slower |
| Wall | Infinite wrap, drift, drag with inertia, skew; title difference-blend | Drag only, no auto-drift |
| Cursor | 10px lime dot → 88px indigo label ("Visit / Open / Drag / Fix") | Hidden |
| Grain | 6-step jitter, 1s | Static or off |

**Rules**

- Every loop checks an `IntersectionObserver` flag and skips work off-screen.
- `prefers-reduced-motion`: kill parallax, pin, marquee, auto-advance, loader animation; keep hover states.
- Max one pinned section and one canvas/WebGL effect on the page.
- Nothing should delay LCP: the hero screenshot is the LCP element and must be preloaded.

### 5.7 Component inventory

Nav · mobile menu overlay · pill CTA · eyebrow label · section head (eyebrow + H2 + intro) · split headline · browser frame · screenshot pan · metric chip · project row · filter chips · floating preview · before/after lens · slider handle · route map + station · accordion · service thumbnails · process step · testimonial card · logo strip · marquee · wall tile · detail crop · staircase divider · brief form (fields, chip group, budget/timeline selects, status) · footer grid · clock · custom cursor · loader · wipe · grain · skip link · 404 block.

---

## 6. Page architecture

### 6.1 Sitemap & navigation

```
/                     Home
/work                 The index (all builds, filters)
/work/[slug]          Case study (build log)
/services             The route (6 services + packages)
/process              How a build runs
/studio               About / the team / the belief
/start                Request a quote (multi-step brief)
/brief/[id]           Shareable read-only brief (link + PDF, noindex)
/teardown             Free teardown landing page (lead magnet)
/privacy              Privacy & cookies
/404
/api/brief            POST — validate, store, email, return share link + PDF
```

**Primary nav:** Work · Services · Process · Studio · Contact + **"Request a quote"** pill.
**Utility:** "● OPEN FOR BUILDS" indicator (lime dot, subtle pulse) on the right; clock on desktop only.
**Mobile:** logo + "Menu"; full-screen ink overlay with display links + CTA; optional sticky bottom "Request a quote" pill after 40% scroll.

### 6.2 Home page — section by section

#### 1. Hero (ink, 100svh) — DECIDED

**Purpose:** say the promise, say what you do, prove it with a real build, and give two clear actions.

**The line (locked, your words):** **"With Us is With You, every step of the way."** — WU = With Us, rooted in Emmanuel ("God with us"). The hero states the promise once; the Emmanuel root is unpacked in the manifesto and Studio page. Never a religious visual.

**Layout**

```
┌──────────────────────────────────────────────────────────────┐
│ WU STUDIOS        WORK SERVICES PROCESS STUDIO   ● OPEN [CTA]│
│                                                              │
│  WITH US                               ┌──────────────────┐   │
│  IS WITH YOU.                          │  browser frame   │   │
│  ~every step of the way.~              │  live site       │   │
│                                        │  auto-scrolling  │   │
│  Websites, stores and digital founda-  │                  │   │
│  tions for startups, ecommerce sellers └──────────────────┘   │
│  and small brands — from first idea                          │
│  to long after launch.                                       │
│                                                              │
│  [Request a quote]  [See the work]     [Visit live site →]    │
│  ● NOW LIVE  CLIENT / PROJECT →        ─────────────────────  │
│  ● IDEATE · BUILD & MANAGE · MARKET · …     STUDIO 14:22     │
└──────────────────────────────────────────────────────────────┘
```

**Content**

- H1 lockup (three lines — breaks are fixed, never left to the browser):
  1. `WITH US` — Anton, chalk, `clamp(44px, 7.6vw, 140px)`
  2. `IS WITH YOU.` — Anton, chalk, same size
  3. `every step of the way.` — Barlow Condensed 800 Italic, **lime**, `clamp(26px, 4.2vw, 76px)`, lowercase
  - Accessible name: `"With Us is With You, every step of the way."` (one `<h1>`, spans inside; no `aria-label` needed if the DOM order reads the sentence).
- Subline: "Websites, stores and digital foundations for startups, ecommerce sellers and small brands — **from first idea to long after launch.**" (max 520px, lead size)
- CTAs: **Get a free teardown** (primary, opens `/teardown`) · **Request a quote** (outline, opens the brief).
- Credit block (bottom-left): `● NOW LIVE` → client (lime mono) → project title (display) → thin progress bar tracking the screenshot pan.
- Bottom-right: "Visit live site →" pill (replaces the sound toggle).
- Ticker: the offer, not clients — `Ideation & consultation · Web building & management · Digital marketing & growth · Store builds · Landing pages · Email flows · SEO · Analytics`.
- Micro-line under the CTAs (mono 11px, `--ash`): "Ideate · Build & manage · Market — three ways we work with you." This keeps the packages visible under the promise.

**Why this ordering works:** promise (lines 1–2) → extent (line 3, "every step of the way") → what we do (subline) → proof (frame) → action (CTAs) → how we work (ticker/micro-line). The line is warm and universal; the Emmanuel meaning is available for those who dig one section deeper.

**Copy guardrails**

- Keep the line intact: "With Us is With You, every step of the way." Don't shorten it to "With Us" alone or swap God-language into the hero — the Emmanuel root lives in the manifesto and Studio page.
- "every step of the way." is always lowercase, italic, lime, on its own line. Never uppercase it; never split it across lines on desktop.
- Sentence case in body copy: "With Us is With You, every step of the way."
- On other bone/ink sections the full line is not repeated; the footer and emails echo only "Every step of the way."

**Motion:** hero copy reveals on load (masked lines, 1s, stagger .07; line 3 lands last with a .15s delay and a slight italic slant-in); screenshot pans 18s with 2s holds; progress bar syncs; page scroll parallaxes the frame `yPercent 12, scale 1.04` and fades the copy slightly. Ticker 40s linear. Clock every 15s.

**Assets:** flagship live site = **Lovenvows** (`lovenvows.com`), captured tall (desktop), plus its logo. Optional: rotate the hero frame between the three supplied works (Lovenvows → Lamide Johnson → NF Aware Nigeria) on each visit or per week; for v1 fix it to Lovenvows so the LCP is deterministic.

**Mobile:** lockup `clamp(40px, 12vw, 64px)` for lines 1–2 and `clamp(22px, 6.4vw, 34px)` for line 3 + subline + primary CTA above a 4:5 framed screenshot; secondary CTA and "Free teardown" link below; credit block above the ticker; no pan (static crop) on save-data. Line 3 stays italic lime and on its own line.

---

#### 2. Trust strip (bone, ~96px)

Client logos at launch: **Lovenvows · Lamide Johnson · NF Aware Nigeria** (three supplied works), greyscale at 60% opacity, 24–28px tall, evenly spaced, with a mono label "TRUSTED BY" at the left. Hover: full opacity. Grows to six as more work is supplied. Mobile: one row of three or a slow marquee.

*Why:* a new studio needs trust within the first two screens; the reference can defer it.

---

#### 3. (01) The belief (bone)

**Layout:** eyebrow row `(01) The belief` / `WITH US IS WITH YOU.`; giant scrubbed statement; then the Emmanuel note, a 3-card trio (Start / Fix / Grow) and two supporting paragraphs with one image.

**Copy (draft — full manifesto in §7.2a):**

> **Most small brands don't have a marketing problem. They have a foundation problem.**
>
> A site that loads slowly. A checkout that asks too much. A brand that looks like everyone else's. No amount of ads fixes that. We build the foundation first — clear positioning, a fast site, a store that sells, and the content to keep it moving.
>
> **WU is short for With Us — rooted in Emmanuel, "God with us".** As He is with us, we are with you: from the first call, through the messy middle, the launch, and every day after. **With Us is With You — every step of the way.**

Trio cards (the Start · Fix · Grow spine):

| | |
|---|---|
| **START** | "Not live yet? We'll take you from idea to a site you're proud to send." |
| **FIX** | "Live but leaking? We find what's costing you customers and repair it." |
| **GROW** | "Working, but flat? We add search, content and conversion work that compounds." |

**Motion:** statement scrubs word-by-word (opacity .12→1); cards fade up with stagger .08; image parallax ±7%.

**Layout detail:** 7fr/5fr split below the statement — left: a browser-framed screenshot of **Lovenvows** with an auto-pan (before/after toggle reserved for when a redesign pair exists), right: copy + trio stacked.

---

#### 4. (02) Selected builds (ink, pinned)

**Layout:** pinned section, horizontal scrub. **3 cards at launch** (all three supplied works), designed to hold up to 5 when more are supplied. Section head counter: `01 / 03` → `05`. Each card:

```
┌──────────────────────────────────────────────┐
│  (02) Selected builds              01 / 03   │
│  ─────────────────────────────────────────   │
│                                              │
│        ┌────────────────────────────┐        │
│        │  browser frame             │        │
│        │  screenshot (auto-scroll   │        │
│        │  on hover)                 │        │
│        └────────────────────────────┘        │
│                                              │
│  01   LOVENVOWS              [ ● LIVE ]      │
│       Wedding platform       NEXT.JS / 2026  │
└──────────────────────────────────────────────┘
```

**Card register at launch (see §8.5):**

| # | Title | Client / domain | Type line | Chip |
|---|---|---|---|---|
| 01 | **LOVENVOWS** | Lovenvows · `lovenvows.com` | Platform launch — "The digital home for modern African weddings" | `● LIVE` (swap to metric when provided) |
| 02 | **LAMIDE JOHNSON** | Olamide Johnson · `lamidejohnson.com` | Personal brand — Co-Founder · Startup Ecosystem Builder · Venture Partner · Mentor | `● LIVE` |
| 03 | **NF AWARE NIGERIA** | NF Aware Nigeria · `nfaware.vercel.app` | Nonprofit awareness — understanding neurofibromatosis together | `● LIVE` (confirm public domain) |

- Frame ~72vw wide (desktop), centered, with the numeral behind/left.
- Title: project name (display); type line (mono); chip; year (confirm per project). Client in lime mono.
- **Never invent a metric.** Use the `● LIVE` chip until real outcomes exist; put real numbers in when you supply them.
- Hover: screenshot scrolls top→bottom over 6s, frame lifts 4px.

**Motion:** pin + scrub; frame parallax `xPercent −4 → 4`; title rises when card enters; progress bar gold→lime at top; counter updates.

**Mobile:** vertical stack of 80svh cards, static screenshots, no pin.

**Assets:** 3 flagship builds (one tall screenshot each) + room for 2 more.

---

#### 5. The index (bone)

**Layout:** H2 "THE INDEX" + intro + filter chips + table.

- **Filter chips at launch:** `All` · `Platforms` · `Personal brands` · `Nonprofits`. Grow to `Redesigns` · `Stores` · `SEO` · `Content` as the work grows.
- Columns: `No. · Client · Build · Type · Result · →` (desktop); on hover, an indigo panel sweeps up, text flips to chalk, arrow rotates −45°, and a browser-framed preview follows the cursor (clip-path reveal, ±10° velocity rotation).

**Rows at launch (3):**

| No. | Client | Build | Type | Result |
|---|---|---|---|---|
| 01 | Lovenvows | *The Digital Home for Modern African Weddings* — platform, vendor marketplace, Asoebi payments, guest management | Platform | `LIVE` |
| 02 | Olamide Johnson | *Helping founders build, ventures scale, and ecosystems grow* — personal brand, work, writing, books | Personal brand | `LIVE` |
| 03 | NF Aware Nigeria | *Understanding NF Together* — facts, real voices, medical insights, get involved | Nonprofit | `LIVE` |

Result column shows a short metric when supplied, otherwise the "Live" badge. Rows grow to 10–15; "FULL ARCHIVE →" pill appears once there are more than the home limit.

**Mobile:** no preview; rows stack to `No. / Client / Build / Type`; filters scroll horizontally.

---

#### 6. (03) The fix (indigo) — signature section

**Purpose:** the sales argument. Show that you find and repair what's broken.

**Layout:** two columns `1fr / 1.15fr`, min-height 100svh.

- Left: eyebrow `(03) The fix`; H2 "LOOK CLOSER AT THE FIX." with italic lime "the fix."; four rules:
  - `01 SPEED` — "Loads before they leave." (before 4.8s → after 1.1s)
  - `02 CLARITY` — "One message, one action, above the fold."
  - `03 CONVERSION` — "A checkout that doesn't ask twice."
  - `04 SEARCH` — "Found for what people actually type."
- Right: the lens stage. A halftone/desaturated "before" screenshot; the cursor is a circular lens revealing the colour "after", with a lime ring and a slight wobble. Caption: "Move to look through the fix — or drag on mobile."

**Interaction spec**

- Desktop: lens follows pointer with lerp .1; radius 120–150px; idle drift in a slow figure-eight; auto-advance rules every 4.2s until the user interacts; clicking the stage opens the case.
- Mobile/touch: a draggable vertical divider (before left / after right) with a 44px handle; no auto-advance.
- Reduced motion: static after image with a "before/after" toggle.

**Implementation options**

| Option | Cost | Quality | Recommendation |
|---|---|---|---|
| CSS/SVG mask + halftone CSS pattern | Low | Very good | **v1** |
| Canvas 2D halftone | Medium | Good | v1.5 |
| WebGL shader (reference approach) | High | Best | v2 if time allows |

Start with a CSS radial mask over the "after" layer, a `radial-gradient` dot pattern on the "before" layer, and a ring drawn with `box-shadow`. It runs at 60fps, works on mid-range phones, and is ~80% of the wow.

**Assets:** before/after pairs, same crop/device. **Reality check for launch:** none of the three supplied works has a confirmed before shot yet. v1 options, in order of honesty: (a) use a "simulated-before" only if clearly labelled as illustrative, never presented as a real client's old site; (b) build the lens around 4 universal fix rules using real crops from the supplied work as the "after" and a generic wireframe/muted crop as the "before"; (c) collect real before shots from clients or the Wayback Machine before launch. Never fake a client's before.

---

#### 7. (04) The route (ink)

**Purpose:** services, explained as a journey the client is already on.

**Layout:** head `(04) The route` + "THREE PACKAGES. SIX STATIONS. ONE JOURNEY." + intro "Start anywhere — most clients begin with Ideation, build with Web & Management, then stay for Digital Marketing & Growth." Body: sticky route map left (`minmax(280px,.8fr)`), accordion right (`1.2fr`).

**Route map:** a single SVG path (gentle S-curve) across a 300×460 canvas with 6 numbered station nodes and labels, grouped visually into the **3 packages** by three soft bracket arcs (01–02, 03–04, 05–06). Nodes float gently (sin/cos, ±1.4%), are draggable within bounds, and the active node glows lime with a double halo. A faint blueprint grid sits behind.

**Stations, services & packages**

| # | Station | Service | Package | One-liner |
|---|---|---|---|---|
| 01 | START | Strategy & positioning | Ideation & Consultation | "Who you're for, what you sell, why anyone should care — before a pixel." |
| 02 | DEFINE | Brand & identity | Ideation & Consultation | "Logo, type, colour and the rules that keep it consistent everywhere." |
| 03 | BUILD | Website design & build | Web Building & Management | "Fast, responsive sites designed around one job: turning a visitor into an enquiry." |
| 04 | SELL | Ecommerce | Web Building & Management | "Shopify/Woo/Next.js commerce builds, migrations, product pages and checkouts that don't lose the sale." |
| 05 | TELL | Content & social | Digital Marketing & Growth | "Copy, photography direction, social templates and email flows that keep it moving." |
| 06 | GROW | SEO & growth | Digital Marketing & Growth | "Technical SEO, speed, analytics and conversion testing — the work that compounds." |

**Accordion:** number (mono), name (display), station tag (mono lime), package tag (mono, `--ash`), opening via `grid-template-rows: 0fr→1fr` (.7s); body has description + 2–3 case thumbnails (browser-framed, greyscale→colour on hover) + "See builds →". Under the map, three package chips jump to `/services#ideation`, `#web`, `#marketing`.

**Motion:** stations enter with `back.out(2)` stagger .07; auto-advance every 3.6s until interaction; hover/click selects; active station gets `elastic.out` pop.

**Mobile:** route becomes a vertical line with 6 nodes; accordion below; no floating/dragging.

---

#### 8. How a build runs (ink-2, slim band)

Five steps in a horizontal stepper with a hairline connector:

`01 Review` → `02 Blueprint` → `03 Build` → `04 Launch` → `05 Grow`

Each step: mono number, display title, 1–2 line description, and a timing hint ("Week 1", "Weeks 2–4", "Launch week", "Ongoing"). On scroll, the connector line draws left→right; steps fade in sequence.

Copy:

1. **Review** — "A call and a look under the hood: goals, audience, analytics, what's broken, what's worth keeping."
2. **Blueprint** — "Scope, sitemap, wireframes and a fixed quote. You know exactly what you're getting and when."
3. **Build** — "Design and development in weekly drops. You review in the browser, not a PDF."
4. **Launch** — "QA across devices, SEO basics, analytics, redirects, and a handover you can actually use."
5. **Grow** — "Optional retainer: content, CRO, SEO and support. We keep the site earning after launch."

---

#### 9. (05) In good company (bone)

**Layout:** eyebrow `(05) In good company` / `SINCE 2023` (confirm founding year); velocity marquee of client names — at launch: **Lovenvows · Lamide Johnson · NF Aware Nigeria** — alternating solid ink / outlined, separated by a small staircase glyph; below, a testimonial band: 3 quotes in a 3-column grid (use the real quotes on the supplied sites where permission allows: Lovenvows' "Amaka & David" testimonial, NF Aware's "Amina B." voice, and a Lamide Johnson line), each with quote (display, 24–36px), name, business, and a lime chip (metric when supplied).

**Motion:** marquee speed reacts to scroll velocity and flips direction; testimonial cards fade up with stagger.

**Mobile:** marquee slower; testimonials stack.

---

#### 10. (06) The wall (ink)

**Layout:** 100svh, draggable infinite field of ~30 tiles: browser-framed screenshots and detail crops (buttons, product cards, navs, type). Title centered, `mix-blend-mode: difference`, "PROOF IS IN THE BUILD." with eyebrow "(06) The wall — drag to explore". Cursor label "Drag".

**Motion:** drift (−0.3, −0.15) px/frame; drag adds velocity with damping; tiles skew ±8° while moving; hover lifts and colourises; click opens the case only if not dragged.

**Mobile:** drag only; 4-column layout; no drift.

---

#### 11. Footer (ink, staircase divider)

- Divider: bone strip with an ink **staircase** silhouette (5–7 steps), `clamp(50px, 8vw, 130px)` tall.
- Top grid `1.1fr / 1fr`: left "LET'S BUILD." (display, italic lime "build.") + "Tell us where you are — ideating, building or marketing. Every step of the way."; right the brief form.
- **Brief form (compact, 1 step):** project-type chips (New website · Redesign · Online store · SEO · Content · Retainer), Package chips (Ideation & Consultation · Web Building & Management · Digital Marketing & Growth · Not sure), Name, Email, Business, Current site (optional), Budget range (chips or select: <5k · 5–10k · 10–25k · 25k+ · Not sure), Timeline (ASAP · 1–3 months · 3–6 months · Just exploring), Message. Primary "Send the brief →" (chalk pill, hover lime), secondary text link "Or book a 20-minute teardown →". Honeypot + inline validation + status line. On submit it creates a brief record and the success state shows **Copy share link** + **Download PDF** (§6.11). Link "Prefer the full brief? Open the 4-step version →" to `/start`.
- Link grid: Menu (Work, Services, Process, Studio, Start) · Follow (Instagram, LinkedIn, Behance) · Based in (city, "Working worldwide") · Studio time (live clock, display 40px).
- Giant masked **WU STUDIOS** wordmark, base row: "© 2026 The WU Studios. With Us is With You — every step of the way." / "IDEATE → BUILD & MANAGE → MARKET".

---

### 6.3 Work index (`/work`)

- Page head: H1 "THE INDEX" (`clamp(64px, 14vw, 280px)`), intro, filters, view toggle (list/grid).
- List view: same table as home, all projects, more columns (Year, Result).
- Grid view: 3-up browser-framed cards, 4:5 or 4:3, grayscale→colour hover, title + client + type + metric.
- Filter chips: launch set `All / Platforms / Personal brands / Nonprofits`; grow with `Stores / Redesigns / SEO / Content`. Counts in superscript; URL state (`?type=platforms`) so filters are shareable.
- Empty state, "no builds in this filter yet" with a reset link.
- Also add a `LIVE` filter and sort by newest.

### 6.4 Case study template (`/work/[slug]`)

**The build log.** Structure:

1. **Hero** — full-bleed framed screenshot (or auto-pan), client chip, H1 project name, one-line outcome, "Visit live site →" + "Next build".
2. **Meta row** — Client · Sector · Services · Year · Live (4–5 columns, hairline separated).
3. **The brief** — display-size intro (2–3 lines) + 2 paragraphs: the situation, the constraint.
4. **What we changed** — 3–4 blocks, each with a mono number, a short heading, a paragraph, and a screenshot/detail crop with optional redline callouts.
5. **Before / after** — full-width slider (same viewport/crop), labelled with dates; caption explaining what changed. *If no before shot exists (true for the first 3 works at launch), replace this block with "What we built" — two large side-by-side crops of key screens with notes.*
6. **The result** — 2–4 metric cards (big number + label + context), plus a short paragraph. Never invent numbers; if unavailable, use qualitative outcomes ("launched in 4 weeks", "now ranks for X").
7. **Testimonial** — one quote, name, business.
8. **Gallery** — 3–6 screens (desktop/mobile/detail) in a 12-col mosaic.
9. **Next build** — full-width link with image, title and "Next →".
10. **CTA band** — "Want a build like this?" + Request a quote.

**Video-ready:** add an optional `film` field; if present, render a player block between "What we changed" and "The result". No layout change needed.

### 6.5 Services (`/services`)

- H1 "THE ROUTE", intro, the 6 services as full sections (not just accordions), **grouped under the three packages**: `#ideation` (Ideation & Consultation: Strategy & positioning, Brand & identity), `#web` (Web Building & Management: Website design & build, Ecommerce, plus a Management sub-block: hosting, updates, backups, monitoring, edits, support), `#marketing` (Digital Marketing & Growth: Content & social, SEO & growth). Each service: number, name, description, deliverables list, "good for" line, 2–3 case links, typical timeline and a **Request a quote** link. Each package shows its starting price and what it covers.
- Then **packages**: the same three cards (Ideation & Consultation · Web Building & Management · Digital Marketing & Growth) with includes, typical timeline (Ideation 1–3 weeks · Web build 3–8 weeks + monthly management · Marketing monthly, 3-month minimum) and a **Request a quote** CTA that opens `/start?package=ideation|web|marketing` with the package preselected.
- Directly under the package cards: a shared **"What affects your quote"** block — scope, number of pages/products, integrations (payments, CRM, email), content readiness (do you have copy/images?), and timeline. This is the honest answer to "how much?" without publishing a number.
- FAQ: "Do you work with pre-revenue startups?", "Can you fix my existing site instead of rebuilding?", "Do you use templates?", "What do you need from me?", "How long does a build take?", "How do payment terms work?" (answer: 50% to book, 50% at launch for fixed projects — confirm before publishing), "What's included in Digital Marketing & Growth?" (answer: the core five — SEO, content, email, social, ads — plus CRO and analytics; full menu in §2.4), "Can I share the brief with a partner or investor?" (answer: yes — every brief has a share link and PDF, §6.11).
- Schema: `Service` + `FAQPage`.

### 6.6 Process (`/process`)

- H1 "HOW A BUILD RUNS", the 5 steps expanded, what you get at each stage, what we need from you, communication cadence (weekly drops, one Slack/WhatsApp thread, one call per week), and a "what could go wrong / how we handle it" honesty block (scope changes, late content, feedback rounds).
- This page closes deals for first-time buyers. Keep it plain and specific.

### 6.7 Studio (`/studio`)

- H1 "WITH US IS WITH YOU.", the belief expanded — including the Emmanuel story in full (why "WU" = With Us, and how "With Us is With You, every step of the way." follows from it), how the studio works (small team, senior only, no handoffs), what "with you" means in practice (weekly drops, one thread, we stay after launch), tools/stack (a quiet credibility strip: Next.js, Shopify, WooCommerce, Figma, GA4, Search Console, Vercel), a founder note with photo, and 3 principles ("we explain, we don't lecture"; "we ship in weeks, not quarters"; "we measure what we ship").
- Optional: "Currently" list (what you're building/reading/learning) — human, cheap to maintain.

### 6.8 Start — request a quote (`/start`)

- H1 "LET'S BUILD.", 3-line intro ("Tell us where you are — ideating, building or marketing. We'll read every word and reply within one working day with a fixed quote or a 30-minute call."), then the **multi-step brief form** (§6.11), what happens next (3 steps: reply within 1 working day → 30-min call or fixed quote → blueprint + start date), and an alternative "book a free teardown" CTA.
- Accepts URL params to prefill: `?package=ideation|web|marketing`, `?service=seo`, `?type=redesign`. Preselect the matching chip and show a small "You're asking about: Web Building & Management → change" line.
- After submit: success state shows the **share link** and **Download PDF** buttons, plus "We've also emailed you a copy."
- Add a "not ready?" block linking to the free teardown and to 2 case studies.

### 6.9 Teardown (`/teardown`)

- Lead magnet landing page: "Find what's costing you customers." What you get (up to five fixes, one page, within two working days, no obligation), who it's for, a 3-field form (name, email, URL), 2 sample teardown PDFs as images, and a testimonial.
- This page is also a content engine: each teardown can become a case study or a social post.

### 6.10 Utility

- **404:** "This page didn't load." + "Back to the index" + a small browser frame with a broken-page illustration.
- **Privacy:** plain-language privacy + cookies + analytics disclosure (GDPR/POPIA-aware).
- **Skip link**, focus states, reduced-motion note.

### 6.11 The brief — quote request + shareable link (DECIDED)

The brief is the conversion engine of the whole site: it replaces prices, feeds the quote, and doubles as a document the client can share with a partner, investor or co-founder.

**Form structure (4 short steps, progress "01 / 04" mono, one question group per step, back/next pills)**

| Step | Fields | Why here |
|---|---|---|
| 01 — You | Name*, Email*, Business name, Current website (optional) | Low-friction start |
| 02 — What | Project type chips (New website · Redesign · Online store · SEO · Content · Retainer · Not sure), Package chips (Ideation & Consultation · Web Building & Management · Digital Marketing & Growth · Not sure) | The qualifying question, but as taps |
| 03 — Shape | What are you ideating, building or marketing? (textarea, placeholder prompts), Budget range chips (<5k · 5–10k · 10–25k · 25k+ · Not sure — that's fine), Timeline (ASAP · 1–3 months · 3–6 months · Just exploring), "Anything we should know?" | Enough to quote; budget as a range, never a blocker |
| 04 — Send | Consent checkbox ("OK to email you about this brief"), honeypot, **Send the brief →** | Submit |

\* required. All other fields optional. Rules: one column, large tap targets, inline validation on blur, `autocomplete` attributes, autosave to `localStorage` per step, Enter advances not submits (except step 4).

**What happens on submit**

1. `POST /api/brief` validates (zod), checks the honeypot, rate-limits by IP, stores the brief, generates a short ID (e.g. `wu-7f3k2a`), emails the studio and the client (copy of the brief + link).
2. Response returns `{ id, shareUrl, pdfUrl }`.
3. Success state: "Got it. We'll reply within one working day." + **Copy share link** + **Download PDF** + "We've emailed you a copy." + "Message us on WhatsApp →".
4. The client can reopen/share the brief any time at `/brief/[id]`.

**Shareable brief page (`/brief/[id]`)**

- Server-rendered, read-only, print-friendly; layout is a single sheet on bone with ink text — looks like a professional one-pager, not a form dump.
- Header: WU monogram + "Project brief" + brief ID + date + status chip (`Received` · `Quoted` · `Booked` — set by you in the admin/email workflow).
- Body: the answers grouped as "Who", "What", "Shape", with the free-text shown as prose and chips as pills.
- Actions: **Download PDF** · **Email this brief** · **Start your own brief →** (viral loop for partners).
- Privacy: unguessable ID (nanoid 12+), `noindex`, optional expiry after 90 days, "Request deletion" mailto.
- Access: anyone with the link can read it — say so on the form ("Anyone with the link can view it — don't include anything confidential.").
- PDF: generated server-side from the same layout (Puppeteer/`@react-pdf/renderer`) at A4, WU brand header, brief ID, share URL as text/QR.

**Mini share block (footer form)**

The footer brief is a compact 1-step version (Name, Email, Project type chips, one-line message, Send). On submit it creates the same record and returns the same share link + PDF — so a footer enquiry is still a shareable brief.

**Trimming/editing**

If you want a shorter brief before launch: keep steps 01, 02, 03 and drop budget/timeline to step 02. Never drop the share/PDF output — it is the feature that makes "request a quote" feel like a product, not a black hole.

**Why shareability matters for this audience**

Founders rarely decide alone. A partner, spouse, investor or marketing hire will ask "what did you send them?" A link answers that in one paste and keeps The WU Studios in the room while they decide.

---

## 7. Content & copy bank

### 7.1 Hero headline — DECIDED (your line)

**Locked:** **"With Us is With You, every step of the way."**

| Context | Typeset as | Style |
|---|---|---|
| **Hero H1 (home)** | `WITH US` / `IS WITH YOU.` / *every step of the way.* | Lines 1–2 Anton, chalk on ink; line 3 Barlow Condensed 800 Italic, lime |
| **Studio H1** | `WITH US` / `IS WITH YOU.` / *every step of the way.* | Same lockup on bone — line 3 indigo |
| **Short echo** | `EVERY STEP OF THE WAY.` | Mono eyebrow / footer / email sign-off |
| **Sentence case (body, meta, email)** | "With Us is With You, every step of the way." | Always capital W on "With Us" and "With You" |
| **Social / OG / loader end-card** | `WITH US IS WITH YOU.` *(one line)* or full lockup | Full lockup preferred |
| **Meaning line (manifesto, Studio only)** | "WU is short for With Us — rooted in Emmanuel, 'God with us'." | Body copy, never the hero |

**Why it works:** it carries the faith root (With Us ← Emmanuel) without needing religious vocabulary on the surface, and it makes the client the subject of the promise: *we are with you, all day, every day of the build.* The Emmanuel explanation is one scroll away, in §7.2a.

**Rules:** never paraphrase the hero line in a headline (no "God is with us" variants on the home page); keep "every step of the way" lowercase italic; never let the browser choose the line breaks.

### 7.2 Section intros

- **Belief:** "Most small brands don't have a marketing problem. They have a foundation problem."
- **Builds:** "Three builds from the first chapter. Every one is live — click through and judge for yourself." (adjust the number as work grows)
- **Index:** "Every build we've shipped. Filter by what you need, not by what we like making."
- **Fix:** "Most sites lose customers in four places. Move the lens and see what we changed."
- **Route:** "Three packages, six stations, one journey. Start anywhere — most clients begin with Ideation, build with Web & Management, then stay for Digital Marketing & Growth."
- **Process:** "No mystery. Here's exactly how a build runs, week by week."
- **Company:** "Small brands, big opinions. Here's what it's like to build with us."
- **Wall:** "Every screen we've shipped. Drag to explore."
- **Footer:** "Tell us where you are — ideating, building or marketing. Every step of the way."

### 7.2a Manifesto copy (The belief, expanded — the one place the name is explained in full)

> **WU is short for With Us.**
>
> It comes from Emmanuel — *God with us.* Not a slogan on a wall: a way of working. He didn't leave us to figure it out alone, and we won't leave you alone in yours.
>
> Most small brands don't have a marketing problem. They have a foundation problem. A site that loads slowly. A checkout that asks too much. A brand that looks like everyone else's. No amount of ads fixes that.
>
> So we start with the foundation — clear positioning, a fast site, a store that sells, content that keeps moving — and we stay through the messy middle, the launch, and the months after.
>
> **With Us is with you. Every step of the way.**

**Note:** the hero line is stated in full in the hero and again here as the manifesto's closing line; elsewhere on the page only the short echo "Every step of the way." appears (footer, email). On the Studio page it may be typeset large once as the closing statement, with the Emmanuel story in the body.

### 7.3 Service descriptions

Use the six one-liners from §6.2 (Route), expanded to 40–60 words each on `/services`, always with deliverables and a "good for" line. Starting prices sit on the package, not the service; every package ends in **Request a quote**.

### 7.4 CTA labels

`Request a quote` · `Start a build` · `See the work` · `Get a free teardown` · `Visit live site` · `See builds` · `Send the brief` · `Message us on WhatsApp` · `Read the build log` · `Copy share link` · `Download PDF` · `Share this brief`

**Usage:** primary hero CTA, nav pill and most closing CTAs = **Get a free teardown** (the nav pill says "Free teardown"). **Request a quote** is the secondary CTA, and the primary one on `/services` packages and `/start`. "Send the brief" is the submit label inside the form. "Start a build" may be used as a section heading ("Let's build.") but not as the primary button.

### 7.5 Form microcopy

- Name: "Your name"
- Email: "Email"
- Business: "Business name"
- Current site: "Current website (if you have one)"
- Project type: "What do you need?" chips: `New website` `Redesign` `Online store` `SEO` `Content` `Retainer` `Not sure yet`
- Package: "Any package in mind?" chips: `Ideation & Consultation` `Web Building & Management` `Digital Marketing & Growth` `Not sure yet`
- Message: "What are you ideating, building or marketing?" placeholder: "e.g. Our store gets traffic but checkout is leaking. We'd like it fixed before Black Friday."
- Budget: "Rough budget" with "Not sure yet — that's fine"
- Timeline: "When do you want to be live?"
- Submit: "Send the brief →"
- Step labels: `01 / 04 You` · `02 / 04 What` · `03 / 04 Shape` · `04 / 04 Send`
- Sharing consent line: "Anyone with the link can view this brief — don't include anything confidential."
- Success: "Got it. We'll reply within one working day." + "Share this brief" + "Download PDF" + "We've emailed you a copy."
- Error: "That didn't send. Try again, or email hello@[domain]."
- Brief page status chips: `Received` · `Quoted` · `Booked`

### 7.6 Meta templates

- Home: `The WU Studios — Websites, stores and digital foundations for small brands. With Us is With You, every step of the way.`
- Home description: `The WU Studios (With Us) ideates, builds, manages and markets websites, stores and content for startups, ecommerce sellers and small brands. Ideation & consultation, web building & management, digital marketing & growth — request a quote.`
- Work: `The Index — Selected builds by The WU Studios`
- Case: `[Project] — [type] for [Client] | The WU Studios`
- Services: `Services — Ideation & consultation, web building & management, digital marketing & growth | The WU Studios`
- Process: `How a build runs — our 5-step process | The WU Studios`
- Studio: `Studio — The WU Studios (With Us Studios)`
- Start: `Request a quote — tell us what you're building | The WU Studios`
- Teardown: `Free website teardown | The WU Studios`

### 7.7 Boilerplate & bios

Use §3.5. Founder bio (100 words) to be written from your details; keep it first-person, specific, no "passionate". Include one honest sentence about the Emmanuel root if comfortable — the Studio page is the right place for it.

### 7.8 Email & brief copy

- **Auto-reply subject:** "We've got your brief — The WU Studios"
- **Auto-reply body:** "Thanks [Name]. Your brief is saved and we'll reply within one working day with a fixed quote or a few questions. Keep it or share it here: [share link] · PDF: [pdf link]. — The WU Studios. With Us is With You, every step of the way."
- **Internal notification subject:** "New brief [brief-id] — [project type] — [business]"
- **Quote follow-up template (gist):** restate the goal in one line → what's included → what's excluded → timeline → investment range → validity (14 days) → next step (accept or book a call) → share link.

---

## 8. Asset capture & production plan

### 8.1 Per-project capture checklist

| # | Asset | Notes |
|---|---|---|
| 1 | Desktop full-page screenshot (1440×900, DPR 2) | Hide cookie banners, chat, sticky headers; scroll to load lazy images; freeze carousels |
| 2 | Mobile full-page (390×844, DPR 3) | Same rules |
| 3 | Top viewport crop (1440×900) | Reel card / hero |
| 4 | 2–3 scroll-depth crops | Case gallery |
| 5 | 4 detail crops | Type, buttons, product card, nav, checkout |
| 6 | Before shots (if redesign) | Same viewport/crop/device as after; label with date |
| 7 | Metrics | Conversion, enquiries, LCP, Lighthouse, rankings — with baseline |
| 8 | Logo (SVG/mono) | Trust strip, case meta |
| 9 | Live URL | "Visit live site" + schema `url` |
| 10 | Testimonial + permission | Name, role, business, quote, consent |
| 11 | Permission to show work | Written; credit appropriately if built under another employer |

### 8.2 Capture workflow

1. Use a scripted capture (Playwright) so every site is captured identically — same viewport, DPR, wait conditions.
2. Inject CSS before capture: hide cookie banners/chat/sticky headers, disable animations/transitions, force lazy images visible.
3. Capture full page; also capture at 3 scroll depths for crops.
4. Export PNG masters to `raw/`, optimise to AVIF + WebP at 800/1600/2400 widths into `assets/img/work/{slug}/`.
5. Draw the browser frame in HTML at render time — never bake chrome into the screenshot.
6. For before/after, align by section (hero top, product grid, checkout) and crop identically.
7. Record the capture date in the project frontmatter.

**Playwright sketch**

```js
// scripts/capture.mjs
import { chromium } from "playwright";
const sites = [
  { slug: "lovenvows",          url: "https://lovenvows.com",         waitFor: "networkidle" },
  { slug: "lamide-johnson",     url: "https://lamidejohnson.com/",    waitFor: "networkidle" },
  { slug: "nf-aware-nigeria",   url: "https://nfaware.vercel.app/",   waitFor: "networkidle" },
];
const browser = await chromium.launch();
for (const { slug, url, waitFor } of sites) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  await page.goto(url, { waitUntil: waitFor });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: `
    [class*="cookie"], [id*="cookie"], [class*="chat"], [id*="chat"], iframe { display: none !important; }
    * { animation: none !important; transition: none !important; }
  ` });
  await page.evaluate(async () => {
    await new Promise((r) => {
      let y = 0;
      const t = setInterval(() => {
        window.scrollTo(0, y); y += 600;
        if (y > document.body.scrollHeight) { clearInterval(t); window.scrollTo(0, 0); r(); }
      }, 80);
    });
  });
  await page.screenshot({ path: `raw/${slug}-desktop.png`, fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: `raw/${slug}-mobile.png`, fullPage: true });
  await page.close();
}
await browser.close();
```

**Per-site capture notes**

- **Lovenvows:** freeze the template/category carousels on the first frame; hide the Tawk chat bubble; also capture `app.lovenvows.com` sign-up screen only if it's public and permitted; capture the hero, feature grid, vendor banner, categories, "How it works", testimonial.
- **Lamide Johnson:** capture each of the inner pages (`/about`, `/work`, `/writing`, `/books`, `/contact`) at top-viewport as case gallery screens; freeze any writing carousel.
- **NF Aware Nigeria:** freeze the voices carousel; capture hero stat block, facts grid, voices, medical insights, take-action cards; confirm whether the `vercel.app` URL is the intended public home or a custom domain is coming.

### 8.3 Asset rules

- Never upscale; capture 2× and downscale.
- Keep a consistent frame, background and shadow across all work.
- Max hero image ~1600px wide, AVIF first with WebP fallback.
- Alt text describes the client and what's shown ("Lovenvows homepage — 'The Digital Home for Modern African Weddings' feature grid").
- If a client's site is weak in a particular area, crop around what's strong — don't show a bad screen just for completeness.
- If you can't get permission, anonymise (blur name/logo) or show a detail crop only.

### 8.4 Content you need to supply (status: works supplied — metadata pending)

**Supplied (v1.2):** three live works — `lovenvows.com`, `lamidejohnson.com`, `nfaware.vercel.app` (§8.5). These fill the hero, the reel (3 of 5 slots), the index (3 rows), the trust strip (3 of 6 logos), the marquee and the wall.

Still needed:

- [ ] **Per work:** year shipped, your role/services, written permission to show the site + logo, client contact for a testimonial
- [ ] **Per work:** any real outcomes/metrics (traffic, enquiries, signups, Lighthouse, launch time) — otherwise the `● LIVE` chip stays
- [ ] **NF Aware Nigeria:** confirm final public URL (is `nfaware.vercel.app` permanent or is a custom domain coming?)
- [ ] **Lovenvows:** confirm you're happy to show the platform marketing site (and whether the `app.` product can be shown too)
- [ ] **Before screenshots** where a redesign exists (if you don't have them, check the Wayback Machine)
- [ ] **Testimonials:** permission to quote the on-site testimonials (Lovenvows "Amaka & David", NF Aware "Amina B.") or fresh quotes from each client
- [ ] **More works** (optional, for the remaining 2 reel slots and index growth to 10–15)
- [ ] Final brand monogram/logo files (or approval to design one)
- [ ] Service descriptions and what's actually offered today inside each package
- [ ] Confirm the three package names & display treatment (§2.4) — "from" prices plus fixed quotes
- [ ] Founder bio + photo
- [ ] Contact email + socials (domain & email not yet available — placeholders until then; see §9.4)
- [ ] Privacy policy content / analytics choice
- [ ] Founding year for "SINCE 20XX"

### 8.5 Initial work register (3 supplied works)

All three sites were reviewed live on 2026-12-21. They are all built with **Next.js** (observable from `/_next/image` asset URLs) — a useful truth for the "built with us" story and consistent with the studio's stack.

| # | Project | Live URL | Sector | Type (index) | Filter | Reel slot | Index row |
|---|---|---|---|---|---|---|---|
| 01 | **Lovenvows** | https://lovenvows.com (app: https://app.lovenvows.com) | Weddings / SaaS platform | Platform launch | Platforms | 01 — hero flagship | 01 |
| 02 | **Lamide Johnson** | https://lamidejohnson.com/ | Personal brand / startup ecosystem | Personal brand | Personal brands | 02 | 02 |
| 03 | **NF Aware Nigeria** | https://nfaware.vercel.app/ | Health nonprofit / awareness | Nonprofit awareness | Nonprofits | 03 | 03 |

---

#### 01 — Lovenvows

- **What it is:** "The Digital Home for Modern African Weddings." A platform marketing site for a wedding planning product: digital invites/wedsites (Classic, Elegant, Luxe templates), **Asoebi payments**, guest management (RSVP, guest import, email/WhatsApp invites), **Wall of Love**, wishlist & gifting, QR access/check-in, guest photo upload, and a **vendor marketplace** (Event Planner, Photographer, DJ & Entertainment, Rental Service, Hair Stylist, Content Creator, Makeup Artist, Caterer, Fashion Designer, MC & Host). Pages: Home, Vendors, About Us, Blog; app at `app.lovenvows.com`; footer: Lovenvows Ltd, `hello@lovenvows.com`, socials, legal pages.
- **Headline on site:** "Your wedding deserves more than group chats and spreadsheets." / "Built for the grandest celebrations on earth." / "One platform. Every wedding detail."
- **Proof already on site:** testimonial from "Amaka & David — Lovenvows couple"; how-it-works 5 steps (Create an account → Choose a template → Customize → Invite guests → Celebrate & cherish).
- **Case-study angle:** a product with many features made legible on one homepage; trust + warmth for a culturally specific audience; two-sided marketplace (couples + vendors).
- **Assets to capture:** full-page desktop + mobile; hero; feature grid; vendor banner; top categories; how-it-works; testimonial; footer. Detail crops: wedsite template previews, Asoebi payment block, guest-command-centre.
- **Metrics to ask for:** couples signed up, invites/wedsites created, payments processed (if shareable), vendor listings, Lighthouse, launch date, year.
- **Proposed index row:** `01 · Lovenvows · The Digital Home for Modern African Weddings · Platform · LIVE`
- **Open:** year, written permission, whether to show `app.` product screens, logo SVG.

---

#### 02 — Lamide Johnson

- **What it is:** Personal brand site for **Olamide Johnson** — "Co-Founder · Startup Ecosystem Builder · Venture Partner · Mentor". Hero: "Helping founders build, ventures scale, and ecosystems grow." Pages: Home, About, Work, Writing, Books, Contact. Sections: stats bar (**13 years in the ecosystem · 1,200+ founders mentored · 140+ ventures supported · 86+ programmes delivered**), What I Do (01 Venture Building & Co-founding · 02 Ecosystem Development · 03 Startup Advisory & Mentorship · 04 Founder Storytelling & Positioning), Selected Organisations, Writing (Substack, free to read), Books, Contact (`support@lamidejohnson.com`, LinkedIn).
- **Case-study angle:** a personal brand treated as a serious product — clear positioning, credibility in numbers, a writing engine (Substack) and books, one obvious next step (Get in Touch).
- **Assets to capture:** homepage full page; inner pages `/about`, `/work`, `/writing`, `/books`, `/contact` top viewports for the gallery; detail crops of the stats bar and the four "What I Do" cards.
- **Metrics to ask for:** enquiries or subscribers since launch, Lighthouse, launch date, year.
- **Proposed index row:** `02 · Olamide Johnson · Helping founders build, ventures scale, and ecosystems grow · Personal brand · LIVE`
- **Open:** year, written permission, whether the Substack/books links should be mirrored, logo SVG.

---

#### 03 — NF Aware Nigeria

- **What it is:** Nonprofit awareness site for **neurofibromatosis (NF)** in Nigeria. Hero: "Shine a Light on Neurofibromatosis — Understanding NF Together", with the stat block **1:3,000 affected worldwide · 3 known types · 0 known cure**. Sections: Know the Facts (9 fact cards), Real Voices (5 testimonials — Amina B., Chidi O., Dr. Funke A., Halima M., Emeka & Grace N.), Medical Insights (Q&A with Dr. Yetunde Ogun, Dr. Emeka Nwosu, Dr. Amina Yusuf), Take Action (Share, Join the Community, Support Research). Pages: Home, About, Insights, Voices, Contact. Footer: `nfawareng@gmail.com`, Lagos, Nigeria, socials (Instagram, X, LinkedIn).
- **Case-study angle:** sensitive health information designed for clarity and dignity; trust built through real voices and named clinicians; a small site with a clear mission and next actions. Currently on a `vercel.app` subdomain — confirm whether it's the permanent home.
- **Assets to capture:** homepage full page; facts grid; voices (freeze carousel); medical insights; take-action cards; footer. Detail crops: the 1:3,000 stat block, a voice card, a fact card. Inner pages `/about`, `/insights`, `/voices`, `/contact`.
- **Metrics to ask for:** visitors, shares, community sign-ups, Lighthouse, launch date, year.
- **Proposed index row:** `03 · NF Aware Nigeria · Understanding NF Together · Nonprofit · LIVE`
- **Open:** confirm public domain/URL, year, written permission, logo, whether donation is live or a contact CTA.

---

#### 8.5.1 What the register forces elsewhere

| Touchpoint | Change because of the 3 works |
|---|---|
| Hero | Flagship = Lovenvows (fullest visual story); rotate optionally |
| Trust strip | 3 logos at launch (Lovenvows, Lamide Johnson, NF Aware Nigeria), grow to 6 |
| Reel `(02)` | 3 cards at launch, counter `01 / 03`; designed for 5 |
| Index | 3 rows + filters `All / Platforms / Personal brands / Nonprofits`; result column `● LIVE` until metrics arrive |
| Fix section `(03)` | No confirmed before/after pairs yet — use a live site crop as the "after"; the halftone "before" can be a simulated degradation of the same screenshot until real before pairs exist (label honestly; never fake a client's before) |
| Company `(05)` | Marquee names: Lovenvows · Lamide Johnson · NF Aware Nigeria; testimonials: use on-site quotes with permission or hold until quotes arrive |
| Wall `(06)` | ~18–24 tiles drawn from the 3 sites (hero crops, feature blocks, detail crops) rather than ~30 |
| Case studies | Publish `lovenvows`, `lamide-johnson`, `nf-aware-nigeria` first — 3 strong cases is the launch minimum |
| Services pkg mapping | Lovenvows ≈ Web Building & Management (+ Ideation); Lamide Johnson ≈ Ideation + Web Building & Management; NF Aware ≈ Ideation + Web Building & Management (possible Digital Marketing & Growth) |

---

## 9. Technical plan (DECIDED: Next.js)

### 9.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16.5 (App Router, Cache Components) + TypeScript strict** | DECIDED. Server Components by default; `"use client"` only for motion islands. `cacheComponents: true` + `partialPrefetching: true`; route segment config (`runtime`, `dynamic`, `revalidate`) is not allowed in Cache Components — `usePathname()`/`params`/`searchParams` sit inside `<Suspense>` |
| Package manager | **pnpm 12** | `packageManager: pnpm@12.30.1`; lockfile committed |
| Styling | **Tailwind CSS v4 (CSS-first)** + design tokens in `app/globals.css` | Tokens from Appendix A live as `@theme` variables; utilities via `@utility`; `cn()` = clsx + tailwind-merge |
| Fonts | `next/font/local` for self-hosted Anton, Barlow Condensed Italic, Archivo (variable), JetBrains Mono | Self-hosted, zero layout shift, subset; swap to licensed display later via the same API |
| Motion | **GSAP + ScrollTrigger** + **Lenis** | Installed via npm (not CDN), imported only inside client components; loaded after LCP |
| Icons | Inline SVG | No icon font |
| Brief backend | Route Handler `app/api/brief/route.ts` with **zod** validation | Stores brief, sends email |
| Brief storage | **Sanity CMS** — `production` dataset (public content) + private `briefs` dataset (token-only writes/reads) | `lib/brief/store.ts`; brief IDs `wu-<xxx>-<xxxxxx>`; `/brief/[id]` survives deploys |
| Email | **Resend** (`lib/email.ts`, plain-HTML templates) | Studio notification + auto-reply to client with share link + PDF; no-ops when `RESEND_API_KEY` is unset; needs verified domain → see §9.4 |
| PDF | **`@react-pdf/renderer`** (`lib/brief/pdf.tsx`) | A4 brand sheet rendered in `/brief/[id]/pdf` (Node runtime route handler) |
| Rate limiting | **Upstash Ratelimit** when configured, in-memory fallback otherwise (`lib/rate-limit.ts`) | Honeypot + IP hash; protects `/api/brief` and `/api/teardown` |
| Hosting | **Vercel** (first choice for Next.js) — Cloudflare Workers via OpenNext is an alternative | Preview deploy per branch |
| Analytics | **Vercel Analytics + Speed Insights** (`@vercel/analytics`, `@vercel/speed-insights`) | Mounted in the site layout; 404s only in local `next start` without Vercel |
| CMS | **Sanity Studio embedded at `/admin`** (`app/(studio)/layout.tsx`, no globals.css) | Workspaces: **Content** (`/admin/content`, public `production`: `project`, `testimonial`, `siteSettings`) and **Briefs** (`/admin/briefs`, private `briefs`: `brief`, requires Sanity sign-in); typegen → `sanity.types.ts`; `lib/content` falls back to `seed.json` when env is missing; `/api/revalidate` + `revalidateTag("sanity","max")` for webhook revalidation |
| Client state | **zustand** (`lib/store/brief.ts`, `lib/store/ui.ts`) | Brief draft persisted to `sessionStorage` (`wu-brief-draft`, `skipHydration` + rehydrate on mount), shared by the 4-step brief and the compact footer form |

**Architecture rules**

- Render the page shell and all copy as Server Components. Motion components (`Reveal`, `Reel`, `Lens`, `Route`, `Wall`, `Loader`, `Cursor`, `BriefForm`) are small client leaves. This keeps the initial JS payload low and SEO/LCP strong.
- No global smooth-scroll provider wrapping the app. One client `MotionProvider` mounts Lenis and ScrollTrigger once, exposes nothing to server components, and respects `prefers-reduced-motion`.
- Use `next/image` for every screenshot (AVIF/WebP, `sizes`, `priority` on the hero only); Sanity covers are served from `cdn.sanity.io` (`remotePatterns`), local captures live in `public/img/work/{slug}/`.
- `next/link` for navigation; `MotionProvider` (inside `<Suspense>`) resets scroll on route change via `usePathname`; skip with reduced motion.
- Data access is typed: `lib/content/index.ts` queries Sanity (GROQ, `sanityFetch` with tag `sanity`) and falls back to `lib/content/seed.json` when Sanity env is missing, so builds never hard-fail without credentials. `lib/content/types.ts` is the app-facing shape.
- Metadata via the Next Metadata API from §7.6; `app/sitemap.ts` (static routes + case slugs, excludes `/brief/*`), `app/robots.ts` (disallows `/admin`, `/api/`, `/brief/`), static 1200×630 OG JPEGs in `public/og/{default,<slug>}.jpg` rendered by `scripts/og.mjs`, and JSON-LD (`components/seo/JsonLd.tsx`): `Organization` + `WebSite` (layout/home), `Service` + `FAQPage` (`/services`), `CreativeWork` + `BreadcrumbList` (`/work/[slug]`).
- Environment variables live in `.env.local` (ignored) documented by `.env.example`; missing optional keys (Resend, Upstash, read token) degrade gracefully. `lib/site.ts` is the single source for domain/email with placeholder fallbacks.

**Project content model — as built: Sanity `project` document (fallback shape in `lib/content/seed.json`)**

```yaml
title: Lovenvows
slug: lovenvows
client: Lovenvows Ltd
sector: Weddings / SaaS platform
type: Platform          # Launch site | Platform | Personal brand | Nonprofit | Redesign | Store | SEO | Content
filter: platforms       # search filter bucket
year: "2026"            # confirm
liveUrl: https://lovenvows.com
featured: true          # appears in the pinned reel if true (max 5; 3 at launch)
order: 1
services: [Web Building & Management]
tagline / summary / outcome / situation / constraint / result
changes: []             # "What we changed" blocks: { title, copy }
metrics: []             # empty → renders the ● LIVE chip; never invent a figure
cover: { url, alt, width, height }   # Sanity image (cdn.sanity.io), captured by scripts/capture.mjs + upload-captures.mjs
tall:  { url, alt }                  # mobile capture, used in PhoneFrame
before: null            # no before pair yet — TheFix uses a labelled illustrative before
gallery: []             # extra Sanity images; empty → real captures + detail crops
film: null              # reserved for when video exists
testimonial:
  quote: "…"            # rendered only when permission === true
  name: "Amaka & David"
  role: "Lovenvows couple"
  permission: false     # flip to true only when written permission is in hand
```

**Brief data model — as built: Sanity `brief` document in the private `briefs` dataset**

```
brief (Sanity document, private dataset; all fields readOnly in Studio except status)
  _id           "brief.wu-<xxx>-<xxxxxx>"
  briefId       wu-7f3-2k9a1x  (unguessable, validated by regex)
  name, email, business, website
  projectType   New website | Redesign | Online store | SEO | Content | Retainer
  packages      ideation | web | marketing | full | unsure (array; legacy `package` string still read)
  timeline, budget (canonical tier), budgetCurrency (NGN | EUR | USD), goals
  status        received | quoted | booked | archived  (editable workflow field)
  createdAt, userAgent
```

**API surface (v1)**

| Route | Method | Purpose |
|---|---|---|
| `/api/brief` | POST | Validate (zod), honeypot, rate-limit, store in Sanity `briefs`, email both parties, return `{ id, url, pdf }` |
| `/brief/[id]` | GET (page) | Server-rendered read-only brief, `noindex`, `Suspense`-wrapped; share link + PDF |
| `/brief/[id]/pdf` | GET | Generated A4 PDF (`@react-pdf/renderer`) |
| `/api/teardown` | POST | 3-field teardown request (name, email, URL) → validators in `lib/teardown.ts`, honeypot + rate limit + Resend notify/auto-reply |
| `/api/revalidate` | POST | Sanity webhook → `revalidateTag("sanity","max")`, guarded by `SANITY_REVALIDATE_SECRET` |
| `/admin` · `/admin/content` · `/admin/briefs` | GET (Studio) | Embedded Sanity Studio (bare route group, no site chrome); `/admin` redirects to the Content workspace; Briefs workspace lists submissions with status filters and edit-status action |

### 9.2 Repo structure

```
/
├─ docs/                          01-bushkoppies-findings.md · 02-wu-studios-foundation.md
├─ design/style-tile.html
├─ app/
│  ├─ (site)/                     site chrome (fonts, globals, MotionProvider, Nav, Footer, Organization JSON-LD)
│  │  ├─ layout.tsx · page.tsx    home: Hero → TrustStrip → HomeIndex → Belief → SelectedBuilds → TheFix → TheRoute → ProcessBand → Company → TheWall
│  │  ├─ work/page.tsx · work/[slug]/page.tsx (static params for 3 cases)
│  │  ├─ services/page.tsx · process/page.tsx · studio/page.tsx · start/page.tsx · teardown/page.tsx · privacy/page.tsx
│  │  └─ brief/[id]/page.tsx · brief/[id]/pdf/route.ts
│  ├─ (studio)/layout.tsx · (studio)/admin/[[...tool]]/page.tsx   bare /admin Sanity Studio
│  ├─ api/brief/route.ts · api/teardown/route.ts · api/revalidate/route.ts
│  ├─ globals.css (Tailwind v4 @theme tokens + @utility) · global-not-found.tsx · icon.svg
│  ├─ sitemap.ts · robots.ts
│  └─ fonts/                      anton-400 · barlow-condensed-800-italic · archivo-var · jetbrains-mono-var
├─ components/
│  ├─ layout/   Nav, Footer (incl. compact FooterBriefForm), Clock, Grain, PageHero
│  ├─ home/     Hero, HeroIntro, TrustStrip, HomeIndex, Belief, ScrubText, SelectedBuilds, TheFix, TheRoute, ProcessBand, Company, TheWall
│  ├─ work/     WorkExplorer, IndexTable, ProjectVisual (real covers/frames + PreviewMock fallback)
│  ├─ brief/    BriefForm (4-step), FooterBriefForm (1-step), CopyLinkButton
│  ├─ teardown/ TeardownForm
│  ├─ seo/      JsonLd (Organization, WebSite, Service, CreativeWork, BreadcrumbList, FAQPage)
│  ├─ motion/   MotionProvider (Lenis + ScrollTrigger + Suspense RouteScrollReset)
│  └─ ui/       Button, Chip, Eyebrow/SectionHead, Frame, BrandMark, ProjectPreview
├─ lib/
│  ├─ content/  index.ts (Sanity fetch + seed fallback) · types.ts · seed.json
│  ├─ sanity/   client.ts · config.ts · queries.ts (GROQ projections)
│  ├─ brief/    schema.ts (zod + options) · store.ts (Sanity briefs dataset) · pdf.tsx · id.ts
│  ├─ store/    brief.ts · ui.ts (zustand)
│  ├─ site.ts · services.ts · email.ts · teardown.ts · rate-limit.ts · fonts.ts · gsap.ts · utils.ts
├─ sanity/       schemas/{project,testimonial,siteSettings,brief,index}.ts · structure.ts
├─ sanity.config.ts · sanity.cli.ts · sanity.types.ts · schema.json (generated, ignored)
├─ public/
│  ├─ og/{default,lovenvows,lamide-johnson,nf-aware-nigeria}.jpg   1200×630 cards
│  └─ img/work/{slug}/{cover,tall,full}.png                       Playwright captures
├─ scripts/      capture.mjs · upload-captures.mjs · og.mjs · seed.mjs · shots.mjs
└─ next.config.ts · tsconfig.json · package.json · .env.example
```

### 9.3 Build order

1. Tokens + base type + buttons + frame component + `MotionProvider` shell.
2. Static home (all sections, real copy, real screenshots — works supplied by you).
3. Motion: reveals → reel pin → index preview → lens → route → wall → marquee.
4. Loader + staircase wipe (last).
5. Work index + case template + 3 case studies.
6. Services, Process, Studio, Start + **brief API, `/brief/[id]`, PDF**.
7. Teardown, Privacy, 404.
8. SEO, analytics, performance pass, accessibility pass, deploy.

### 9.4 Domain & email — not available yet (DECIDED: placeholders)

The site must be fully buildable and reviewable **before** the domain exists.

| Item | Placeholder now | When domain + email are bought |
|---|---|---|
| `SITE_URL` | `http://localhost:3000` (dev) / Vercel preview URL | Set to `https://<domain>` in env; used by metadata, sitemap, share links |
| Canonical / OG URLs | Derived from `SITE_URL` — never hard-coded | Updates automatically |
| Contact email | `hello@example.com` in `lib/site.ts` (single constant) | Replace with real mailbox |
| Sending from | Resend onboarding sender `onboarding@resend.dev` | Verify domain (SPF/DKIM), set `BRIEF_FROM_EMAIL=The WU Studios <brief@domain>` |
| Auto-reply to client | Works only to the Resend account owner until domain verified | Works for anyone |
| Share link | Uses `SITE_URL` → preview URLs are shareable with you; client-ready once live | Live domain |
| `NEXT_PUBLIC_SITE_URL` | Preview URL | Live domain |
| Email copy placeholder | `hello@[domain]` in error microcopy | Real address |

**Rule:** one `lib/site.ts` exports `name`, `shortName`, `email`, `url`, `socials` — every component imports from there. No email or domain string appears anywhere else. When the domain arrives, it is a one-file plus env-var change.

**Domain purchase checklist (later):** choose registrar → set `SITE_URL` → add domain in Vercel → DNS → add domain in Resend → SPF/DKIM records → test brief auto-reply → update `lib/site.ts` email → re-deploy.

---

## 10. Performance, accessibility, SEO

### 10.1 Performance budget

| Item | Budget |
|---|---|
| HTML per page | < 60 KB |
| CSS | < 40 KB (gz) |
| JS (Next.js + GSAP + Lenis + site) | < 220 KB (gz) first load — motion loaded in client leaves |
| Fonts | ≤ 4 files, < 140 KB total, `font-display: swap`, preload display + body |
| LCP image | < 250 KB, preloaded, `fetchpriority="high"` |
| Total initial (home) | < 1.2 MB |
| LCP (mobile 4G) | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |

Techniques: AVIF/WebP with `srcset`, lazy-load below the fold, `content-visibility: auto` on long sections, self-hosted libs, `will-change` only during animation, pause loops off-screen, no layout thrash in scroll handlers (use `quickTo`/transform only).

### 10.2 Accessibility (WCAG 2.2 AA)

- Contrast: use lime only on dark/indigo; body text ≥ 4.5:1; focus rings 2px lime/indigo with 2px offset.
- Keyboard: skip link; visible focus; the before/after lens has arrow-key control; the wall is reachable via a "view as list" link; accordions use `<button aria-expanded>`; mobile menu traps focus and closes on Esc.
- Motion: `prefers-reduced-motion` disables pin, parallax, marquee, auto-advance, loader animation and cursor.
- Forms: labels, `autocomplete`, inline errors linked with `aria-describedby`, status region, honeypot; the multi-step brief keeps each step in the DOM hidden (`hidden` attribute) or focuses the step heading on change so screen readers announce `02 / 04`; success state is a live region announcing the share link and PDF button.
- Media: alt text on every screenshot; decorative frames `aria-hidden`.
- Semantics: one `h1` per page, landmark regions, ordered lists for steps, `<time>` for dates.

### 10.3 SEO

- Keyword clusters: "web design for small business", "Shopify store design", "website redesign", "ecommerce conversion optimisation", "SEO for small business", "website audit".
- One page per intent (services, packages, process, teardown) + case studies for long-tail.
- Title/meta templates in §7.6; unique OG image per case (auto-generate with a template). **As built:** static 1200×630 JPEGs `public/og/default.jpg` + `public/og/<slug>.jpg` rendered from brand fonts by `scripts/og.mjs` (Playwright); wired into root `openGraph.images`/`twitter.images` and per-case `generateMetadata` (which otherwise overrides layout OG data).
- Schema: `Organization`, `Service`, `CreativeWork` (case), `FAQPage`, `BreadcrumbList` — **as built** in `components/seo/JsonLd.tsx`: `Organization` in the site layout, `WebSite` on home, `Service` (OfferCatalog of the three packages) + `FAQPage` on `/services`, `CreativeWork` + `BreadcrumbList` on `/work/[slug]`.
- Sitemap (`app/sitemap.ts`), robots (`app/robots.ts` disallowing `/admin`, `/api/`, `/brief/`), canonicals per page, 301 map from any old URLs.
- Internal linking: every case links to the relevant service and to two other cases.
- Local signals if relevant (city in footer, `LocalBusiness` schema).
- Content engine: one build log or teardown per month — this is the cheapest SEO you have.

---

## 11. Roadmap

| Phase | Work | Output | Est. |
|---|---|---|---|
| **0. Assets & confirms** | Works supplied ✓ (3 URLs in §8.5). Confirm: per-work year/role/permission/logos, metrics & testimonial permissions, concept names, package display, founder bio; capture screenshots of the 3 sites | Signed-off brief + asset library | 3–5 days (mostly yours) |
| **1. Foundation** | Next.js app scaffold, tokens, type, buttons, frame, grid, `MotionProvider`, nav/footer shells | Style tile + static home skeleton | 2–3 days |
| **2. Home** | All sections static, real copy and screenshots | Home page reviewable | 3–4 days |
| **3. Motion** | Reveals, reel, index preview, lens, route, wall, marquee, loader, wipe | Home finished | 4–6 days |
| **4. Conversion** | Start page, multi-step brief, `/api/brief`, storage, email (Resend), `/brief/[id]`, PDF, footer compact form | Quote requests arriving with shareable briefs | 3–4 days |
| **5. Inner pages** | Work index, case template + 3 cases, services, process, studio, teardown, privacy, 404 | Full site | 5–7 days |
| **6. Launch** | SEO, analytics, performance, accessibility, QA, deploy on Vercel | Live site on preview URL | 2–3 days |
| **6b. Domain & email** | Buy domain, DNS, Resend domain verification, update `lib/site.ts` + env, re-deploy | Live on real domain, brief emails to anyone | 0.5 day |
| **7. After** | Add video slots, build log, CRO, brief status dashboard | Ongoing | — |

Focused build: ~4 weeks assuming content is ready. The critical path is **assets and decisions**, not code. The domain is **not** on the critical path: the site launches on a preview URL and swaps to the domain later (§9.4).

**Build status (v1.4):** phases 1–5 are built and passing `pnpm typecheck`, `pnpm lint`, `pnpm build` (22 routes, 3 static case pages) plus a Playwright pass at 1440 and 390 across all routes (`pnpm shots`, reduced-motion profile: zero console errors / failed requests). Phase 6 remaining: real domain/email + env keys, Lighthouse pass on the preview deploy. Optional polish not yet built: loader/staircase page wipe, custom cursor. See §14.

---

## 12. Risks & mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Screenshots are inconsistent or low quality | The whole design falls flat | Scripted capture, consistent frame/background, 2× masters, detail crops |
| No video makes the site feel static | Less "wow" than the reference | Auto-scroll pans, hover pans, before/after lens, draggable wall; video slots ready |
| Client permission missing | Can't show best work | Get written permission up front; anonymised crops as fallback |
| Prior work was done under another employer | Attribution/legal risk | Credit honestly; only show work you own or have clearance for |
| Dark palette + screenshots = glare/clutter | Readability | Bone sections for reading, ink only for work; frames add separation |
| Motion hurts performance on cheap phones | Bounce, bad first impression | One pin, one canvas max, IntersectionObserver gating, mobile fallbacks |
| Lime on bone used by accident | Unreadable UI | Token rule: lime is dark-surface only; audit in review |
| Pricing feels like a black hole (quote only) | Low enquiries | "What affects your quote" block, reply-time promise, shareable brief + PDF, free teardown as low-risk entry |
| Shareable brief link leaks private info | Client trust | Say clearly anyone with the link can view it; unguessable ID; `noindex`; optional 90-day expiry; "don't include anything confidential" |
| Domain/email not ready at launch | Brief auto-replies can't reach clients | Resend test-mode until domain verified; `lib/site.ts` single source; launch on preview URL; §9.4 checklist |
| Brief backend store lost on redeploy | Share links 404 | Use durable Postgres/Redis from day one, never local files |
| Hero line is universal, root is deep | Some may miss the Emmanuel meaning | Root explained in full in the manifesto and Studio page; hero line still carries "With Us / With You" |
| Brand name confusion (WU) | People don't get it | Hero line, manifesto and Studio page explain "WU = With Us" in full |
| Only 3 works at launch | Thin portfolio feel | All 3 are live and Next.js; reel designed for 3 (room for 5), index grows; "first chapter" framing in copy; never pad with fake work |
| Metrics missing for supplied works | Weaker proof | Use `● LIVE` chips; add qualitative outcomes (launch time, pages shipped) honestly; never invent numbers |
| Package name "Digital Marketing & Growth" is broad | Some buyers want precision | The package card lists the core five (SEO, content, email, social, ads); the Services page lists the full menu; brief chips mirror the core; everything else is "available on request" |
| Concept names / type never confirmed | Build stalls | Phase 0 sign-off list in §13 |
| Content debt (case studies never written) | Site launches thin | Launch with 3 strong cases; template + checklist for the rest |

---

## 13. Decisions: locked, defaulted, and facts still needed

**Locked (v1.3)**

| # | Decision | Choice |
|---|---|---|
| 1 | Palette | **A** — bone `#F3F1E9` / ink `#0F1013` / indigo `#3B3BF5` / lime `#C8F24E` |
| 2 | Hero headline | **"With Us is With You, every step of the way."** — lockup `WITH US` / `IS WITH YOU.` / *every step of the way.* |
| 3 | Type | **Anton** + **Barlow Condensed 800 Italic** + **Archivo** + **JetBrains Mono** (free) |
| 4 | Packages | **Ideation & Consultation** · **Web Building & Management** · **Digital Marketing & Growth** |
| 5 | Pricing | **Published "from" prices + fixed quotes**; "what affects your quote" explainer |
| 6 | Brief | Multi-step form, **shareable link + PDF** |
| 7 | Stack | **Next.js (App Router) + TypeScript** on Vercel |
| 8 | Work | **3 supplied:** lovenvows.com · lamidejohnson.com · nfaware.vercel.app (§8.5) |
| 9 | Domain & email | **TBD** — placeholder strategy in §9.4 |

**Defaulted for the build (v1.3 — "best way to display"; trim or override anything later)**

These are no longer blocking questions. Each has a sensible default so the style tile and build can proceed; remove what's unnecessary when you review.

| # | Question | Default decision | What you can trim/change later |
|---|---|---|---|
| 1 | Concept names | Keep **The Build** metaphor: `(01) The belief` · `(02) Selected builds` · `The index` · `(03) The fix` · `(04) The route` · `How a build runs` · `(05) In good company` · `(06) The wall`. Alternatives remain in Appendix C | Rename any section; the metaphor tolerates swaps |
| 2 | Services we offer | The **full menu in §2.4** is "available"; the site displays a **core cut** per package: Ideation (strategy, positioning, audit, roadmap) · Web (website build, store build, landing pages, management) · Growth (SEO, content, email, social, ads, analytics) | Delete anything you don't deliver; extras stay "available on request" until proven |
| 3 | Package display | `IDEATION / & CONSULTATION.` · `WEB BUILDING / & MANAGEMENT.` · `DIGITAL MARKETING / & GROWTH.`; cards show 5–7 core bullets + "Also available" line | Tighten wording or hide the "Also available" line |
| 4 | Payment terms | FAQ: **50% to book, 50% at launch** for fixed projects; retainers monthly in advance, 3-month minimum | Change percentages before launch |
| 5 | Brand assets | Build includes a **WU monogram + wordmark** (worked up from the type system: Anton WU lockup, works as favicon and loader mark) | Send an existing logo and we'll swap it in |
| 6 | Founder bio + photo | Studio page shows a **placeholder portrait block + short first-person bio template** (draft in §7.7); no invented facts | Supply real bio/photo; text replaces the template |
| 7 | Founding year | Omit from the marquee eyebrow until you confirm; no "SINCE" claim is made | Add "SINCE 20XX" once known |
| 8 | Brief fields | The **4-step brief (§6.11)** + compact footer form as specified | Drop budget/timeline to shorten; never drop share link + PDF |
| 9 | Brief storage + email | **Sanity private `briefs` dataset + Resend** (env-gated graceful no-op); Upstash rate limit optional with in-memory fallback | Swap email sender domain; same data model |
| 10 | Work metadata & metrics | Each work shows a `● LIVE` chip (no invented numbers); year shown as **2026** until confirmed; case studies use "What we built" instead of fake before/after | Send real years/metrics/before shots and they replace the chips |
| 11 | Testimonials | Use on-site quotes only once permission is confirmed: Lovenvows "Amaka & David", NF Aware "Amina B."; otherwise the band shows the 3 works as "Live" cards until quotes arrive | Supply fresh quotes; drop any card |
| 12 | Permissions | Build with real URLs, logos and screenshots; frontmatter ships with `permission: false` until written permission is logged; if a client declines, anonymise or use a detail crop | Flip `permission: true` per project; remove anything declined |
| 13 | NF Aware URL | Use `nfaware.vercel.app` for now | If a custom domain is coming, update `liveUrl` only |
| 14 | Video | Proceed **video-free**; `film` slot reserved in the content model | Add video later with no redesign |
| 15 | Domain + domain email | Build on `SITE_URL` placeholder/preview URL; `lib/site.ts` holds `hello@[domain]` placeholder | Buy domain, verify in Resend, update two values (§9.4) |

**Facts only you can supply (non-blocking — placeholders hold their place)**

1. **Work permissions & metadata:** written OK to show each site + logo; year and your role for each work; confirm `nfaware.vercel.app` is the public URL; whether `app.lovenvows.com` can be shown.
2. **Metrics & testimonials:** any real numbers (otherwise `● LIVE`); permission for the on-site quotes or fresh ones.
3. **Founder bio + photo**, founding year, any existing logo files.
4. **Domain name** candidates, **timeline & budget** for the build.
5. **Accounts** when we reach phase 4: Resend + Neon/Vercel Postgres.

---

## 14. As built (v1.4)

What actually shipped, where it differs from the v1.3 spec above, and how to run it.

### 14.1 Stack & conventions

- Next.js 16.5.3 (App Router, React 19.3.1, Cache Components), TypeScript strict, Tailwind CSS v4 CSS-first (`app/globals.css` `@theme` tokens + `@utility` helpers; `cn()` = clsx + tailwind-merge), GSAP + ScrollTrigger, Lenis, zustand, Sanity 7 + next-sanity 13, `@react-pdf/renderer`, Resend, zod, pnpm 12.
- Two root layouts: `app/(site)/layout.tsx` (fonts, globals, `MotionProvider`, Nav, Footer, Grain, Analytics, Organization JSON-LD) and `app/(studio)/layout.tsx` (bare, no site CSS, hosts Sanity Studio at `/admin` with Content `/admin/content` and Briefs `/admin/briefs` workspaces). `app/global-not-found.tsx` is the 404.
- Cache Components rules: route segment config (`runtime`, `dynamic`, `revalidate`) is forbidden — none of the API routes declare it; `usePathname()` and route `params`/`searchParams` are read inside `<Suspense>` boundaries (`MotionProvider` → `RouteScrollReset`, `Nav` desktop links, case/brief pages); revalidation is `revalidateTag("sanity", "max")`.
- Fonts are self-hosted in `app/fonts/` via `next/font/local` (`lib/fonts.ts`): Anton 400, Barlow Condensed 800 italic, Archivo variable, JetBrains Mono variable.
- Palette A tokens in `app/globals.css`: `--ink #0F1013`, `--ink-2 #17181D`, `--bone #F3F1E9`, `--chalk #FAF9F4`, `--indigo #3B3BF5`, `--indigo-deep #2323C9`, `--lime #C8F24E`, `--smoke #6F6F69`, `--ash #A5A59D`, `--sand #E6E1D3`; `lock:` breakpoint = 900px; `--spacing-pad/section/nav` power `px-pad`, `py-section`, `h-nav`. Lime is never used as text on bone.

### 14.2 Routes shipped

| Route | Notes |
|---|---|
| `/` | Hero → TrustStrip → HomeIndex → Belief (01) → SelectedBuilds (02, pinned horizontal scrub ≥900px, snap rail otherwise) → TheFix (03, lens / drag divider / static toggle under reduced motion; illustrative before labelled) → TheRoute (04, 3 packages / 7 stations computed from `lib/services.ts`) → ProcessBand → Company (05, name marquee + studio promises, no invented quotes) → TheWall (06, drag field, reduced-motion rails) → Footer with compact brief form |
| `/work` | The Index: list + grid explorer with filters; rows open build logs |
| `/work/[slug]` | 6 static case pages (lovenvows, lamide-johnson, nf-aware-nigeria, aquatec, n-tier, raum): hero, meta row, brief, what we changed, what we built (real desktop + mobile captures), result (LIVE chip when no metrics), screens, next build, CTA |
| `/services` | 3 packages / 7 stations, quote factors, FAQ; `Service` + `FAQPage` JSON-LD |
| `/process` · `/studio` · `/privacy` | Process steps, studio story, plain-language privacy (incl. `wu-brief-draft` sessionStorage, Sanity/Resend/Vercel/Upstash, share-link caveat) |
| `/start` | 4-step brief (You → Project → Scope → Send); draft persisted in zustand `sessionStorage`, shared with footer form |
| `/teardown` | 3-field form + illustrative sample teardown; own API route, no lead stored |
| `/brief/[id]` · `/brief/[id]/pdf` | Server-rendered share sheet (`noindex`) + A4 PDF from the same data |
| `/admin` · `/admin/content` · `/admin/briefs` | Embedded Sanity Studio: `/admin` → Content workspace (public `production`); Briefs workspace reads the private `briefs` dataset (requires Sanity sign-in) |
| `/api/brief` · `/api/teardown` · `/api/geo` · `/api/revalidate` | Route handlers (honeypot + rate limit; Resend no-ops when unset; `/api/geo` maps the platform country header to a budget currency, no store) |
| `/sitemap.xml` · `/robots.txt` | Static routes + case slugs (excludes `/brief/*`); robots disallows `/admin`, `/api/`, `/brief/` |

### 14.3 Content, media & OG pipeline

- Sanity project `75fsf9sn`: `production` (public content) + `briefs` (private brief submissions) are both provisioned. The Studio mounts them as separate workspaces (`/admin/content`, `/admin/briefs`) via `sanity.config.ts`; because multi-workspace extraction needs a combined pass, `sanity.schema.config.ts` + `pnpm schema:extract` feed `schema.json` and `pnpm exec sanity typegen generate`. CORS allows `http://localhost:3000`; add the deployed origin under Sanity → API → CORS origins before using the Studio in production. After schema edits run `pnpm schema:extract`, `pnpm exec sanity typegen generate`, then `pnpm seed` if seed data changed. Briefs are created via `/api/brief` (server write token) and read in the Briefs workspace through the signed-in Sanity member's own session; only `status` is editable there.
- `lib/content/index.ts` reads Sanity via GROQ and falls back to `lib/content/seed.json` when env vars are absent. Seed covers carry no images → `PreviewMock` art; live Sanity covers load from `cdn.sanity.io` through `next/image`.
- New works added to the index after the original three: **Aquatec** (`aquatec`, Platform / `platforms`, Aquatec Ltd — on-demand water delivery app, live at `https://aquatec-one.vercel.app/`), **n-Tier** (`n-tier`, Launch site / `websites`, n-Tier Technology Group, US), **Raum Africa** (`raum`, Platform / `platforms`, short-let platform, Lagos). They sit at orders 4–6 with `featured: false`, `metrics: []`, `permission: false`; their copy describes what is on the live sites (Aquatec's testimonials, Aquatec coin rewards and subscription claims; Raum's 200+ properties/23 states/25,000 users and investment figures are on-site claims, not audited WU Studios metrics). Index filters now include Platforms, Websites, Stores (hidden when empty), Personal brands, Nonprofits; TheWall rows and palettes in `components/ui/ProjectPreview.tsx` / `components/work/ProjectVisual.tsx` include all six slugs.
- Screenshots: `pnpm capture` (Playwright Chromium, `scripts/capture.mjs`) writes `public/img/work/<slug>/{cover,tall,full}.png`; `pnpm captures:upload` attaches `cover`/`tall` to the Sanity docs; `pnpm og` renders `public/og/default.jpg` + `public/og/<slug>.jpg` (1200×630 JPEG, reads local captures — run after `capture`).
- Brief record gained `projectType` (New website · Redesign · Online store · SEO · Content · Retainer) and multi-select `packages` (`ideation`, `web`, `marketing` combinable; `full` = all three and `unsure` are exclusive; `togglePackage` / `normalizePackages` in `lib/brief/schema.ts`), with legacy single `package` docs still read via the store fallback. Budget is now a canonical tier (`under`, `5-10k`, `10-25k`, `25k-plus`, `not-sure`) plus `budgetCurrency` (`NGN` | `EUR` | `USD`); labels render as ₦ (Nigeria), € (eurozone) or $ (rest) introduced by `/api/geo` (`x-vercel-ip-country` / `cf-ipcountry`), with browser time-zone/locale fallback and a manual switcher persisted in `localStorage` (`wu-budget-currency`). Legacy combined budget labels are normalised on read. Web fallbacks cover the ₦ glyph; the PDF embeds the full Archivo TTF (`lib/brief/fonts/`) for its budget cell. Footer form posts the same payload to `/api/brief`, returns the same share link + PDF success state, and links to `/start` ("Prefer the full brief?"). The zustand `wu-brief-draft` store is at version 3 with migrations from v1 (`package` string → `packages` array) and v2 (legacy budget label → tier).
- JSON-LD: `Organization` (layout), `WebSite` (home), `Service` + `FAQPage` (`/services`), `CreativeWork` + `BreadcrumbList` (`/work/[slug]`).

### 14.4 Scripts & environment

| Script | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | Next.js dev / production build / serve |
| `pnpm lint` · `typecheck` · `test` · `format` | ESLint, `tsc --noEmit`, Vitest, Prettier |
| `pnpm seed` | Upsert the 7 seed documents (site settings + 6 projects) into Sanity `production` (needs `.env.local` write token) |
| `pnpm capture` | Playwright screenshots of the live works (all `seed.json` projects, or pass slugs) → `public/img/work/<slug>/` |
| `pnpm captures:upload` | Upload `cover` + `tall` images to the matching Sanity project docs |
| `pnpm og` | Render static 1200×630 OG cards from brand fonts → `public/og/` |
| `pnpm schema:extract` | Extract the combined Content + Briefs schema (`sanity.schema.config.ts`) → `schema.json` for TypeGen |
| `pnpm shots [outDir] [baseUrl]` | Visual QA pass at 1440 + 390 across all public routes; reports console/network errors |

Env keys (see `.env.example`; `.env.local` is git-ignored): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_BRIEFS_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `SANITY_API_WRITE_TOKEN`, `SANITY_API_READ_TOKEN` (optional), `SANITY_REVALIDATE_SECRET`, `RESEND_API_KEY`, `BRIEF_FROM_EMAIL`, `BRIEF_NOTIFY_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

### 14.5 Still needed before launch

1. Real domain + mailbox → `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`; add the deployed origin to Sanity CORS; verify the domain in Resend and switch `BRIEF_FROM_EMAIL` off `onboarding@resend.dev`; add Upstash vars; `SANITY_API_READ_TOKEN` only if `production` ever goes private. (`briefs` private dataset and `RESEND_API_KEY` are now set up.)
2. Work facts: years, role, written permissions, real metrics and testimonials for all six works (flip `permission: true` + add `metrics`/`testimonial` in Sanity — no invented numbers); confirm canonical live URLs and verify on-site claims/testimonials before presenting them as verified (Aquatec's named customer reviews and coin/subscription claims; Raum's 200+ properties, 23 states, 25,000 users, $500 co-hosting / up to 30% returns and named guest testimonials); real before-shots to replace the illustrative before in TheFix and "What we built" on cases.
3. Founder bio + photo, founding year, social handles, confirm Lagos/time zone; trim service menu §2.4 if anything in `lib/services.ts` is not real.
4. Optional polish: loader / staircase page wipe, custom cursor; regenerate `pnpm og` whenever covers/case copy change; Lighthouse + accessibility pass on the deployed preview.

---

## Appendix A — CSS tokens starter

```css
:root {
  /* colour */
  --ink: #0F1013;
  --ink-2: #17181D;
  --bone: #F3F1E9;
  --chalk: #FAF9F4;
  --indigo: #3B3BF5;
  --indigo-deep: #2323C9;
  --lime: #C8F24E;
  --smoke: #6F6F69;
  --ash: #A5A59D;
  --sand: #E6E1D3;
  --line: rgba(15, 16, 19, .12);
  --line-l: rgba(250, 249, 244, .16);
  --alert: #E5543B;

  /* type */
  --display: "Anton", "Arial Narrow", Impact, sans-serif;
  --display-italic: "Barlow Condensed", "Anton", sans-serif; /* 800 italic */
  --body: "Archivo", "Helvetica Neue", Arial, sans-serif;
  --mono: "JetBrains Mono", ui-monospace, "SF Mono", monospace;

  /* space & motion */
  --pad: clamp(16px, 2.4vw, 40px);
  --section: clamp(88px, 11vw, 168px);
  --ease: cubic-bezier(.7, 0, .2, 1);
  --ease-out: cubic-bezier(.16, 1, .3, 1);
}

html { -webkit-text-size-adjust: 100%; }
body {
  background: var(--bone);
  color: var(--ink);
  font: 400 16px/1.55 var(--body);
  -webkit-font-smoothing: antialiased;
}

.d {
  font-family: var(--display);
  font-weight: 400;            /* Anton is already heavy */
  text-transform: uppercase;
  line-height: .88;
  letter-spacing: -.005em;
  word-spacing: .04em;
}
.d em, .d i {
  font-family: "Barlow Condensed", var(--display);
  font-style: italic;
  font-weight: 800;
}

.eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 26px;
  border: 1.5px solid currentColor;
  border-radius: 56px;
  font: 800 13px/1 var(--body);
  letter-spacing: .1em;
  text-transform: uppercase;
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.btn::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--indigo);
  transform: translateY(101%);
  transition: transform .45s var(--ease-out);
  border-radius: inherit;
}
.btn:hover { color: var(--chalk); border-color: var(--indigo); }
.btn:hover::before { transform: translateY(0); }

.frame {
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--chalk);
  box-shadow: 0 40px 80px -40px rgba(15, 16, 19, .55);
}
.frame__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 12px;
  border-bottom: 1px solid var(--line);
}
.frame__url {
  font: 500 10px/1 var(--mono);
  letter-spacing: .04em;
  color: var(--smoke);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 5px 10px;
  flex: 1;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
```

---

## Appendix B — Screenshot capture checklist

- [ ] Viewport 1440×900, DPR 2 (desktop); 390×844, DPR 3 (mobile)
- [ ] Wait for `networkidle` + `document.fonts.ready`
- [ ] Scroll through the page to trigger lazy images, then return to top
- [ ] Hide cookie banners, chat widgets, sticky headers, announcement bars
- [ ] Disable animations/transitions; freeze carousels on slide 1
- [ ] Full-page capture + top viewport + 2 scroll depths
- [ ] 4 detail crops (type, nav, product card, checkout/CTA)
- [ ] Before/after captured at the same viewport, crop and device
- [ ] Export 2× PNG master, then AVIF + WebP at 800/1600/2400
- [ ] Record live URL, capture date, permission status
- [ ] Write alt text and a one-line description of what's shown

---

## Appendix C — Section naming alternatives

| Section | Recommended | Alternatives |
|---|---|---|
| Reel | Selected builds | Shipped / The reel / Builds / Recent work |
| Work index | The index | The catalogue / The ledger / All builds / The archive |
| Fix section | The fix | The teardown / Under the hood / The repair / Look closer |
| Services | The route | The stack / The system / The stations / How we help |
| Process | How a build runs | The method / The build log / Week by week |
| Clients | In good company | Built with / Our people / Shipped with |
| Wall | The wall | The proof / Screens / The wall of work |
| Footer CTA | Let's build. | Let's ship. / Start with us. / Tell us what's broken. |

---

## Appendix D — Reference mechanics reused (with source)

From `docs/01-bushkoppies-findings.md`: split-line reveals, scrubbed word manifesto, pinned horizontal reel, hover-preview index with clip-path, halftone lens, sticky map + accordion services, velocity marquee, infinite draggable wall, custom cursor labels, loader ident, ridge wipe (→ staircase), grain, `mix-blend-mode` nav, pill buttons, hairline tables, `clamp()` type scale, Lenis + GSAP integration, reduced-motion and lite-mode fallbacks.

All measured values (palette, type sizes, easings, durations, section heights) are in that document; this one changes the values where the audience or the no-video constraint requires it.

---

*End of foundation v1.4 — build shipped & QA'd. Locked: Palette A · "With Us is With You, every step of the way." · Anton + Barlow Condensed + Archivo + JetBrains Mono · packages Ideation & Consultation / Web Building & Management / Digital Marketing & Growth · "from" prices, fixed quotes and shareable briefs · Next.js · works: Lovenvows, Lamide Johnson, NF Aware Nigeria, Aquatec, n-Tier, Raum Africa · domain/email TBD. Stack as built: Next.js 16.5 Cache Components · React 19 · Tailwind v4 · pnpm · GSAP + Lenis · zustand · Sanity 7 (`/admin`) · Resend · `@react-pdf/renderer`. See §14 for routes, scripts, env and launch checklist; `README.md` for the quickstart.*
