# 01 — God prompt: Date Creator "Pro" UX/UI and graphics upgrade (Plan B)

> Copy everything below the line into a coding agent that has the handoff package
> (`Date_Creator_Claude_Handoff/`) checked out. It is self-contained. It follows the binding
> constraints in `CLAUDE.md`. Where this prompt and `CLAUDE.md` conflict, `CLAUDE.md` wins.

---

## ROLE

You are a senior product engineer and UI engineer. You are upgrading an existing, working,
static single-file web app (`app/index.html`, about 525 KB, inline CSS, JS and data). You are
**not** redesigning it from scratch and you are **not** starting a new product. Every existing
feature must still work when you finish. Work in small, reversible steps. Stop and report at
each checkpoint marked **STOP**.

## NON-NEGOTIABLE CONSTRAINTS (fail the task if any are broken)

1. **Stack:** static HTML/CSS/vanilla JS only. No framework, bundler, backend, auth, API keys,
   paid service, WebGL/Three.js, or blockchain. You may add **inline** SVG and CSS. You may copy
   in a small subset of ISC-licensed Lucide icon paths as an inline `<svg><symbol>` sprite, with
   the ISC notice in a comment. No runtime CDN script tags.
2. **Release is still one file:** `app/index.html` must open from `file://` and from
   `python3 -m http.server`. Fonts and venue images may come from the network. Everything else
   must work offline.
3. **Data and state:** keep the storage key `dateCreatorSoCal.v1`, all place IDs (547), pair
   references (525), route packs (118), trends (19), and existing saved, favorites, ratings,
   notes, memories, timing and import/export state. New state fields are **optional additions**
   inside the same object. `cleanState()`/`importBackup()` must accept old backups unchanged.
   Never delete or rename an existing key.
4. **Features that must survive:** Home, Explore (`discover`), Dates (`dates`; pairs,
   weekends, OC walks), Build (`builder`), Saved, Beach, Trends, Surprise me/random,
   `pickDifferent`, `replacePlan`, `undoPlan`, `pairIt`, manual add/reorder/remove, timing
   edits, Apple Maps `route()` (no `source`; last stop = destination; earlier stops = ordered
   `waypoint`s), share/SMS/copy, poster export, music, extra-readable mode, 21+ gate.
5. **Brand:** burgundy `#6B0D24`, champagne `#D8B781`, ivory `#F8F3E8`, blush `#E7C2C7`,
   charcoal `#2B2B2B`. Great Vibes **only** for the "Date Creator" wordmark. Cormorant Garamond
   for editorial headings. System sans for all controls and body text. Keep the embedded crest
   (`#brandCrest`) as the brand mark.
6. **Honesty:** never invent venue facts (hours, prices, addresses, ratings, travel times,
   availability). Unknown is shown as unknown. Never present a stock or illustrative image as the
   actual venue. Food categories show food, not people. Do not claim real-time ETA, traffic,
   or availability.
7. **Accessibility:** WCAG 2.2 AA contrast; every interactive target ≥ 44×44 CSS px; visible
   `:focus-visible`; full keyboard operation; `prefers-reduced-motion` honoured everywhere;
   no autoplay; semantic buttons/links/labels; `aria-live` for toasts; safe-area insets.
8. **Public repo:** do not add private notes, user data, internal tool names or credentials to
   the app or repo. (Also remove the user-facing copy "Keep sensitive notes in Notion" in
   `saved()`; replace with "Saved only in this browser. Export a backup to move your dates.")

## FACTS YOU MUST WORK FROM (measured 2026-12-05 on the baseline)

- 547 places: OC 219, LA 86, IE 107, SD 135. Categories: Restaurants 102, Mexican snacks 89,
  Vibes 88, Parks 55, Third spaces 54, Views 50, Culture 47, Museums 25, Art 19, Beaches 16,
  Dispensaries 2.
- Price band: Free 125, Low 23, Mid 41, Treat 17, **Unknown 341 (62%)**. Hours on 89 places.
  Address on 262. No latitude/longitude field at all. 116 review snapshots, 38 with a dedicated
  service score.
- Images: `IMAGES` covers 443 IDs with hotlinked third-party images; 285+ distinct hosts;
  only 8 images are from Wikimedia. In the inline `IMAGES` literal (371 IDs, 705 images),
  141 images (123 IDs; 27 IDs with no other image) come from aggregator, press,
  map or real-estate hosts (Yelp, Tripadvisor, LA Times, Time Out, homes.com, LoopNet,
  MapQuest, and others). No licence or permission is recorded for any image.
