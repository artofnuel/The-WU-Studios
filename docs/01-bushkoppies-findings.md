# 01 — Bushkoppies.com: Design & Build Findings

**Status:** research complete · reference only
**Companion:** `docs/02-wu-studios-foundation.md` (the adapted foundation for The WU Studios)

Research notes from a full live-browser analysis of https://bushkoppies.com/ plus its shipped source (HTML 24.8 KB, style.css 46.5 KB, app.js 13.4 KB, home.js 17.8 KB, halftone.js 6.8 KB, data.js 19.9 KB), captured 2026-12-21. Every value below is measured, not estimated.

> Use this as a **system reference**, not a template to copy. Copy the mechanics and discipline, not the copy, logo, imagery or font files.

---

## 1. What it actually is

A South African creative agency ("Sports is culture") positioning itself as a broadcast / matchday brand for sport, music and street culture. Clients: Spotify, NBA Africa, Nike × Sportscene, Kaizer Chiefs × Butan, Converse, WNBA, ESPN Africa, Redbat, FIBA.

**The big idea:** the entire site is dressed as a **live sports broadcast + matchday programme** baked with a **risograph / printed-poster** texture.

| Sports-broadcast device | Where it shows up |
|---|---|
| On-air bug / live ticker / match clock | Fixed nav "● ON AIR", hero bottom strip, live SAST clock |
| "Now showing" title card | Hero film credit block with progress bar |
| Highlights reel | Pinned horizontal 5-card scroll section |
| The Fixtures (results table) | Numbered work index, 15 rows |
| The Playbook / The Lens | Services preview with WebGL halftone effect |
| The Line-up (team sheet) | Services as 6 football positions on a pitch |
| Played with | Client marquee |
| The Wall | Draggable infinite collage of work |
| Kick-off | Contact / project brief ("Let's make culture.") |

**Why it works:** one metaphor is carried through *every* label, layout and interaction. Nothing is called "Services" or "Portfolio" — but every visitor still instantly understands what each section is.

---

## 2. Visual identity

### 2.1 Colour tokens (exact)

| Token | Hex / value | Role |
|---|---|---|
| `--cream` | `#fffee2` | Paper / page background, text on dark |
| `--ink` | `#161615` | Near-black text, dark sections, footer |
| `--blue` | `#2e64f8` | Full-bleed Playbook section, hover fills, selection bg, cursor bubble |
| `--flare` | `#f96d3d` | Live dots, cursor dot, italic accent word, mountain glyphs |
| `--gold` | `#e4b21f` | Eyebrows, active states, accents, playbook italic, CTA italic |
| `--grey` | `#8a8a7e` | Table headers, meta text |
| `--line` | `rgba(22,22,21,.14)` | Hairlines on light |
| `--line-l` | `rgba(255,254,226,.16)` | Hairlines on dark |

- `::selection` → blue bg, cream text. `theme-color` `#161615`.
- Pattern: warm paper + ink base, **three signal colours used sparingly** (blue = one whole section + hover fills; flare = tiny dots/cursor; gold = accents and active state). Background rhythm: dark hero → cream → dark reel → cream → **blue** → dark → cream → dark footer.
- Photo treatment: mostly full colour, slightly desaturated reels (`saturate(.9)`), grayscale-to-colour on hover for service thumbnails, `grayscale(.15)` + colour on hover for wall tiles, 5px halftone dot overlay on the floating work preview.

### 2.2 Texture

- **Film grain**: fixed overlay, `inset:-50%`, `z-index:90`, `opacity:.07`, inline SVG `feTurbulence` noise tile (160px), animated `grain 1s steps(6) infinite` with 6 jitter keyframes.
- **Halftone**: two-colour print simulation on the Playbook canvas (see §6.4) and CSS radial-gradient dot overlay on previews.
- **Mountain ridge divider** (`koppie` silhouette): inline SVG polygon used as the footer's top edge and as the page-transition wipe mask.

### 2.3 Typography

Two custom families, self-hosted WOFF2, all preloaded:

| Family | Files | Used for |
|---|---|---|
| **Nudge** (condensed gothic) | `nudge-ExtraBold.woff2` (800), `nudge-ExtraBoldVeryItalic.woff2` (800 italic) | Every headline, numeral, button, active name |
| **Nudge Wide** (wide grotesk cut of Nudge "Normal") | `NormalRegular` (400), `NormalMedium` (500), `NormalExtraBold` (800) | All body copy, nav, eyebrows, labels, forms |

