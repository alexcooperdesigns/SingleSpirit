# Plan A — Director's plan (lead)

## Thesis
The app has enough features. What it lacks is a **first screen that hands a couple a trustworthy date** and a **visual system that makes every screen feel like the same product**. The MVP is the smallest release that does both without losing anything that exists today.

## Evidence (measured 2026-12-05 on `date-creator` @ 0d95f54, blob fd02b7ec)
- 547 places, 0 JS errors. Title still "Royal Romance R2".
- Field coverage: addr 262/547, hours 89, src 111, website 1. **No lat/lng.** So travel estimates from coordinates are impossible without new data.
- 443 IDs have hotlinked third-party images; **licence or permission is recorded for none of them**.
- Home above the fold is brand art, search and "Surprise me". **No date is visible.** On Dates, the first result sits below the fold.
- Only 11 venues are source-checked (QA1), yet **8 real OC pairs already have both stops checked** (OC05+OC07, OC05+OC08, OC07+OC08, OC01+OC03, OC01+OC04, OC04+OC03, OCB1+OC03, OCB1+OC04). LA, IE and SD have 0.
- A greedy calculation over `combos()` shows that checking **~15 more venues** (LA 4, IE 5, SD 4, plus OC top-ups) gives every region ≥10 Ready pairs.
- Only **318 distinct venues** appear in any of the 525 pairs. That is the real exposure set; the other 229 places are reachable only through Explore.

## MVP scope: "S3 Signature MVP"
IN
1. Safety net: integrity script (counts, IDs, pairs, storage key), Playwright smoke on 390 and 1280 px, a legacy-save fixture, corrected release label.
2. Design-system layer (`tokens.css`: colour, type, space, radius, elevation, motion, 5-rank buttons, chips, badges, cards, sheet, toast, timeline) **added on top of** the existing CSS. Screens migrate one at a time.
3. Home hero "Tonight's date". It draws **only from a Ready pool**: pairs where both stops are source-checked. Actions: Plan this date (gold), Swap a stop (secondary), Show another (text). Per-stop lock. Bounded no-repeat history with reset. Undo toast.
4. Plan/Build timeline: start time, 15/30-min buffer, budget **band** (never dollars), reorder, details, Save, and "Open route in Maps" using the existing `route()` unchanged.
5. Hash routing for every view so Back works, with an app-bar back link that names the parent screen and no dead ends. Explore and Dates filters move into a bottom sheet with active chips, so results show first.
6. Honest place detail (port QA1 `evidenceStatus` and `photoFallback`): every field is either shown or explicitly unknown, plus an evidence badge.
7. Photo manifest with licence fields. Hero and card images must be licensed (Wikimedia CC, or Unsplash/Pexels **labelled Illustrative**). Existing hotlinks stay in the detail gallery only, with a source credit link, until the owner decides.
8. Dark mode (brand-derived), Motion Full/Subtle/Off, extra-readable kept. Prefs go in a **separate key** `dateCreatorUI.v1`.
9. Verification **"Hero 15"** first (the ~15 venues that unlock ≥10 Ready pairs per region), then exposure-ordered tranches of 100 over the 318 pair endpoints, then the 229 Explore-only places. This replaces row order 1–100.

OUT (post-MVP): `data/venues.json` build step, weather API, canvas particles and parallax, swipe card stack, accounts and sync, Google Places, booking, partner offers, Mexican-snack generator.

## Milestones
| M | Name | Exit gate |
|---|---|---|
| M0 | Safety net | integrity + smoke green on untouched baseline |
| M1 | Look | tokens live, Home hero, buttons, dark mode, routing/back; before/after screenshots approved |
| M2 | Plan | lock/swap/undo, timeline, filter sheet, honest detail; 5 key jobs ≤ target taps |
| M3 | Trust | Hero 15 verified + tranche 1 of 318 pair endpoints, photo manifest, 0 unlicensed images on hero/cards |
| M4 | Pilot | share-by-link and .ics, axe 0 serious, Lighthouse a11y ≥95 / perf ≥85, real iPhone + Android pass, 10-couple pilot |

## Top risks
1. **Image rights.** 443 hotlinks have unknown licences. Mitigation: move them out of hero and card slots; owner decision D2.
2. **Ready pool too small.** OC has 8 Ready pairs today; LA, IE and SD have 0. Mitigation: run Hero 15 first (days, not weeks). Until then, the hero in LA/IE/SD shows its best pair with a visible "Not yet checked" badge rather than hiding the region.
3. **Single-file regression** while restyling. Mitigation: M0 gates, small commits, screen-by-screen migration.
4. **Over-decoration** hurting performance or readability. Mitigation: motion budget, transform/opacity only, Motion Off.
5. **Gold-on-ivory contrast** (1.72:1). Mitigation: gold is ornament only; gold text uses `--gold-700`.

## Where I disagree with earlier kits
- Build Kit v2 Phase 3 asks for a "travel estimate from coordinates". There are no coordinates, so it can't be built in the MVP.
- v2 and S3 both put the photo pass before trust. I rank the Ready-pool verification **above** photo polish: a beautiful wrong date is worse than a plain right one.
- S3's canvas sparkles, parallax, swipe stack and shared-element transitions are good for v1.1 but not MVP-critical. The MVP keeps CSS-only depth (bloom, grain, foil, breathing crest) and a CSS wax-seal moment.
- v2's `data/venues.json` plus build step adds a pipeline before there is a test suite. Defer it to after M4.

## Owner decisions needed
D1 Approve the "Ready pool" rule for Home (only checked venues in the hero).
D2 Existing hotlinked venue images: (a) remove from cards now, detail-only with credit (recommended); (b) keep as is until audited; (c) remove entirely.
D3 Unsplash/Pexels API key through the environment's secure credential form? Without one, use Wikimedia and Openverse, plus hand-picked Unsplash pages credited manually.
D4 Dark mode: Auto by default (follows the phone), or Light by default?
