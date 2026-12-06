# Date Creator QA safety net (S2: T02–T05, Q01)

These scripts check the single-file app `index.html` without changing it. Each run reads the file fresh. All browser checks run in **headless Chromium** with emulated viewports, `file://` loading and **all external network requests blocked**. That means venue photos, Google Fonts and Spotify never load. These results are not real-device, Safari, Android or live-venue verification.

Scripts are CommonJS (`.cjs`) for Node 22. TASKS.md lists them as `.mjs`, but this toolkit uses `.cjs` throughout.

| Script | Backlog | Checks | Exit |
| --- | --- | --- | --- |
| `extract.cjs` | T02 | Pulls every inline `<script>` into a temp file, then runs `node --check` on it plus a classic-script compile (`vm.Script`). Error line numbers match the HTML file. | 0 ok · 1 syntax error · 2 usage |
| `integrity.cjs` | T03 | Frozen data baseline, read from the app's runtime globals after its script runs (see below). | 0 ok · 1 mismatch · 2 load error |
| `smoke.cjs` | T04 | 7 views by rendered heading, interactions, page/console errors and horizontal overflow at 320×568, 375×667, 390×844, 430×932 and 1440×900. | 0 ok · 1 new failure · 2 setup |
| `a11y.cjs` | T05 | Per-view count of interactive targets under 44×44 CSS px, plus axe-core (WCAG 2.0/2.1/2.2 A+AA tags) at 390×844 and 1440×900. Fails only on a regression against `baseline/a11y-baseline.json`. | 0 ok · 1 regression · 2 setup |
| `run-all.sh` | — | Runs the 4 scripts in order. Every step runs even if an earlier one fails. Prints a PASS/FAIL table and the known failures. | non-zero if any step failed |
| `../.github/workflows/date-creator-qa.yml` | Q01 | Runs `run-all.sh` on push and on PRs to `date-creator`, then uploads `qa/out` as an artifact. | |

## Run

```bash
# Tools: Node 22, playwright 1.63.0 with its Chromium, axe-core 4.14.1 (optional but used by CI)
npm i --prefix qa --no-save playwright@1.63.0 axe-core@4.14.1   # or rely on a global playwright
qa/node_modules/.bin/playwright install --with-deps chromium     # skip if Chromium is already installed

qa/run-all.sh                       # checks ./index.html
qa/run-all.sh path/to/other.html    # e.g. a pinned release: git show <sha>:index.html > /tmp/x.html

node qa/extract.cjs [file]
node qa/integrity.cjs [file] [--expect overrides.json] [--out qa/out/integrity.json]
node qa/smoke.cjs [file] [--viewports 320x568,1440x900] [--out qa/out] [--no-screens]
node qa/a11y.cjs [file] [--baseline qa/baseline/a11y-baseline.json] [--update-baseline --label "why"] [--out qa/out]
```

Outputs go to `qa/out/` (gitignored): `integrity.json`, `smoke.json`, `a11y.json`, `screens/<viewport>-<view>.png`, `downloads/backup-<viewport>.json` and per-step stdout/stderr logs. Set `QA_OUT=/some/dir` to send `run-all.sh` output somewhere else. Set `QA_EXPECT=file.json` to pass `--expect` to the integrity step.

## What is checked

**Integrity (T03).** Expected values live in `EXPECTED` at the top of `integrity.cjs`.
- 547 places: OC 219 / LA 86 / IE 107 / SD 135. 0 duplicate IDs. 0 places missing name, city or desc. 0 unknown categories.
- 525 pairs: OC 153 / LA 94 / IE 114 / SD 164.
  - 0 unresolved endpoints, 0 self-pairs, 0 duplicate pairs, 0 cross-region pairs, 0 pairs with a dispensary.
  - **0 pairs with the same activity role on both stops.** A pair row is `[area, idA, idB, roleA, roleB]`, and the role labels are Taste, Shows, Art, Coast and so on. The app's `role()` helper is never called.
  - Informational counts are frozen so any change gets noticed. 1 pair has a food category on both stops (OC Laguna `X020` + `X143`, Taste + Shows). 16 pairs share a category.
- 118 routes (`PACKS`: 18 weekend `D*` + 100 OC walks `W*`, read after the runtime edit to `D1`).
  - 0 unresolved stops, 0 duplicate keys, 0 empty routes, 0 dispensary stops.
  - The longest route has 8 stops.
- 19 trends (`stories`) with 0 unresolved stop IDs.
- With 21+ off (empty storage): 545 places visible and 2 hidden.
- The storage key `dateCreatorSoCal.v1` appears in the source and matches the runtime `storeKey`. The page loads with 0 page errors.

**Smoke (T04).** `Math.random` is seeded (mulberry32, seed 20261205) through `addInitScript`, so generated plans are repeatable. Two consecutive runs produced identical details.
- `views`: home, discover, dates, builder, beach, saved and trends, each reached by hash and verified by the first `h1`/`h2` in `#app`. Expected headings are in `qa/lib.cjs` `VIEWS`. Also checks 0 horizontal overflow and takes a screenshot.
- `home-search-tacos`: types "tacos" in the Home search and presses Enter. Expects `#discover` with `filters.query` and the Explore search box both set to `tacos`.
- `plan-generate-undo`: Home "Surprise me" twice (plans must differ), then Undo restores the first plan in memory and in storage. The Undo button must then disappear.
- `plan-entry-points`: one click each on every other generator: pairs "Build date →", Weekends "Use this date" and "✧ Shuffle", OC walks "Use this date", Beach "Make a beach date", Trends "Build this date →", Explore "Pair it", Build "✧ Random region" and "Shuffle <region>".
- `pairs-shuffle-matches`: the "Shuffle matches" button on Two-stop dates.
- `route-1/2/3/8-stops`: builds the plan by clicking real "Add" buttons in Explore. Then the builder's Apple Maps link must:
  - be `maps.apple.com/directions`
  - have no `source` param and no `saddr`/`daddr`
  - use the last stop as `destination`
  - list every earlier stop as an ordered `waypoint`.

  The builder's stop order must equal the plan. At 8 stops, a 9th add must be refused.