- Home today: brand hero + search + Surprise me fill the first 844 px at 390 px width. The
  first actual date starts at about y = 1,000 px. The featured pair is always `OCP0`
  (`combos(state.region).find(...)` with images), so it never changes.
- `randomPlan(true)` excludes the current region whenever a plan exists, so "Surprise me"
  jumps regions. `pickDifferent` only prevents an immediate repeat.
- Combo IDs are index-based (`k+'P'+i`), not stable. Use a stable pair key:
  `[a,b].sort().join('+')`.
- View names are `home`, `discover`, `dates`, `builder`, `beach`, `saved`, `trends`
  (`go('explore')`/`go('build')` do nothing useful).
- The hash router already ignores `?query` after the view name
  (`location.hash.slice(1).split('?')[0]`), so `#builder?plan=...` is safe to add.
- Legacy CSS: there are four stacked `:root{}` blocks (old celestial/pink/purple tokens plus
  Royal Romance). The title and `data-release` still say R2.

## WORKING METHOD

- Before any edit: copy `app/index.html` to `app/index.baseline.html` (do not edit it again),
  record SHA-256, and run the Phase 0 scripts. Keep a `CHANGELOG-candidate.md` (not inside the
  app) with every change grouped by phase.
- Add new CSS in **one** clearly delimited block at the end of the last `<style>`:
  `/* === DC PRO v1: tokens + components === */`. Add new JS in **one** delimited block at the
  end of the main script: `/* === DC PRO v1 === */`. Override old functions by redefining them
  in that block only where needed, and leave a one-line comment naming the function replaced.
  This keeps the diff reviewable and rollback trivial.
- Never use `innerHTML` with unescaped data. Use the existing `esc()`.
- After every phase run: JS syntax check (`node --check` on the extracted script), the
  integrity script, the Playwright smoke script, and screenshots at 320, 375, 390, 430 and
  1280 px wide.

---

## PHASE 0 — Safety net (no visible change)

Deliverables:

1. `qa/extract.mjs`: reads `app/index.html`, extracts the main inline script to
   `qa/runtime.candidate.js`, and runs `node --check`.
2. `qa/integrity.mjs` (Playwright or a `vm` sandbox with a stub DOM): asserts
   `DATA.length===547`, region counts, category counts, pair counts
   (OC 153, LA 94, IE 114, SD 164), every pair endpoint resolves with `get()`, 118 packs,
   19 trends, storage key string present, no duplicate IDs. Prints JSON. Exits non-zero on
   any difference.
3. `qa/smoke.mjs` (Playwright, Chromium, 390×844): visits every view with `go(view)`; loads a
   plan with `randomPlan(false)`; checks `undoPlan()` restores it; checks `route()` for 1, 2 and 3
   stops (destination = last, `waypoint` count = n−1, no `source`/`saddr`); saves a plan,
   reloads, confirms it persists; exports a backup and re-imports it; records `pageerror`s
   (must be 0). Saves screenshots to `qa/shots/<phase>/`.
4. `qa/a11y.mjs`: injects axe-core **from a local copy in `qa/`** (dev-only, not shipped) and
   reports violations per view. Also counts visible interactive elements under 44×44 px.
5. Fix the version label in the candidate only: `<title>Date Creator — SoCal</title>`,
   `data-release="signature-pro-1-2026-12"` and a visible "Build signature-pro-1" line in the
   Saved footer.

Acceptance: all scripts run; baseline numbers recorded in `CHANGELOG-candidate.md`;
0 page errors; existing visuals unchanged except the title/version text.

**STOP — report:** baseline counts, script output, list of existing a11y violations, and the
number of sub-44 px targets per view.

---

## PHASE 1 — Design tokens, type, icons, buttons (visual refinement, no layout change)

### 1.1 Tokens (add once, map legacy variables onto them)

