# 01 — God prompt: Date Creator "Pro" UX/UI and graphics upgrade (Plan C)

> Paste everything below the line into a coding agent that has the handoff package
> (`CLAUDE.md`, `app/index.html`, `qa/`, `reference/`). This prompt is phased. **Stop after every
> phase, write the phase report, and wait for the owner's go-ahead.** Do not merge phases.

---

## ROLE AND OUTCOME

You are a senior UI engineer and product designer. You are upgrading an existing, working,
single-file static web app (**Date Creator**, SoCal date planner, `app/index.html`, ~525 KB) to
a professional, calm, luxurious, *trustworthy* mobile-first product. The aim is not to add
features. The aim is a **clear hierarchy**: when the app opens, a ready-to-use date is the first
thing on screen. Powerful tools (Explore, Pair it, manual Build, Dates, Saved, Trends, Beach,
weekend routes, OC walks) stay one tap away.

The quality bar is a "Spotify-grade" first screen: one obvious thing to do, everything else
discoverable. The visual bar is "accessible luxury": editorial type, layered depth, metallic
accents, restrained motion. It is **not** decorative clutter or a WebGL demo.

## NON-NEGOTIABLE CONSTRAINTS (violating any one is a failed phase)

1. Static HTML/CSS/JS only. No framework, bundler, backend, auth, API keys/secrets, WebGL engine,
   blockchain, paid integration, analytics SDK, or CDN JS library. Fonts already come from Google
   Fonts (Cormorant Garamond, Great Vibes). Do not add others.
2. Keep the release as **one `index.html`**. Optional static assets (category illustrations) may sit
   in `assets/` **only if** the app still works and looks complete when `assets/` is missing.
   Fall back to inline SVG.
3. Preserve the storage key `dateCreatorSoCal.v1`, all existing state fields, all place/pair/pack/
   trend **IDs**, and every feature: Explore, Pair it, manual Build (up to 8 stops, reorder, timing),
   Dates (pairs, weekends, OC walks), Beach, Saved (notes, ratings, memories, export/import), Trends,
   Music, extra-readable mode, age gate, Apple Maps routing, share/SMS/copy, undo.
   New state fields must be **optional, defaulted and sanitised** in `cleanState()` and added to the
   `importBackup()` key whitelist. Old backups must import unchanged.
4. Routing contract: `route()` must keep: no `source` param; last valid stop is `destination`; every
   earlier stop is an ordered `waypoint`; `mode` preserved; empty plan gives `''`. Do not change it.
5. Brand: burgundy `#6B0D24`, champagne `#D8B781`, ivory `#F8F3E8`, blush `#E7C2C7`, charcoal
   `#2B2B2B`. Great Vibes **only** for the "Date Creator" wordmark. Cormorant Garamond for editorial
   headings. System sans for every control, label and body text. Keep the embedded crest
   (`#brandCrest`); do not redraw it.
6. Honesty: never invent venue facts (hours, prices, ratings, addresses, availability, travel
   times, "open tonight"). Unknown stays "Unknown" or "Not checked". Never show a stock or
   illustrative photo in a venue's photo slot. Food categories show food, never people as the subject.
7. Accessibility: WCAG 2.2 AA. Every interactive target ≥ 44×44 CSS px. Visible `:focus-visible`.
   Full keyboard operation. `prefers-reduced-motion` respected (no transform animation, no parallax,
   no shimmer). Extra-readable mode still works. Semantic buttons/links/labels. Meaningful `alt`
   or `alt=""` for decoration.
8. Public repo: no private links (no Notion URLs), no personal data, no secrets in any file.
   Also fix the user-facing copy "Keep sensitive notes in Notion" (Saved screen). Users of a public
   app do not use the owner's Notion. Replace it with "Saved only in this browser. Export a backup
   to move or keep your dates."
9. Never overwrite `app/index.html` in place without first copying it to
   `app/index.baseline.html` (byte-identical, verify SHA-256
   `cb7345bb768bf0c72b51a49a59265e13581829bf9d01ef0ac914ff92e354e30f`).

