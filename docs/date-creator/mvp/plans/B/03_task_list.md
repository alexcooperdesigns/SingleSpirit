# 03 — Task list (Plan B)

Phases match `01_god_prompt.md`: **0** safety net · **1** tokens/primitives · **2** content
honesty · **3** Home date · **4** Build timeline/share · **5** graphics/motion ·
**6** release QA · **D** data/photo workstream (parallel, non-code research).
Sizes: S ≤ ½ day, M ≈ 1–2 days, L ≈ 3–5 days (one experienced engineer/agent with review).
Priority: **P0** = MVP blocker, **P1** = MVP, **P2** = after MVP.

| ID | Task | Ph | Pri | Size | Depends on | Acceptance criteria |
|---|---|---|---|---|---|---|
| T01 | Freeze baseline copy `index.baseline.html` + SHA-256 in changelog | 0 | P0 | S | — | Hash recorded; file never edited again |
| T02 | `qa/extract.mjs` + `node --check` of the inline script | 0 | P0 | S | T01 | Exits 0 on baseline; non-zero on an injected syntax error |
| T03 | `qa/integrity.mjs`: counts (547, region/category splits, 525 pairs, 118 packs, 19 trends), endpoint resolution, duplicate IDs, storage key | 0 | P0 | M | T02 | JSON output matches the documented baseline; exits non-zero on any diff |
| T04 | `qa/smoke.mjs` (Playwright): all 7 views, plan/undo, route 1/2/3 stops, save→reload, export→import, page errors | 0 | P0 | M | T02 | 0 page errors; route asserts pass; screenshots saved for 5 widths |
| T05 | `qa/a11y.mjs`: local axe-core run + sub-44px target counter | 0 | P0 | S | T04 | Per-view violation table recorded as the baseline |
| T06 | Fix title/`data-release`/visible build label (candidate only) | 0 | P0 | S | T01 | Title "Date Creator — SoCal"; release `signature-pro-1-…`; footer shows build |
| T07 | Replace "Keep sensitive notes in Notion" copy | 0 | P0 | S | T01 | No internal tool names in user-facing strings (grep) |
| T08 | Token block `--dc-*`, map legacy vars, readable-mode overrides | 1 | P0 | M | T05 | 0 axe contrast violations; legacy views render unchanged apart from colour refinements |
| T09 | Type scale + kicker colour fix (`--dc-gold-700` on light) | 1 | P0 | S | T08 | No champagne text on light surfaces (computed-style scan) |
| T10 | Inline SVG icon sprite (ISC notice) + `ic()` rewrite | 1 | P1 | S | T08 | All icons are `<use>`, `aria-hidden`; no emoji in buttons |
| T11 | Button system (primary/gold/secondary/ghost/danger/icon/chip; all states) + migrate classes | 1 | P0 | M | T08,T10 | 0 visible targets under 44px on Home/Dates/Build/Saved; focus ring visible on light and dark surfaces; one primary per region |
| T12 | `detailsSource()` never empty; definition-list place panel | 2 | P0 | M | T08 | Scripted loop: `openPlace(id)` for all 547 IDs renders ≥ 5 rows and no empty panel |
| T13 | `evidenceStatus(x)` chips (source-checked / has source / needs check / mobile) | 2 | P0 | S | T12 | Chip counts reconcile with field counts and the 11 audited IDs; icon + text, not colour only |
| T14 | Image meta (optional 4th tuple element) + `RIGHTS_BLOCKLIST` + `SHOW_UNVERIFIED_IMAGES` flag | 2 | P0 | M | T03 | No request to blocklisted hosts (Playwright request log); tuple shape is backward compatible |
| T15 | Branded category art fallback (brand palette, no zodiac) + "Illustration — not a photo of this place" label | 2 | P0 | M | T08 | Network-off run shows art on every tile; no "Photo unavailable" text boxes; no broken-image icons |
| T16 | Food-subject rule (`meta.subject`) for Restaurants/Mexican snacks | 2 | P0 | S | T14 | No image tagged `people` renders in food categories (scripted) |
| T17 | Credits view (photos, fonts OFL, icon ISC, data disclaimer) | 2 | P1 | S | T14 | Every rendered photo is listed with author/licence/source or "rights unknown" |
| T18 | Stable pair key + `state.history` (optional) + `cleanState` tolerance | 3 | P0 | S | T03 | Old backups import unchanged; history capped at 40/region |
| T19 | `recommend(region,prefs)` scoring + daily seeded order + "Why this date?" disclosure | 3 | P0 | M | T18 | Same date all day for the same prefs; 153 OC "Different date" taps show no repeats; reasons list only real fields |
| T20 | Home date hero card (above the fold) + compact brand band + 2 more ideas | 3 | P0 | L | T11,T15,T19 | At 390×844 and 375×667 title, facts and "Open this date" are visible without scrolling; at 320×568 title and button are visible |
| T21 | Preferences bottom sheet (region/when/budget/mood) with visible assumptions | 3 | P1 | M | T19 | Native `<dialog>`; Esc closes; focus returns; prefs persist; "Any" region allowed |
| T22 | Lock + Swap sheet (targeted alternatives, same cluster → city, same role family) | 3 | P0 | M | T19 | Locked stop never changes; rejected stop not offered again this session; dead end shows Explore action |
| T23 | Exhaustion notice + explicit Start over / Widen | 3 | P0 | S | T19 | No silent reset; both buttons work |
| T24 | Undo toast with action button (aria-live, pauses on focus) | 3 | P0 | S | T11 | Every `replacePlan` path offers Undo; Undo restores the exact prior plan and timing |
| T25 | Keep Surprise me (cross-region) reachable outside Home; fix Home to honour region | 3 | P1 | S | T20 | Home card never changes region unless the user picks one |
| T26 | Build timeline restyle (plan first on mobile; rail, nodes, transfer rows) | 4 | P0 | L | T11 | Same handlers; reorder/remove/time edits pass smoke; page height with 2 stops < 3,000px at 390 |
| T27 | Transfer gap stepper (±15) labelled "your estimate"; next-day badge | 4 | P1 | S | T26 | No string says "travel time" or "ETA" |
| T28 | Maps actions + device-dependence note; Google Maps multi-stop URL (documented `waypoints`) + per-stop fallback list | 4 | P1 | S | T26 | Apple `route()` tests unchanged; Google URL has `api=1`, destination = last, pipe-separated ordered waypoints; per-stop list for 1–8 stops; iPhone check recorded with iOS version |
| T29 | Share-by-link `#builder?plan=…` with confirm sheet (no silent overwrite) | 4 | P1 | M | T24 | Round-trip in fresh profile; invalid IDs dropped with a notice; Undo restores the previous draft |
| T30 | Mesh/grain/foil/hairline surfaces (CSS only) | 5 | P1 | S | T08 | No new network requests; contrast unchanged |
| T31 | Scroll-driven parallax (`@supports animation-timeline`) + desktop crest tilt | 5 | P2 | S | T30 | Disabled under reduced motion (`getAnimations()` = 0); no scroll listeners |
| T32 | View transitions wrapper `transitionTo()` for `go`/`replacePlan` | 5 | P1 | S | T20,T26 | Works in Chromium; no-op elsewhere; no layout jank (CLS < 0.1) |
| T33 | Micro-interactions (favorite pop, nav badge bump, swap crossfade, toast) | 5 | P1 | S | T11 | All ≤ 240ms; all removed under reduced motion |
| T34 | Image skeleton shimmer + fade-in; width/height attrs | 5 | P1 | S | T15 | CLS < 0.1 on Home/Explore |
| T35 | Empty states (Build, Saved, Favorites, Search, Exhausted) | 5 | P1 | S | T11,T15 | Each has one sentence + one action; no dead ends |
| T36 | Category illustrative photos on mood/category tiles (only if owner approves packaging) | 5 | P2 | M | T17, owner decision | Labelled "Illustrative"; never on venue cards (scripted DOM check) |
| T37 | Release QA: rerun all scripts, Lighthouse (a11y ≥ 95, BP ≥ 90, CLS < 0.1), manual device matrix, defect log, rollback note | 6 | P0 | M | all P0 | Evidence files committed to `qa/`; anything untested is marked "not tested" |
| T38 | Local pilot counters (`state.metrics`: opens, accepts, swaps, saves, maps, shares, "We went") + export | 6 | P1 | S | T20 | Counts only, no content, no network; included in backup export; resettable |
| D01 | Wikimedia Commons photo pass for landmark venues (start with the 10 in `08_photos.md`) | D | P1 | M | T14 | Each entry has file page URL, author, licence and a visual check; added with meta `rights:'cc'` |
| D02 | Rights triage of 141 high-risk images + venue-permission email template | D | P0 | M | T14 | Ledger per image: keep (permission/own)/replace/drop |
| D03 | OC verification tranche 1 (IDs 1–100 in frozen order) per `CLAUDE.md` fields | D | P1 | L | T03 | Ledger rows with evidence URL and date; unknowns explicit; cursor recorded |
| D04 | Price-band evidence for the 153 OC pair stops first (reduce Unknown where sourced) | D | P1 | M | D03 | Each changed band has a source URL and check date |
| D05 | Pilot protocol (8–12 OC couples, moderated, 5 tasks) + consent text | D | P1 | S | T20 | Owner approved; no personal data stored in the repo |
| T39 | Weather, `.ics`, occasion presets, computed travel times, budget totals | — | P2 | — | post-pilot | Deferred; revisit only with lat/lng data and a commercial-compatible weather source |