**Foundry:** Nudge by Kyle Wayne Benson / **Very Cool Studio** (verycoolstudio.com/typefaces/nudge), released 2021, commercial licence (was ~$156 for the family at Future Fonts; web licence sold separately). The site's "Nudge Wide" is the *Nudge Normal* width.

**Free stand-ins if not licensing:**
- Display: **Anton** (single weight, very close condensed heavy gothic) with synthetic italic `skewX(-8deg)`, or **Barlow Condensed ExtraBold Italic** / **Oswald 700 Italic** for the true italic.
- Body: **Archivo** (variable, has a `wdth` axis up to 125 for the wide cut) or **Space Grotesk**.

**Type system (CSS):**

```css
:root {
  --display: "Nudge", "Arial Narrow", Impact, sans-serif;
  --body: "Nudge Wide", "Helvetica Neue", Arial, sans-serif;
}
body { font: 400 16px/1.5 var(--body); }

.d {                       /* display headline */
  font-family: var(--display);
  font-weight: 800;
  text-transform: uppercase;
  line-height: .9;         /* was .84, loosened to .9 */
  letter-spacing: -.01em;
  word-spacing: .14em;     /* key to Nudge's look */
}
.d i, .d em { font-style: italic; font-weight: 800; }  /* "Very Italic" accent */

.eyebrow { font: 500 12px/1.5 var(--body); letter-spacing: .14em; text-transform: uppercase; }
.mono-num { font-family: var(--display); font-feature-settings: "tnum"; }
```

**Fluid scale — every value is a `clamp()` (px at 1440px viewport in brackets):**

| Element | Clamp | @1440 | Notes |
|---|---|---|---|
| Hero title (`.hero__title`, currently unused) | `clamp(64px, 15.4vw, 300px)` | 222 | CSS kept from earlier version; live hero has SR-only `<h1>` only |
| Manifesto statement | `clamp(44px, 8.6vw, 168px)` | 124 | max-width `15ch` |
| Reel outlined numeral | `clamp(80px, 13vw, 220px)` | 187 | `-webkit-text-stroke: 1.5px cream`, transparent fill |
| Reel card title | `clamp(44px, 7.4vw, 140px)` | 107 | |
| Reel meta client name | `28px` display | 28 | |
| Section h2 ("The fixtures") | `clamp(60px, 11vw, 200px)` | 158 | |
| Fixtures client cell | `clamp(26px, 2.8vw, 48px)` | 40 | line-height .9 |
| Fixtures project / discipline | `clamp(15px, 1.15vw, 18px)` / `12px` | 16.5 / 12 | |
| Playbook h2 | `clamp(56px, 8.4vw, 160px)` | 121 | |
| Playbook rule label | `clamp(32px, 3.4vw, 60px)` | 49 | |
| Line-up h2 | `clamp(56px, 8vw, 150px)` | 115 | |
| Service name | `clamp(30px, 3.4vw, 62px)` | 49 | |
| Service number (`No.`) | `clamp(44px, 4.6vw, 84px)` → overridden to `18px` on `.svc__no` | 18 | |
| Pitch dot number | `clamp(40px, 3.6vw, 58px)` circle | 52 | |
| Client marquee word | `clamp(56px, 9vw, 170px)` | 130 | line-height 1 |
| Wall title | `clamp(64px, 11.5vw, 230px)` | 166 | |
| Footer CTA | `clamp(72px, 11vw, 220px)` | 158 | |
| Hero "Now showing" title | `clamp(24px, 2.4vw, 40px)` | 35 | |
| Loader counter | `clamp(80px, 16vw, 240px)` | 230 | |
| Body / lead paragraphs | `clamp(16px, 1.3vw, 20px)` / 16px / 17px | 19 | max-width 440px |
| Nav links / meta | `13px` 500 `.08em` / `12px` `.1em` | | uppercase |
| Footer headings / form labels | `11px` `.14em` | | |
| Eyebrow | `12px` 500 `.14em` | | |
| Row table header | `11px` `.14em` grey | | |
| Service position tag / thumbnails | `11px` 800 `.14em` gold / `10px` `.14em` | | |
| Buttons / chips | `13px` 800 `.12em` / `12px` 800 `.12em` | | |
| Footer base line | `12px` `.1em`, cream 50% | | |

Rules of thumb: **display = 800 condensed uppercase, tight leading (.88–.92), negative tracking, extra word-spacing; labels = 11–13px wide grotesk uppercase + .12–.14em tracking; body = 15–20px wide grotesk, 1.45–1.5 leading, 320–520px measure.**