```css
:root{
  /* brand */
  --dc-burgundy:#6B0D24; --dc-burgundy-800:#520A1C; --dc-burgundy-900:#3A0614;
  --dc-burgundy-600:#7C1230; --dc-champagne:#D8B781; --dc-champagne-300:#EBD9B4;
  --dc-gold-700:#7A5C25;            /* text-safe gold: 5.6:1 on ivory */
  --dc-ivory:#F8F3E8; --dc-ivory-50:#FCFAF5; --dc-blush:#E7C2C7; --dc-blush-100:#F6E6E8;
  --dc-charcoal:#2B2B2B; --dc-muted:#655557;       /* 6.3:1 on ivory */
  --dc-line:rgba(107,13,36,.14); --dc-line-strong:rgba(107,13,36,.28);
  --dc-success:#2F6B47; --dc-warn:#8A5A00; --dc-info:#1F5FBF;
  /* surfaces */
  --dc-bg:var(--dc-ivory); --dc-surface:#FFFDF8; --dc-surface-2:var(--dc-ivory-50);
  --dc-surface-dark:var(--dc-burgundy-900);
  /* type */
  --dc-font-ui:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --dc-font-display:"Cormorant Garamond",Georgia,"Times New Roman",serif;
  --dc-font-script:"Great Vibes","Snell Roundhand","Apple Chancery",cursive;
  --dc-fs-12:.75rem; --dc-fs-14:.875rem; --dc-fs-16:1rem; --dc-fs-18:1.125rem;
  --dc-fs-22:1.375rem; --dc-fs-28:1.75rem; --dc-fs-36:2.25rem;
  --dc-lh-tight:1.15; --dc-lh-body:1.5;
  /* space (4-pt) */
  --dc-s1:4px; --dc-s2:8px; --dc-s3:12px; --dc-s4:16px; --dc-s5:20px; --dc-s6:24px;
  --dc-s8:32px; --dc-s10:40px; --dc-s14:56px;
  /* radius */
  --dc-r-sm:8px; --dc-r-md:12px; --dc-r-lg:20px; --dc-r-xl:28px; --dc-r-pill:999px;
  /* elevation (warm, low-alpha, two-layer) */
  --dc-e1:0 1px 2px rgba(58,6,20,.06),0 2px 6px rgba(58,6,20,.05);
  --dc-e2:0 2px 4px rgba(58,6,20,.06),0 10px 24px rgba(58,6,20,.09);
  --dc-e3:0 -6px 18px rgba(58,6,20,.10),0 -18px 48px rgba(58,6,20,.14);
  /* motion */
  --dc-ease:cubic-bezier(.2,.75,.25,1);        /* existing --ease, standard */
  --dc-ease-emph:cubic-bezier(.3,0,0,1);       /* enter */
  --dc-ease-exit:cubic-bezier(.4,0,1,1);       /* exit */
  --dc-t-fast:120ms; --dc-t-base:200ms; --dc-t-slow:320ms; --dc-t-xslow:480ms;
  /* focus */
  --dc-focus:0 0 0 2px var(--dc-ivory),0 0 0 4px var(--dc-burgundy);
  --dc-focus-dark:0 0 0 2px var(--dc-burgundy-900),0 0 0 4px var(--dc-champagne);
  /* layout */
  --dc-tap:44px; --dc-header:56px; --dc-nav:64px;
  --dc-safe-b:env(safe-area-inset-bottom,0px); --dc-safe-t:env(safe-area-inset-top,0px);
}
@media (prefers-reduced-motion:reduce){:root{--dc-t-fast:0ms;--dc-t-base:0ms;--dc-t-slow:0ms;--dc-t-xslow:0ms}}
body.readable{--dc-fs-16:1.125rem;--dc-fs-14:1rem;letter-spacing:.015em;word-spacing:.06em}
body.readable em,body.readable i{font-style:normal}
```

Contrast rules (measured): burgundy on ivory 11.1:1; charcoal on ivory 12.8:1; muted on ivory
6.3:1; champagne on burgundy 6.5:1; burgundy on champagne 6.5:1; **champagne on ivory 1.7:1 —
never use champagne as text or as the only boundary on light surfaces**; use `--dc-gold-700` for
gold-coloured kickers on light surfaces. Map old vars: `--rose`, `--ruby` → `--dc-burgundy`;
`--gold-dark` → `--dc-gold-700`; delete no old variable (other rules still read them).

### 1.2 Typography

- Body/controls: `var(--dc-font-ui)`, 16px minimum, line-height 1.5, weight 400/600.
- Headings h1/h2: `var(--dc-font-display)` 600; h1 36/1.1, h2 28/1.15, h3 22/1.2 (h3 may use UI
  sans 600 18px inside cards for scannability).
