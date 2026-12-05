# 06 — What success looks like (Plan C)

## North star

**Completed dates planned with Date Creator per pilot couple per month.**
A "completed date" is a saved plan marked "We went" *and* confirmed in the weekly diary.

Why not Build Kit v2's "completed dates per *active* couple per month"? The idea is the same. But the app has no
accounts or analytics, so "active couple" cannot be measured. We measure per *enrolled pilot couple*
using diary + exported local marks. This is honest, small-n and good enough to decide.

**Pilot target [H]:** ≥ 1.0 completed date per couple per month. At least 50% of couples complete ≥ 1 date
in the 4 weeks.

## MVP launch criteria (all must pass before the pilot starts)

| Gate | Criterion | How measured |
|---|---|---|
| Integrity | 547 IDs / 525 pairs / 118 packs / 19 trends unchanged; storage key unchanged; old backup imports | `qa/check_integrity.mjs` + manual import of a pre-upgrade backup |
| Routing | Route contract tests pass for 0/1/2/3 stops, modes, encoding | Script |
| Above the fold | Suggested date title, 2 stops and CTA visible at 320×640 and 390×844 | Scripted bounding-box check + screenshots |
| No dead ends | Exhaustion, empty search, empty saved and no-alternatives states each offer an action | Manual walkthrough checklist |
| Honesty | 0 rendered photos without a licence (flag false); 0 "Photo unavailable"; 547/547 detail sheets non-empty; 0 invented facts (copy audit) | Scripts + review |
| Accessibility | axe: 0 serious/critical on 7 views + 3 sheets; 0 targets < 44px; full keyboard path Home→Save→Export; reduced motion removes all transform animation | axe-core in test harness, audit script, manual |
| Performance | Lighthouse mobile: Perf ≥ 85, A11y ≥ 95, Best Practices ≥ 90; CLS < 0.1; LCP ≤ 2.5 s | Lighthouse on `python3 -m http.server` |
| Usability (moderated, n = 10) | ≥ 8/10 reach an accepted plan (saved or "Open in Maps") in ≤ 3 min; median ≤ 60 s from open | Timed sessions (stopwatch from first paint to save/Maps tap) |
| Robustness | Works with storage denied (session-only notice), offline fonts/images (fallbacks readable), 320 px and landscape | Manual + Playwright |
| Devices | iPhone Safari + one Android Chrome tested physically **or explicitly labelled untested** | Test log with device/OS |

## Pilot metrics (4 weeks, 20 couples)

| Metric | Definition | Target [H] | Source |
|---|---|---|---|
| Time to accepted plan | First paint → Save / Maps / Share tap (moderated) | median ≤ 60 s; p80 ≤ 3 min | Sessions |
| First-suggestion acceptance | Share of sessions where the *first* suggestion (± one swap) is accepted | ≥ 40% | Sessions + diary |
| Ideas before accept | "Another idea" taps before acceptance | median ≤ 3 | Sessions |
| Swap usage | Share of accepted plans using lock & swap | Observe (no target). Signals whether targeted change beats reroll | Sessions |
| Saved → went | Saved plans later marked "We went" | ≥ 40% | Export + diary |
| Failed visit rate | Stops visited that were closed/wrong/misleading | ≤ 5% of visited stops | Diary ("anything wrong?") |
| Trust score | "I trusted the details" (1–5) | mean ≥ 4.0 | Diary |
| Repeat use | Couples planning ≥ 2 dates in 4 weeks | ≥ 30% | Diary + export |
| Free/low-cost share | Completed dates whose stops are all Free/Low | Observe | Export |
| Accessibility feedback | Any blocker reported by structure-seeking/ND participants | 0 unresolved blockers | Sessions |

## Quality metrics (ongoing, from the catalog)

| Metric | Today | MVP target | Next target |
|---|---|---|---|
| Places with address | 262/547 | unchanged (no fake data) | +100 via tranche 1 |
| Places with dated source check | 11 (older audit) | badges reflect exactly these | 111 after tranche 1 |
| Rendered photos with licence | 0 recorded | ≥ 10 landmarks | ≥ 60 (Commons + venue permission) |
| Detail sheets non-empty | not guaranteed | 547/547 | 547/547 |

## Anti-goals (we will not optimise for these)

1. **Time in app, sessions per day, scroll depth.** A good outcome is *leaving* the app to go out.
2. **Rerolls or "ideas viewed".** High numbers mean the suggestion failed.
3. **Catalog size.** No new places to hit counts. Accuracy beats volume.
4. **Downloads, installs, page views** as success proxies (the owner's notes say the same: do not treat downloads as dates).
5. **Precision theatre.** No single "total cost" number, travel ETA or "open now" without a source.
6. **Monetization in the pilot.** No paywalls, sponsored slots or affiliate links.
7. **Visual effects for their own sake.** Any effect that costs > 5 Lighthouse perf points or fails
   reduced-motion is cut.

## Decision rules after the pilot

- **Go (expand to ~100 couples):** north star ≥ 1.0, failed-visit ≤ 5%, trust ≥ 4.0.
- **Iterate:** acceptance < 40% or ideas-before-accept > 3 → work on suggestion quality (pairs, prefs)
  before growth.
- **Stop/rethink:** saved→went < 20% *and* trust < 3.5 → the problem framing is wrong. Re-interview.