Italic display is always the "emotional" word and always coloured (`flare`, `gold`, or `blue`).

### 2.4 Spacing, borders, shape

- `--pad: clamp(16px, 2.4vw, 40px)` — the single horizontal gutter everywhere (34.6px @1440).
- Section vertical padding: `clamp(100px, 12vw, 180px)` (fixtures, line-up, wall); manifesto is taller `clamp(100px, 16vw, 240px)` top / `clamp(80px, 12vw, 200px)` bottom; clients `clamp(80px, 9vw, 140px) 0`; footer `clamp(60px, 8vw, 120px) var(--pad) var(--pad)`.
- Borders: 1px hairlines only (`--line` / `--line-l`); active/primary borders 1.5px. Almost no rounded corners — only **pills** (`border-radius: 60px / 40px / 36px / 58px`, i.e. fully rounded).
- Buttons: `.btn` 60px tall, `0 30px` padding, 1.5px currentColor border, pill, 13px/800 uppercase, hover = ink panel rises from below (`translateY(101%) → 0`, .5s ease-out) and text turns cream; `.btn--light` variant for dark sections.
- Shadows: only on collage tiles (`0 30px 60px -34px rgba(22,22,21,.5)`) and composite cards; everything else is flat.
- Grid gaps: `20px` table, `24px` reel info, `clamp(32px, 6vw, 110px)` lineup body, `clamp(32px, 6vw, 120px)` footer top.

---

## 3. Page architecture (home, top → bottom, ~13,000px tall at 1000px viewport)

| # | Section | id | Height @1000w | Theme | Content |
|---|---|---|---|---|---|
| – | Loader (first visit) | – | overlay | ink/cream | Cycling hand-cut "B" marks + 000→100 counter |
| 0 | Fixed nav | `#nav` | 59px | blend | Logo · Home / Work / Services / Contact · "● ON AIR" |
| 1 | Hero | `#top` | 100svh | dark film | Self-hosted looping film, "Now showing" credit, Sound pill, LIVE ticker bug + clock |
| 2 | Manifesto | `#about` | 1267 | cream | `(01) The belief` · word-by-word scrub statement · 2 parallax images + 2 paragraphs |
| 3 | Highlight reel | `#highlights` | 3834 (pinned) | dark | `(02) Highlights 01/05` · 5 full-bleed cards, horizontal pin-scroll |
| 4 | Fixtures | `#work` | 1823 | cream | "THE FIXTURES" + 15-row work index + hover preview + "Full archive →" pill |
| 5 | Playbook | `#playbook` | 1180 | **blue** | `(03) The lens` · "LOOK CLOSER AT THE WORK." · 4 rules · WebGL halftone stage |
| 6 | Line-up | `#lineup` | 1849 | ink | `(04) Services` · "THE LINE-UP" · football pitch with 6 draggable pins · 6 accordion services |
| 7 | Clients | – | 283 | cream | `(05) Played with · 2024 — now` · velocity marquee |
| 8 | The Wall | `#kit` | 634 | cream | `(06) The wall — drag to explore` · endless draggable tile field · "PROOF IS IN THE PLAY." |
| 9 | Footer | `#contact` | 1546 | ink | Ridge divider · "KICK-OFF / LET'S MAKE CULTURE." · brief form · link grid · live clock · giant wordmark |

Section eyebrows are numbered `(01)`…`(06)` and split left/right (label left, brand or date or counter right) — a small, consistent editorial habit.

---

## 4. Global chrome

### 4.1 Nav
- Fixed, `z-index:60`, 3-column grid `1fr auto 1fr`, padding `18px var(--pad)`, cream text, **`mix-blend-mode: difference`** — so it reads cream on dark, flips to near-black over cream, and turns gold over the blue section with zero JS. `pointer-events:none` on the bar, auto on children.
- Logo is a **mask**: wordmark PNG tinted with `background: currentColor` (22×34 mark, 150×23 wordmark).
- Links: underline `::after` 1.5px, `scaleX(0)` from right → `scaleX(1)` from left on hover/active, `.5s var(--ease-out)`.
- "ON AIR" `.live::before` 7px flare dot pulsing opacity `.2` at 50%, `1.4s infinite`.
- ≤760px: links hidden, "Menu" button opens a full-screen ink overlay with `18vw` display links.