## FACTS ABOUT THE CURRENT SOURCE (verified 2026-12-05; re-verify)

- 547 places (OC 219, LA 86, IE 107, SD 135); 525 pairs; 118 packs; 19 trends. `DATA` line 2 has
  372 rows; 175 more are pushed at `DATA.push(...places)` (around runtime line 257).
- Views (hash and `go()` names): `home`, `discover` (Explore), `dates`, `builder` (Build), `beach`,
  `saved`, `trends`. Unknown names silently render Home (`go('build')` shows Home). Add hash
  aliases `#explore→discover` and `#build→builder`.
- CSS debt: **5 `<style>` blocks, 4 `:root` token sets, ~189 unique hex colours, 49 `!important`**.
  Final tokens live in `<style id="signature-brand">` (`--rose:#6b0d24`, `--gold:#d8b781`, `--ease`).
- `imageHTML(x)` hotlinks `IMAGES[id]` entries `[url, sourcePage, alt]` (443 IDs, scraped from
  venue/press/CDN hosts, **no licence recorded**). The fallback is the text `"{city} · Photo unavailable"`
  over an `"OC ✳"` stamp. One entry (OC33) credits a Reddit thread as "source".
- `CATART` gives pastel, off-brand category colours (greens, purples). Replace it in the visual
  layer and keep the keys.
- Home: brand hero (crest, wordmark, tagline, search, Surprise me, Browse dates) fills the first
  ~580 px at 390×844. The first actual date ("Picked for your region") starts at ~y=900, **below the fold**.
  `home()` picks `featured` = first combo whose stops all have images. It is deterministic, so the
  same date shows every visit.
- Dates: tabs + 4 region tiles + 3 filters push the first date card below the fold.
- `pickDifferent()` avoids only the *immediately* identical pair. `undoDate` is single-level.
- Header has a prominent "♫ Music" pill (chiptune synth). Keep the feature and demote the control.
- `Z={OC:'♎',LA:'♌',IE:'♐',SD:'♓'}` zodiac glyphs are leftovers from the superseded celestial brand.
  Stop rendering them.
- Contrast (computed): champagne on ivory **1.72:1 (fails, never use for text or icons on light)**;
  burgundy on ivory 11.1; charcoal on ivory 12.8; champagne on burgundy 6.45; charcoal on
  champagne 7.42; `#8A6130` (gold-ink) on ivory 4.95; `#655557` (muted) on ivory 6.35;
  burgundy on blush 7.57.

## ARCHITECTURE RULE FOR CSS

Do **not** rewrite the legacy CSS in this project. Append one new block **last** in `<head>`:
`<style id="dc-system">`. It wins by source order. New components use a `dc-` class prefix.
Base resets use `:where()` (zero specificity) so they never fight component rules. If a legacy
`!important` rule blocks a new component, remove **that one** legacy declaration and list it in
the phase report. Do not reach for more `!important`. Legacy cleanup is a separate later task with
screenshot diffs.

JS changes: keep the existing function names and signatures. Add new functions next to the ones
they extend. Keep inline `onclick` handlers working. New handlers may use `addEventListener`.

---

## PHASE 0 — Safety net (no visual change)  → STOP & REPORT

1. Copy the baseline (rule 9). Bump `<title>` to `Date Creator — Signature S3` and
   `data-release="signature-s3-YYYYMMDD"` (only in the candidate).
2. Add `qa/check_integrity.mjs` (Node ≥18, no deps). It extracts the `<script>`, runs
   `new Function(src)` to check syntax, and runs the app in a minimal DOM stub or via Playwright if
   available. Then assert: 547 unique IDs, region counts, 525 pairs with resolvable endpoints,
   118 packs, 19 trends, `storeKey==='dateCreatorSoCal.v1'`, route contract (1/2/3 stops, empty).
   Print JSON. Exit non-zero on failure.
