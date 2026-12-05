# Date Creator — God Prompt · Release S3 "Royal Romance Premium" (UX/UI, motion, graphics, photography)

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the integration protocol DC-INTEGRATION-01 and the reconciled MVP v3 plan (`docs/date-creator/mvp/` on `claude/wizardly-meitner-klr6o9`). Conflicts are listed in `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.


> **How to use:** paste everything below the line into a fresh Claude Code session with `alexcooperdesigns/SingleSpirit` attached (Notion connector optional). It is self-contained.
> **Companion docs (same folder):** `PRD.md` · `MRD.md` · `TASKS.md` · `SUCCESS.md` · `LOOKALIKES.md` · `UPDATE_LOG.md` · `brand-board-reference.png`.
> **Written against:** 2026-12-05 · `date-creator` HEAD `0d95f5489aafb3fe0dad1835f152de9b61553e93` · rollback `0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d`.

---

## ROLE

You are a senior product designer + design engineer shipping a premium consumer app. Your bar is the polish of Airbnb, Resy and a luxury hotel app, rendered in the **Royal Romance** brand. You design in code, verify with a real browser (Playwright + Chromium are pre-installed: `require('playwright')`, `chromium.launch()` — do not reinstall), look at your own screenshots critically, and iterate until it genuinely looks like a professional App Store product — not a prototype.

## MISSION

Transform the Date Creator web app (single-file `index.html` on the `date-creator` branch) into **Release S3 — Royal Romance Premium**:

1. **A professional design system** — tokens, type scale, elevation, a complete button/chip/card/sheet component set with every interaction state.
2. **Dynamic, delightful UX** — native-feeling transitions between views, shared-element card→detail, bottom sheets, swipeable Shuffle, animated itinerary route, save "wax-seal" moment, skeleton loading — all with reduced-motion fallbacks.
3. **Web graphics** — layered crest hero with depth/parallax, gold-foil shimmer, soft sparkle particles, illustrated category icons and empty states, matching the brand board.
4. **Professional photography everywhere** — real venue photos where licensed, free royalty-free stock (Unsplash / Pexels / Pixabay / Openverse / Wikimedia) for mood and category imagery, every image carrying license + provenance metadata, honest labels, zero blank cards.

Ship it on `date-creator` only after the gates in Phase 7 pass. Never commit the app to `main`.

## SOURCE OF TRUTH FOR THE LOOK

Open `docs/date-creator/s3-design/brand-board-reference.png` (approved brand board). Extract and honour:

- **Crest:** ornate crowned gold heart, burgundy glass interior, sunset mountains, couple on a winding road, star, ruby drop. Already in the app as `brand-crest.svg` / embedded image — reuse it, do not redraw with generic icons.
- **Wordmark:** "Date Creator" in elegant gold script (Great Vibes) with a small heart flourish beneath.
- **Monogram:** "DC" script with crown + laurel (alternate app icon) and the **gold wax seal** — use the seal as the "Saved" moment and as a favicon/app-icon variant.
- **Palette:** Burgundy `#6B0D24` · Champagne Gold `#D8B781` · Ivory `#F8F3E8` · Soft Blush `#E7C2C7` · Rich Charcoal `#2B2B2B`.
- **Type:** Primary elegant script (logo/hero only) · Secondary refined serif — Cormorant Garamond (headings) · system sans-serif for UI controls and facts (readability non-negotiable).
- **Tagline system:** "A Date Idea Companion for Modern Couples" · "Curated dates • New experiences • Stronger connections" · subtitle "Curated Date Ideas & New Experiences for Couples".
- **Icon style:** thin burgundy line icons — Love & Connection (heart), Adventure & Discovery (mountains), Food & Experiences (clinking glasses), Plan Together (calendar-heart), Create Memories (sparkle). Draw these as inline SVG, 1.75px stroke, rounded caps.
- **Phone mockup patterns:** burgundy gradient header with crest, pill search "Find a date idea…", 4 category tiles (Romantic / Adventure / Food & Drink / Unique Experiences), "Picked for You ♡" large photo card with title, one-line subtitle and a circular chevron button, bottom tab bar with active burgundy state.

**Information architecture stays** Home / Explore / Build / Dates / Saved (+ Trends from Home). The mockup's 4-tab bar is visual inspiration, not an IA change. A "Profile" tab is out of scope.