### 4.2 Custom cursor
- 10px flare dot; follows pointer with `gsap.quickTo(…, {duration:.35, ease:'power3'})`.
- Hovering any `[data-cursor]` element ("Watch", "View", "Open", "Drag") hides the dot and scales in a **92px blue circular label** (cream Nudge 800, 20px) in `.45s ease-out`; collapses on leave. Hidden entirely on `(hover: none)`.

### 4.3 Loader (first landing per session)
- Full-screen ink overlay, `body.is-loading { overflow:hidden }`.
- Centre: 10 hand-drawn/hand-cut variations of the "B" mark (masked PNGs) **hard-cut every 0.19s** — like a brand ident loop.
- Bottom-left: counter `000 → 100` over **2.4s `power2.inOut`**; bottom-right: "SPORTS IS CULTURE / WARMING UP" 12px `.14em`.
- Then wordmark reveals via `clip-path: inset(0 100% 0 0) → inset(0 0% 0 0)` `.5s expo.out`.
- At 2.6s the whole loader **collapses upward** with `clip-path: polygon(0 0,100% 0,100% 0,0 0)` over **1.1s `expo.inOut`**.
- Skipped when arriving through the page-transition wipe or with reduced motion.

### 4.4 Page transition ("koppie ridge wipe")
- Clicking an internal link raises a **blue panel** whose top edge is a jagged mountain-ridge `clip-path` polygon (with an 18vh ::before ridge), plus a large cream "B" mark at 30vh.
- `top: 100% → -12%` over **.9s `expo.inOut`**, navigate, then on the new page `top: -12% → -150%` over **1s `expo.inOut`**. State passed via `sessionStorage`.

### 4.5 Footer (injected by app.js)
- Top edge = cream strip containing an ink **mountain ridge SVG** (`viewBox 0 0 1440 150`, height `clamp(50px, 9vw, 150px)`), overlapping the ink section above by 1px.
- "KICK-OFF" gold eyebrow → `LET'S / MAKE CULTURE.` (`.d`, `clamp(72px, 11vw, 220px)`, italic "culture." in gold) — line-split reveal.
- **Brief form**: gold "START A PROJECT" label; 6 chip checkboxes (Strategy, Creative, Animation, Design, Film, Social) 36px pills, 1px cream .16 border, checked = gold fill + ink text; fields Name / Email side by side, Company, "Tell us about the play" textarea — transparent, 18px, bottom border cream .3 → gold on focus, 11px labels at cream .55; honey-pot field; cream pill "SEND BRIEF →" (58px) turning gold on hover; status text (gold ok / flare error). Submits as JSON to **FormSubmit.co AJAX** endpoint with a 20s abort timeout, button text → "Sending…" → "Sent".
- 4-col link grid `1.4fr 1fr 1fr 1fr`: MENU (links with underline that draws in via `background-size 0→100%`), FOLLOW (Instagram, Facebook), BASED IN, STUDIO TIME · SAST (live clock, display 40px, refreshed every 15s in `Africa/Johannesburg`).
- Giant masked wordmark (`aspect-ratio 1600/243`), base line: `© 2026 Bushkoppies. Sports is culture.` / `South Africa → The world`.

---

## 5. Section-by-section anatomy

### 5.1 Hero — "the hero is only the work"
- `100svh`, `min-height:560px`, ink bg, overflow hidden.
- **Media**: a self-hosted muted/looping/playsinline `<video>` (desktop 720p, phone 540p) swapped into the DOM by JS; poster still underneath with a **Ken Burns** (`scale 1.02 → 1.1` linear 9s) shown until `playing` fires (then fades out `.18s`). Autoplay refused → still holds the frame. Data-saver / 2G / reduced-motion → no video (`.is-lite`).
- Gradient veil: `linear-gradient(180deg, ink .30 0%, transparent 18%, transparent 70%, ink .55 100%)`.
- **Scroll parallax**: `.hero__media` → `yPercent 25, scale 1.08`, scrubbed over hero height. Video pauses via ScrollTrigger `onLeave` / resumes `onEnterBack`.
- **Chrome** (`.hero__now`, `.hero__sound`) starts `opacity:0, y:16` and fades in **2.5s after load** (`1s expo.out`, stagger .1):
  - Bottom-left credit block: `● NOW SHOWING` (11px eyebrow, flare dot pulsing) → client in **gold, 12px/800/.14em** → title in display `clamp(24,2.4vw,40)` + gold "→" → 2px cream progress bar tied to `video.currentTime` via `scaleX`.
  - Bottom-right: `SOUND OFF` pill (40px, 1px line-l, 11px/800/.14em); pressed = cream fill, ink text, unmutes at volume .7.