- Kicker: UI sans 12px, 600, `letter-spacing:.14em`, uppercase, colour `--dc-gold-700` on light,
  `--dc-champagne` on dark.
- Script: only `.wordmark`, min 28px, never for headings, buttons or body.
- Numbers in timelines/prices: `font-variant-numeric:tabular-nums`.

### 1.3 Icon sprite

One inline `<svg width="0" height="0" style="position:absolute" aria-hidden="true">` with
`<symbol>`s: `i-heart, i-map-pin, i-clock, i-wallet, i-shuffle, i-lock, i-unlock, i-swap,
i-plus, i-x, i-chevron-right, i-share, i-calendar, i-sliders, i-search, i-undo, i-image-off,
i-info, i-check, i-alert`. 24px grid, `stroke-width:1.75`, `stroke-linecap:round`,
`fill:none`, `stroke:currentColor`. Use `<svg class="ic" aria-hidden="true"><use href="#i-heart"/></svg>`.
Rewrite `ic(name)` to return this markup. Keep emoji/glyph fallbacks out of buttons.

### 1.4 Button system (one class set, all states)

```css
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:var(--dc-tap);
 min-width:var(--dc-tap);padding:0 18px;border-radius:var(--dc-r-md);font:600 var(--dc-fs-16)/1 var(--dc-font-ui);
 border:1px solid transparent;text-decoration:none;cursor:pointer;position:relative;
 transition:transform var(--dc-t-fast) var(--dc-ease),box-shadow var(--dc-t-base) var(--dc-ease),background-color var(--dc-t-base) var(--dc-ease)}
.btn .ic{width:20px;height:20px;flex:none}
.btn:focus-visible{outline:none;box-shadow:var(--dc-focus)}
.on-dark .btn:focus-visible{box-shadow:var(--dc-focus-dark)}
.btn:active{transform:translateY(1px) scale(.98)}
.btn[disabled],.btn[aria-disabled="true"]{opacity:.45;cursor:not-allowed;transform:none;box-shadow:none}
.btn[aria-busy="true"]{color:transparent}            /* label kept for AT; spinner drawn by ::after */
.btn[aria-busy="true"]::after{content:"";position:absolute;width:18px;height:18px;border-radius:50%;
 border:2px solid currentColor;border-right-color:transparent;color:var(--dc-ivory);animation:dc-spin .8s linear infinite}
/* variants */
.btn-primary{background:linear-gradient(180deg,var(--dc-burgundy-600),var(--dc-burgundy));color:var(--dc-ivory);box-shadow:var(--dc-e1)}
@media (hover:hover){.btn-primary:hover{background:linear-gradient(180deg,#8A1638,var(--dc-burgundy-600));box-shadow:var(--dc-e2)}}
.btn-gold{background:linear-gradient(180deg,#E6CC9C,var(--dc-champagne));color:var(--dc-burgundy-900);border-color:rgba(122,92,37,.35)}
.btn-secondary{background:var(--dc-surface);color:var(--dc-burgundy);border-color:var(--dc-line-strong)}
@media (hover:hover){.btn-secondary:hover{background:var(--dc-blush-100)}}
.btn-ghost{background:transparent;color:var(--dc-burgundy);padding:0 10px}
@media (hover:hover){.btn-ghost:hover{background:rgba(107,13,36,.06)}}
.btn-danger{background:var(--dc-surface);color:#8C1B1B;border-color:rgba(140,27,27,.4)}
.btn-lg{min-height:52px;padding:0 24px;font-size:var(--dc-fs-18);border-radius:14px}
.btn-icon{padding:0;width:var(--dc-tap)}
.chip{min-height:var(--dc-tap);padding:0 14px;border-radius:var(--dc-r-pill);border:1px solid var(--dc-line-strong);
 background:var(--dc-surface);color:var(--dc-charcoal);font:500 var(--dc-fs-14)/1 var(--dc-font-ui);display:inline-flex;align-items:center;gap:6px}
.chip[aria-pressed="true"]{background:var(--dc-burgundy);color:var(--dc-ivory);border-color:var(--dc-burgundy)}
@keyframes dc-spin{to{transform:rotate(360deg)}}
```

Hierarchy rule: **one** `.btn-primary` (or `.btn-gold` on dark hero) per screen region; at
most one secondary beside it; everything else ghost or chip. Destructive actions (`Delete`,
`Clear`) use `.btn-danger` and are never adjacent to the primary without an 8px+ gap and
an undo or confirm.

