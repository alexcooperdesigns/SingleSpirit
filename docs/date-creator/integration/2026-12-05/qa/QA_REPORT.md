# Stage C — independent QA/QC report, combined PR #1

**Protocol:** DC-INTEGRATION-01 rev 1, stage C · **Date:** 2026-12-05 · **Role:** INDEPENDENT QA/QC (a separate session from the integration controller; nothing below is taken from the controller's claims without re-running it)

| Item | Value |
|---|---|
| PR | alexcooperdesigns/SingleSpirit #1 — open, **draft**, not merged (read back from the GitHub API) |
| **Reviewed head** | `3f534c782dd18b6bb8b1c881fa031106bee8e974` (`claude/gracious-gates-9qd89g`), the same as the expected head |
| Base | `date-creator` @ `0d95f5489aafb3fe0dad1835f152de9b61553e93`, the same as the expected base |
| Report branch | this session's own branch; nothing was pushed to `claude/gracious-gates-9qd89g` or `date-creator` |

## Verdict: **QA ACCEPTED** — with the conditions below

I found no P0 or P1 **integration** defect. The PR adds documentation only. `index.html` is byte-identical to the base. Every file the source branches added at their frozen heads is present and byte-identical, except the brand-board PNG, which was correctly left out. The exclusions are justified, and the counts are unchanged.

The acceptance covers only this exact head. Any new commit means a new review. Acceptance is **not** approval to merge, deploy or start stage D. Those decisions remain with the owner.

**Conditions (do not block the merge; must be closed before stage D starts):**

1. **QC-01:** reconcile the post-snapshot commits on `wizardly-meitner` (`cead48f`) and `sleepy-franklin` (`a34110e`, `f1e4513`) in a follow-up PR or a re-snapshot. Correct the manifest's "handoff MISSING" note.
2. **QC-02:** add the Home search defect (T41 on `cead48f`) to the canonical backlog as S2 P0.
3. **QC-03:** apply `QC-03-s3-design-banners.patch` (recommended; the owner or controller decides).

## Per-check results

| # | Check | Result | Evidence (this session) |
|---|---|---|---|
| C1 | No runtime change | **PASS** | `git diff --name-status <base> <head>`: 101 × `A`, 0 M, 0 D. `<head>:index.html` blob = `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` = base. `cmp` identical. sha256 `cb7345bb…e30f`. The GitHub API agrees: 101 files, +26 536 / −0, all `added` |
| C2 | No lost work (frozen heads) | **PASS** | For each manifest head, every non-deleted path in `git diff <merge-base> <head>` was compared by blob at the PR head. tender-thompson `7914fb8` 9/9; sleepy-franklin `16eb502` 38/38; wizardly-meitner `44c4395` 37/37; funny-johnson `32fad13` 12/13. The one missing file is `s3-design/brand-board-reference.png`, excluded by owner decision OD-6. 0 files differ. Merge parents `42af825^2 = 7914fb8` and `e6288fc^2 = 16eb502` |
| C2b | Live heads vs snapshot | **FINDING (QC-01)** | Both branches moved after the 20:10Z freeze (details below) |
| C3 | No stale-tree replacement | **PASS** | Additions only, so no `date-creator` file was overwritten. Base is an ancestor of the head. Cherry-picks from the main-based branches carry only `docs/date-creator/mvp/**`, and the funny-johnson commit only its own docs |
| C4 | Brand board not committed | **PASS** | `git ls-tree -r <head> \| grep -i brand-board` is empty. Still present only on `32fad13`/`131c89b` (the source branch), as the decision log states |
| C5 | No secrets, private links or personal info | **PASS** | Scan of all added lines: 0 Notion/workspace URLs, 0 Google Docs/Drive/Figma/Canva/claude.ai links, and 0 key patterns (AWS, GitHub, Slack, Google, OpenAI, Notion `secret_`/`ntn_`, PEM). The only email is `noreply@anthropic.com`. The only phone number is a business number for a venue (N4) in the audit notes. "Life OS" and "home address" appear only in privacy rules. `alexcooperdesigns` appears only as the public repository slug. Commit trailers carry the controller's `Claude-Session` URL (standard attribution, not workspace content) |
| C6 | Data files valid | **PASS** | All 7 added JSON files parse. `verify_audit.js` **12/12** (log: `verify_audit.log`) |
| C7 | App script parses | **PASS** | 1 inline script extracted; `node --check` exit 0 |
| C8 | Licences / media | **PASS** | 3 woff2 fonts (Cormorant Garamond ×2, Great Vibes), each with an OFL 1.1 file. 14 PNGs under `design/screens/` are renders of the branch's own mockups. I inspected `overview.png`: every photo slot is a "PHOTO" placeholder, and the credit line is a labelled template (`design/README.md` §9). `mvp/design/crest.webp` (4 566 B) is **byte-identical** to the crest already embedded in the base `brand-crest.svg` and `index.html`. No external image URLs in `design/`. The concept HTML loads only Google Fonts. Mockup ratings (e.g. Nick's 4.8/3 916, service 4.8; Marché Moderne 4.9/5 974, service 4.9) match the app's existing `revs` entries, so none are invented |
| C9 | Backlog completeness | **PASS** | Notion "F · Task list" read live: 35 rows, F1–F35; each maps to a canonical ID in BACKLOG §5. F17 maps to T31 with reactions removed, which matches the founder rule. F33 is Done in Notion and is in the baseline. All 47 MVP IDs in `mvp/TASKS.md` at the head (T01–T40, D00–D06) are mapped, T33–T35 through the range "T32–T36". OD-3 → R01, OD-4 → R02, OD-5 → R03. *Snapshot only: T41 from `cead48f` is not mapped (QC-02).* |
| C10 | Founder constraints survive | **PASS, with QC-03** | Canonical docs (BACKLOG, DECISION_LOG, `mvp/TASKS.md`) keep: no swipe stack, no regeneration cap, read-only share link with no reactions until a backend exists, no paid keys, no "live reviews" claim, current ranking as the baseline behind a flag, raw → accepted → app separation. The historical `s3-design/PRD.md` (D-12, a swipe Shuffle stack) and `TASKS.md` have no "do not execute" banner of their own (QC-03) |
| C11 | Claims within evidence | **PASS, with QC-03 nuance** | Audit: all 547 rows are `evidence_status = raw_search_snapshot_unverified` (counted). Strict levels review 366 / review_unlinked 25 / press 66 / fallback 88 / none 2; 213 strict reviews are mirror links (recounted). No added doc claims that all 547 are verified. Every device mention is marked not tested or required later. Overstatement: INTEGRATION_REPORT/manifest say the S3 package is "bannered 'do not execute'", but only `GOD_PROMPT.md` is |
| R1 | Frozen counts (runtime, Chromium) | **PASS** | 547 places (OC 219 / LA 86 / IE 107 / SD 135); 0 duplicate IDs; 525 pairs (OC 153 / LA 94 / IE 114 / SD 164); 0 unresolved pair refs; 0 pairs with the same role on both stops; 118 routes (`PACKS`), 0 unresolved stop refs; 19 trends (`stories`); 545 visible by default (21+ off); storage key `dateCreatorSoCal.v1` present. Identical on base and head |
| R2 | Snacks exclusion (IESN01) | **PASS** | In the app runtime, `IESN01` "Punto Culichi Snacks" is JSON-identical between `0c0973a` and the head. The head has `snackPlaces()` and 89 "Mexican snacks" places. The snacks branch is 11 behind / 1 ahead, has 372 places, and its diff deletes 870 lines, so merging it would revert later work. Exclusion is correct |
| R3 | Playwright smoke, base vs head | **PASS** (headless only) | 390×844 and 1440×900, all 7 views (home, discover, dates, builder, beach, saved, trends) render their headings. 0 px horizontal overflow. Base and head give the same results except for under-44 px counts that vary between runs (QC-05). External requests aborted (96 / 161). One page error in **both** base and head, from the Home search test (QC-02) |
| B1 | Link liveness (975 audit links) | **BLOCKED** | Not attempted; the sandbox proxy blocks venue hosts. Not a pass |
| B2 | Real iPhone Safari / Android Chrome / Notion embed / Maps on device / live images | **BLOCKED** | No devices. Headless Chromium is **not** device evidence |
| B3 | Lighthouse / axe on the app | **NOT RUN** | Planned as S2 T05/T40; no change to the app here |