- **Live bug** (bottom strip, 64px, 3 columns, 1px top border line-l):
  - `LIVE` block: flare bg, ink text, 12px/800/.12em, 8px ink dot pulsing 1.2s.
  - Ticker: track duplicated, `@keyframes tick { to { transform: translateX(-50%) } }` **40s linear infinite**, gap 48px, items separated by a 14×8px **gold mountain glyph** (`clip-path: polygon(0 100%,30% 20%,45% 55%,70% 0,100% 100%)`).
  - Clock: `SAST 14:19` — small label 11px .14em, time in display 26px, left border.
- `h1` is `.sr-only`; no visual headline. (Earlier versions had a giant "SPORTS IS CULTURE" title with the CSS still present — the current "calmer" hero lets the film carry it.)

### 5.2 Manifesto — word-scrub statement
- `padding: clamp(100px,16vw,240px) pad clamp(80px,12vw,200px)`; eyebrow row `(01) The belief` / `Bushkoppies.` with `margin-bottom:48px`.
- Statement split into word spans at `opacity:.12`; GSAP scrub `opacity → 1, stagger .1, ease:none` between trigger `top 75%` and `bottom 45%` (so text "prints in" as you scroll past).
- Coloured fragments: `.blue` on "national religion." and italic `.flare` on "gospel."
- Lower row `grid 7fr / 5fr`, gap `clamp(24px,5vw,90px)`:
  - Left image 4:5 (img 118% tall, −9% margin) with `data-parallax="14"` (yPercent −7 → +7 across parent).
  - Right column: paragraphs `clamp(16px,1.3vw,20px)/1.5`, max 440px, `data-fade` (y 40, opacity 0 → 1.1s expo.out); below, a second image at 62% width, aspect 1000:1500, right-aligned, `data-parallax="18"`.

### 5.3 Highlight reel — pinned horizontal scroll
- Desktop (≥761px): section pins for `track.scrollWidth − innerWidth` (400vw) with `scrub: 1`; GSAP moves the flex track `x: 0 → -dist`, `ease:none`, `invalidateOnRefresh`.
- 5 cards (`100vw × 100svh`, `flex-shrink:0`):
  - Full-bleed `<img>` at 118% width, −9% margin-left; inner **image parallax** `xPercent −8 → +8` as the card crosses the viewport (containerAnimation triggers).
  - Gradient scrim `0deg, ink .85 → ink .1 55% → ink .35`.
  - Bottom info row `auto / 1fr / auto`: **outlined numeral** (transparent fill, 1.5px cream stroke), title `.d` with a `<br>` mid-phrase, right-aligned meta (client in display 28px + discipline in 12px/.14em).
  - Card title rises `yPercent 60, opacity 0 → 1s expo.out` when the card's left edge reaches 60% viewport, reverses on the way out.
- Overlay header: `(02) Highlights` left, `01 / 05` right (computed from progress); 2px progress bar at `top:140px`, gold fill, `scaleX = progress`.
- ≤760px: pin disabled, cards stack vertically at 80svh.

### 5.4 Fixtures — the work index
- Head: `THE / FIXTURES` line-split reveal (left double-height); paragraph max 320px fade-up (right).
- Table columns: `64px 1.1fr 1.6fr .7fr 40px`, gap 20px. Header row 11px/.14em grey with 1px ink bottom border: `No. / Client / Project / Discipline`.
- Row: `padding 22px 0`, 1px `--line` bottom border, `overflow:hidden; isolation:isolate`. `::before` blue panel `scaleY(0)` origin bottom → `scaleY(1)` on hover, **.55s ease-out**; text flips to cream.
- Arrow 28px stroke SVG rotates **−45°** on hover (.5s ease-out).
- **Floating preview**: fixed 4:5 card `clamp(240px,24vw,400px)` following the cursor (`quickTo .6s power3`), x offset +40 clamped to viewport, y centred and clamped; **rotation follows horizontal velocity** clamped ±10° (`quickTo .8s power3`). Hidden via `clip-path: inset(50% 50% 50% 50%)`; opens to `inset(0%)` in `.6s expo.out` on list enter, closes in `.5s expo.inOut` on leave. New image scales `1.25 → 1` in `.8s expo.out`. 5px radial-gradient dot overlay `mix-blend-mode: multiply; opacity:.5`.
- Rows enter staggered (`y:30, opacity:0, stagger:.04, .9s expo.out`, trigger top 85%, once).
- 15 projects; "FULL ARCHIVE →" `.btn` centred below. Touch / ≤760px: preview disabled, rows reflow to `40px 1fr 24px`.