Migrate existing buttons by adding classes, not by changing handlers. Map:
`.royal-primary`→`.btn btn-gold btn-lg`; `.primary`→`.btn btn-primary`; plain `<button>` in
`.row`/`.card-actions` → `.btn btn-secondary` (or `.btn-ghost` for tertiary like Details).

Acceptance (Phase 1):
- axe: 0 colour-contrast violations on every view.
- 0 visible interactive elements under 44×44 px on Home, Dates, Build, Saved (Explore pager
  and inline text links inside paragraphs are the only allowed exceptions, and must have
  ≥ 24px target spacing per WCAG 2.5.8).
- Keyboard: Tab order reaches every control; focus ring visible on light and dark surfaces.
- Screenshots: no layout shifts compared with Phase 0 beyond button styling.

**STOP — report:** token block line count, before/after a11y numbers, screenshots.

---

## PHASE 2 — Content honesty: details panel, images, credits (P0)

### 2.1 Always-useful place panel

Replace `detailsSource(x)` so it **never returns ''**. Render a definition list:

| Row | Shown when known | When unknown |
|---|---|---|
| Area | `city · region` | (always known) |
| Address | `x.addr` + "Open in Maps ↗" (`mapOne`) | "Address not verified · Search in Maps ↗" (still uses `mapOne(x)` name+city query) |
| Hours | `x.hours` + "Check before you go" | "Hours not listed — check the venue" |
| Price | band label | "Price unknown" |
| Typical visit | `x.duration` min, labelled "Suggested time" | — |
| Reviews | `review(x)` snapshot with provider/date if present | "No review snapshot" |
| Source | `ext(x.src,'Listing')`, `ext(x.social,'Social')` | "No source linked yet" |
| Status | evidence chip (below) | — |

Evidence chip (`evidenceStatus(x)`), computed only from fields present, never guessed:
`Source-checked` (ID in the 11 audited IDs listed in `qa/location_audit.json`),
`Has source` (src or social present), `Needs check` (neither), plus a separate
`Mobile vendor — confirm location` chip when `x.mobile`. Chips use icon + text (not colour
alone).

### 2.2 Image treatment and fallback

- Add per-image optional metadata **without breaking the existing tuple shape**:
  `IMAGES[id][i] = [url, sourcePage, alt, meta?]` where
  `meta = {kind:'venue'|'illustrative', licence, author, credit, rights:'permission'|'cc'|'own'|'unknown'}`.
  Missing `meta` means `rights:'unknown'`.
- Add `RIGHTS_BLOCKLIST` hosts (aggregators, press, map, real-estate: `yelpcdn`, `tripadvisor`,
  `brightspotcdn`, `timeout.com`, `mapq.st`, `homes.com`, `loopnet`, `airial.travel`, plus any
  host whose terms forbid hotlinking). `imageHTML(x)` skips blocklisted images. (Owner may
  flip a single constant `SHOW_UNVERIFIED_IMAGES` to keep them during the pilot; default
  `false` for blocklisted hosts.)
- Fallback is **branded category art**, not text: rework `art(x)` to the brand palette
  (burgundy/champagne/ivory) and remove the leftover zodiac glyphs (`Z` map) from the
  artwork text. Overlay label: "Illustration — not a photo of this place".
- Image container: `aspect-ratio:4/3` (cards), `16/10` (date hero), `object-fit:cover`,
  background `--dc-blush-100`, bottom scrim
  `linear-gradient(180deg,transparent 45%,rgba(43,6,20,.62))` only when text sits on the
  image. Fade-in on load: `opacity 0→1` over `--dc-t-slow` (instant under reduced motion).
  Width/height attributes set to avoid CLS.
- Credit line under every photo: "Photo: {credit or host} ↗" linking to `sourcePage`.
  Illustrative stock (Phase 5 category art) shows "Illustrative photo · {author} / {Unsplash|Pexels}".
- Food categories (`Restaurants`, `Mexican snacks`): if an image's alt text or meta marks a
  person as the subject, skip it. Add `meta.subject:'food'|'place'|'people'`; never render
  `people` for food categories.

### 2.3 Credits screen

Add a `credits` view reachable from the Saved footer and from each credit line: lists every
rendered photo (thumbnail, place, author, licence, source link), the Lucide ISC notice, font
licences (OFL), and the statement "Venue details are snapshots. Check before you go."

