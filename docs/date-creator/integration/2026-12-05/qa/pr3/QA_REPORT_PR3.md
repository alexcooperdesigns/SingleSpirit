# Stage C — independent QA/QC report, PR #3 (S2 step 1)

**Protocol:** DC-INTEGRATION-01 rev 1, stage C · **Date:** 2026-12-05 · **Role:** INDEPENDENT QA/QC (separate session from the integration controller and execution lead; every check below was re-run here)

| Item | Value |
|---|---|
| PR | alexcooperdesigns/SingleSpirit #3 — open, **draft**, not merged (from the GitHub API) |
| **Reviewed head** | `9ca8c9dd0e3006067dc2d668e65ffa760bd75de4` (`claude/gracious-gates-9qd89g`) |
| Base | `date-creator` @ `de024285e154daaa5f35f5e68c082c6b01c1b6ef` (the PR #2 merge; its tree is identical to the PR #2 reviewed head `6c44845c`) |
| Baseline for regression | live pin `0d95f5489aafb3fe0dad1835f152de9b61553e93` (index.html sha256 `cb7345bb…e30f`), byte-identical to the base's `index.html` |
| Tools | Node v22.23.5 · Playwright 1.63.0 · headless Chromium 158 · axe-core 4.14.1 (installed by `npm i --prefix qa`, the same pins as CI) |

## Verdict: **QA ACCEPTED**

This is the first PR in the sequence that changes the runtime. The `index.html` change is limited to the four declared fixes. Data, IDs, the storage key and the set of views are unchanged. Each fix works in a real browser, and I found no regression against `0d95f548`. The new QA toolkit catches every one of these defects when run on the old build. There are no P0, P1 or P2 defects; there are three P3 notes.

This acceptance covers this exact head only. It is **not** a release: the pinned link and the Notion embed stay at `0d95f548` until S2 release QA (T40) and owner approval. Merging, releasing and continuing S2 remain the owner's decisions.

## Per-check results

| # | Check | Result | Evidence |
|---|---|---|---|
| P1 | `index.html` diff limited to the declared changes | **PASS** | Word diff `de024285..9ca8c9dd -- index.html` has exactly 9 token changes. **T06:** `<title>` R2 → Signature, `data-release` → `signature-s2-20261205`, and a footer span `build ${esc(document.body.dataset.release)}` (escaped). **T07:** "Keep sensitive notes in Notion." → "only.". **T41:** the input/label id `homeSearch` → `homeQuery`. **T42:** `matches()` → `pairMatches()` (definition and 2 calls), plus `scrollTo(0,0)` → `window.scrollTo(0,0)` in the 2 walk-pagination handlers. No other token changed. Blob `fd02b7ec` → `acba7f87` |
| P2 | Data, IDs, storage key, views and counts unchanged | **PASS** | Runtime hashes of `DATA`, `pairList`, `PACKS`, `stories`, `IMAGES`, `CLIPS` and `revs` are **identical** for base and head. Counts are 547 (OC 219 / LA 86 / IE 107 / SD 135), 525 pairs (153/94/114/164), 118 routes, 19 trends and 545 visible by default. `dateCreatorSoCal.v1` is present. All 7 views render |
| P3 | Fixes work (own checks, not the PR's tests) | **PASS** | `func.js`, base vs head at 390×844. **Home search "tacos":** base throws `homeSearch is not a function`, reloads `?query=tacos#home` and loses the query; head goes to `#discover` with `filters.query = "tacos"` and no error. **Shuffle matches:** base throws `Failed to execute 'matches' on 'Element'`; head builds a plan and opens `builder` with no error. **Walks "Next":** base stays at scrollY 4935 (it calls `button.scrollTo`); head scrolls to 0. **Footer:** head shows `build signature-s2-20261205`; base has no build label |
| P4 | Handler-scope class fully fixed (own scan) | **PASS** | My own runtime scan (`shadow.js`: every rendered `on*` handler in the 7 views, the 3 Dates decks and a place dialog, scoped element → form → document and honouring `Symbol.unscopables`) finds **3 shadowed calls in base** (`homeSearch`/form, `matches`/button, `scrollTo`/button) and **0 in head** |
| P5 | `qa/run-all.sh` on base and head | **PASS** (discriminating) | **Head:** extract, integrity, smoke, handlers and a11y all PASS, giving `QA RESULT: PASS` (exit 0). **Base `0d95f548`:** extract and integrity PASS, but **smoke FAIL** and **handlers FAIL**, giving `QA RESULT: FAIL` (exit 1). The smoke failures are `home-search-tacos` and `pairs-shuffle-matches` at all 5 viewports (320/375/390/430/1440), each with its page error. Handlers: static `scrollTo`×2 and `matches`; runtime `homeSearch` and `matches`. a11y passes on both (no regression against the baseline). Summaries are in this folder |
| P6 | Tests are sound | **PASS** | `qa/lib.cjs` has `KNOWN = {}` and `KNOWN_PAGE_ERRORS = []`, with a comment that forbids adding entries "to make a run green". `run-all.sh` runs every step even after a failure and exits non-zero if any step fails, so no failure is masked. Smoke counts any un-known page error as a failure. `integrity.cjs` hard-codes the frozen counts and allows `--expect` overrides only for documented data changes. `Math.random` is seeded (mulberry32), which addresses QC-05. **Handler-scope logic:** it collects prototype names up each chain, filtered by that chain's `Symbol.unscopables`. The runtime scope check uses `el.form \|\| el.closest('form')`, which is wider than the spec's form-owner scope and therefore errs toward false positives, which is the safe direction. Static `id` collisions are only warnings, but the runtime pass catches them (it caught `homeSearch` on base). The legacy fixture is synthetic (made-up titles and notes, catalog IDs only) |
| P7 | Workflow safe | **PASS** | `.github/workflows/date-creator-qa.yml`: triggers are `push` and `pull_request` on `date-creator` (not `pull_request_target`); `permissions: contents: read`; no `secrets.*`; tool versions pinned; artifacts are only `qa/out`. GitHub run 47579460893 on head `9ca8c9dd` concluded **success** (from the API) |
| P8 | Data-plan docs within evidence | **PASS** | D06 ledger `_meta.title` is "PLAN / PROPOSAL, not verification". All 138 rows have status `pending`: 134 from the triage queue plus 4 flagged extras. 0 IDs fall outside the catalog and there are 0 duplicates. Its warning reads "No link was opened, nothing was verified". `RATINGS_MODEL.md` is headed "PROPOSAL. No rating has been re-read or accepted". It keeps raw → accepted → app separate, uses a service score only when the source gives a dedicated one, labels mirror figures "via ‹site›", and takes hygiene only from official inspection records. `D08_SNACKS_NOTE.md` says Notion's "Confirmed" label "is not app verification". The schema JSON parses |
| P9 | No secrets, private links or personal data | **PASS** | Added lines contain 0 Notion/Google/Figma/claude.ai links, 0 emails and 0 key patterns. The only phone number is a business number for venue N4, carried over from the audit |
| P10 | Release record | **PASS** | `DATE_CREATOR_CONTEXT.md` keeps the live pin `0d95f548` and rollback `0bca9a6f`, and describes S2 as "not released". BACKLOG adds T42 as S2 P0 and records S2 progress as development work, not a release |
| P11 | T07 scope narrowed from MVP (glyphs) | **PASS** (claim verified) | The PR states the zodiac glyphs exist "only in uncalled functions". I confirmed that `Z[...]` has a single use inside `art()`, and `art()` has 0 call sites, so no glyph appears in the UI |
| B1 | Real devices, Notion embed, Maps on device, live images, Lighthouse | **BLOCKED / NOT RUN** | Headless Chromium results are not device results |

## Defect register

| ID | Sev | Reproduction | Expected | Actual | Disposition |
|---|---|---|---|---|---|
| QC3-01 | P3 | `D06_triage_ledger.json` `_meta.app_snapshot.recheck` | Provenance names commits that exist | It names `fd84081` / `0bd3b0b`, which exist in no fetched ref (likely pre-rebase). Its blob `803ef8c4` is real: the `index.html` of `73664a8` in this PR | Update the note in a later docs commit to cite `73664a8`. Not blocking; the data it checks is unchanged |
| QC3-02 | P3 | `docs/DATE_CREATOR_CONTEXT.md` "S2 development" line | Lists every runtime fix | Lists T41, T06 and T07 but not T42 (BACKLOG has it) | Add T42 next time the context is updated |
| QC3-03 | P3 | Workflow `uses:` lines | Third-party actions pinned to commit SHAs (hardening) | Pinned to tags `@v4` (GitHub-owned actions) | Optional hardening; the read-only token limits the risk |

Notes, not defects:
- **T01:** BACKLOG relies on the immutable live pin and its sha256 instead of committing `index.baseline.html`. That is acceptable, because the immutable commit gives an equivalent freeze.
- **`art()`:** this dead code still holds the zodiac glyphs. Remove it when T07 is finished, so they cannot reappear.

## Reproduction

- `gh api repos/alexcooperdesigns/SingleSpirit/pulls/{2,3}`; `gh api .../actions/runs/47579460893`; `git ls-remote origin`
- `git diff --word-diff=porcelain --word-diff-regex='[^ ]+' de024285 9ca8c9dd -- index.html`
- `node func.js` and `node shadow.js <html>` (in this folder) on `git show 0d95f548:index.html` and `git show 9ca8c9dd:index.html`
- Worktree at `9ca8c9dd`: `npm i --prefix qa --no-save playwright@1.63.0 axe-core@4.14.1`, then `bash qa/run-all.sh index.html` (head) and `bash qa/run-all.sh qa/tmp/index.html` (with base `0d95f548` copied in)

## Sign-off

Independent QA/QC reviewer, stage C, 2026-12-05. Reviewed SHA `9ca8c9dd0e3006067dc2d668e65ffa760bd75de4`. **QA ACCEPTED.** The reviewer did not approve, merge, mark ready, deploy or edit `index.html`, and did not change the pin or embed. **Next: owner gate.** The owner decides on the merge of PR #3. Publishing S2 needs T40 release QA, device checks and owner approval.