### 5.5 Playbook — the halftone lens (signature interaction)
- Blue section, 2-col grid `1fr / 1.15fr`, `min-height:100svh`.
- Left: `(03) The lens` eyebrow; `LOOK / CLOSER AT / THE WORK.` with italic **gold** "the work."; then 4 rules:
  - `01 LIVE — Converse × Scorpion Kings`, `02 CAMPAIGN — Kaizer Chiefs × Butan`, `03 DESIGN — NBA Africa: WNBA Playoffs`, `04 FILM — Spotify × Tyla`.
  - Each row `56px 1fr auto`, padding 18px 0, hairline top/bottom, resting `opacity:.45`, active `1` (.4s); label display `clamp(32,3.4vw,60)` lh .9.
- Right: **cream stage with a WebGL fragment shader** (`halftone.js`):
  - Renders the hovered project image as **two-colour print**: ink `#161615` key dots at 45° / cell 9px (`r = sqrt(1−luminance)·cell·.66`), plus offset **blue `#2e64f8` overprint** at 26.2° / cell 12.15px masked to saturated areas; paper `#fffee2`.
  - The cursor is a **lens**: circle radius 0.26 (idle drift 0.16 via sin/cos; lerp .08) that reveals the original photo with slight refraction (`uv + (uv−mouse)·−.06·lens`), a wobbly edge (`sin(angle·9 + t·2)·.008`) and a **flare `#f96d3d` ring**.
  - On swap: `cell 9 → 60` in `.45s expo.in`, image loads, `cell → 9` in `.9s expo.out` — dots bloom huge and re-form.
  - Auto-advances every **4.2s** once section hits 60% viewport; hover/click stops the timer. Stage is a link to the project (cursor label "Open"), hint 11px ink bottom-left: "Move to look through the print — tap to open".
  - Fallback (touch/small/lite): canvas hidden, stage shows a plain `background-image` and still swaps when rules are picked.
- ≤1024px: single column, stage 80svh.

### 5.6 Line-up — services as a team sheet
- Ink bg. Head grid-areas `"eye eye" / "title intro"`: gold `(04) Services`, `THE LINE-UP` (`clamp(56,8vw,150)`), right intro (max 380px, cream .72): *"Six positions, one team."*
- Body: `minmax(280px,.8fr) / 1.2fr`, gap `clamp(32px,6vw,110px)`.
- **Pitch** (left, `position: sticky; top:100px`, aspect 300/420, max-height 76svh, faint blue radial glow): SVG line-art pitch (stroke cream .22, 1.2px).
  - Six `.pitch__dot` buttons at % positions: numbered circle `clamp(40,3.6vw,58)` (1.5px cream .5 border, display 800) + role label 10px/.14em.
  - **Active dot**: gold fill, ink number, **double gold halo** `box-shadow: 0 0 0 10px rgba(228,178,31,.14), 0 0 0 22px rgba(228,178,31,.06)`.
  - Dots **idle-float** every frame: `x = home.x + sin(t·0.55 + i·1.7)·amp`, `y = home.y + cos(t·0.43 + i·2.3)·amp·.8`, amp 1.6 (active 0.6), gated by IntersectionObserver.
  - **Draggable**: pointer capture, clamped 7–93% x / 6–94% y, cursor label "Drag"; releasing sets that dot's service active; click still works if not dragged. Enter animation: `scale 0 → 1, back.out(2), stagger .08`.
- **Services list** (right): 6 rows, hairline top/bottom.
  - Head: no. 18px cream .45 → gold; name display `clamp(30,3.4vw,62)` cream .4 → cream + `translateX(8px)` (.6s ease-out); position tag 11px/800/.14em → gold.
  - Accordion opens with **`grid-template-rows: 0fr → 1fr`** (.7s ease-out) — no height measurement needed. Inner `padding-left:72px`.
  - Contains description (`clamp(15,1.15vw,18)`, cream .72, max 520px) + 2–3 work thumbnails (4:3, grayscale → colour on hover, gold client label 10px, cream title 13px).
  - Hovering a row or a dot selects it; **auto-advances every 3.6s** until the user takes over.
- Positions: `01 Strategy — Captain`, `02 Creative development — Playmaker`, `03 Animation — Winger`, `04 Design — Number 10`, `05 Videography — Striker`, `06 Digital & social — Box-to-box`.