- `save-reload`: name and save a 3-stop date, reload, and check it on Saved and in storage.
- `export-import`: save a date, use "Export backup" (a real download) and wipe storage. Then import the file through the real file input and confirm dialog, and check the date is restored.
- `legacy-fixture`: loads `fixtures/legacy-state.json` as stored state.
  - Saved titles, favorites (only those in `DATA` and visible) and the draft plan and title must render.
  - **Visiting all 7 views must not change the stored string** (no silent migration).
- Overflow is re-checked after every interaction. Any uncaught page error or app console error fails the run unless it maps to a known defect. Console errors from blocked external resources are counted (`blockedResourceConsoleErrors`) but do not fail the run.

**A11y (T05).** Uses the legacy fixture state so Build and Saved have content.
- Targets: visible, enabled `a[href]`, `button`, `input`, `select`, `textarea`, `summary`, `[role=button]` and focusable `[tabindex]`.
  - A checkbox, radio or file input inside a `<label>` is measured as its label.
  - 1-px visually-hidden elements are excluded.
  - `under44Inline` counts links inside running text; WCAG 2.5.8 exempts these, but they are still included in `under44`.
- Results are measured with fallback fonts because web fonts are blocked. axe results are not a certification.

## Damaged saved state (T20)

`qa/resilience.cjs` loads a deliberately damaged `dateCreatorSoCal.v1` state (wrong-type fields, null and partial saved dates) and requires: every view renders, no page errors, the valid saved date is kept, and the wrong-type fields are repaired. The live baseline `0d95f548` fails this check: Home and Saved crash.

## Known failures

None. `KNOWN` and `KNOWN_PAGE_ERRORS` in `qa/lib.cjs` are empty, so every assertion is a hard gate.

Two defects this suite found on the live baseline `0d95f548` are fixed in S2. Their assertions now pass and must keep passing:

| ID | Check | Defect on the baseline | Fix in S2 |
| --- | --- | --- | --- |
| T41 | `home-search-tacos` | The form's `onsubmit="homeSearch(event)"` resolved `homeSearch` to `<input id="homeSearch">`. The page threw "homeSearch is not a function" and reloaded at `?query=tacos` with the query lost | Input renamed to `homeQuery` |
| T42 | `pairs-shuffle-matches` + `handlers` | The Two-stop "Shuffle matches" button `onclick="pickDifferent(matches())"` resolved `matches` to `Element.prototype.matches`, so the button did nothing. The pagination buttons' `scrollTo(0,0)` called the button's own `Element.scrollTo`, so the window never scrolled up | `matches` renamed `pairMatches`; `window.scrollTo(0,0)` |

`qa/handlers.cjs` guards this whole class of defect. A bare name in an inline `on*` handler resolves on the element, then its form, then the document, before it reaches window.
- The script **fails** on any handler call that an element, form or document property would capture.
- It **warns** on names that only some element types have, or that match an element id; those are safe unless the element is a named control in the same form.
- Names that are `Symbol.unscopables` (`remove`, `before`, `after`, `append` …) are exempt.
- It checks both the HTML source (including templates not rendered by default) and the rendered DOM of all 7 views.

## Updating baselines deliberately

- **Data (integrity):** do not edit counts to make a run pass.
  - For a deliberate, evidence-backed data change, write an override file such as `qa/baseline/integrity-expect-<date>.json`, for example `{"_reason": "D06: quarantine closed venue X096 (evidence …)", "places": {"total": 546, "OC": 218}}`.
  - Run `node qa/integrity.cjs --expect that.json` (or `QA_EXPECT=that.json qa/run-all.sh`) and cite it in the release notes.
  - Once the change is the new frozen baseline, update `EXPECTED` in `integrity.cjs` in the same reviewed commit.
- **A11y:**
  - After a deliberate change (an improvement, or an accepted regression with a reason), run `node qa/a11y.cjs --update-baseline --label "<sha / reason>"` and commit `qa/baseline/a11y-baseline.json` with the reason.
  - Improvements are listed in the summary but never fail the run.
  - The current baseline was recorded from pristine `0d95f548`. `s2-work` index.html sha256 6a9b7044… (`73664a8`) produced an identical table.
- **Smoke headings:** if a view heading is renamed on purpose, update its regex in `qa/lib.cjs` `VIEWS`.
- **Known failures:** when a fix lands on `date-creator`, delete its `KNOWN` / `KNOWN_PAGE_ERRORS` entry. When a new pre-existing defect is accepted, add an entry with its backlog ID. Never add an entry just to hide a regression.

## Fixture

`fixtures/legacy-state.json` is a realistic `dateCreatorSoCal.v1` state that uses the schema `state`, `cleanState()` and `importBackup()` read. Every place ID in it is a real catalog ID, and it contains no personal data. It covers:
- favorites
- ratings
- 3 saved dates: a modern one with timing and mode, an older one **without `timing`/`mode`**, and a 5-stop weekend route with derived timing
- a current draft plan with `draftTitle` and `timing`
- per-place notes, packing list and a personal TikTok link (the app's own `CLIPS` entry for IE01)
- one manual trend (a TikTok *search* URL, not a post)
- the retired ID `OC02` in favorites. `get()` still resolves it via `RETIRED`, but it is not shown.