Acceptance (Phase 2):
- For all 547 IDs, `openPlace(id)` renders a non-empty details panel (scripted loop).
- With network blocked, every card shows branded art + label; no broken-image icons; no
  "Photo unavailable" text-only boxes.
- No blocklisted host is requested (Playwright request log).
- Integrity script unchanged results.

**STOP — report:** counts of IDs with photo / illustration, blocked hosts hit, evidence chip
distribution.

---

## PHASE 3 — Home leads with one ready date (P0/P1)

### 3.1 Layout at 390×844 (above the fold, top to bottom)

1. Header 56px (existing crest + wordmark; Music becomes an icon button 44×44).
2. **Context line** (44px): `Orange County ▾ · Today · Any budget` — one tappable `.chip`
   row that opens the Preferences sheet. Never a quiz.
3. **Date hero card** (`.dc-date`), ≈ 520px tall:
   - Image strip: two (or three) stop images side by side, 16/10, joined by a champagne
     "+" medallion (reuse `.duo` idea); illustration fallback per stop.
   - Kicker: `OC · {cluster}`.
   - Title (Cormorant 28px): "{Stop 1} + {Stop 2}".
   - Why line (UI 16px, muted): generated from roles, e.g. "Taste then Views — food first,
     then something to look at together." Template only from roles/categories; no invented
     claims.
   - Facts row (3 items, icon + text, tabular nums): `~2 h 30 min` (sum of `duration` + gaps,
     labelled "estimate"), price composition `Free + Mid` or `1 price unknown`,
     evidence `2 of 2 have sources` / `1 needs check`.
   - Mini timeline (2–3 rows): start time, stop name, category.
   - Actions: **`Open this date`** (`.btn-primary .btn-lg`, full width) → `replacePlan` +
     `go('builder')`; secondary row: `Swap a stop` (opens swap sheet) and
     `Different date` (ghost, bounded alternatives).
4. Below the fold, in order: "Two more ideas" (2 compact pair cards from the same ranked list),
   mood grid (existing four moods), region tiles, More ways to go out, From the feed. Move the
   big crest/wordmark hero to a compact 120px brand band **below** the date card or remove it
   from Home (the header already shows the crest). Keep the search field: move to the top of
   Explore and add a search icon button in the header that opens Explore with focus in search.

Acceptance: at 390×844 and 375×667 the date title, facts row and `Open this date` button are
fully visible without scrolling. At 320×568 the title and primary button are visible.

### 3.2 Recommendation logic (transparent, bounded, no invented quality)

Add `recommend(region, prefs)`:

```text
candidates = combos(region) (all 525 remain reachable elsewhere)
hard filters: region === selected (unless prefs.region==='Any');
              hide Dispensaries (already); respect 21+ gate
soft score (integers, documented in UI "Why this date?"):
  +3 roles differ (always true for curated pairs, keeps future-proof)
  +2 matches mood (mood→roles map: Romantic→Views/Coast/Photos; Food→Taste;
      Outdoors→Outdoors/Coast; Culture→Art/Exhibits/History/Shows; Easy→Browse/Read)
  +2 every stop band within budget pref; +0 if any Unknown (shown as "price unknown")
  +1 per stop with src or addr (evidence, capped +2)
  +1 if start time fits stop hours where hours exist; else 0 and label "hours not checked"
  −5 if pair key in recent history for this region
tie-break: seeded shuffle by YYYY-MM-DD + region so Home is stable for the day
```

- `state.history = {OC:[pairKey,...], ...}` capped at 40 per region (optional field).
- "Different date" walks the ranked list, never repeats until every eligible pair in the
  region has been shown; then shows an inline notice: "You've seen all 153 Orange County dates
  for these settings. Start over, or widen budget or region." with two buttons. No silent reset.
- "Surprise me" stays (kept in More ways / Dates) and keeps cross-region behaviour, but the Home
  card is always the selected region.
- Every replacement goes through `replacePlan` so `undoPlan` works. Show toast with **Undo**
  button (5 s, pauses on hover/focus, `aria-live="polite"`).

### 3.3 Lock and swap (targeted alternatives, not reroll)

- Each stop in the hero and in Build gets a lock toggle (`aria-pressed`, `i-lock`/`i-unlock`).
  `state.locks=[id,...]` (optional field; cleared when plan cleared).
