# 03 — Task list (Plan C)

Phases match `01_god_prompt.md`. Size: S ≤ ½ day, M ≈ 1–2 days, L ≈ 3–5 days (one engineer).
Priority: P0 = MVP blocker, P1 = MVP if time allows, P2 = post-MVP.

| ID | Task | Phase | Pri | Size | Depends on | Acceptance criteria |
|---|---|---|---|---|---|---|
| T00 | Copy `app/index.html` → `app/index.baseline.html`; verify SHA-256 `cb7345bb…e30f` | 0 | P0 | S | — | Hashes identical; baseline never edited afterwards |
| T01 | `qa/check_integrity.mjs`: syntax check, counts (547/OC219/LA86/IE107/SD135), 525 pairs resolvable, 118 packs, 19 trends, storage key, route contract 0/1/2/3 stops | 0 | P0 | M | T00 | Passes on baseline and candidate; non-zero exit on any failure; JSON output saved |
| T02 | Fix screenshot tooling view names (`discover`, `builder`); capture 7 views × 4 widths × motion on/off | 0 | P0 | S | T00 | 56 screenshots; explore/build no longer identical to Home |
| T03 | Title + `data-release` → "Signature S3"; hash aliases `#explore`, `#build` | 0 | P0 | S | T00 | Title correct; `location.hash='#build'` renders Build |
| T04 | Inventory the 49 `!important` + 4 `:root` blocks; note which collide with new components | 0 | P1 | S | T00 | Table in phase report |
| T05 | Append `<style id="dc-system">` with tokens (colour, type, space, radius, elevation, motion) | 1 | P0 | M | T00 | Tokens present; computed contrast table attached; small text ≥14px |
| T06 | Button system `.dc-btn` (6 variants × default/hover/active/focus/disabled/loading/pressed) | 1 | P0 | M | T05 | State sheet screenshot; all ≥44px; focus visible on light and dark |
| T07 | 44px audit script across all views at 320px | 1 | P0 | S | T06 | Zero failures (inline paragraph links excepted) |
| T08 | Inline SVG icon set (24px, 1.75 stroke) replacing glyph icons (↶ ↑ ↓ ✕ ♡ ✳); remove zodiac glyphs | 1 | P1 | M | T05 | No icon fonts/CDN; icon-only buttons have `aria-label` |
| T09 | `dc-art` category illustrations (11 categories, brand colours) + "No verified photo yet" | 2 | P0 | M | T05 | Zero "Photo unavailable" strings; art is `aria-hidden`; caption is text |
| T10 | `dc-card` place card + `dc-evidence` badge (4 states) | 2 | P0 | M | T06, T09 | Card states screenshot; badge not colour-only |
| T11 | `dc-sheet` on native `<dialog>` (mobile bottom / desktop centred), focus return | 2 | P0 | M | T06 | Esc closes; focus returns to invoker; sticky footer respects safe area |
| T12 | `dc-skeleton`, `dc-empty` (5 copies), toast restyle with Undo | 2 | P1 | S | T05 | Empty states for Saved, Favorites, search, pairs, exhausted pool |
| T13 | `dc-chip` / segmented control; horizontal scroll with snap + fade | 2 | P1 | S | T06 | Selected state has icon + colour |
| T14 | Image treatment: aspect-ratio boxes, lazy, fade-in, credit chip | 2 | P0 | S | T09 | CLS < 0.05 on Home with throttled images |
| T15 | Photo record schema extension + `SHOW_UNCLEARED_PHOTOS` flag in `imageHTML`/`nextPhoto`/`credit` | 3 | P0 | M | T14 | Flag false → only licensed photos render; 443 legacy entries retained in data |
| T16 | Seed ≥10 Wikimedia Commons landmark photos (see `08_photos.md`), with author/licence/links | 3 | P1 | S | T15 | Each file page and licence verified by a human on the day of commit; credits render |
| T17 | Venue sheet rewrite inside `openPlace()` (always non-empty; explicit unknowns; Maps; sources; service score only from dedicated field) | 3 | P0 | L | T10, T11 | Script opens all 547 IDs, asserts required fields/labels present |
| T18 | Port QA1 `evidenceStatus` logic (by stable ID) into badge states; keep newer routing/brand | 3 | P0 | M | T17 | 11 source-checked IDs show "Checked {date}"; no other ID claims checked |
| T19 | Credits screen `#credits` (photos, icons, fonts, data disclaimer) | 3 | P1 | S | T15 | Linked from footer and every credit chip |
| T20 | Replace "Keep sensitive notes in Notion" + other internal-tool copy | 3 | P0 | S | — | grep finds no "Notion" in user-facing strings |
| T21 | `suggest(region, prefs, seen)` pure function + daily seed + evidence score | 4 | P0 | M | T01 | Unit tests: stable within day; region respected; deterministic for a fixed seed |
| T22 | Home Suggested-date card (`dc-hero-plan`) above the fold; brand hero demoted below | 4 | P0 | L | T06, T09, T21 | CTA bottom < innerHeight at 320×640 and 390×844 |
| T23 | Bounded no-repeat `state.seen` (60/region) + exhaustion state | 4 | P0 | M | T21 | 30 distinct ideas in OC; exhaustion state appears; persists; sanitised in `cleanState`; whitelisted in `importBackup` |
| T24 | Lock & swap sheet (curated partners first, same-cluster fallback, labelled) | 4 | P0 | M | T11, T21 | 10 swaps never change the locked stop |
| T25 | Multi-step undo (array, max 5) behind existing `undoPlan()` | 4 | P0 | S | — | Undo ×3 restores 3 prior plans exactly |
| T26 | Preferences sheet (region incl. "Any", budget cap, time of day, mood); Music moves here | 4 | P1 | M | T11, T21 | Defaults visible; unknown prices labelled, never silently excluded; `randomPlan(true)` gated by "Any" |
| T27 | Build timeline re-skin (`dc-timeline`), keep all IDs/controls; buffer labelled estimate | 5 | P1 | L | T06, T10 | Old timing tests pass; "+1 day" shown; no "travel time" wording |
| T28 | Share link `#plan=` encode/decode + preview + validation | 5 | P1 | M | T25 | Round-trip 1/2/8 stops; malformed links rejected without state change |
| T29 | `.ics` export (RFC 5545 escaping, floating local time) | 5 | P1 | S | — | Validates; imports in Apple/Google Calendar (manual) |
| T30 | "We went" on saved dates (local, exported) | 5 | P1 | S | — | Persisted; old backups still import |
| T31 | Gradient mesh + grain + engraved frame on hero/brand band | 6 | P2 | S | T22 | Visual review against brand board |
| T32 | One-shot sheen; scroll-driven parallax (`@supports`); entrance stagger; view transitions | 6 | P2 | M | T22 | Absent under reduced motion; no JS scroll listeners; no long tasks >200ms |
| T33 | Micro-interactions (heart burst, lock, added, stepper) | 6 | P2 | S | T10, T24 | 120–240ms; reduced-motion = instant state change |
| T34 | Release QA: axe on 7 views + 3 sheets, keyboard walkthrough, storage-denied, offline, 320/landscape, Lighthouse | 7 | P0 | M | all P0 | Gates in `06_success.md` met or defects logged P0/P1/P2 |
| T35 | Moderated usability test (10 couples/participants) using the pilot script | 7 | P0 | M | T22–T25 | Results recorded against launch criteria |
| T36 | Venue verification tranche 1 (IDs 1–100) in ledger; feed `checked` dates to badges | parallel | P1 | L | T18 | 100 rows with disposition; no fabricated fields |
| T37 | Illustrative category photos on mood/category tiles only (P2; needs `assets/` decision) | 6 | P2 | S | T09, decision | Labelled "Illustrative photo"; food tiles show food only |
| T38 | Legacy CSS cleanup with screenshot diff (remove dead `:root` sets, pastel `CATART` colours) | post | P2 | L | T34 | Zero visual diffs except intended |

**Critical path:** T00 → T01 → T05 → T06 → T09 → T21 → T22 → T23/T24/T25 → T15 → T17 → T34 → T35.
