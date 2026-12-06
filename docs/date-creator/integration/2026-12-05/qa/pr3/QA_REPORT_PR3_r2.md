# Stage C — re-review of PR #3 at its new head

**Protocol:** DC-INTEGRATION-01 rev 1, stage C (re-review after a head change) · **Date:** 2026-12-06 · **Role:** INDEPENDENT QA/QC

| Item | Value |
|---|---|
| PR | #3 — open, **draft**, not merged (from the GitHub API) |
| **Reviewed head** | `a162281d61b6210851fbd36e4976222ffc47a358`. The earlier verdict covered `9ca8c9dd` only and is superseded by this one |
| Delta reviewed | `9ca8c9dd..a162281d`: `6c31356` (T20 damaged-save tolerance, pair key, `dateRegion` resync, backup copy, dead zodiac map removed) and `a162281` (`qa/resilience.cjs` added to `run-all.sh`). `index.html` blob `acba7f87` → `0b4b1933` |
| Base | `date-creator` @ `de024285` (unchanged) |
| Everything else | The full review of `9ca8c9dd` in `QA_REPORT_PR3.md` still applies. That part of the tree is unchanged |

## Verdict: **QA ACCEPTED** at `a162281d`

There are no P0, P1 or P2 defects. Data and counts are unchanged, and saved data from a legacy save comes through the head byte-for-byte the same as on the live build. The full suite passes on the head and fails on the live pin `0d95f548` exactly where it should. I found nothing in sleepy-franklin's `c147f9f` that was app work and got lost; three of its *test* checks are worth porting (QC3-06). Merging, releasing and continuing S2 remain the owner's decisions.

## Checks on the delta