### 5.7 Clients — scroll-velocity marquee
- Eyebrow row `(05) Played with` / `2024 — now`.
- Track cloned once for seamless loop; words in display 800 `clamp(56,9vw,170)` lh 1, **alternating solid ink / outlined** (`-webkit-text-stroke: 1.5px ink`, transparent fill); separated by flare mountain glyphs `clamp(40,5vw,90) × clamp(22,2.8vw,48)`.
- Motion in `gsap.ticker`: `x += (1.2 + |lenis.velocity| · 0.25) · dir` px per frame; **direction flips with scroll direction**; wrap modulo one track width. (`dir = -1` when scrolling down → moves left.)

### 5.8 The Wall — infinite draggable collage
- `100svh` (min 620), `cursor: grab`, `touch-action: pan-y`, cream bg.
- ~30 tiles = work images (4 per project, varied): laid out on a wrapping grid, **6 columns desktop / 4 mobile**; cell W `24vw` (mobile 62vw), H = W×1.22; tile width 56–86% of cell with seeded pseudo-random x (`sin(i·91.7)`), every other column shifted down 32% of a cell.
- Each frame: `x = mod(baseX + pos.x, fieldW) − cellW`, `y = mod(baseY + pos.y, fieldH) − cellH` → **endless wrap in both directions**. Drift velocity `(-0.35, -0.18)` px/frame; dragging adds pointer delta to velocity, damping `.6`, springs back to drift at `.04` lerp; tiles get **`skewX(clamp(±8°, vx·0.25))`** while moving.
- Tiles: `grayscale(.15)` → colour + `scale(1.05)` on hover (.9s ease-out); soft shadow. Click opens the project only if pointer moved ≤6px.
- Centre title (pointer-events none, **`mix-blend-mode: difference`** so it inverts over tiles): eyebrow `(06) The wall — drag to explore`, `PROOF IS / IN THE PLAY.` `clamp(64,11.5vw,230)`; enters `yPercent 30 → 0, 1.4s expo.out`. Cursor label "Drag".

---

## 6. Motion system

### 6.1 Easing & duration tokens

