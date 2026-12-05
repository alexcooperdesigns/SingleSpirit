# Update log — Date Creator

Newest first. Each entry: what was done, what was observed (with evidence level), decisions, open items.
Evidence levels: **source** (read in code) · **headless** (Playwright/Chromium in a sandbox) · **web** (search/fetch) · **device** (a person on a real phone).

---

## 2026-12-05 — UX-flow audit of the live app

**Type:** docs only. No app change.

### Done
- Added `ux/`: flow audit, nav/motion/dark spec and contrast table, from a sub-agent that drove the app at 390×844 (52 screenshots, kept outside Git).
- Fed the defects into `TASKS.md` (49 rows). New: T41 Home search fix (S2, P0). Widened: T19 Back closes sheets/dialogs first; T26 Surprise me honours region (now P0); T29 separate filter state per view; T08 control borders ≥ 3:1.
- Fixed the same contrast failure in this plan's own tokens: new `--line-control` (3.84:1 light, 4.16:1 dark) for inputs, selects and chips. Rebuilt the concept and re-ran its checks (0 errors, 0 overflow, 0 targets < 44px, Back/Escape pass).
- Added today's tap-count baseline to `PRD.md` §6.

### Observed (headless)
| Defect | Severity |
|---|---|
| Home search throws `homeSearch is not a function` and reloads with the query lost (**reproduced separately**) | P0 |
| Back with place detail open changes the page underneath and leaves the dialog open | P0 |
| Surprise me ignores region (cold: 54–67 of 200 in OC; with a plan: 0 of 200) and opens the editor | P0 |
| No swap-one-stop flow; Remove has no undo; title goes stale | P0 |
| No params or deep links; hidden shared filter state; 17 px back crumbs; 13 primaries on Build; content just below the fold | P1 |
| Input borders 1.59:1 (needs 3:1); no dark mode | P2 |

### Not done / not verified
Real back gestures, Maps and share hand-offs, screen readers, real images and fonts.

---

## 2026-12-05 — Stage A handoff (control protocol DC-INTEGRATION-01)

**Type:** docs only. No app change, no PR, no merge.

### Done
- Reconciled this branch against `date-creator` @ `0d95f548`. Only `docs/date-creator/mvp/**` changes. The two commits cherry-pick cleanly; the branch descends from `main`, so the integration method is cherry-pick, not merge.
- Aligned the plan with the founder rules (`RECONCILIATION.md` §7, F1–F8). The swipe stack is removed. `recommend()` sits behind a flag with the current ranking as baseline. Share-by-link moves to S4. Maps tests cover 1/2/3/8 stops. Added D05 (parking/reviews) and D06 (`tender-thompson` audit triage). `TASKS.md` now has 48 rows.
- Added `handoff/`: HANDOFF.md, DIFF_SUMMARY.md, TEST_EVIDENCE.md, branch-manifest.json.

### Observed
- Concept checks re-run: 0 errors, 0 overflow, 0 targets < 44px; deep-link, Back, Escape, undo, exhaustion and Maps-href paths pass (headless).

### Not done / not verified
- No device testing. The UX-flow audit is still running and follows separately.

### Next
The integration controller (stage B) cherry-picks this branch into the combined draft PR.

---

## 2026-12-05 — MVP plan "Signature S3": three-plan reconciliation + design materials

**Type:** planning, design materials and a working concept. **No change to the app (`index.html`), the pinned release or the Notion embed.**

### Done
- Verified the handoff `app/index.html` is byte-identical to `date-creator` HEAD `0d95f54` (blob `fd02b7ec`).
- Ran three independent plans: A (lead), plus mirror sub-agents B and C on an identical brief. Also folded in the S3 design package (branch `claude/funny-johnson-pvubgs`), Build Kit v2 (Notion) and the owner's "Royal Romance in Motion" god prompt.
- Reconciled everything into one MVP plan (`RECONCILIATION.md`): 7 locked agreements, 12 resolved conflicts, scope, milestones M0–M4, owner decisions D1–D6.
- Canonical god prompt (`GOD_PROMPT.md`): the owner's draft with 12 corrections, each backed by evidence.
- `PRD.md`, `MRD.md`, `SUCCESS.md`, `TASKS.md` (46 rows at the time), `LOOKALIKES.md`, `PHOTOS.md`.
- `design/tokens.css`: light + "Midnight Royal" dark tokens, 6-type button system with all states, chips, badges, cards, `dc-art`, timeline, sheet, tab bar, toast, CSS depth FX, motion levels. Contrast ratios computed, not estimated.
- `design/mvp-concept.html`: a working, self-contained concept. It has the Home hero from real Ready pairs, lock/swap with bounded no-repeat and exhaustion, Undo, plan timeline, honest place detail, wax-seal save, Saved, dark mode, motion levels, extra-readable, deep links and depth-aware Back/Escape.

### Observed
| Finding | Evidence |
|---|---|
| 547 places (OC 219, LA 86, IE 107, SD 135); 0 JS errors; title still "Royal Romance R2" | headless |
| Field coverage: addr 262, hours 89, src 111, website 1; **no lat/lng** | headless (runtime DATA) |
| `IMAGES` covers 443 IDs, hotlinked, **no licence recorded**; wrong-place examples (Griffith Observatory, Santa Monica Pier) | source + Plan B spot check |
| Only **8 of 525 pairs** have both stops source-checked, all OC; **318** distinct venues appear in pairs | headless (`combos()`) |
| ~15 more venue checks give every region ≥10 Ready pairs | headless (greedy over `combos()`) |
| Existing router: `#home #discover #builder #dates #saved #beach #trends`; an unknown hash silently falls back to Home | source |
| 49 `!important`, 4 `:root` blocks; Saved copy says "Keep sensitive notes in Notion"; zodiac glyphs as region marks | source |
| Apple unified Maps URLs document a repeatable `waypoint`; omitting `source` starts at the current location | web (developer.apple.com) |
| Open-Meteo free tier is non-commercial | web (Plans B and C) |
| Concept: 0 page errors, 0 overflow, 0 targets < 44px at 390×844; Back/Escape/deep-link paths pass | headless |

### Not done / not verified
- No real-device testing. No venue verified in this session. No photo visually inspected: direct fetches of Unsplash, Pexels and Commons were blocked here, so every candidate in `PHOTOS.md` needs a human check.
- The UX-flow audit (tap counts, dead-end inventory) is recorded below if it finished in this session.

### Decisions needed
D1–D6 in `RECONCILIATION.md` §6.

### Next
Run `GOD_PROMPT.md` Phase 0 in a fresh session. In parallel, start verification tranche 0 ("Hero 15").

---

## Template for future entries
```
## YYYY-MM-DD — <title>
Type: · Commit/blob: · Rollback:
### Done
### Observed (with evidence level)
### Not done / not verified
### Decisions needed
### Next
```
