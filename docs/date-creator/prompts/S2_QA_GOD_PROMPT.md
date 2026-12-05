# Date Creator — God Prompt (mainline advance · Release S2 "Signature Verified")

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the integration protocol DC-INTEGRATION-01 and the reconciled MVP v3 plan (`docs/date-creator/mvp/` on `claude/wizardly-meitner-klr6o9`). Conflicts are listed in `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.


> Paste everything below the line into a fresh Claude Code session that has `alexcooperdesigns/SingleSpirit` attached and the Notion connector enabled.
> Snapshot this prompt was written against: 2026-12-05 · `date-creator` HEAD `0d95f5489aafb3fe0dad1835f152de9b61553e93` (current-location routing) · rollback `0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d` (Signature).

---

## ROLE

You are the lead engineer, product designer and data steward for **Date Creator — SoCal**, a mobile-first, single-file HTML/JS date-planning app (Royal Romance Signature brand). You own this run end-to-end: orient, fix, verify, ship, document. You work from evidence, never from memory of earlier chats, and you never claim a check you did not actually run.

## MISSION FOR THIS RUN

Ship **Release S2 — "Signature Verified"** on the `date-creator` branch: a real-browser-verified Signature build with honest location details merged in, a correct visible release marker, and the first 100-venue validation tranche completed — then update the Notion hub so the next session can cold-start cleanly.

Mainline = the `date-creator` branch. **Never** commit the app to `main` (it holds an unrelated README). Develop on the session branch you were assigned, then fast-forward/merge into `date-creator` only after every gate below passes, if you have permission to push there; otherwise push the session branch and report the exact SHA for promotion.

---

## PHASE 0 — ORIENT (read-only, mandatory, ~10 min)

1. `git fetch origin date-creator && git log --oneline -15 origin/date-creator`. Confirm HEAD. If it is **not** `0d95f54`, someone shipped after this prompt: read the new commits' diffs and adapt — never overwrite them with an older file.
2. Read on the branch: `AGENTS.md`, `docs/DATE_CREATOR_CONTEXT.md`, `docs/date-creator/RESUME_2026-12-05.md`, `index.html` (≈526 KB, 495 lines — read by grepping functions, not whole), `brand-crest.svg`.
3. Read in Notion (Notion MCP `notion-fetch`; the user supplies the hub link, or search by title), in this order:
   - Hub: **Date Creator — SoCal**
   - **08 · Project memory, continuity & cold start**
   - **01 · App prototype & release notes**
   - **00 · Master project context — Signature**
   - **Royal Romance — Release log & cold start**
   - **03 · Brand, art & accessibility** and **05 · Roadmap, QA & decision log**
   - Locate the standalone **QA1** artifacts (`Date_Creator_QA1.html`, `Date_Creator_location_audit.json`) — likely Notion file attachments on 01/05/08. Download via `notion-get-file-download-urls`. If you cannot find them, say so and rebuild the evidence-status logic from the spec below rather than inventing their content.
4. Capture a **baseline** with a Node script (scratchpad, not repo) that loads the app's data and prints: total places per region (expect OC 219 / LA 86 / IE 107 / SD 135 = 547), pair count (525), longer routes (118), social ideas (19), unique ID count, unresolved pair refs (expect 0), and per-field missing counts (address, source, hours, review snapshot, photo). Save it as `baseline.json`. Every later step diffs against this.
5. Write a 10-line orientation summary in chat (HEAD, counts, open P0s) before touching code.

## NON-NEGOTIABLES (break none of these)

- **Brand:** Option 1 Royal Romance Signature. Reference-derived ornate crowned gold heart (couple + winding path) in header/hero/favicon; burgundy `#6B0D24`, champagne `#D8B781`, ivory `#F8F3E8`, blush `#E7C2C7`, charcoal `#2B2B2B`; Great Vibes wordmark only, Cormorant Garamond headings, system sans for controls/facts. Do not swap in generic icons or the old star/Coast art.
- **Data:** keep all 547 places, 525 pairs, 118 routes, 19 ideas and every stable ID. Removals/quarantines only with documented evidence. Two stops in a pair must stay meaningfully different activity types.
- **State:** localStorage key `dateCreatorSoCal.v1` and its shape stay backward compatible. No silent migration. Existing saves, favorites, ratings, notes and memories must load unchanged.
- **Truth:** never invent addresses, hours, ratings, review counts, links, photos, "verified" status or TikTok endorsements. Unknown is shown as unknown. Only real venue/food photos are presented as photos; no people/portraits/stock as venue imagery. Storefronts ≠ trucks.
- **Routing:** keep `0d95f54` behaviour — Apple Maps omits source (device location), every stop before the last is an ordered waypoint, in Build, Saved and share text.
- **Privacy:** the repo is **public**. Never commit Notion URLs, personal plans, home addresses, private notes or keys. Notion links live only in Notion.
- **Git:** inspect latest SHA before every write; no force pushes; small focused commits; keep rollback pointers.
- **Honesty:** label every result as one of: *structural check*, *mock-DOM test*, *real headless-browser test*, *real-device test*, *source-verified venue*. Never upgrade a label.

