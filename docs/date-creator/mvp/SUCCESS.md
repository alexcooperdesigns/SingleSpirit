# What success looks like — Date Creator MVP

Targets are goals to test against, not measured results.

## North star
**Taken dates per pilot couple per month.** A taken date is a saved plan marked "We went" in the app and confirmed in the pilot's weekly check-in. There is no backend, so the measure comes from local counters (exported with the backup) plus the moderated pilot.

## The experience, in one sentence
A first-time user opens the app, sees a beautiful, honest date near them, taps **Plan this date**, then **Start route**, and is on the way within 60 seconds. Nothing they relied on turns out to be wrong.

## MVP launch criteria (all must be true)
| Area | Criterion |
|---|---|
| Integrity | 547 / 525 / 118 / 19 and all IDs unchanged; legacy saves load; storage key unchanged |
| Hero | Above the fold at 390×844 and 375×667; drawn from the Ready pool; ≥10 Ready pairs in every region |
| Navigation | Every view deep-linkable; Back/Escape never leaves the app; 0 dead ends in the flow audit |
| Images | 0 unlicensed or wrong-place images rendered; 0 stock images in venue slots; 0 broken-image icons |
| Accessibility | axe 0 serious/critical; Lighthouse a11y ≥95; 0 targets < 44px; text AA in light and dark |
| Performance | Lighthouse mobile perf ≥85, CLS ≤0.05, LCP ≤2.5s (hotlinked media excluded and noted) |
| Motion | Motion Off and OS reduced-motion → 0 running animations; "Vibes removed" build is clean |
| Real devices | iPhone Safari, Android Chrome, desktop and the Notion embed each checked by a person, with Maps multi-stop confirmed |

## Product metrics (pilot)
| Metric | Target | How measured |
|---|---|---|
| Time from open to accepted date | Median < 60 s | Moderated sessions |
| First suggestion accepted (no reroll) | ≥ 40% | Local counters |
| Rerolls before acceptance | Median ≤ 2 | Local counters |
| 8 of 10 testers build an acceptable 2–3 stop date in 5 min | Met | Moderated test (original MRD target) |
| Saved dates actually taken | ≥ 50% | "We went" + check-in |
| Failed visits (closed, wrong address, wrong place) | ≤ 5% of taken dates | Check-in "anything wrong?" |
| Taken dates per pilot couple per month | ≥ 1.0 | North star |
| Return within 30 days | ≥ 35% | Pilot follow-up |
| "Looks professional" (1–5) | ≥ 4.5 | Post-session survey |
| Trust in details (1–5) | ≥ 4.0 | Post-session survey |

## Data quality bars
| Measure | MVP | Later |
|---|---|---|
| Hero (Ready-pool) venues source-checked | 100% | 100% |
| Pair endpoints (318) source-checked | Tranche 1 started | ≥ 80% |
| Venues shown as verified without evidence | 0 | 0 |
| Rendered photos with licence + subject check | 100% | 100% |

## Go / no-go after the pilot
**Go (expand beyond ~20 couples):** north star ≥ 1.0, failed visits ≤ 5%, trust ≥ 4.0.
**Fix first:** acceptance < 25% or failed visits > 10%.

## It is NOT success if
- People love the artwork but don't go on the dates.
- The first screen gets busier as features are added.
- A stock or scraped photo is mistaken for the real venue.
- The catalog grows while verification falls behind.
- Engagement rises through rerolling or scrolling instead of dates taken.