3. Fix `scripts/shoot.js`-style screenshot tooling to use real view names
   (`discover`, `builder`). Capture `home, discover, dates, builder, saved, trends, beach` at
   **320×640, 390×844, 430×932, 1280×800**, in default and reduced-motion modes.
4. Add the hash aliases (`explore`, `build`).
**Report:** hashes before/after, integrity JSON, screenshot list, the 49 `!important` locations.

## PHASE 1 — Design tokens, type, buttons, focus  → STOP & REPORT

### 1.1 Tokens (put in `:root` inside `#dc-system`)

```css
:root{
  /* brand */
  --dc-burgundy:#6B0D24; --dc-burgundy-800:#5A0A1E; --dc-burgundy-900:#4A0919;
  --dc-champagne:#D8B781; --dc-champagne-300:#E9D5B0; --dc-champagne-100:#F3E6CC;
  --dc-gold-ink:#8A6130;            /* gold text on light: 4.95:1 on ivory */
  --dc-ivory:#F8F3E8; --dc-paper:#FFFDF8; --dc-blush:#E7C2C7; --dc-blush-100:#F5E4E3;
  --dc-charcoal:#2B2B2B; --dc-muted:#655557; --dc-line:#E2D5C5; --dc-line-strong:#CDB9A3;
  /* semantic */
  --dc-bg:var(--dc-ivory); --dc-surface:var(--dc-paper); --dc-fg:var(--dc-charcoal);
  --dc-accent:var(--dc-burgundy); --dc-on-accent:#FFFDF8;
  --dc-focus:var(--dc-burgundy);    /* on light */
  --dc-focus-on-dark:var(--dc-champagne);
  /* type */
  --dc-font-ui:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --dc-font-serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;
  --dc-font-script:"Great Vibes","Snell Roundhand","Apple Chancery",cursive;
  --dc-t-display:clamp(2rem,1.6rem + 2vw,2.75rem);   /* serif 600, lh 1.08 */
  --dc-t-h1:1.875rem; --dc-t-h2:1.5rem; --dc-t-h3:1.25rem; /* serif 600-700, lh 1.15 */
  --dc-t-body:1rem; --dc-t-small:.875rem; --dc-t-label:.8125rem; /* label = caps, tracking .08em, 600 */
  /* space (4pt) */
  --dc-s1:4px;--dc-s2:8px;--dc-s3:12px;--dc-s4:16px;--dc-s5:20px;--dc-s6:24px;--dc-s8:32px;--dc-s10:40px;--dc-s14:56px;
  /* radius */
  --dc-r-sm:8px; --dc-r-md:14px; --dc-r-lg:22px; --dc-r-pill:999px;
  /* elevation (burgundy-tinted) */
  --dc-e1:0 1px 2px #3b18200f,0 2px 8px #3b18200a;
  --dc-e2:0 2px 4px #3b182010,0 10px 28px #3b182014;
  --dc-e3:0 6px 12px #3b182014,0 24px 56px #3b18201f;
  --dc-inner-hi:inset 0 1px 0 #ffffffb3;
  /* motion */
  --dc-d-fast:120ms; --dc-d-base:200ms; --dc-d-slow:320ms; --dc-d-xslow:480ms;
  --dc-ease:cubic-bezier(.2,.75,.25,1);          /* standard (matches legacy --ease) */
  --dc-ease-emph:cubic-bezier(.3,0,0,1);         /* sheets, hero entrance */
  --dc-ease-exit:cubic-bezier(.4,0,1,1);
  /* layout */
  --dc-safe-b:env(safe-area-inset-bottom,0px); --dc-nav-h:64px; --dc-maxw:1120px;
}
```

Rules: body text ≥16px (≥18px in `.readable`), line-height 1.5. Small text never below 14px
(raise the current 13px `small`). No text in champagne on light surfaces; use `--dc-gold-ink`.
Kickers/eyebrows use `--dc-gold-ink` on light and `--dc-champagne` on burgundy.
Numbers in times/prices use `font-variant-numeric: tabular-nums`.

