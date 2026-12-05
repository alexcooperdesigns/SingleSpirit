# Task list — S3 "Royal Romance Premium"

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the reconciled MVP v3 plan in `docs/date-creator/mvp/` and the canonical backlog `docs/date-creator/integration/2026-12-05/BACKLOG.md`. Founder decisions win where this file conflicts (e.g. no swipe card stack). See `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.

Status key: `[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked (write the reason)
Each task lists its PRD reference and acceptance criteria. Work top to bottom; P0 first.

## Phase 0 — Orient

- [ ] **T0.1** Fetch `date-creator`, confirm HEAD (expected `0d95f54` or newer), read AGENTS/context/resume + this folder. *Accept:* orientation summary posted.
- [ ] **T0.2** Integrity baseline script → 547/525/118/19, 0 unresolved pairs, unique IDs. *Accept:* `baseline.json` in scratchpad.
- [ ] **T0.3** Baseline screenshots (iPhone 13, Pixel 7, 1440×900 × 7 views) + Lighthouse mobile baseline. *Accept:* files saved; scores recorded in UPDATE_LOG.
- [ ] **T0.4** Map `index.html` structure (tokens, components, render fns, image fields). *Accept:* map note in scratchpad.
- [ ] **T0.5** Image audit of existing photos (host, status, subject, license). *Accept:* `image-audit.json` with counts.

## Phase 1 — Design system (P0)

- [ ] **T1.1** Color tokens + scales + gradients; AA contrast table. *(D-1)* *Accept:* every text pair ≥ 4.5:1 (≥ 3:1 large).
- [ ] **T1.2** Fluid type scale, spacing, radius, elevation, motion tokens. *(D-1)*
- [ ] **T1.3** Buttons: Primary, Gold CTA, Secondary, Ghost, Icon. All states. *(D-3)* *Accept:* styleguide shows 5 × 6 states; ≥ 44px.
- [ ] **T1.4** Chips, category tiles, search pill, badges (evidence, stock, illustration, price). *(D-2)*
- [ ] **T1.5** Cards: hero, place, pair, route. *(D-4)*
- [ ] **T1.6** Bottom tab bar (glass, safe-area, indicator) + desktop nav. *(D-5)*
- [ ] **T1.7** Bottom sheet + desktop panel, toast with Undo, skeletons, empty states. *(D-6, D-13, D-14)*
- [ ] **T1.8** Line-icon SVG set. *(D-18)*
- [ ] **T1.9** Hidden `#/styleguide` route. *(D-2)* *Accept:* screenshot sent to owner for approval.

## Phase 2 — Screens (P0)

- [ ] **T2.1** Home per brand board (header, crest, search, 4 tiles, Picked for You, rails, region pill). *(D-7)*
- [ ] **T2.2** Explore (sticky search, chip filters, grid/list, sort sheet, counts). *(D-8)*
- [ ] **T2.3** Place detail (gallery + credits, Visit details with explicit unknowns, action row). *(D-9)*
- [ ] **T2.4** Build (route timeline, inline time edit, drag reorder, estimate chips, summary, sticky Save). *(D-10)*
- [ ] **T2.5** Dates tabs + Shuffle card stack (swipe + buttons + Undo). *(D-12, P1)*
- [ ] **T2.6** Saved memory journal + empty state. *(D-13, P1)*
- [ ] **T2.7** Trends editorial layout, clearly labelled as inspiration. *(P1)*
- [ ] **T2.8** Desktop ≥1024 layouts (two-pane Explore). *(D-5)*

## Phase 3 — Motion & graphics

- [ ] **T3.1** Motion setting Full/Subtle/Off (new key) + OS reduced-motion/transparency. *(D-15, P0)*
- [ ] **T3.2** View Transitions + shared-element card→detail with fallback. *(D-17)*
- [ ] **T3.3** Micro-interactions: press, favorite burst, chip morph, tab glide, count-up, toast. *(P1)*
- [ ] **T3.4** Hero: crest parallax, gold-foil shimmer (`@property`), canvas sparkles ≤ 40, paused offscreen. *(D-16)*
- [ ] **T3.5** Animated SVG route line in Build. *(D-10)*
- [ ] **T3.6** Wax-seal save animation + "Sealed ♡" toast. *(D-11)*
- [ ] **T3.7** Header compress-on-scroll + scroll-driven reveals. *(P1)*
- [ ] **T3.8** Performance trace: no long tasks > 50 ms during transitions. *(P0)*

## Phase 4 — Photography

- [ ] **T4.1** `PHOTOS` manifest schema + loader (srcset, lazy, aspect-ratio, blur-up, onerror → illustration). *(P-1, P-4, P0)*
- [ ] **T4.2** Ask the owner for Unsplash/Pexels keys via the credential form; if none, use Openverse + Wikimedia. *(P0)*
- [ ] **T4.3** Curate 40–60 royalty-free mood/category images; record license/author/source. *(P-2, P0)*
- [ ] **T4.4** Regional illustrated stamps (OC/LA/IE/SD) as SVG fallbacks. *(P0)*
- [ ] **T4.5** Existing-photo triage from T0.5: keep (on-subject + licensable), downgrade to link-out, or remove. *(P-6, P0)*
- [ ] **T4.6** Venue photo pass for top 100 surfaced places (Wikimedia/Openverse CC or permitted official images). *(P-3, P1)*
- [ ] **T4.7** Snack vendors food-only check. *(P-7, P0)*
- [ ] **T4.8** Credits caption + "Image credits" screen + `image-credits.json`. *(P-5, P0)*
- [ ] **T4.9** Tally: venue / food / stock-mood / illustration / removed. *Accept:* numbers in UPDATE_LOG.

## Phase 5 — Brand assets (P1)

- [ ] **T5.1** Icons 32/48/180/192/512 + maskable; DC monogram alternate. *(D-19)*
- [ ] **T5.2** Wax seal SVG. *(D-11)*
- [ ] **T5.3** OG share image 1200×630 + itinerary share card restyle.
- [ ] **T5.4** Visible release marker `signature-s3-premium-YYYYMMDD` (title, `data-release`, footer).

## Phase 6 — QA (P0)

- [ ] **T6.1** Screenshot rubric pass (SUCCESS.md §2) across 4 viewports; fix anything < 4/5.
- [ ] **T6.2** Playwright functional suite (nav, search, filters, Pair it, Shuffle, Undo, Build, save/reload, legacy-save fixture, maps URL, share, readable mode, reduced motion, keyboard, broken image, blocked fonts).
- [ ] **T6.3** axe-core: 0 serious/critical on every view.
- [ ] **T6.4** Lighthouse mobile meets budget.
- [ ] **T6.5** Integrity counts equal baseline.
- [ ] **T6.6** Before/after screenshot set sent to the owner.

## Phase 7 — Ship & document (P0)

- [ ] **T7.1** Focused commits; push; read back commit + blob SHA.
- [ ] **T7.2** Update UPDATE_LOG, TASKS, context, RESUME, credits.
- [ ] **T7.3** (If Notion access) release notes, hub link **and** embed, continuity page, only after verification.
- [ ] **T7.4** Final report with labelled evidence and next steps.

## Carried over from S2 QA track (not in S3 scope unless time remains)

- [ ] Merge QA1 evidence-status logic (S3 renders the badges; S2 supplies the data).
- [ ] Venue validation tranches 1–6 (100/100/100/100/100/47).
- [ ] Real iPhone / Android device test by the owner (agent can only emulate).
