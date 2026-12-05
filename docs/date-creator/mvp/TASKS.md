# Task list — Date Creator MVP "Signature S3" (reconciled)

Backbone from Plan B, merged with Plans A and C, the S3 design package, Build Kit v2 and the owner's god prompt.
**Priority:** P0 = MVP blocker · P1 = MVP if time allows · P2 = after MVP.
**Stage:** the owner's control protocol DC-INTEGRATION-01 stages releases as S2 (Signature Verified) → S3 (Royal Romance Premium) → S4 (Intelligent Planning). `RECONCILIATION.md` §7 maps every task to a stage.
**Size:** S ≤ ½ day · M ≈ 1–2 days · L ≈ 3–5 days. **M** = milestone (see `RECONCILIATION.md` §5).

| ID | Task | M | Pri | Size | Depends on | Acceptance criteria |
|---|---|---|---|---|---|---|
| T01 | Freeze baseline copy `index.baseline.html` + SHA-256 in changelog | M0 | P0 | S | — | Hash recorded; file never edited again |
| T02 | `qa/extract.mjs` + `node --check` of the inline script | M0 | P0 | S | T01 | Exits 0 on baseline; non-zero on an injected syntax error |
| T03 | `qa/integrity.mjs`: 547 (OC 219/LA 86/IE 107/SD 135), 525 pairs, 118 routes, 19 ideas, endpoints, duplicate IDs, storage key | M0 | P0 | M | T02 | Matches baseline; non-zero exit on any diff |
| T04 | `qa/smoke.mjs` (Playwright): 7 views verified **by rendered heading**, plan/undo, route 1/2/3 stops, save→reload, export→import, legacy fixture, page errors | M0 | P0 | M | T02 | 0 page errors; asserts pass at 320/375/390/430/1440 |
| T05 | `qa/a11y.mjs`: local axe-core + sub-44px target counter | M0 | P0 | S | T04 | Per-view baseline table recorded |
| T06 | Release label: title + `data-release` → `signature-s3-YYYYMMDD`; visible build in footer | M0 | P0 | S | T01 | Grep shows no "R2" |
| T07 | Copy fixes: remove "Keep sensitive notes in Notion"; replace zodiac region glyphs | M0 | P0 | S | T01 | No internal tool names or zodiac glyphs in UI strings |
| T08 | Append `tokens.css` last as `DESIGN SYSTEM S3` with `dc-` classes; map legacy vars | M1 | P0 | M | T05 | Legacy views render; 0 axe contrast violations; input/select/chip borders ≥ 3:1 via `--line-control` (today 1.59:1, audit P2-8) |
| T09 | Midnight Royal dark theme + Light/Dark/Auto in `dateCreator.prefs` | M1 | P0 | M | T08 | All text pairs AA (ratios logged); no burgundy text on dark |
| T10 | Inline SVG icon set (1.75 stroke), `ic()` rewrite, no emoji/unicode icons | M1 | P1 | S | T08 | All icons `aria-hidden` SVG; icon buttons have labels |
| T11 | Button system: gold/primary/secondary/glass/text/icon × default/hover/pressed/focus/disabled/loading | M1 | P0 | M | T08,T10 | `#styleguide` shows all 36 combos; one hero action per screen |
| T12 | Components: app bar w/ named back link, glass tab bar, chips, cards, sheet (focus trap, Esc), toast (dismiss on route change), timeline, badges, empty states, skeletons | M1 | P0 | L | T11 | Each in `#styleguide`, light + dark |
| T13 | `dc-art` branded category illustration replaces "Photo unavailable" | M1 | P0 | M | T08 | Network-off run: art on every image slot; no broken-image icons |
| T14 | Image meta + `SHOW_UNCLEARED_PHOTOS=false` gate; fix OC33 provenance | M1 | P0 | M | T03 | Playwright request log: 0 requests to gated images; tuple shape backward compatible |
| T15 | Food-subject rule for Restaurants / Mexican snacks | M1 | P0 | S | T14 | No image tagged `people` renders in food categories |
| T16 | `detailsSource()` never empty + `evidenceStatus()` badges (QA1 port by stable ID) | M1 | P0 | M | T08 | `openPlace(id)` for all 547 IDs: useful panel, unknowns explicit; badges reconcile with the 11 checked IDs |
| T17 | Credits screen (photos, fonts OFL, icon licence, data disclaimer) | M1 | P1 | S | T14 | Every rendered photo listed with author/licence/source |
| T18 | Routing: keep hashes, add `?params`, `#place?id=`, `#settings`, `#styleguide`; unknown hash → Home + toast | M2 | P0 | M | T04 | Every view deep-linkable; filters + scroll restored on Back |
| T19 | Back rules: depth-aware Back/Escape (cold deep link → parent in-app); named back links (parent name, not internal IDs); sheets/dialogs in history so Back closes them first | M2 | P0 | M | T18 | Flow audit: 0 dead ends; Escape from a cold deep link stays in app; Back with place detail open closes the detail and keeps the page (audit P0-2) |
| T20 | Stable pair key + optional `state.history` + `cleanState` tolerance | M2 | P0 | S | T03 | Old backups import unchanged |
| T21 | `recommend(region,prefs)`: Ready pool first, evidence-weighted, daily-seeded, "why" from catalog fields only. **Experiment behind a flag:** the current pairing/ranking stays the baseline and one switch restores it | M2 | P0 | M | T20, D00 | Same pick all day for the same prefs; no invented reasons; flag off = baseline order, identical to `date-creator` |
| T22 | Home hero card (Picked for you) + compact royal header + region chip | M2 | P0 | L | T11,T13,T21 | Above the fold at 390×844 and 375×667; title + button visible at 320×568 |
| T23 | Lock & swap (same cluster → city, same role family) | M2 | P0 | M | T21 | Locked stop never changes; rejected stop not re-offered this session |
| T24 | Bounded "Show another" + exhaustion notice with Start over / Browse all | M2 | P0 | S | T21 | 153 OC taps: no repeats; no silent reset |
| T25 | Undo toast (≥5 steps, aria-live, pauses on focus) on every plan change | M2 | P0 | S | T12 | Undo restores the exact prior plan and timing |
| T26 | Home honours selected region; Surprise me stays reachable and opens a plan summary, not the editor | M2 | P0 | S | T22 | Hero never changes region on its own; 200 Surprise runs with region = OC give 200 OC (today 54–67 cold, 0 once a plan exists: audit P0-3) |
| T27 | Build timeline: time pills, 15/30 "your estimate" gaps, band per stop, up/down + drag, sticky bar (time, band, Save, Start route) | M2 | P0 | L | T12 | Same handlers; smoke passes; no "ETA"/"travel time" strings |
| T28 | Maps: `route()` unchanged + Google `waypoints` secondary + per-stop fallback list | M2 | P1 | S | T27 | Apple URL for 1/2/3/8 stops in Build, Saved and share text: destination = last, waypoints in order, no source; Google URL `api=1`, pipe-separated |
| T29 | Filters bottom sheet + removable active chips (Explore, Dates); results first; separate filter state per view | M3 | P1 | M | T12 | First result above the fold at 390×844; no hidden filter carries over between views (audit P1-2) |
| T30 | Preferences sheet (region incl. "Any", budget, time, mood) with visible assumptions | M3 | P1 | M | T21 | Native `<dialog>`; Esc closes; prefs persist |
| T31 | Share by link `#builder?plan=…` with confirm sheet (read-only plan; validates IDs and version; payload size limit) | S4 | P2 | M | T25 | Round-trip in a fresh profile; invalid IDs dropped with notice; no private data in the link |
| T32 | VIBES: aurora mesh, grain/filigree, foil shimmer (@property), crest breathing | M3 | P1 | M | M1 gate | One delimited block; removal leaves the app clean |
| T33 | VIBES: canvas sparkles (≤40, IO-paused), pointer/scroll parallax; tilt only via opt-in | M3 | P1 | M | T32 | No permission prompt on load; 0 long tasks > 50 ms |
| T34 | VIBES: View Transitions (tabs, card→detail morph), push/pop slides, sheet spring | M3 | P1 | M | T18 | Instant fallback where unsupported; CLS ≤ 0.05 |
| T35 | VIBES: route-line draw, wax-seal save, heart burst, tab pill glide, count-up (**no swipe card stack**: founder rule against swipe-style rerolling) | M3 | P1 | M | T27 | Every gesture has a button equivalent; Off = 0 animations |
| T36 | Motion Full/Subtle/Off + reduced-motion/transparency handling | M3 | P0 | S | T32 | `document.getAnimations().length === 0` when Off |
| T37 | Brand assets: favicons, maskable, DC monogram, wax-seal SVG, OG image in `assets/brand/` (documented) | M3 | P1 | M | D5 | Icons resolve on iOS/Android/desktop |
| T38 | Local pilot counters (opens, accepts, swaps, saves, maps, shares, "We went") in backup export | M3 | P1 | S | T22 | Counts only; no network; resettable |
| T39 | `.ics` export for a saved date | M3 | P2 | S | T27 | Opens in Apple/Google Calendar |
| T40 | Release QA: all scripts, Lighthouse, axe, Vibes-removed build, device matrix, defect log, rollback note | M4 | P0 | M | all P0 | Evidence committed in `qa/`; untested items marked "not tested" |
| T41 | **Fix Home search**: inline `onsubmit="homeSearch(event)"` resolves to `<input id="homeSearch">`, throws, and reloads `?query=` with the query lost. Rename the input ID or bind the handler in JS | S2 | P0 | S | T04 | Submitting "tacos" opens Explore with the query applied; 0 page errors; smoke test covers it |
| D00 | **Verification tranche 0 "Hero 15"**: the ~15 venues that unlock ≥10 Ready pairs per region (LA 4, IE 5, SD 4, OC top-ups) | M1→M2 | P0 | M | T03 | Ledger rows: exact branch, address, offering, evidence URL + date, hours/caveats, disposition |
| D01 | Tranche 1: 100 pair endpoints by exposure (of 318) | M2→M4 | P1 | L | D00 | Ledger + cursor recorded |
| D02 | Commons photo pass: 10 landmarks in `PHOTOS.md`, visually checked | M3 | P1 | M | T14 | File page URL, author, licence, check date per photo |
| D03 | Rights triage of hotlinked images + venue-permission email template | M2→M4 | P1 | M | T14 | Ledger per image: keep (permission) / replace / drop |
| D04 | Pilot protocol (8–12 OC couples, moderated, 5 key jobs) + consent text | M4 | P1 | S | T22 | Owner approved; no personal data in the repo |
| D05 | Parking/access + recent-review fields for all 547 (legal parking name/location/cost/hours/restrictions, confidence; review source type, review date vs checked date); first stable-ID tranche of 100 | S2 | P0 | L | T03 | Field-level coverage reported; unknown / no parking / mobile exception marked, never blank |
| D06 | Integrate `tender-thompson` social-proof audit as **raw evidence** (raw → accepted → app field kept separate); triage 2 suspected closed, 3 moved, 31 identity-unclear, 30 mobile-unverified; check X096/X103 and X098/X101 | S2 | P0 | M | T03 | No raw string imported as a score; no ID silently merged; closed venues quarantined without breaking old saves |
| X01 | Weather, travel-time, totals, hours enforcement, accounts | — | P2 | — | post-pilot | Revisit only with coordinates/hours data and a commercial-compatible weather source |