## Defect register

| ID | Sev | Area | Reproduction | Expected | Actual | Evidence | Disposition |
|---|---|---|---|---|---|---|---|
| **QC-01** | P2 | Reconciliation / no lost work | `git log 44c4395..origin/claude/wizardly-meitner-klr6o9` and `git log 16eb502..origin/claude/sleepy-franklin-j8gabx` | The manifest records every live workstream commit or explicitly defers it | `cead48f` (20:15:39Z) modifies 10 PR files: `mvp/TASKS.md`, PRD, RECONCILIATION, `tokens.css`, the concept, the handoff and others. It adds `mvp/ux/` (4 files) and new task T41, raises T26 from P1 to P0, and changes T08/T19/T29. sleepy-franklin `a34110e` (20:13:23Z) adds an ornament library (~170 SVG/files under `design/ornaments/`). `f1e4513` (20:14:35Z) adds its Gate A handoff, so the manifest's "Notion handoff MISSING" is now out of date. The manifest's risk K4 covers sleepy-franklin only in general terms; nothing is recorded for wizardly-meitner | git log/diff above | Not lost: the commits remain on their branches. **Before stage D:** the controller reconciles them in a follow-up PR (or rebuilds the snapshot), and that PR gets its own stage C. Needs its own licence check for `design/ornaments/` |
| **QC-02** | P1 (app, **pre-existing**; not introduced by this PR) | Runtime baseline | Open `index.html` → Home → type "tacos" in the search field → Enter | Explore opens with query "tacos" | `pageerror: homeSearch is not a function`. The inline `onsubmit="homeSearch(event)"` resolves to `<input id="homeSearch">`. The page then reloads as `index.html?query=tacos#home`, with view `home` and the query lost. Same on base and head, at both viewports | `base_smoke.json`, `head_smoke.json` (`homeSearch` block) | Out of stage C scope (no `index.html` edits). Add **T41** (as written on `cead48f`) to the canonical backlog as S2 P0 with a smoke assertion. It matches wizardly-meitner's own UX audit |
| **QC-03** | P2 | Docs / founder constraints | `head -3 docs/date-creator/s3-design/{PRD,TASKS,MRD,SUCCESS,LOOKALIKES,UPDATE_LOG}.md` | Every historical S3 file carries the "HISTORICAL — DO NOT EXECUTE" banner, as INTEGRATION_REPORT states | Only `GOD_PROMPT.md` has it. `PRD.md` D-12 specifies a "swipeable Shuffle card stack", and `TASKS.md` is an actionable checklist | grep output in this review | Fix: `QC-03-s3-design-banners.patch` (6 files, one banner line each; `git apply --check` passes on the head). Not applied to the PR branch |
| QC-04 | P3 | Docs | `s3-design/GOD_PROMPT.md` lines 3–7 | References resolve after integration | The banner says the MVP plan is "on `claude/wizardly-meitner-klr6o9`" (after the merge it is in `docs/date-creator/mvp/`). The companion list names `brand-board-reference.png`, which is not in the repo (acknowledged in DECISION_LOG OD-6) | — | Accept as historical text, or fix with the QC-03 follow-up |
| QC-05 | P3 | Test method | Run `smoke.js` twice on the same file | Stable count of controls under 44 px | On identical bytes across three runs: Home 11–13 at 390 px, Discover 16–19, Beach 34–37. Content is randomised (shuffle/deck). Dates, Builder, Saved and Trends were stable | `base_smoke.json` vs `head_smoke.json` and one re-run of base | Input for T04/T05: seed or stub `Math.random` before taking a target baseline. The earlier "11 undersized Home controls" figure reproduces only as a range (11–13) |

