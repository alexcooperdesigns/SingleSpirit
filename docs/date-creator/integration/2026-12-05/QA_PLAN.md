# QA plan — stage C review of the combined Date Creator PR

The reviewer must be a different session from the integration controller. They review the **exact PR head SHA** and re-review whenever that head changes. Result: QA ACCEPTED or QA REJECTED/BLOCKED, with sign-off. The reviewer does not merge.

## 1. Integration checks (this PR)

| # | Check | How | Controller's own run (not independent) |
|---|---|---|---|
| C1 | No runtime change | `git diff --name-status origin/date-creator <head>` shows only `A` lines; `git rev-parse <head>:index.html` = `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` | Pass |
| C2 | No lost work | Every file the branch added at its frozen head (manifest) is present byte-identical, except the excluded PNG | Pass for the per-branch path lists; reviewer to re-run |
| C3 | No stale-tree replacement | No file from main-based branches overwrote a `date-creator` file; `docs/DATE_CREATOR_CONTEXT.md` and `RESUME_2026-12-05.md` unchanged | Pass |
| C4 | Brand board not committed | `git ls-tree -r <head> \| grep brand-board` is empty | Pass |
| C5 | No secrets or private links | Scan the added lines for Notion workspace URLs, emails and key patterns | Pass (only a `noreply` co-author address) |
| C6 | Data files valid | All added JSON parse; `node docs/date-creator/venue-audit/2026-12-05/verify_audit.js` 12/12 | Pass, 12/12 (Node 22.23.5) |
| C7 | App script still parses | Extract the inline script, then `node --check` | Pass |
| C8 | Licences | Fonts under `design/mockups/fonts` have OFL files; no third-party images added | Pass by inspection |
| C9 | Backlog completeness | F1–F35, MVP T/D IDs, owner decisions OD-3–OD-5 each map to one canonical ID | Reviewer |
| C10 | Founder constraints survive | Nothing in the added docs authorises a backend, paid API, regeneration cap, swipe stack, live-review claim or account sync | Reviewer |
| C11 | Claims within evidence | The audit is labelled raw/unverified; no doc says all 547 are verified; headless results are not called device results | Reviewer |

## 2. Baseline regression (app unchanged, run for the record)

Freeze the counts: 547 places (OC 219 / LA 86 / IE 107 / SD 135), 525 pairs (153/94/114/164), 118 routes, 19 trends. Then run a Playwright smoke at 390×844 and 1440×900 on the PR head against the untouched base. Expect identical results, because `index.html` is byte-identical. Record tool versions.

## 3. Not tested and blocked (not passes)

- Link liveness for the audit's 975 links: blocked by the sandbox proxy (0 opened).
- Real iPhone Safari, Android Chrome, the Notion embed, Maps hand-off on a device, live external images.
- Lighthouse and axe on the app (planned as S2 T05/T40).

## 4. Risks for the owner

| ID | Risk | Mitigation |
|---|---|---|
| K1 | Showing figures read through mirror/aggregator sites (OD-4) may conflict with those sites' or the original platforms' terms | Label "via ‹site›" with a date and link; check each source's terms during R02; drop a source whose terms forbid republishing |
| K2 | Hygiene "ratings" from non-official sources may be stale or wrong | Use official county inspection records for hygiene; show inspection date |
| K3 | Ratings are snapshots; the audit used search snippets only | Re-read each rating at the source before it enters the accepted layer (R01) |
| K4 | sleepy-franklin may push more after `16eb502` | Not in this PR; a follow-up PR or a re-snapshot picks it up |
| K5 | 12 MB of design screenshots in a public repo | Owner's own mockups, no third-party media; can be moved out later without code impact |
