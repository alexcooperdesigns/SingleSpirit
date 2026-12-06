# Date Creator — canonical backlog (integration, 2026-12-05)

One list for all Date Creator work. Canonical IDs are the MVP v3 IDs (`docs/date-creator/mvp/TASKS.md`, full acceptance criteria there) plus the new IDs below. Every Build Kit v2 task (Notion "F · Task list", F1–F35), the S2 QA prompt, the S3 design package and the venue-audit triage map to one canonical ID.

**Revision 2 (PR #2):** adds T41 (S2 P0) and raises T26 to P0, per QA QC-02 and the UX audit.
**S2 progress (development branch, not released):** done in code and covered by `qa/`: T02, T03, T04, T05, Q01, T06, T07, T41, T42. T01 is covered by the immutable live pin `0d95f548` (sha256 `cb7345bb…e30f`) instead of a duplicate baseline file. Plans ready (no venue verified yet): D06, R01–R03, D08 in `docs/date-creator/s2/`.
**Status:** apart from the above, every task is *Not started*, except F33, which is already in the baseline. Execution waits for stage D: QA acceptance of this PR and owner authorisation.
**Roles:** EX = execution lead (one writer owns `index.html` at a time); RS = research/data task branch; QA = independent reviewer; OW = owner.

## 1. Stage S2 — Signature Verified

| ID | Task | Pri | Role | Depends on | Source |
|---|---|---|---|---|---|
| T01 | Freeze baseline copy + SHA-256 | P0 | EX | — | MVP |
| T02 | Extract inline script + `node --check` | P0 | EX | T01 | MVP, F1 |
| T03 | Integrity script: 547/525/118/19, endpoints, duplicate IDs, storage key | P0 | EX | T02 | MVP, F1 |
| T04 | Playwright smoke, every view, 320–1440 px, legacy fixture | P0 | EX | T02 | MVP, F2 |
| T05 | axe + sub-44px target counter | P0 | EX | T04 | MVP |
| T06 | Release label R2 → Signature | P0 | EX | T01 | MVP, F4 |
| T07 | Copy fixes (internal tool names, zodiac glyphs) | P0 | EX | T01 | MVP |
| **Q01** | CI workflow (GitHub Actions) running T02–T05 on PRs into `date-creator` | P0 | EX | T05 | F3 (was missing from MVP) |
| T16 | Honest place panel + evidence badges; QA1 11 venues by stable ID | P0 | EX | T08* | MVP, F11, F24 |
| T20 | Stable pair key + legacy tolerance | P0 | EX | T03 | MVP |
| **T41** | **Fix Home search** (`homeSearch` handler resolves to the input element, throws, query lost). Live defect on the baseline | P0 | EX | T04 | QA QC-02, MVP UX audit (`mvp/ux/flow_audit.md`) |
| **T42** | **Fix Shuffle matches + pagination scroll** (inline handlers called `Element.matches` / `Element.scrollTo`). Live defect on the baseline, found by the S2 smoke suite | P0 | EX | T04 | S2 QA toolkit |
| T28a | Apple Maps URL tests, 1/2/3/8 stops in Build, Saved, share text (`route()` unchanged) | P0 | QA | T04 | MVP T28 (Apple part), protocol |
| D00 | Verification tranche 0, "Hero 15" | P0 | RS | T03 | MVP, F25 |
| D01 | Tranche 1: 100 pair endpoints by exposure | P0 | RS | D00 | MVP, F25 |
| **D07** | Tranches 2–6: remaining venues, then the 229 Explore-only places | P1 | RS | D01 | F26 |
| D05 | Parking/access + recent-review fields for all 547; coverage report per field and region | P0 | RS | T03 | MVP, F23, F27 |
| D06 | Integrate the venue audit as raw evidence; triage the 134-venue queue (2 suspected closed, 3 moved, 31 identity unclear, 30 mobile unverified, 35 areas); check X096/X103, X098/X101 | P0 | RS | T03 | MVP, tender-thompson |
| **R01** | Show review ratings **and service ratings** (score, count, source, date read, link). Service only from a dedicated service score | P0 | EX | D06, T16 | Owner OD-3 |
| **R02** | Allow mirror/aggregator ratings labelled "via ‹site›", prioritising service, food quality and hygiene (hygiene from county inspection records) | P0 | RS→EX | R01 | Owner OD-4 |
| **R03** | District-level proof for the 35 area entries, labelled as area-level | P1 | RS→EX | D06 | Owner OD-5 |
| **D08** | Snack catalog: reconcile 97 Notion rows vs 89 in-app by ID; no duplicates or unverified venues | P1 | RS | T03 | protocol, snacks branch |
| T40 | Release QA per stage (scripts, Lighthouse, axe, device matrix, defect log, rollback) | P0 | QA | all P0 | MVP, F32 |
| **REL** | Release entry; update the pinned Notion link and embed together, after owner approval only | P0 | OW/EX | T40 | F34 |

\*T16 needs only the token layer it touches; the S2 version can ship with legacy styles.

## 2. Stage S3 — Royal Romance Premium

| ID | Task | Pri | Source |
|---|---|---|---|
| T08 | Design tokens (canonical: `mvp/design/tokens.css`, see DN-1) | P0 | MVP, F5, sleepy mockups |
| T09 | Midnight Royal dark theme + Light/Dark/Auto | P0 | MVP |
| T10 | SVG icon set | P1 | MVP, F7 |
| T11 | Button system, 6 types × 6 states | P0 | MVP, F6 |
| T12 | Components (bar, tabs, chips, cards, sheet, toast, timeline, badges, empty, skeleton) | P0 | MVP, F8 |
| T13 | `dc-art` branded fallback | P0 | MVP, F31 |
| T14 | Image rights gate (`SHOW_UNCLEARED_PHOTOS=false`) | P0 | MVP |
| T15 | Food-subject rule | P0 | MVP |
| T17 | Credits screen | P1 | MVP, F31 |
| T18–T19 | Routing params, Back/Escape rules (sheets in history, named back links), no dead ends | P0 | MVP, UX audit |
| T21 | `recommend()` behind a flag; current ranking stays the baseline | P0 | MVP, F9 |
| T22 | Home hero "Picked for you" | P0 | MVP, F9 |
| T23 | Lock & swap | P0 | MVP, F14 |
| T24 | Bounded "Show another" (no cap; exhaustion notice) | P0 | MVP |
| T25 | Multi-step Undo | P0 | MVP |
| T26 | Home honours region; Surprise me opens a plan summary (raised to P0 by the UX audit) | P0 | MVP |
| T27 | Build timeline + sticky bar | P0 | MVP, F12 |
| T28b | Google Maps secondary hand-off | P1 | MVP T28 |
| T29 | Filters bottom sheet + chips (Explore, Dates; Build if needed) | P1 | MVP, F10 |
| T30 | Preferences sheet | P1 | MVP, F13 (partial) |
| T32–T36 | Removable Vibes layer + Motion Full/Subtle/Off (no swipe stack) | P1 (T36 P0) | MVP |
| T37 | Brand assets in `assets/brand/` | P1 | MVP |
| D02 | Wikimedia Commons photo pass | P1 | MVP, F29 |
| D03 | Rights triage of hotlinked images | P1 | MVP |
| **V01** | Visual quality rubric (10 criteria) as an S3 exit gate | P1 | funny-johnson `SUCCESS.md` §2 |
| — | Illustrative category photos: labelled, mood/category surfaces only, never venue slots | P1 | F30, MVP R2 |
| — | Photo source decision: no paid keys; Commons/Openverse, hand-picked and credited | — | F28 → MVP D3 |

## 3. Stage S4 — Intelligent Planning (separate owner-approved slices)

| ID | Task | Source |
|---|---|---|
| T31 | Read-only share link (validated IDs/version, size limit). Partner reactions are **out** until a backend exists | F17 (reactions removed), MVP |
| T39 | `.ics` export | F18 |
| **P01** | Occasion presets + late-night mode | F19, sleepy mockup 01 |
| X01 | Hours conflicts, travel estimates, budget totals, optional weather | F15, F16, F20 |

## 4. Stage S5 — Pilot, and later

| ID | Task | Source |
|---|---|---|
| T38 | Local counters + "We went" | MVP |
| D04 | 8–12 couple moderated OC pilot | F35 |
| **P02** | Optional onboarding | F13, sleepy mockup 08 (DN-5) |
| **P03** | Memories timeline + dates-together counter | F21 |
| **P04** | Catalog to `data/venues.json` + single-file build | F22 (DN-2, deferred) |

## 5. Build Kit F → canonical crosswalk

| F | Canonical | F | Canonical | F | Canonical |
|---|---|---|---|---|---|
| 1 | T02, T03 | 13 | T30 (partial), P02 | 25 | D00, D01 |
| 2 | T04 | 14 | T23 | 26 | D07 |
| 3 | Q01 | 15 | X01 | 27 | D05 (coverage report) |
| 4 | T06 | 16 | X01 (+T27 bands) | 28 | MVP D3 default |
| 5 | T08 | 17 | T31 (read-only) | 29 | D02 |
| 6 | T11 | 18 | T39 | 30 | MVP R2 rule |
| 7 | T10 | 19 | P01 | 31 | T13, T17 |
| 8 | T12 | 20 | X01 | 32 | T40 |
| 9 | T21, T22 | 21 | P03 | 33 | **Done:** already in the baseline (IESN01 identical) |
| 10 | T29 | 22 | P04 | 34 | REL |
| 11 | T16 | 23 | D05, D06 | 35 | D04 |
| 12 | T27 | 24 | T16 | | |

## 6. Other sources

- **S2 QA prompt** (`prompts/S2_QA_GOD_PROMPT.md`, historical): its checks map to T02–T05, T28a, T40 and D05/D06.
- **S3 package** (`s3-design/`, historical; superseded by MVP v3): the funny-johnson handoff maps its tasks to F IDs, and so to this list through §5. Conflicts C1–C7 are resolved in favour of the founder decisions and MVP v3.
- **sleepy-franklin mockups and ornament library** (`design/mockups`, `design/ornaments`): visual reference for T08–T37. They are not acceptance criteria. Ornament/app-icon direction needs owner approval before any app use.
- **UX-flow audit** (`mvp/ux/`, from `cead48f`): its defects are folded into T08, T19, T26, T29 and T41 in `mvp/TASKS.md`.
- **Venue audit triage** (`handoffs/claude-tender-thompson-819iu3/triage_queue.json`, 134 venues P0–P3): the D06 work queue; P0 safety and closure items come before any recommendation change.
