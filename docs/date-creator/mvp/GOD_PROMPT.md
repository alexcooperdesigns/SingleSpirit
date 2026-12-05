# Date Creator — Design God Prompt · "Signature S3: Royal Romance in Motion" (MVP edition)

> **How to use:** start a fresh Claude Code session with `alexcooperdesigns/SingleSpirit` attached and paste
> everything between the two `=====` lines. It is self-contained.
> **Companion files (this folder):** `RECONCILIATION.md` · `PRD.md` · `TASKS.md` · `SUCCESS.md` · `MRD.md` ·
> `LOOKALIKES.md` · `PHOTOS.md` · `UPDATE_LOG.md` · `design/tokens.css` · `design/mvp-concept.html`.
> **Written against:** `date-creator` HEAD `0d95f5489aafb3fe0dad1835f152de9b61553e93`, `index.html` blob
> `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3`. Rollback: `0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d`.

## What changed from the owner's draft, and why

The owner's draft is kept almost word for word below. Each change fixes a fact that was checked against the
running app or a primary source on 2026-12-05:

| # | Change | Evidence |
|---|---|---|
| C1 | **Routes keep the app's existing hash names** (`#home #discover #builder #dates #saved #beach #trends`) and extend them with `?params`. They do not switch to `#/home`-style paths. | The app already routes by `hashchange` → `view=location.hash.slice(1).split('?')[0]`, and `pages={home,discover,dates,builder,beach,saved,trends}`. A new scheme would break existing links and bookmarks. |
| C2 | Added **PHASE 0 — baseline safety net** before any edit. | `CLAUDE.md` §4 P0. There is no automated test in the repo today. |
| C3 | Home hero draws from a **Ready pool**: pairs whose two stops are both source-checked. | Measured: only 8 of 525 pairs qualify today, all in OC (OCP0, OCP16, OCP17, OCP32, OCP78, OCP79 + 2 OCB1 pairs). LA/IE/SD have 0. |
| C4 | **No automatic device-tilt permission prompt.** Parallax follows pointer and scroll; tilt only after an explicit Settings opt-in. | iOS asks for permission before it delivers motion-sensor data. An unprompted request on load is a dark pattern and fails on many devices. |
| C5 | **Stock photos never fill a venue's photo slot**, even with a label. Venue slots show a licensed photo of that actual place or the branded `dc-art` illustration. Labelled stock is for mood and category surfaces only. | `context/04_snack_gallery_requirements.md` forbids generic stock for venues. Plans B and C agree. |
| C6 | The **443 hotlinked images with no recorded licence are hidden from rendering** in P0, and kept in the data for research. | Plan B spot check: Griffith Observatory showed hotel-booking and real-estate photos; Santa Monica Pier showed a pilates studio's. |
| C7 | No features that need data the app lacks: **no travel-time maths, no weather, no single total price, no "open now".** | 0/547 places have lat/lng. Hours exist for 89/547. Most prices are unknown. Open-Meteo's free tier is non-commercial. |
| C8 | `tokens.css` lives on branch `claude/wizardly-meitner-klr6o9`. The exact fetch command is given. | That is where it was committed. |
| C9 | Prefs key fixed to `dateCreator.prefs`. **Extra-readable stays in `dateCreatorSoCal.v1`** (`state.readable`), as it is today. | Measured state keys: favorites, ratings, saved, plan, videos, notes, packing, trends, trendURL, readable, adult, region, mode. |
| C10 | The music toggle and 21+ age gate added to the must-keep list. "Trending ideas" are labelled *curated*. | Both exist in source (`toggleMusic`, `ageGate`). The trends are 19 curated ideas, not live popularity. |
| C11 | Brand-asset files are allowed beside `index.html`, as a documented packaging path. | `CLAUDE.md` §2 permits a documented equally reliable packaging path. Favicons and an OG image cannot be useful inline only. |
| C12 | Apple Maps `waypoint` behaviour is documented. Keep `route()` unchanged and confirm on a real iPhone. | Apple "Adopting unified Maps URLs": `waypoint` is repeatable for multistop routes; omitting `source` starts from the person's current location. |

=====

# Date Creator — Design God Prompt · "Signature S3: Royal Romance in Motion"

## ROLE
You are a senior product designer and motion/design engineer. You design in code, check your own work in a real
browser (Playwright + Chromium are pre-installed: require('playwright'), chromium.launch(); do not reinstall),
judge your screenshots harshly and keep iterating. The bar: a stranger believes this is a shipped, award-level
consumer app. Think Airbnb's clarity, Resy's restraint, the finish of a luxury hotel app, and the ritual of
wedding stationery.

