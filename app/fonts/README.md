# Self-hosted fonts

All four families are licensed under the **SIL Open Font License 1.1** — free to bundle,
self-host and use commercially. Files are the Latin subsets served by Google Fonts
(captured 2026-12-21) and are loaded with `next/font/local` in `lib/fonts.ts`.

| File | Family | Weight / style | Source |
|---|---|---|---|
| `anton-400.woff2` | Anton | 400 normal | Google Fonts |
| `barlow-condensed-800-italic.woff2` | Barlow Condensed | 800 italic | Google Fonts |
| `archivo-var.woff2` | Archivo (variable) | 100–900, width 62–125% | Google Fonts |
| `jetbrains-mono-var.woff2` | JetBrains Mono (variable) | 400–500 | Google Fonts |

Note: these Latin subsets include `€` and `$` but not the Naira sign (`₦`, U+20A6). The CSS stacks in
`lib/fonts.ts` / `app/globals.css` fall back to system fonts (Arial / Segoe UI / Noto Sans / DejaVu)
for that glyph on the web; the brief PDF embeds a full Archivo TTF from `lib/brief/fonts/`.

OFL licence: https://openfontlicense.org / https://fonts.google.com/

Upgrade path: swap any family for a licensed display face later by replacing the file
and updating `lib/fonts.ts` — consumers only reference the `--display*` / `--body` /
`--mono` tokens in `app/globals.css`.