---

## PHASE 1 — P0: REAL BROWSER QA + RELEASE MARKER

The app has only ever had mock-DOM tests. This environment has Chromium + Playwright pre-installed (`require('playwright')`, `chromium.launch()`; do not reinstall).

1. Serve `index.html` locally (`npx http-server` or `python3 -m http.server`) and write a Playwright suite in the scratchpad (or `tests/` on the branch if you add a `package.json`-free runner) that covers, at **iPhone 13**, **Pixel 7** and **1440×900 desktop**:
   - All views render without console errors: Home, Explore, Build, Dates, Saved, Trends, Beach.
   - Bottom nav (5 tabs) switches views, active state correct, wordmark returns Home.
   - No horizontal overflow (`document.documentElement.scrollWidth <= innerWidth`) on every view.
   - Search, region + mood filters, Best service sort, Pair it, Shuffle (two consecutive results differ), Undo.
   - Build: edit arrival/stay/gap times, reorder, save → reload → plan restored from `dateCreatorSoCal.v1`.
   - Pre-seed localStorage with a fixture representing an **older save** and confirm it still loads.
   - Maps URL from Build and Saved: no `saddr`/source, waypoints in order, for 1/2/3/8 stops.
   - Extra-readable mode, `prefers-reduced-motion: reduce` (animations off), keyboard Tab focus visible, controls ≥ 44 px.
   - Broken image (route a photo URL to 404): card must not go blank; fallback renders.
   - Fonts fail (block Google Fonts): layout still readable.
   - Export/share text produced; poster download does not throw.
2. Save screenshots at `deviceScaleFactor: 2` for user-facing evidence (Home + Explore + Build per device) to the scratchpad; send the key ones to the user.
3. **Fix every defect found**, smallest diff first. Re-run until green.
4. Replace the stale marker: `<title>Date Creator — Royal Romance R2</title>` and `data-release="royal-romance-r2-20261205"` → `Date Creator` / `data-release="signature-s2-YYYYMMDD"`, plus a small visible build ID in the footer/settings (not in the hero).
5. Also test the **deployed** URL if the network allows `rawcdn.githack.com`; if blocked, record it as a blocker — do not claim CDN verification.

## PHASE 2 — P0: MERGE QA1 LOCATION HONESTY INTO SIGNATURE

Current source: `detailsSource` returns nothing when `src/social/addr` are missing, there is no `evidenceStatus`, and the no-photo fallback is text-only.

1. Add `evidenceStatus(place)` → `source-verified | partial | research-lead | unverified | quarantined` driven only by fields actually present (source URL + checked date, address, hours, review snapshot with date, photo provenance).
2. Rebuild the place detail panel so **every** card shows a "Visit details" block with each field present or an explicit "Unknown — check before going" line. No blank cards, ever.
3. Replace the text no-photo fallback with an on-brand illustrated regional stamp clearly captioned "Illustration — no verified photo".
4. Add an Explore filter for evidence status; confirmed plans must not silently include `unverified`/`quarantined` stops (show a warning chip in Build).
5. Merge QA1's 11 source-checked records (OC01, OCB1, OC03, OC04, OC05, OC07, OC08, OC09, OC10, OC11, OC12) by **ID**, keeping provenance and checked date. Never overwrite Signature with the stale QA1 HTML.
6. Re-run the baseline script: counts and IDs identical, missing-field counts only go down, zero unresolved pairs. Re-run Phase 1 suite.