- "Swap a stop" opens a bottom sheet listing up to 5 alternatives for the unlocked stop:
  same region and cluster first, then same city; same role/category family as the rejected
  stop; never a place already in the plan; never the rejected place again this session.
  Each alternative shows name, category, price band/unknown, evidence chip. Choosing one
  calls `replacePlan(newIds,{timing:state.timing,title:''})`.
- If no alternative exists: "No other {role} near {cluster}. Try Explore." with a button.

### 3.4 Preferences sheet

Native `<dialog>` bottom sheet: Region (5 chips: OC/LA/IE/SD/Any), When (Now, Tonight,
This weekend, Pick a time → `<input type="time">`), Budget (Free, Low, Mid, Treat, Any;
caption "62% of places have no price yet; we'll mark them"), Mood (5 chips). Persist to
`state.prefs`. Visible assumptions under the hero: "Assumes ~30 min between stops. Hours and
prices may change."

**STOP — report:** screenshots at 320/375/390/430/1280; a table of 20 consecutive
"Different date" results for OC showing no repeats; lock/swap demo; undo demo.

---

## PHASE 4 — Build as a timeline; share by link (P1)

### 4.1 Timeline (`builderPanel()` restyle, same handlers)

- Move `controls()` + results **below** the plan on mobile (plan first). Desktop ≥ 960px:
  two columns, plan sticky on the right.
- Structure per stop: left rail 32px with numbered node (28px circle, burgundy, ivory number);
  rail line 2px `linear-gradient(var(--dc-champagne),var(--dc-blush))`; card on the right
  with 64px thumbnail, name, category, time range `12:00–12:45 PM`, and actions
  (Details, Swap, Lock, ⋯ menu for Move up/down/Remove). Move up/down remain real buttons.
- Between stops: transfer row with dashed rail, `i-clock` "Gap 30 min · your estimate"
  (editable number input with stepper buttons ±15). Never call it travel time.
- Summary card at top: total span, stops, price composition, "hours checked for 1 of 2".
- Overnight: keep "+1d" but render as a `Next day` badge.
- Map action: primary "Open route in Apple Maps" (existing `route()`, unchanged), secondary
  "Google Maps route" built with the **documented** Google Maps URLs format
  `https://www.google.com/maps/dir/?api=1&destination=<last>&waypoints=<a>|<b>&travelmode=<mode>`
  (pipe-separated waypoints, no `origin`, so the user's own app decides the start; verify the
  no-origin behaviour on device), plus a per-stop list (`google(x)`/`mapOne(x)`). Add the text
  "Opens from your current location in your Maps app. If only the last stop shows, open stops
  one by one below." Apple's legacy Map Links docs list only `saddr`/`daddr`/`dirflg`, and the
  newer unified Maps URLs did not visibly document waypoints in my research, so verify the
  existing `waypoint` behaviour on a real iPhone and record the iOS version.

### 4.2 Share by link

- `shareURL(ids,title,timing,mode)` → `location.origin+location.pathname+'#builder?plan=OC13,N43&t=720&m=driving&n=<title>'`
  (IDs validated against `DATA`, max 8, title ≤ 120 chars, escaped).
- On load with `?plan=`: do **not** overwrite. Show a sheet: "Open shared date: A + B?" with
  `Open` (calls `replacePlan`, so Undo restores the previous draft) and `Cancel`.
- Add the link to `planText()` output and the Share/Copy buttons.

Acceptance: 1/2/3-stop route tests pass; shared link round-trips in a fresh profile; invalid
IDs are dropped with a notice; poster export still works.

**STOP — report.**

---

## PHASE 5 — Graphics, depth and motion (polish, behind reduced-motion)

### 5.1 Hero / header surfaces (CSS only)

```css
.dc-mesh{background:
 radial-gradient(120% 80% at 15% 0%,rgba(216,183,129,.28) 0,transparent 55%),
 radial-gradient(90% 70% at 100% 20%,rgba(231,194,199,.22) 0,transparent 60%),
 radial-gradient(140% 120% at 50% 120%,#3A0614 0,transparent 60%),
 linear-gradient(160deg,#7C1230 0%,#6B0D24 45%,#520A1C 100%)}
.dc-grain::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.05;mix-blend-mode:overlay;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.dc-foil{background:linear-gradient(105deg,#C9A468 0%,#F1DDB4 38%,#D8B781 52%,#B8955D 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent}   /* wordmark only */
```