| Token / GSAP ease | Value | Used for |
|---|---|---|
| `--ease` | `cubic-bezier(.7, 0, .2, 1)` | general CSS transitions |
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` | hover fills, underlines, preview clip, cursor bubble, accordion |
| `expo.out` | – | all reveals, parallax settle, dot bounce |
| `expo.inOut` | – | loader exit, ridge wipe |
| `expo.in` | – | halftone dot bloom |
| `power2.inOut` | – | loader counter |
| `power3` | – | cursor / preview follow (`quickTo`) |
| `back.out(2)` | – | pitch pins entering |
| `elastic.out(1,.5)` | – | active pin "pop" when selected |

- Micro-interactions .3–.6s · reveals .9–1.1s · big transitions 1–1.4s · pinned scrub 1 · loader 2.64s total.
- Staggers: `.04` (rows), `.08` (headline lines, pins), `.1` (manifesto words, hero chrome).

### 6.2 Smooth scroll engine
- **Lenis 1.1.13**: `{ lerp: 0.1, wheelMultiplier: 0.95 }`, driven manually from `gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)`, `lenis.on('scroll', ScrollTrigger.update)`. `html.lenis` class set. Disabled for reduced motion.
- Anchor links: `lenis.scrollTo(target, { duration: 1.6 })`.
- One `ScrollTrigger.refresh()` after fonts + loader, again on `window.load`.

### 6.3 Reveal primitives (shared)
- `[data-split]`: split by `<br>` into `.line` (overflow hidden, padded/tracked to avoid clipping glyphs) → inner `<span>` starts `yPercent:110`, animates to `0`, `1.1s expo.out`, `stagger .08`, trigger `top 88%`, once. Line wrappers then get `overflow:visible` so descenders/italics aren't cut.
- `[data-fade]`: `y:40, opacity:0 → 1.1s expo.out`, trigger `top 90%`, once.
- `[data-parallax="N"]`: `yPercent −N/2 → +N/2`, `ease:none`, scrub across parent's full pass.
- Manifesto word scrub (opacity .12 → 1, stagger .1).
- Every `requestAnimationFrame`/`gsap.ticker` loop (halftone, pitch float, marquee, wall) checks an **IntersectionObserver** flag and skips work off-screen.

### 6.4 Performance & fallbacks
- `prefers-reduced-motion: reduce`: kills all animations/transitions globally, skips Lenis, loader, halftone, pin, marquee and parallax; manifesto words forced visible; wall only moves when dragged.
- Lite mode: `saveData` or `2g` connection → no hero video, no WebGL.
- Cursor + hover previews only when `(hover:hover) and (pointer:fine)`.
- Hero poster preloaded `fetchpriority="high"`; demo reel images lazy except first; fonts preloaded.
- Canvas DPR capped at 2.

---

## 7. Tech stack as shipped

- **Static HTML** (`index.html`, hand-written, `data-page="home"`) + **one CSS file** with CSS custom properties and `clamp()`-driven fluid type. No framework, no build step, no Tailwind.
- **GSAP 3.12.5 + ScrollTrigger** (cdnjs) and **Lenis 1.1.13** (unpkg) via script tags.
- Vanilla JS split into `data.js` (project data) → `app.js` (chrome, loader, transitions, cursor, reveals, lenis, form) → `home.js` (section builds + animations) → `halftone.js` (WebGL class).
- Nav/footer/cursor/grain/wipe are **injected by JS** from template strings; sections like reel cards and fixture rows are generated from `BK_PROJECTS`.
- **Content**: 15 projects, each with slug, client, title, short name, discipline, hero + gallery images, YouTube IDs; case pages `/work/{slug}`.
- **SEO**: descriptive title, meta description, canonical, OG/Twitter (1200×630), `theme-color`, JSON-LD `Organization`, web manifest, favicons.
- CSS is cache-busted with `?v=26` (they iterate in public — the stylesheet literally carries v3→v9 changelog comments).

---

## 8. Rebuilding this for a wider-reaching agency

**Keep (the system):**
1. Paper-and-ink palette with 2–3 signal colours and one full-bleed colour section for rhythm.
2. Heavy condensed display + wide grotesk body, clamp-based fluid scale, 11–13px tracked uppercase labels.
3. A single organising metaphor that labels every section (instead of Portfolio / Services / Clients).
4. The motion vocabulary: line-split reveals, scrubbed statement, one pinned horizontal reel, one signature WebGL/canvas moment, hover previews, one draggable "endless" field, velocity marquee, full-screen intro ident, ridge/curtain page wipe.
5. Discipline details: hairline borders, pill buttons only, `mix-blend-mode` chrome, custom cursor with contextual labels, film grain, generous `clamp(100px, 12vw, 180px)` section padding, reduced-motion and lite fallbacks.

**Change (to not be a sports clone and to speak to more industries):**
- **Metaphor**: swap "matchday" for a broadcast/editorial/studio metaphor that fits all your clients — e.g. *Now Playing / Reel / Index ("The Index" instead of Fixtures) / The Craft (Process) / The Studio (Team) / The Wire or The Board* — or an editorial "Issue 01 / Feature / Dispatch / The Archive" system. Keep the mechanism (a distinct named section + eyebrow numbering `(01)–(06)`), change the vocabulary. Some pieces already generalise: "Now showing", "On air", "Highlights", "Played with", "Kick-off", "The wall".
- **Services as formation**: keep the pitch/pins idea only if it fits your positioning; otherwise the same interaction works as a stage, a dial, a map, a colour wheel or a desk layout. Auto-advance + hover-select + draggable pins is the reusable pattern.
- **Palette**: keep the *contrast structure* (warm paper, near-black, one loud full-bleed section) but pick your own cream/ink/signal hues so the site doesn't read as a Bushkoppies reskin.
- **Copy**: write your own manifesto and positioning — theirs is specific to South African sport as "national religion". Your wider remit should say so explicitly in the manifesto and hero credit.
- **Fonts**: license Nudge (Very Cool Studio — desktop + web licence) or use Anton / Barlow Condensed ExtraBold Italic + Archivo (wdth) as lookalikes.
- **Images**: everything hinges on strong photography — the site uses full-bleed films, 4:5 and 3:4 portraits and 4:3 crops. Plan a shoot or a curated asset library up front.

**Build order that mirrors how the original is assembled:**
1. Design tokens in CSS `:root` (colour, pad, ease, display/body font stacks) + type classes `.d`, `.eyebrow`, `.btn`.
2. Static HTML skeleton of the 9 sections with real copy.
3. `app.js`: nav, Lenis + GSAP wiring, reveal primitives (`data-split`, `data-fade`, `data-parallax`), grain, cursor, clock, footer.
4. Home sections in order of complexity: fixtures → clients marquee → reel pin → line-up → wall → playbook WebGL.
5. Loader ident + ridge page wipe last (they depend on everything else being ready).
6. QA: reduced motion, touch, ≤760px, slow network.