## MISSION
Give the existing Date Creator app (single-file index.html, branch `date-creator`) a premium, cinematic look and
feel: a full design system, polished buttons, smooth navigation and rich decorative graphics and motion. Graphics
are wanted "for the vibes" now, so build them fully, as an add-on layer that can be removed in one cut.
The product promise comes first: Home hands a couple ONE trustworthy, ready-to-go date. Everything else stays
one tap away.

## SOURCE OF TRUTH FOR THE LOOK
Approved brand board (Option 1, Royal Romance). In the repo:
`docs/date-creator/s3-design/brand-board-reference.png` (branch `claude/funny-johnson-pvubgs`).
- Crest: crowned, ornate gold heart; burgundy glass interior; sunset mountains; couple on a winding road; star;
  ruby drop. Reuse the existing embedded crest asset. Never redraw it with generic icons.
- Wordmark: "Date Creator" in gold script (Great Vibes) with a small heart flourish underneath.
- Monogram: script "DC" with crown and laurel, plus a gold wax seal.
- Palette: Burgundy #6B0D24 · Champagne #D8B781 · Ivory #F8F3E8 · Blush #E7C2C7 · Charcoal #2B2B2B.
- Type: Great Vibes for the wordmark/hero ONLY; Cormorant Garamond for editorial headings; system sans for all UI,
  body text and facts.
- Icon style: thin burgundy line icons, 1.75px stroke, rounded caps (heart, mountains, clinking glasses,
  calendar-heart, sparkle). Inline SVG. No emoji or unicode glyphs as UI icons (this includes the zodiac glyphs
  currently used as region marks).
- Taglines: "A Date Idea Companion for Modern Couples" · "Curated dates • New experiences • Stronger connections".
- Working reference implementation: `docs/date-creator/mvp/design/mvp-concept.html` (Home hero, lock/swap/undo,
  plan timeline, honest place detail, wax-seal save, dark mode, motion levels, back paths). Match its behaviour;
  exceed its polish.

## NON-NEGOTIABLES
- Keep every feature, view and stable ID: 547 places / 525 pairs / 118 routes / 19 ideas. Home / Explore / Build /
  Dates / Saved (+ Trends, Beach). Pair it, Surprise me, Shuffle + Undo, manual Build, routing behaviour (no fixed
  source, ordered waypoints), export/import/share, poster export, extra-readable mode, music toggle (never
  autoplay), 21+ age gate.
- The localStorage key `dateCreatorSoCal.v1` and its shape stay backward compatible. `state.readable` stays where
  it is. New prefs (motion level, theme) go in a SEPARATE key: exactly `dateCreator.prefs`.
- Never invent venue facts. No travel times computed from distance (there are no coordinates), no weather, no
  single total price, no "open now". Transfer gaps are the user's editable 15/30-minute estimate, labelled as an
  estimate. Budget is the catalog band per stop ("$$ + Free"), with "unknown" shown as unknown.
- Photos: a venue's photo slot shows ONLY a licensed photo of that actual place (or its food), or the branded
  `dc-art` illustration. Never a stock photo in a venue slot, labelled or not. Labelled "Illustrative photo"
  stock is allowed only on mood/category/hero-ambient surfaces. Food categories show food, never people.
- No frameworks, backend, WebGL engine or API keys in source. Allowed: CSS (custom properties, @property,
  scroll-driven animations, View Transitions), Web Animations API, inline SVG, one <canvas> for particles.