### 1.2 Button system (`.dc-btn`)

| Variant | Use | Default | Hover (pointer:fine) | Active | Disabled |
|---|---|---|---|---|---|
| `--primary` | one per view: "Open this date", "Save date" | bg burgundy, text paper, `--dc-e1` + inner highlight | bg `--dc-burgundy-800`, `--dc-e2` | bg `--dc-burgundy-900`, `transform:scale(.98)` | `aria-disabled="true"`, bg `#6B0D2459`, cursor not-allowed, no hover |
| `--secondary` | "Swap a stop", "Pair it", "Details" | bg paper, 1.5px burgundy border, burgundy text | bg `--dc-blush-100` | bg `--dc-blush` | border/text 45% alpha |
| `--tertiary` | "Another idea", "See all" | transparent, burgundy text, underline offset 3px on hover | bg `#6B0D240D` | bg `#6B0D241A` | 45% alpha |
| `--signature` | max one per screen, on burgundy surfaces only | bg linear-gradient(180deg,#E9D5B0,#D8B781 55%,#C9A56C), text charcoal (7.4:1), 1px `#FFF6` inner highlight | brighter top stop | scale(.98) | not used disabled |
| `--quiet-danger` | Remove/Clear | transparent, charcoal text, 1.5px `--dc-line-strong` | text burgundy | — | — |
| `--icon` | heart, close, move | 44×44 circle, 24px icon | bg `#6B0D240D` | scale(.94) | — |

Shared: `min-height:44px` (lg = 52px for hero CTA); padding `0 20px`; radius `--dc-r-pill`;
font `600 1rem/1 var(--dc-font-ui)`; `gap:8px` icon+label; `transition: background-color, box-shadow,
transform var(--dc-d-fast) var(--dc-ease)`. **Focus:** `:focus-visible{outline:2px solid var(--dc-focus);
outline-offset:2px}`; on burgundy surfaces use `--dc-focus-on-dark`. **Loading:** `aria-busy="true"`,
label kept for width, 16px spinner (border animation, static dot in reduced motion).
**Toggle:** `aria-pressed` drives a filled style (heart, lock). Visible text label wins over icon-only.
Icon-only buttons need `aria-label`. Icons: inline SVG, 24×24 viewBox, 1.75 stroke, round caps,
`currentColor`. Lucide (ISC licence) shapes may be **copied as paths** with the licence noted in
Credits. Never load an icon font or CDN.

**Acceptance:** contrast table for every variant/state ≥4.5:1 text, ≥3:1 boundaries/focus;
keyboard tab order screenshot; all buttons ≥44px (script: measure `getBoundingClientRect` of every
`button,a,[role=button],input,select` in all views at 320px → zero under 44 in either dimension
except inline text links inside paragraphs).

## PHASE 2 — Components and image treatment  → STOP & REPORT

Build these as small string-template functions next to the existing ones (`tile`, `card`,
`comboCard`, `builderPanel`). Old functions may delegate to them. Keep their names.

1. **`dc-card` (place card).** Media 16:10 (`aspect-ratio` reserves space, so CLS stays at 0).
   Radius `--dc-r-md`, `--dc-e1` → `--dc-e2` on hover (pointer:fine only), 1px `--dc-line`.
   Body: kicker (city · category, caps label), serif h3, one-line facts row
   (duration · price band or "Price unknown" · evidence badge), description clamped to 3 lines,
   actions row (Details secondary, Pair it secondary, + Add primary-small). Heart = icon toggle top-right
   over media, on a 40% charcoal scrim circle for contrast.
2. **`dc-art` (category illustration, the no-photo fallback).** An inline SVG per category,
   built from the existing `CATART` motifs (plate, tree, wave, cup, leaf, arch, art, moon, spark),
   re-coloured to brand. Background is a linear-gradient burgundy→`#8E2A44` (food, culture) or
   blush→ivory (parks, beaches, views, third spaces). Motif is a 1.5px champagne/burgundy line, with a
   soft 8% radial glow. The caption chip reads **"No verified photo yet"** (not "Photo unavailable").
   Remove the city stamp and the `✳`. Decorative SVG has `aria-hidden="true"`.
   This is clearly artwork, never a photo, so it is honest.
3. **Image treatment for real photos.** `object-fit:cover`; 1px inner border `#0000000f`; bottom
   scrim `linear-gradient(transparent 55%, #2B2B2B99)` only when text overlays; credit chip
   bottom-left (12px is allowed only for the credit chip, which has `title` + link). `loading="lazy"`,
   `decoding="async"`, width/height or aspect-ratio set. Fade in on `load` (opacity 0→1, 200ms).
   Skip the fade in reduced motion. **Render a photo only if its record carries a licence** (Phase 3).
4. **`dc-skeleton`.** Blocks in `--dc-blush-100`, with a shimmer `linear-gradient(100deg,transparent 30%,
   #ffffff8c 50%,transparent 70%)` at background-size 200%, 1.2s linear, max 3 iterations, then static.
   Reduced motion: static. Use it while images load and while a suggestion is computed
   (keep ≤300ms; do not fake delays).
5. **`dc-chip` / segmented control.** 36px visual height inside a 44px hit area. Selected =
   burgundy bg + paper text + check icon (not colour-only). Horizontal scroll rows get
   `scroll-snap-type:x proximity` and a right-edge fade mask.
6. **`dc-sheet` (bottom sheet).** Use the existing native `<dialog id="dialog">` with `showModal()`
   (it already gives focus trap, Esc and inert background). Mobile: anchored bottom, `max-height:88dvh`,
   radius `--dc-r-lg` top, 36×4 grab bar (decorative), sticky header with title + 44px close,
   sticky footer for the primary action with `padding-bottom:calc(16px + var(--dc-safe-b))`.
   Desktop ≥768px: centred, 560px wide. Enter: translateY(24px)→0 + opacity, 320ms `--dc-ease-emph`.
   Backdrop `#2B2B2B66` + `backdrop-filter:blur(2px)` (skip if unsupported). Return focus to the
   invoking control on close. Use it for: Filters, Preferences, Venue details, Swap a stop,
   confirmations.
7. **`dc-timeline` (Build + plan view).** A vertical rail: 2px `--dc-line-strong` line, 12px node
   (filled burgundy for a stop, hollow for a gap). Each stop row: time (tabular) left column 64px; content
   right: name (serif 1.25rem), city · category, duration stepper (−/+ 15 min, 44px buttons, with the
   existing number input kept for keyboard), lock toggle, overflow (Move up/down, Details, Remove).
   Each gap row: "Travel + buffer · 30 min (your estimate)", editable. **Never label it a travel time.**
   Crossing midnight shows "+1 day" text. Summary bar: start–end, total minutes at stops, mode.
   Reorder: keep ↑/↓ buttons (accessible), keep drag as enhancement.
8. **Evidence badge `dc-evidence`.** Four states, text + icon, never colour alone:
   `Checked {Mon YYYY}` (source-checked with date) · `Listed` (has address or source, not checked) ·
   `Not checked` (only name/city/description) · `Mobile – confirm location` (`mobile` true).
   Style: 24px pill, 1px border, charcoal text, small icon. The status text explains it in the venue sheet.
9. **Empty states `dc-empty`.** Line illustration (reuse `dc-art` motif at 64px), one sentence and
   one action. Copy: Saved: "No saved dates yet." + "Find a date". Favorites: "Tap ♡ on any place to
   keep it here." Search no results: "No places match "{q}"." + "Clear search". No pairs:
   "No dates match these filters." + "Reset filters". Pool exhausted: see Phase 4.
10. **Toast.** It already exists. Restyle: charcoal bg, paper text, radius 12, bottom above nav,
   `role="status" aria-live="polite"`. Undo toasts carry an "Undo" text button (44px).
11. **Bottom nav.** 5 items kept (Home, Explore, Build, Dates, Saved). Active = burgundy text +
   2px top indicator + `aria-current="page"`. Build badge shows the stop count. Height 64 + safe area.
   Paper background with `backdrop-filter:saturate(1.4) blur(12px)` over translucent paper.

**Acceptance:** component sheet screenshot (all states) at 390 and 1280; no horizontal overflow at
320px; CLS < 0.05 on Home with throttled images; zero "Photo unavailable" strings remain.

## PHASE 3 — Trust layer: venue sheet, photo gating, credits  → STOP & REPORT

1. **Photo record schema (backward compatible).** Extend `IMAGES[id]` entries from
   `[url, sourcePage, alt]` to `[url, sourcePage, alt, licence, author, licenceUrl, kind, checked]`,
   where `kind ∈ {venue-permission, commons, press-permission, illustrative}`. Add a constant
   `SHOW_UNCLEARED_PHOTOS=false`. `imageHTML` renders a photo only when `licence` is present, or when
   the flag is true (owner decision). Otherwise it renders `dc-art`. **Do not delete** the existing 443
   entries. They are research, gated, not removed.
2. Seed licensed photos for the landmark IDs listed in `08_photos.md` (Wikimedia Commons file pages,
   with author + licence). Credit format: `Photo: {author} / Wikimedia Commons / {licence}` with links
   to the file page and the licence. Apply overlays in CSS only (never bake into pixels, because
   CC BY-SA adaptations must be re-licensed).
3. **Venue sheet** (replaces the `openPlace` modal body, same function name). Order: media → name
   (serif h2) + category/region chips → evidence badge → "Good for" one-liner (from `desc`) → facts grid
   (Address or "Address not on file", Hours or "Hours not checked", Price band or "Price unknown",
   Typical visit "{duration} min (estimate)") → actions (Add to date primary, Pair it secondary, Open in
   Maps tertiary, Listing/Social source links) → reviews block (existing `review()`, where "service" is
   shown only from the dedicated service score) → your notes/rating (private). **Always render the
   sheet**, even when `detailsSource()` returns `''` today.
4. **Credits screen** (`#credits`, linked from footer and from every credit chip): photo credits
   table (place, author, licence, source link), icon licence (if Lucide paths used), fonts (OFL),
   map handoff note, and data disclaimer ("Places, hours and prices change. Check before you go.").
**Acceptance:** for all 547 IDs, opening details renders a non-empty sheet (script); zero photos
without licence render when the flag is false; every rendered photo has a working credit link.

## PHASE 4 — Home: one suggested date above the fold  → STOP & REPORT

### Layout at 390×844 (must fit above the fold, header included)
- Header 56px: small crest 36px + wordmark (Great Vibes 26px, champagne on burgundy) + a 44px icon
  button "Preferences" (sliders icon). Music moves into Preferences ("Background tune").
- **Suggested date card** (`dc-hero-plan`), radius 22, burgundy gradient-mesh surface (Phase 6):
  - Row: region chip ("Orange County ▾", opens Preferences) + kicker "SUGGESTED DATE".
  - Title (serif 28px, paper): `{cluster} · {roleA} + {roleB}` (for example "Irvine Spectrum · Taste + Shows").
  - Two stop rows, each 72px: 56px thumb (`dc-art` or licensed photo) · name · "City · Category ·
    {band|Price unknown}" · lock toggle (44px).
  - Facts line (champagne-300 on burgundy): "~{sum durations + 30} min · {bands summary} · {n} details not checked".
  - "Why this works" (1 line, generated only from data): "Two different activities in one area ·
    {free/low-cost where known}". No adjectives that are not in the data.
  - Actions: **"Open this date"** (signature button, 52px, full width) → `replacePlan(ids, combo)` +
    timeline view. Below it, a row: "Swap a stop" (secondary on dark) · "Another idea" (tertiary on dark).
- Below the fold: search field, mood grid (4), "More ways to go out" chips, region tiles, feed.
  The large crest hero becomes a compact brand band *below* the plan, or moves to an About sheet.
  Keep the "Surprise me" behaviour available as "Another idea".

### Logic (pure functions, unit-testable)
- `suggest(region, prefs, seen)`: candidates = `combos(region)` filtered by prefs (budget: exclude a
  pair only if a stop's band is *known* and above the cap; unknown bands pass with a visible
  "price unknown"), minus `seen`. Score = evidence completeness (addr+src+hours present per stop,
  0–6) + preference match. Tie-break with a **daily seed** (`YYYY-MM-DD + region`) so the suggestion is
  stable through the day and does not change on every reload.
- **Bounded no-repeat:** `state.seen = {OC:[pairId…], …}` holds up to 60 per region. "Another idea"
  adds the current pair to `seen`. When the pool is exhausted, show a `dc-empty` state: "You've seen all
  {n} {region} dates that match. Start over or widen your preferences." Two buttons: "Start over"
  (clears `seen[region]`) and "Change preferences".
- **Lock & swap:** locking stop A and tapping "Swap a stop" opens a sheet listing alternatives for B:
  first the curated partners `pairsFor(get(A))` (excluding the current pair), labelled "Curated pair";
  then same-cluster places with a different category than A, labelled "Nearby, not a curated pair".
  Picking one replaces B only. A stays.
- **Undo stack:** `undoDate` becomes an array (max 5) and `undoPlan()` pops. Every replacement shows
  a toast with "Undo".
- **Preferences sheet:** region (4 + "Any region": explicit multi-region, never a silent region jump),
  budget cap (Free / $ / $$ / Any), time of day (Morning / Afternoon / Evening; only sets the default
  start time: 10:00 / 13:00 / 18:00), mood (Romantic views / Adventure / Food & drink / Culture, which
  maps to existing categories). Store as `state.prefs`. Defaults are visible ("Showing: Orange County ·
  Any budget · Evening").
**Acceptance:** at 390×844 the plan title, both stops and "Open this date" are fully visible without
scrolling (screenshot plus a script check that the CTA's `bottom` < `innerHeight`). Lock A then swap
B 10× never changes A. 30 "Another idea" taps in OC give 30 distinct pairs. Undo restores the exact prior
plan, timing included. Old backups import. `randomPlan(true)` no longer jumps regions unless "Any
region" is selected.

## PHASE 5 — Build timeline, share link, calendar  → STOP & REPORT

1. Re-skin `builderPanel()` with `dc-timeline` (Phase 2.7) and keep every control and id
   (`time-`, `gap-`, `end-`, `daySummary`, `draftShare`).
2. **Share link:** `#plan=OC01,OC05&at=1080&m=driving&t=Title` (IDs + start + mode + optional
   title, ≤ 8 IDs, validated against `get()`). Opening such a link shows a read-only plan preview
   with "Use this date" (it never overwrites the current plan without a tap; it uses `replacePlan`, so
   undo works). Add a "Link" share option next to Messages/Share/Copy.
3. **Add to calendar (.ics):** generate `text/calendar` via a Blob download. One VEVENT spanning first start
   → last end, with local floating times and no TZ claims. DESCRIPTION = `planText()`. Include the Apple Maps
   route URL. Escape commas/semicolons/newlines per RFC 5545. Filename `date-creator-{slug}.ics`.
4. "We went" button on saved dates. It sets `saved[i].went = ISODate` (local only) and feeds the pilot
   metric (see `06_success.md`).
**Acceptance:** share links round-trip for 1/2/8 stops. Malformed `#plan=` (unknown IDs, >8,
script) is rejected with a toast and no state change. The .ics imports in Apple Calendar and Google
Calendar (manual check, report environment).

## PHASE 6 — Graphics and motion polish (CSS/SVG only)  → STOP & REPORT

All effects are progressive enhancement: wrapped in `@media (prefers-reduced-motion:no-preference)`
and/or `@supports`. None blocks first paint. Animate only `opacity` and `transform`.

1. **Gradient mesh surface** (hero plan card, brand band):
   ```css
   .dc-mesh{background:
     radial-gradient(120% 80% at 12% 0%,#8E2A44 0%,transparent 55%),
     radial-gradient(90% 70% at 100% 20%,#4A0919 0%,transparent 60%),
     radial-gradient(70% 60% at 70% 110%,#D8B78126 0%,transparent 60%),
     linear-gradient(160deg,#6B0D24,#4A0919);}
   .dc-mesh::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E");
     mix-blend-mode:overlay;}
   ```
   Add a 1px champagne hairline frame inset 6px (`box-shadow: inset 0 0 0 1px #D8B78159`) for the
   "engraved card" look from the brand board.
2. **Gold sheen (one-shot):** on the hero card and crest only, `::after` with a
   `linear-gradient(105deg,transparent 40%,#F3E6CC59 50%,transparent 60%)` translated −120%→120% in
   1.2s, `animation-iteration-count:1`, 600ms delay. Never loops. Never on text.
3. **Depth/parallax:** `@supports (animation-timeline: scroll())`: the crest in the brand band moves
   `translateY(0→-16px)` and the mesh `translateY(0→8px)` over the first 400px of scroll. No JS
   scroll listeners. Max displacement 24px.
4. **Entrance choreography:** Home plan card fades+rises 12px (320ms emph), the stop rows stagger
   60ms, the CTA last. On "Another idea", the card content cross-fades (200ms) and the old content leaves
   with `--dc-ease-exit`. No layout jump: the card height is locked during the swap.
5. **View transitions:** if `document.startViewTransition` exists, wrap `go()` renders (same-document)
   with a 200ms cross-fade. Name the plan card `view-transition-name:dc-plan` so Home→Build morphs.
   Fallback: an instant swap.
6. **Micro-interactions:** heart toggle scales 1→1.18→1 (240ms) plus a 6-particle SVG burst in champagne
   (CSS only). Lock toggle rotates the shackle 0→-20° (160ms). "Added" button morphs its label to
   "✓ Added" (cross-fade 120ms). Stepper buttons give a 1.5px inset press. Haptics: none (no
   `navigator.vibrate`).
7. **Ambient:** keep the existing `rrSpark`/`twinkle` keyframes only inside the brand band, max 3
   sparks, `animation-iteration-count:2`. Remove the zodiac glyphs.
**Performance acceptance:** Lighthouse mobile (local file served via `python3 -m http.server`):
Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 90, CLS < 0.1, LCP ≤ 2.5s (simulated
throttling). No long task > 200ms after load from the new code. Reduced-motion screenshots show
identical layout with no animation.

## PHASE 7 — Release QA  → FINAL REPORT

Run: integrity script, route tests, 44px audit, axe-core (inject the local copy in the test harness
only, never ship it) on all 7 views + 3 sheets, keyboard walkthrough (Home → Open this date → Save →
Saved → Export), storage-denied mode (`localStorage` throwing), offline mode (fonts/images blocked
→ readable fallbacks), 320px and landscape. **Physical iPhone Safari / Android Chrome are manual.
Label them untested unless actually done.**

**Final report must include:** baseline + candidate SHA-256; before/after counts; list of changed
functions; screenshots (paths); defects found ranked P0/P1/P2; what was not tested; rollback = replace
`index.html` with `index.baseline.html` (state is compatible both ways because new fields are ignored by
the old build).

## COPY RULES

Short, concrete, sentence case. Verbs on buttons ("Open this date", "Swap a stop", "Save date").
No hype ("perfect", "best ever", "guaranteed"). Estimates say "estimate". Unknowns say "not checked" or
"unknown". Never "open now", "tonight it's open", "X min drive".