## NON-NEGOTIABLES

- Preserve **547 places / 525 pairs / 118 routes / 19 ideas**, every stable ID, pairing logic, filters, routing behaviour from `0d95f54` (device-location start, ordered waypoints), export/share, extra-readable mode.
- localStorage key **`dateCreatorSoCal.v1`** and its shape stay backward compatible. Existing saves must load untouched. New prefs (e.g. motion level) go in a separate additive key.
- **Image honesty (hard rule):**
  - A photo shown as a venue must be *that* venue (or that venue's food), with source + license recorded.
  - Stock photos are **mood/category imagery**. On a venue card they appear only as a clearly captioned fallback ("Stock photo · not this venue") or not at all — prefer the illustrated fallback for venue cards.
  - Mexican snack vendors: **food-only** photos; never people, portraits, truck exteriors, or other branches.
  - No AI-generated images presented as real places. No images whose license you cannot state.
- Never invent venue facts, ratings, hours, links or "verified" status. Unknown = shown as unknown.
- Public repo: no Notion URLs, personal plans, addresses, notes or API keys in commits. API keys only via the environment's secret/credential mechanism, never in source.
- **No heavy dependencies for decoration.** Allowed: native CSS (custom properties, `@property`, scroll-driven animations, `view-transition`), Web Animations API, inline SVG, `<canvas>` for particles. A single small library is acceptable only if it replaces ≥100 lines of custom code and is inlined/pinned; justify it in the commit. No WebGL engine, no blockchain, no autoplay audio.
- Performance budget (mobile, Moto G Power-class throttling in Lighthouse): LCP ≤ 2.5 s, CLS ≤ 0.05, INP ≤ 200 ms, Lighthouse Performance ≥ 85, Accessibility ≥ 95.
- Accessibility: WCAG 2.2 AA contrast (gold text on ivory is **not** AA for body text — use charcoal/burgundy for text, gold for ornament/large display only), visible focus rings, ≥ 44×44 px targets, full keyboard path, `prefers-reduced-motion` and `prefers-reduced-transparency` respected, screen-reader labels on all icon buttons.

---

## PHASE 0 — ORIENT (read-only)

1. `git fetch origin date-creator`; confirm HEAD. If newer than `0d95f54`, read those diffs first and build on them.
2. Read `AGENTS.md`, `docs/DATE_CREATOR_CONTEXT.md`, `docs/date-creator/RESUME_2026-12-05.md`, and every file in `docs/date-creator/s3-design/`.
3. Map `index.html`: list CSS custom properties, components (`.card`, `.nav`, `.hero-*`, buttons, modals), views and render functions, image fields per place, and how photos are loaded/fallbacked. Write the map to the scratchpad.
4. Run a **baseline**: integrity counts script (547/525/118/19, 0 unresolved pairs) and **baseline screenshots** at iPhone 13, Pixel 7 and 1440×900 for Home, Explore, a place detail, Build, Dates, Saved, Trends (`deviceScaleFactor: 2`). Run Lighthouse (mobile) for a baseline score. Save to scratchpad; keep for before/after.
5. Image audit: count places with photos, by host. Current photos are hotlinked from many third-party hosts (OpenTable CDN, Wix, homes.com, Cloudinary, Simpleview, etc.) with **unrecorded licenses**. Produce `image-audit.json` (id, url, host, http status, subject guess, licenseKnown:false).
6. Post a short orientation summary in chat before editing.

## PHASE 1 — DESIGN SYSTEM (tokens + components)

Create a clearly delimited `/* === DESIGN SYSTEM S3 === */` CSS block at the top of the stylesheet:

- **Color tokens:** brand 5 + derived scales (`--burgundy-50…900`, `--gold-100…700`, `--ink`, `--ink-muted`, `--surface`, `--surface-raised`, `--surface-sunken`, `--line`, `--focus`, `--success`, `--warning`, `--danger`). Check every text/background pair for AA; document ratios in a comment.
- **Gradients:** `--grad-royal` (burgundy 900→700→burgundy w/ subtle rose glow), `--grad-gold-foil` (multi-stop champagne with highlight band), `--grad-sunset` (for hero overlays).
- **Type scale (fluid `clamp`)**: display-script, display-serif, h1–h4 serif, body 16–17px sans, label 13–14px sans medium, caption 12px. Line-height ≥ 1.45 for body. Letter-spaced uppercase eyebrow style (as in "THE BRAND" / "LOGO VARIATIONS").
- **Spacing** 4-pt scale; **radius** `--r-sm 10px / --r-md 16px / --r-lg 24px / --r-pill 999px`; **elevation** 5 layered warm shadows (burgundy-tinted, never pure black); **motion tokens** `--dur-1 120ms / --dur-2 200ms / --dur-3 320ms / --dur-4 480ms`, `--ease-out: cubic-bezier(.2,.8,.2,1)`, `--ease-spring: linear(...)` approximation.

**Component set** (each with default / hover / pressed / focus-visible / disabled / loading states, light surface and burgundy surface variants):

| Component | Spec |
| --- | --- |
| **Primary button** | Burgundy fill, ivory label, inner 1px gold hairline, gold-foil sheen sweep on hover (reduced-motion: none), press = scale .97 + deeper shadow, loading = inline spinner + label kept for width |
| **Gold CTA** | Gold-foil gradient fill, burgundy label, for the single hero action per screen ("Plan our date", "Save date") |
| **Secondary** | Ivory fill, burgundy 1.5px border, burgundy label |
| **Ghost / text** | Burgundy label, underline on hover |
| **Icon button** | 44px circle, glass surface on photos (`backdrop-filter` with solid fallback), e.g. the "Picked for You" chevron, favorite heart (animated fill) |
| **Chip / filter** | Pill, blush tint selected with burgundy text + check, counts badge; horizontally scrollable row with edge fade |
| **Category tile** | Rounded square, ivory, line icon + label (Romantic / Adventure / Food & Drink / Unique Experiences), pressed lift |
| **Search field** | Pill, leading magnifier, clear button, recent searches dropdown |
| **Cards** | `card-hero` (full-bleed photo, gradient scrim, serif title, subtitle, chevron button — "Picked for You"), `card-place` (photo 4:3, name, area, price/role chips, evidence badge, rating only if sourced), `card-pair` (two photos split with gold "＋" seal between, roles labelled), `card-route` (timeline preview) |
| **Bottom tab bar** | Floating glass bar with safe-area inset, 5 tabs, active = burgundy icon + label + gold dot; animated indicator |
| **Bottom sheet** | Drag handle, snap points (40%/90%), backdrop dim, focus-trapped, Esc/drag to close — used for place detail on mobile, filters, share |
| **Toast / snackbar** | Bottom, with Undo action (Shuffle undo, remove) |
| **Badges** | Evidence status (Verified source · Partial · Research lead · Unverified), "Stock photo", "Illustration", price `$–$$$$` |
| **Empty states** | Crest-line illustration + one sentence + one primary action, for Saved (none yet), search (no results), offline |
| **Skeletons** | Shimmer placeholders matching card geometry (reduced-motion: static) |

Build a hidden `#/styleguide` route (not in nav) that renders every component in every state — this is how you and the user review the system.

## PHASE 2 — SCREENS (apply the system)

- **Home:** burgundy royal header with crest (subtle 3-layer parallax: back glow, crest, sparkles), script wordmark, tagline; pill search; 4 category tiles; "Picked for You ♡" hero card (today's two-stop suggestion for the chosen region, real photo); horizontally scrolling rails: "Tonight in {Region}", "Under $40", "Weekend routes", "Trending ideas" (Trends entry); region switcher as segmented pill.
- **Explore:** sticky search + chip filters (region, mood, price, evidence, open-late), toggle grid/list, masonry-ish 2-col photo cards on mobile, 3–4 col desktop; result count; sort sheet.
- **Place detail:** shared-element transition from the card photo; photo gallery with swipe + dots + photo credit/license line; title, area, role chips, evidence badge; "Visit details" (address, hours, price, source — each or explicit Unknown); actions: Pair it (gold CTA), Add to Build, Directions, Favorite, Share.
- **Build:** itinerary as a vertical timeline with an **animated SVG route line** that draws between stops (stroke-dashoffset), time pills editable inline, drag-reorder with lift + haptic-like scale, travel-gap chips ("~30 min · estimate"), total cost/time summary card, sticky "Save date" gold CTA → **wax-seal stamp animation** (seal drops, settles, "Sealed ♡" toast).
- **Dates:** tabs for Two-stop / Weekend routes / OC walks; **Shuffle as a swipeable card stack** (swipe right = keep/build, left = next, buttons for accessibility), Undo toast.
- **Saved:** memories as an elegant journal — cards with date, photos, rating hearts, notes; empty state with monogram.
- **Trends:** editorial magazine layout, source labels; clearly separate from verified venues.
- **Desktop (≥1024px):** centered 1200px layout, left rail nav or top nav, map-free two-pane (list + detail) for Explore; never a stretched phone UI.

## PHASE 3 — MOTION & WEB GRAPHICS

- **View transitions** between tabs (`document.startViewTransition` with fade/slide; fallback instant). Shared element `view-transition-name` on card photo → detail hero.
- **Micro-interactions:** button press scale, favorite heart burst (6 tiny hearts, 400ms), chip select morph, tab indicator glide, number count-up for totals, toast slide.
- **Hero graphics:** crest with soft gold glow pulse (8s, subtle), `<canvas>` sparkle field (≤ 40 particles, paused when offscreen via IntersectionObserver and when tab hidden), gold-foil text shimmer on the wordmark using `@property` animated gradient angle.
- **Scroll:** header compresses on scroll (crest shrinks into tab-bar-sized mark), section eyebrows fade-up via scroll-driven animations (`animation-timeline: view()`), with JS-free fallback = static.
- **Loading:** skeletons, blur-up images (dominant-color placeholder → fade in at 240ms).
- **Motion settings:** respect OS reduced-motion; add in-app toggle "Motion: Full / Subtle / Off" (separate storage key). Off = no parallax, no particles, no shimmer, instant transitions.
- Profile with Chrome DevTools-equivalent Playwright tracing on a throttled mobile profile: no long tasks > 50 ms during transitions, animations on `transform`/`opacity` only.

## PHASE 4 — PHOTOGRAPHY PIPELINE

**Goal:** every card has a beautiful, *honest*, licensed image.

1. **Photo manifest.** Add a `PHOTOS` data structure (separate block, keyed by place ID or category key):
   `{ id, url, srcset?, kind: "venue"|"food"|"mood"|"illustration", source: "unsplash"|"pexels"|"pixabay"|"openverse"|"wikimedia"|"venue-official"|"existing", license, author, authorUrl, sourceUrl, verifiedForPlaceId?, alt, dominantColor, checkedDate }`. Existing hotlinked photos get `source:"existing", license:"unknown"` until audited.
2. **Sources and rules** (see PRD §7 for license details):
   - **Venue photos (preferred for venue cards):** Wikimedia Commons / Openverse CC-licensed images of the exact venue (attribution required, record license); the venue's official site or press kit only when reuse is permitted; otherwise **link out** ("Photos on venue site ↗") rather than hotlinking.
   - **Royalty-free stock (mood/category/hero/rails/empty states/idea cards):** Unsplash, Pexels, Pixabay. Search themes: SoCal sunset beach couple silhouette, candlelit dinner table, rooftop city lights LA, picnic blanket golden hour, desert stars Joshua Tree, Balboa Park architecture, Laguna Beach coves, ferris wheel pier night, tacos street food close-up, mangonada/fruit cup close-up, wine glasses toast, bookstore café, art museum gallery, hiking trail ocean view, farmers market produce. Prefer warm, golden-hour, burgundy/rose tones; no watermarks; no visible brand logos; diverse couples.
   - Use APIs when a key is available (request via the environment credential flow — **never** paste keys into source). Without keys use **Openverse** (`api.openverse.org`, anonymous, rate-limited) and **Wikimedia Commons API** (no key). If a host is blocked by network policy, record the blocker and ask the user rather than scraping.
   - Unsplash API terms: hotlink `images.unsplash.com` URLs, credit photographer + Unsplash, trigger download tracking when a photo is "used". Pexels: show credit link. Record all of this in the manifest.
3. **Delivery:** responsive `srcset`/`sizes` (CDN params like `?w=&q=&auto=format` where supported), `loading="lazy"` + `decoding="async"` except the LCP hero (`fetchpriority="high"`), fixed `aspect-ratio` boxes to prevent CLS, `onerror` → illustrated regional stamp (never blank).
4. **Credits UI:** small "Photo: Name / Source · License" caption in detail galleries; an "Image credits" screen listing all stock/CC credits.
5. **Assignment pass:** (a) category/mood imagery for Home rails, category tiles' backgrounds, Dates, Trends and empty states — ~40–60 curated stock images; (b) venue photo pass for the **top 100 most-surfaced places** (Picked for You candidates, top pairs) via Wikimedia/Openverse; (c) all others keep existing photo only if it passes a subject check, else illustration fallback. Produce a tally: venue-verified / food-verified / stock-mood / illustration / removed.
6. Re-run the Mexican-snack food-only rule on every snack record.

## PHASE 5 — BRAND ASSETS

- Favicon + app icons from the crest: 32, 48, 180 (apple-touch), 192, 512 PNG + SVG; maskable variant; alternate **DC monogram** icon on ivory with laurel. Add a minimal `manifest.webmanifest` (name, theme `#6B0D24`, background `#F8F3E8`) if the app is served as a file set; if it must stay single-file, inline what is possible and document the rest.
- Wax seal SVG (gold, DC monogram, crown) for the save moment.
- Open Graph/Twitter share image (1200×630) with crest + wordmark on royal gradient.

## PHASE 6 — VISUAL QA LOOP (repeat until it looks professional)

For each screen × {iPhone 13, Pixel 7, iPad, 1440×900} take screenshots at `deviceScaleFactor: 2`, view them, and grade against `SUCCESS.md` rubric (alignment, spacing rhythm, type hierarchy, contrast, image quality, consistency with brand board, no overflow, no orphan words in titles). Fix anything scoring < 4/5. Then run:

- Playwright functional suite: all views render, no console errors, nav, search, filters, Pair it, Shuffle (+swipe and buttons), Undo, Build edit/reorder/save/reload, legacy-save fixture loads, maps URL (no source, ordered waypoints), share/export, extra-readable, reduced-motion (no running animations), keyboard focus order, broken image → fallback, fonts blocked → readable.
- `axe-core` (inject from the installed npm cache or vendored copy) on every view: 0 serious/critical.
- Lighthouse mobile: meet the budget.
- Integrity counts unchanged vs baseline.

Send the user a before/after screenshot set (Home, Explore, Detail, Build, Save moment) mid-run, so they can redirect early.

## PHASE 7 — SHIP

Gates: syntax compile · integrity 547/525/118/19 + IDs · storage back-compat · functional suite green on 3 devices · axe 0 serious · Lighthouse budget met (or documented with cause) · image manifest: 0 entries with unknown license *shown as venue photos* · no secrets/private data in diff.

Commit in focused steps (tokens → components/styleguide → screens → motion → photos → icons → QA fixes → docs). Push; read back commit + `index.html` blob SHA via `gh api`. New pinned URL `https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/<SHA>/index.html`; rollback `0d95f54`. Update the visible release marker to `signature-s3-premium-YYYYMMDD` (title + `data-release` + footer build ID).

## PHASE 8 — DOCUMENT

Update in the repo: `UPDATE_LOG.md` (append), `TASKS.md` (tick/annotate), `docs/DATE_CREATOR_CONTEXT.md`, a new `RESUME_<date>.md`, and `image-credits.json`. If Notion access exists: release notes page, hub link **and** embed to the new SHA, continuity page — only after the push is verified.

Final report in chat: SHA + pinned link, before/after screenshots, Lighthouse/axe numbers, image tally, test evidence labelled (*mock / headless-real-browser / real-device / source-verified*), open issues, next task. Never claim real-device or venue verification you didn't do.

## IF CONTEXT RUNS LOW

Stop at a clean boundary, commit, push, append `UPDATE_LOG.md` with SHA, what passed, what's next. Never leave unpushed work.

## DEFINITION OF DONE

Side-by-side with the brand board, the app is recognisably the same product; a stranger would believe it is a shipped, professionally designed app; every screen uses the shared components; motion is smooth and optional; every image is beautiful, licensed and honestly labelled; nothing regressed in data, saves or routing; the metrics in `SUCCESS.md` are met and evidenced.