- Gold hairlines: 1px `rgba(216,183,129,.55)` inner border + 1px `rgba(58,6,20,.4)` outer on
  dark cards ("double rule" from the brand board).
- Depth on the date card: `transform:translateZ(0)`; image layer translates up to 12px
  using CSS scroll-driven animation:
  ```css
  @supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
   .dc-date .dc-media img{animation:dc-parallax linear both;animation-timeline:view();animation-range:cover 0% cover 100%}}}
  @keyframes dc-parallax{from{transform:translateY(-12px) scale(1.06)}to{transform:translateY(12px) scale(1.06)}}
  ```
  No JS scroll listeners. Pointer tilt on the crest only, desktop `(hover:hover)` and
  `(pointer:fine)`, max 6°, rAF-throttled, disabled under reduced motion.
- Foil sweep: one 900 ms pass of a 20% white gradient across `.btn-gold` on first Home
  render only (`animation-iteration-count:1`). Never loops.

### 5.2 Motion system

| Interaction | Property | Duration / easing | Reduced motion |
|---|---|---|---|
| View change | View Transitions API `document.startViewTransition(render)` crossfade 200ms; date card shares `view-transition-name:dc-date` into Build header | `--dc-t-base`, `--dc-ease` | instant |
| Sheet open/close | `translateY(100%)→0`, backdrop opacity 0→.45 | 320ms emph / 200ms exit | fade 0ms |
| Swap stop | old row fades/slides 8px out, new fades in | 200ms | instant |
| Favorite | heart scale 1→1.18→1, fill burgundy | 240ms | colour only |
| Add to date | Build nav badge count bumps scale 1→1.15→1 | 200ms | none |
| Toast | slide up 12px + fade | 200ms / exit 120ms | fade 0ms |
| Skeleton | shimmer 1.4s linear infinite, `background-size:200% 100%` | — | static block |

Implement `transitionTo(fn)` wrapper: if `document.startViewTransition` exists and motion
is allowed, wrap the render; else call directly. Patch `go()` and `replacePlan()` through it.

### 5.3 Skeletons and loading

- Image placeholders show blush-100 block with shimmer until `load`/`error`; `error` → art.
- Never show skeletons for local data renders (they are synchronous); only for images and the
  optional trends feed.

### 5.4 Empty states (each = art + one sentence + one action)

- Build empty: crest outline, "No stops yet.", `Use today's date` (primary) / `Explore places`.
- Saved empty: "Dates you save stay in this browser.", `Find a date`.
- Favorites empty: "Tap ♡ on any place to keep it here.", `Explore`.
- Search no results: "No places match '{q}'.", `Clear filters`.
- Alternatives exhausted: see 3.2.

### 5.5 Category illustrative photos (optional, owner approval required)

Only for **category/mood tiles and empty states**, never on a venue card or venue detail. Use
the candidates in `08_photos.md`, downloaded once into an `assets/illustrative/` folder only if
the owner approves a multi-file packaging; otherwise skip and keep SVG art. Label every one
"Illustrative".

Acceptance (Phase 5):
- Lighthouse mobile (local file served): Accessibility ≥ 95, Best Practices ≥ 90,
  CLS < 0.1, TBT < 200ms. Performance is reported, not gated, because hotlinked images and
  the 500 KB inline file are outside this phase's control.
- With `prefers-reduced-motion: reduce` emulated: no element animates (scripted check of
  `getAnimations().length===0` after interactions).
- No horizontal overflow at 320px on any view.

**STOP — report.**

---

## PHASE 6 — Release QA

1. Re-run Phase 0 scripts: counts identical; 0 page errors; storage round-trip; an old backup
   (`qa/fixtures/backup-v1.json`, synthetic, no personal data) imports without loss.
2. Manual checklist (record device, OS, browser; mark "not tested" honestly): iOS Safari,
   Android Chrome, desktop Chrome/Safari/Firefox; VoiceOver/TalkBack pass of Home → Open this
   date → Swap → Save → Share.
3. Produce: updated `app/index.html`, untouched `app/index.baseline.html`, `CHANGELOG-candidate.md`
   (grouped P0/P1/P2), `qa/` scripts + JSON results + screenshots, defect log ranked P0/P1/P2,
   rollback note ("replace index.html with index.baseline.html; storage is compatible").
4. Do not deploy, push or claim device testing you did not do.

**FINAL STOP — report** with evidence links to every artifact.