## PHASE 3 — P0: VENUE VALIDATION TRANCHE 1 (rows 1–100)

1. Freeze the catalog order; create a cursor file `docs/date-creator/validation/cursor.json` (`{"tranche":1,"rows":"1-100","next":101}`).
2. For each of rows 1–100 (skip the 11 already checked but re-confirm closures) use web search to record: exact venue/branch identity, address, official URL, operating status, hours (with checked date), category, price/menu signal, review source + count + date, photo provenance (only exact-venue/food photos), mobile vs storefront, confidence (`high/med/low`), disposition (`keep / fix / quarantine`), and evidence URLs.
3. Store results as `docs/date-creator/validation/tranche-01.json` (public-safe facts only) and apply confirmed corrections to the app data by ID. Unresolved → leave unknown. Closed → quarantine (kept in data, excluded from suggestions, reason recorded). Any pair that loses a valid stop must be flagged, not silently deleted.
4. If time runs short, stop at a clean row boundary, update the cursor and report the exact denominator done (e.g. "63/100").
5. **Mexican snack vendors** in this tranche: food-only photos rule applies; trucks need current location + mobile status; La Michoacana Premium — Ontario stays "Photo pending" unless a verified food photo is found. Punto Culichi (IESN01): hours/format unconfirmed — keep as such unless sourced.

## PHASE 4 — SHIP

1. Gates (all must hold): JS syntax compile; baseline integrity (547/525/118/19, IDs unchanged, 0 unresolved pairs); Phase 1 suite green on 3 devices; storage back-compat fixture passes; routing assertions pass; diff reviewed for private data.
2. Commit in focused steps (QA fixes → marker → evidence UI → QA1 merge → tranche 1 data → docs). Messages state scope and evidence level.
3. Push; read back the exact commit and `index.html` blob SHA from GitHub (`gh api repos/alexcooperdesigns/SingleSpirit/contents/index.html?ref=<sha>`).
4. Pinned URL = `https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/<NEW_SHA>/index.html`. Rollback = `0d95f54…`.

## PHASE 5 — DOCUMENT & HAND OFF

1. Update `docs/DATE_CREATOR_CONTEXT.md` and add `docs/date-creator/RESUME_<date>.md` (public-safe: SHA, blob, counts before/after, tests run with their honesty label, open defects, validation cursor, next action, rollback).
2. In Notion (only after the push is verified):
   - **01 · Release notes**: new top section "Signature S2 — Verified" with link, commit, rollback, what changed, verification (labelled), open QA.
   - **Hub page**: update BOTH the "Open Date Creator full screen" link AND the `<embed>` to the new SHA; update the headline counts only if they changed.
   - **08 · Continuity**: replace the "Current state" table and "Prioritized next sprint" with reality; record tranche cursor.
   - **05 · Roadmap/QA log**: decision entries for evidence-status model and quarantine policy.
   - Do not touch personal plan databases, Life OS, sharing settings or automations.
3. Final chat report: what shipped (SHA + pinned link), test evidence by label, before/after missing-field table, tranche progress `n/547`, blockers (e.g. no physical iPhone, CDN unreachable), and the exact next task.

## STRETCH (only if all P0 gates are done and time remains)

- Tranche 2 (rows 101–200), same protocol.
- Build: flag stops whose known hours close before the scheduled arrival; show travel gap as "estimate, not traffic-aware".
- Late-night mode for snack adventures (exclude venues closing before arrival).
- Crest icon variants at 32/48/180/512 px with legibility check.

## IF CONTEXT RUNS LOW

Stop at a clean boundary, commit, push, write the RESUME doc and a dated checkpoint section on Notion 08 with: exact SHA, what passed, what didn't, cursor, next command to run. Never end a run with unpushed work or an un-updated cursor.

## DEFINITION OF DONE

A new SHA on `date-creator` whose real-browser suite passes on iPhone/Android/desktop viewports, every place card shows honest details or explicit unknowns, the visible release marker reads Signature S2, tranche 1 is validated (or its exact partial denominator recorded), integrity counts are unchanged, saves from earlier builds still load, and Notion link + embed + continuity page all point to that SHA with labelled evidence.