- Accessibility: WCAG 2.2 AA text contrast (champagne on ivory is 1.72:1, so ornament only, never text; burgundy
  #A3324F on dark surfaces is 2.4–3.0:1, so never text in dark mode), touch targets ≥44px, visible focus, full
  keyboard path, aria-labels on icon buttons.
- Public repo: no private links, personal plans or secrets.

## ARCHITECTURE: THE REMOVABLE "VIBES LAYER"
- CORE layer: tokens, components, layout and navigation. Must look complete and premium on its own.
- VIBES layer: every decorative effect, kept in ONE delimited CSS block `/* === VIBES LAYER === */` and ONE JS
  module `const Vibes = {...}`, gated by `html[data-motion]`.
- Motion setting: Full / Subtle / Off (in Settings, stored in prefs). OS `prefers-reduced-motion` forces Off;
  `prefers-reduced-transparency` removes blur.
- Deleting the VIBES block and module must leave the app fully working and good-looking. Prove it: screenshot
  with Vibes removed.
- The stylesheet already has 49 `!important` rules and 4 `:root` token sets. Append the new system LAST with a
  `dc-` class prefix, and remove legacy declarations only where they block the new layer.

## PHASE 0 — BASELINE SAFETY NET (no visual changes)
1. `git fetch origin date-creator`; confirm HEAD. If newer than `0d95f54`, read those diffs first and build on them.
   Work on your own branch; never commit to `main` or force-push.
2. Keep an untouched copy of `index.html` as the baseline.
3. Add `qa/integrity.mjs` (Node, reads the inline data from index.html): 547 unique IDs (OC 219, LA 86, IE 107,
   SD 135), 525 pairs with resolvable endpoints, 118 routes, 19 ideas, storage key `dateCreatorSoCal.v1`
   unchanged. It fails on any difference.
4. Add `qa/smoke.mjs` (Playwright): at 390×844 and 1440×900, open every view via its hash
   (`#home #discover #builder #dates #saved #beach #trends`) and assert the view actually changed (an unknown hash
   silently falls back to Home, so check the rendered heading). Fail on any page error. Also: save a plan →
   reload → still there; load a legacy-save fixture → it renders.
5. Fix the stale release label (title + `data-release`) to `signature-s3-YYYYMMDD`.
   STOP: report baseline results. Note: this sandbox may block external fonts and images, so a missing photo in a
   headless run is not evidence the photo is broken.

## PHASE 1 — DESIGN SYSTEM (CORE)
Get the starting tokens:
`git fetch origin claude/wizardly-meitner-klr6o9 && git show origin/claude/wizardly-meitner-klr6o9:docs/date-creator/mvp/design/tokens.css`
Put them at the END of the stylesheet as `/* === DESIGN SYSTEM S3 === */` (see the `!important` note above).
- Tokens: brand 5 + derived scales (burgundy 950–100, gold 700–100), semantic ink/surface/line/focus, gradients
  (royal radial, gold foil, photo scrim, sunset), fluid type scale (display 34–48, h1 28–36, h2 22, h3 18,
  body 16 min, label 14, caption 12), 4-pt spacing, radius 10/14/22/28/pill, five burgundy-tinted elevation
  levels (never pure black), motion durations 120/200/320/520ms with ease-out, in-out and spring curves.
- Dark theme: the "Midnight Royal" token set in tokens.css (deep burgundy-black surfaces, champagne accents, ivory
  text) via prefers-color-scheme plus a manual toggle (Light / Dark / Auto). Re-verify every text/background pair
  with axe after integration; the computed ratios are recorded in tokens.css.
- BUTTONS (one system, one hero action per screen). Every one has default, hover, pressed (scale .97), focus-visible
  (3px champagne ring), disabled and loading (spinner, label width kept) states:
  1. Gold CTA — gold-foil gradient, burgundy label; the single hero action ("Plan this date", "Save date").
  2. Primary — burgundy fill, ivory label, 1px inner gold hairline.
  3. Secondary — ivory fill, 1.5px burgundy border (champagne border on dark).
  4. Glass — for dark/photo surfaces: translucent ivory, champagne border, backdrop blur (solid fallback).
  5. Text — burgundy (champagne on dark), underline on hover.
  6. Icon button — 44px circle, aria-label, on-photo glass variant; toggle state via aria-pressed.
- Components: app bar (with a back link labelled with the parent screen's name), floating glass tab bar (5 tabs,
  gliding active pill, safe-area aware), chips (36px visual / 44px hit area, selected = blush + check), search pill,
  category tiles, cards (hero "Picked for You", place 4:3, pair card with two images and a gold seal between them,
  route card), evidence badges ("Source checked", "Partly checked", "Not yet checked", "Illustrative photo"),
  bottom sheet (handle, snap points, focus trap, Esc closes), toast with Undo (dismissed on route change),
  timeline, empty states (crest-line illustration + one sentence + one action), skeletons, and the branded `dc-art`
  category illustration (gradient + line icon + filigree; replaces "Photo unavailable"; never a blank or broken
  image).
- Build a hidden `#styleguide` route that shows every component in every state, light and dark. STOP: screenshot
  it and report.

## PHASE 2 — SCREENS & SEAMLESS NAVIGATION (CORE)
- Routes: keep the existing hash names and extend them with query params. They must be deep-linkable, browser
  Back/Escape must work, and scroll + filters must be restored:
  `#home`, `#discover?r=OC&cat=Parks`, `#place?id=OC05`, `#builder`, `#dates?tab=weekends`, `#saved?id=…`,
  `#beach`, `#trends`, `#settings`, `#styleguide`. Any old hash keeps working. An unknown hash goes to Home WITH a
  toast, never silently.
- Back rule: in-app Back returns to the previous in-app screen. On a cold deep link (no in-app history), Back and
  Escape go up to the parent screen (usually Home) and never leave the app.
- Rule: no dead ends. Every screen has a back path and exactly one primary next step. Every empty state has one
  action.
- HOME: compact royal header (crest + wordmark + region chip) → "Picked for You ♡" hero date card: two real stops
  from the **Ready pool** (both stops source-checked), images, sequence, time and budget band (ranges or
  "not confirmed"), one-line "why it works" built only from catalog data. Actions: Gold "Plan this date",
  Secondary "Swap a stop", Text "Show another". Per-stop lock. "Show another" never repeats a pair until the
  eligible pool is exhausted, then says so and offers "Start over" or "Browse all". Undo (≥5 steps) restores the
  previous plan. The pick stays the same for the same settings on the same day. If a region has no Ready pairs,
  show its best pair with a visible "Not yet checked" badge; do not hide the region. Headline copy must not imply
  live availability ("Your date, ready to go", not "Open now"). Then optional preference chips (budget, time,
  mood), 4 category tiles, rails ("More dates in {Region}", "Free & low-cost", "Weekend routes",
  "Curated ideas", which link to Trends).
- EXPLORE: results first; sticky search + "Filters (n)" sheet + removable active chips; 2-col image grid on mobile,
  3–4 cols on desktop. Best service ranks only by a sourced dedicated service score, never the overall rating.
- PLACE DETAIL: card image expands into the detail hero; gallery with photo credit line; every field shown or
  explicitly "Unknown"/"Not confirmed" (port QA1's `evidenceStatus`/`photoFallback`; the current `detailsSource`
  returns empty when src/social/addr are missing, so fix that); Gold "Pair it", plus Add to plan, Directions,
  Favorite, Share.
- BUILD / PLAN: vertical timeline with editable time pills, transfer-gap chips ("~30 min · your estimate"),
  lock/swap per stop, drag + up/down reorder, sticky bottom bar (total time, budget band, Gold "Save date",
  "Start route"). Route via the existing `route()` unchanged.
- DATES: Pairs / Weekends / OC walks segmented control; Shuffle with Undo toast.
- SAVED: elegant memory journal (date, photos, heart rating, notes, "We went" tap); monogram empty state. Replace
  the copy that tells users to keep notes in Notion.
- DESKTOP ≥1024px: centred 1200px layout, two-pane Explore (list + detail). Never a stretched phone UI.
STOP: before/after screenshots of every screen at 390×844 and 1440×900, light and dark.

## PHASE 3 — THE VIBES LAYER (FULL FX)
- Hero: 3-layer parallax (gold bloom, crest, sparkles) reacting to scroll and, on Full, pointer movement; crest
  "breathes" with a slow gold glow (8s); wordmark gold-foil shimmer via an @property gradient angle; <canvas>
  sparkle field (≤40 particles, paused off-screen via IntersectionObserver and when the tab is hidden).
  Device tilt only after an explicit "Tilt effects" opt-in in Settings. Never request motion-sensor permission
  on load.
- Gradient-mesh sunset aurora drifting slowly behind the royal header; subtle film grain/filigree texture overlay.
- Transitions: View Transitions API for tab switches (crossfade + 12px slide) and card → detail shared-element
  morph; push/pop slides for sub-pages; sheet spring-in. Instant fallback when unsupported.
- Micro-interactions: button press, gold sheen sweep on the Gold CTA, favorite heart burst (6 hearts, 400ms), chip
  select morph, tab pill glide, count-up totals, toast slide with spring.
- Build: animated SVG route line that draws between stops (stroke-dashoffset); stops rise in sequence.
- Shuffle: no swipeable card stack (founder rule: don't encourage swipe-style rerolling). "Show another" is a
  button; the new card cross-fades in.
- Save moment: gold wax seal (DC + crown) drops, presses, settles; "Sealed ♡" toast with Undo.
- Scroll: header compresses so the crest shrinks into a compact mark; section eyebrows fade up via
  `animation-timeline: view()`; static fallback.
- Loading: skeleton shimmer; blur-up images (dominant colour → fade in at 240ms).
- Rules: animate transform/opacity only; no long tasks >50ms during transitions; Subtle = no parallax, particles
  or swipe physics, shorter durations; Off = no animation, instant transitions.
STOP: record a short screen capture or frame sequence of hero, card→detail, route draw and wax seal; report.

## PHASE 4 — PHOTOGRAPHY & ART DIRECTION
- Photo manifest per image: { id, url, kind: venue|food|mood|illustration, source, license, author, authorUrl,
  sourceUrl, alt, dominantColor, checkedDate, isActualVenue }.
- Venue slots, in order: licensed photo of the actual place (Wikimedia Commons / Openverse, CC with attribution;
  10 candidates with authors and licences are in `PHOTOS.md`) → official source with written reuse permission
  (log it outside the public repo) → branded `dc-art` illustration. Mood/category surfaces may use labelled
  illustrative stock (Unsplash / Pexels / Pixabay; candidates in `PHOTOS.md`; exclude Unsplash+).
- The existing `IMAGES` map (443 IDs, hotlinked, no licence recorded) is gated: keep the data, render none of it
  until each image has a licence or permission AND a human check that it shows the right place
  (`SHOW_UNCLEARED_PHOTOS=false` by default; owner may decide otherwise). OC33's "source" is a Reddit thread:
  fix the provenance.
- Art direction: warm golden-hour grade, consistent crops (4:3 cards, 16:9 hero), gradient scrims under text;
  couples only from behind or in silhouette and only on hero/mood images; food = food only.
- Delivery: srcset/sizes, lazy loading (hero gets fetchpriority="high"), fixed aspect-ratio boxes (no layout
  shift), onerror → `dc-art`. Add an "Image credits" screen (photo credits, icon licence, font OFL).
- No API keys in source. If photo hosts are blocked by network policy or need keys, record the blocker and ask;
  never scrape.

## PHASE 5 — BRAND ASSETS
Favicon and app icons from the crest (32/180/192/512 + maskable), DC monogram icon for small sizes, wax-seal SVG,
1200×630 share image, theme colour #6B0D24. Inline what can be inlined (favicon as data URI). Ship the rest as
files beside index.html (`assets/brand/`) and document that packaging path in the README.

## PHASE 6 — VISUAL QA LOOP
For each screen on iPhone 13, Pixel 7, iPad and 1440×900, light and dark, motion Full and Off: screenshots at
deviceScaleFactor 2, graded 1–5 on alignment, spacing rhythm, type hierarchy, contrast, image quality, brand
consistency, overflow and orphan words. Fix anything under 4. Then:
- Functional: all routes, Back/Escape (including from a cold deep link), no dead ends, search, filters, Pair it,
  Shuffle + Undo, lock/swap, bounded no-repeat + exhaustion message, Build edit/reorder/save/reload, legacy-save
  fixture loads, maps URL (destination = last stop, waypoints = earlier stops in order, no source), share/export,
  extra-readable, motion Off = no running animations, fonts blocked → still readable, broken image → `dc-art`.
- axe-core: 0 serious/critical. Lighthouse mobile: Accessibility ≥95, Performance ≥85, CLS ≤0.05, LCP ≤2.5s.
- Integrity counts and IDs unchanged. "Vibes removed" build renders cleanly.
- Label every result honestly: headless-browser, emulated device, or real device. Real iPhone Safari and Android
  Chrome checks (including the multi-stop Maps hand-off) stay open until a person runs them.

## WORKING STYLE
Small, focused commits (safety net → tokens → components/styleguide → routes/screens → vibes → photos → icons →
QA fixes). Before each phase: a 5-bullet plan. After it: screenshots + changelog. Send before/after images mid-run.
Never claim real-device testing you didn't do. Don't publish or repin the Notion embed without approval. If context
runs low, commit, push and write a resume note.

## DEFINITION OF DONE
Side by side with the brand board, it's clearly the same product, and it feels cinematic, calm and expensive.
Home hands over one trustworthy date in under a minute. Every screen uses the shared components, has a way back and
one clear next step, works in light and dark, and still looks premium with the Vibes layer switched off. No
unlicensed or wrong-place image is shown. Nothing regressed in data, saves or routing.

=====