| # | Check | Result | Evidence |
|---|---|---|---|
| R1 | `index.html` delta limited to the declared changes | **PASS** | Word diff `9ca8c9dd..a162281d`: (a) the dead `const Z` zodiac map and its only use inside the uncalled `art()` are removed; (b) Saved copy now reads "stay in this browser. Export a backup to keep them safe." and "Export a backup to keep your dates safe or …"; (c) `cleanState()` gains `list`/`dict` type repair; (d) `combos()` gains `key:a+'+'+b`; (e) init gains `dateRegion=state.region` after `cleanState()`. Nothing else changed |
| R2 | Data, IDs, counts, storage key | **PASS** | No catalog literal touched. `integrity` passes on the head: 547 (219/86/107/135), 525 (153/94/114/164), 118, 19, 545 visible, key `dateCreatorSoCal.v1` |
| R3 | No silent migration of valid saves | **PASS** | `state.js` loads the legacy fixture on base and head, runs `persist()` and reads storage back. The output is **identical** on both: all 3 saved dates with their IDs, 4 favorites, 3 ratings, 2 notes, the plan, region and mode. The repair's defaults (`[]`, `{}`) match the app's own default state shape. Saved dates have only ever been written with an `ids` array (`savePlan`), and on the base a save without `ids` makes `cleanState()` throw at startup. So dropping such entries cannot lose a date that was ever usable |
| R4 | Damaged state | **PASS** | PR fixture (`qa/resilience.cjs`): base shows `state.trends.map is not a function` and null `id`/`created` errors, and Home and Saved fail. Head: all checks pass. **Second fixture** (sleepy-franklin's `damaged-state.json`, not used by the PR): on base **every view fails** (`null.filter`/`null.length`); on head all 7 views render with 0 errors, the valid date "Kept" survives, region `Mars` → `OC`, mode `teleport` → `driving` |
| R5 | `dateRegion` resync | **PASS** | Without it, an invalid stored region (e.g. `Mars`) would still reach `pairList[dateRegion]` after `cleanState` corrected `state.region`. With the line, Dates renders under the damaged fixture |
| R6 | Full suite on head vs live pin | **PASS** (discriminating) | Head `a162281d`: extract, integrity, smoke, handlers, **resilience** and a11y all PASS (exit 0). Base `0d95f548`: smoke FAIL, handlers FAIL and **resilience FAIL** (exit 1); extract, integrity and a11y PASS. `KNOWN` is still empty |
| R7 | Apple Maps (own check, wider than the PR's test) | **PASS** | `maps.js` covers 1/2/3/8 stops (3 stops in driving, walking and transit). Both the **Saved** link and the **share text** (`planText`) are `maps.apple.com/directions` with no source, destination = last stop, waypoints in order and the mode kept. Same results on base and head. These are URL tests only, not device routing |
| R8 | Nothing in sleepy-franklin `c147f9f` lost | **PASS** (with QC3-06) | **App:** apart from two cosmetic choices (title wording and how the footer build label is filled), the head's `index.html` already contains everything `45501b2` changed in `index.html`, **plus** T42, which sleepy-franklin does not have. **Not taken** (as the PR body says): its second QA suite (`qa/*.mjs`, `package.json`/lock), its CI file at the same path, `qa/baseline/index.baseline.html` + `SHA256SUMS` (T01 is covered by the immutable pin), and `docs/date-creator/releases/s2-m0/**` (evidence for a different head, `45501b2`). None of these is app work. They stay on the branch, so nothing is destroyed |

## Defect register (additions)

| ID | Sev | Finding | Disposition |
|---|---|---|---|
| QC3-04 | P3 | Repair **discards** wrong-type values rather than coercing them: e.g. `favorites: "OC01"` → `[]`, and a saved date with `ids: "OC01"` (a string) is dropped. The next save persists this. The app never writes these shapes, so only hand-edited or corrupted data is affected | Optional: before dropping, keep the raw value under a side key such as `dateCreatorSoCal.v1.recovered` and show a one-time toast. That would match the founder rule "never migrate storage silently". Not blocking: valid data is untouched |
| QC3-05 | P3 | The new pair `key` (`a+'+'+b`) is set but not read anywhere yet | Inert. Wire it in when saved pairs and history (rest of T20) need it, or note it as groundwork |
| QC3-06 | P3 | The PR suite's Maps test covers the **Build** view only. T28a also requires Saved and share text plus travel modes, which sleepy-franklin's `qa/routes.mjs` checks. Its smoke also checks "no zodiac/Notion/private-workspace in rendered UI" and "unknown hash shows Home" | Port these three checks into `smoke.cjs` before T28a is marked done. My own run (R7) shows the app currently passes them |

QC3-01 to QC3-03 from the first review stand unchanged.

**Owner note (outside this PR):** funny-johnson moved to `2598dc5` ("Remove brand board PNG from public branch"). That removes the file from the branch tip only. The PNG is **still reachable in public git history** (e.g. commits `131c89b` and `32fad13`, which Notion page 11 links to). If OD-6 means the image must not be publicly reachable at all, the history needs rewriting, or the repository needs to become private. Both are owner-level decisions, and this review did neither.

## Reproduction

`git diff --word-diff=porcelain --word-diff-regex='[^ ]+' 9ca8c9dd a162281d -- index.html`; a worktree at `a162281d` with `npm i --prefix qa --no-save playwright@1.63.0 axe-core@4.14.1`; `bash qa/run-all.sh index.html` and `bash qa/run-all.sh qa/tmp/index.html` (base `0d95f548`); `node state.js` and `node maps.js` (in this folder) on base and head. Node v22.23.5, Playwright 1.63.0, headless Chromium. Real devices, the Notion embed and Lighthouse were not tested (blocked).

## Sign-off

Independent QA/QC reviewer, 2026-12-06. Reviewed SHA `a162281d61b6210851fbd36e4976222ffc47a358`. **QA ACCEPTED.** The reviewer did not approve, merge, deploy or edit `index.html`, and did not change the pin or embed. **Next: owner gate** (merge of PR #3). Publishing S2 still needs T40, device checks and owner approval.