No P0 defects. The only P1 is pre-existing app behaviour that this PR leaves unchanged, so it does not block a docs-only integration PR. It is not waived: it is routed to the S2 backlog.

## Risks reviewed (from QA_PLAN §4)

K1–K5 are recorded accurately. K1 (whether mirror sites' terms allow republishing their figures under OD-4) remains an open **owner/legal** item and must be settled per source during R02 before any figure ships. K4 has now happened (QC-01). K5: 12 MB of the owner's own mockup PNGs in a public repo, with no third-party media found.

## Reproduction (tools and commands)

- Node **v22.23.5** · Playwright **1.63.0** · Chromium **158.0.8127.88** (headless, pre-installed) · git, `gh api` (REST)
- `git fetch origin date-creator claude/gracious-gates-9qd89g claude/tender-thompson-819iu3 claude/sleepy-franklin-j8gabx claude/wizardly-meitner-klr6o9 claude/funny-johnson-pvubgs date-creator-snacks-2026-12-04`
- `git diff --name-status 0d95f548 3f534c78`; `git rev-parse 0d95f548:index.html 3f534c78:index.html`
- No lost work: for each manifest head `h`, `mb=$(git merge-base 0d95f548 h)`, then compare `git rev-parse h:<f>` with `3f534c78:<f>` for every non-deleted `<f>` in `git diff --name-status mb h`
- `node docs/date-creator/venue-audit/2026-12-05/verify_audit.js` → 12/12
- Extract the inline `<script>` (regex for a script without `src`), then `node --check`
- `node smoke.js <html> <label> <outdir>` (copy in this folder) on `git show <sha>:index.html` for base, head and snacks `0c0973a`. External requests aborted. Screenshots of 7 views × 2 viewports × 2 builds are kept in the reviewer's scratch space and not committed (they duplicate the baseline)
- Notion: page "11 · Execution & Integration Control" (protocol §C and founder rules) and the database "F · Task list" (35 rows), both read live
- GitHub: `gh api repos/alexcooperdesigns/SingleSpirit/pulls/1` → open, draft, head `3f534c78`, 101 files, all `added`

## Files in this folder

`QA_REPORT.md` (this report) · `QC-03-s3-design-banners.patch` · `smoke.js` · `base_smoke.json` · `head_smoke.json` · `verify_audit.log`

## Sign-off

Independent QA/QC reviewer, stage C, 2026-12-05. Reviewed SHA `3f534c782dd18b6bb8b1c881fa031106bee8e974`. **QA ACCEPTED** with conditions QC-01, QC-02 and QC-03. The reviewer did not approve, merge, mark ready, close, deploy or edit `index.html`, and did not change the release pin, Notion link or embed. **Next: owner gate.** The owner decides on the merge of PR #1 and on authorising stage D. QC-01 must be reconciled before execution begins.
