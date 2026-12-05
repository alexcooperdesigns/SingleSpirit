# 06 — What success looks like (Plan B)

## 1. North star

**Dates actually taken from a Date Creator plan, per active couple per month.**
(Build Kit v2 used the same idea. I keep it, but I change how it is measured.)

The app has no backend or analytics, and per `CLAUDE.md` it should not add them for the MVP.
So the north star is measured three ways, in order of reliability:
1. **Moderated pilot:** follow-up check-in at 7 and 14 days ("Did you go? Which stops?").
2. **Local "We went" tap** on a saved date (stored in `state.metrics`/saved item). Couples
   can export it voluntarily in the pilot.
3. **Proxy:** accepted plans that reach a commitment action (Save, Maps, or Share) within the
   session.

Target for the pilot: **≥ 1.0 taken date per active pilot couple per month**, with ≥ 50% of
pilot couples taking at least one Date Creator date within 14 days. [Hypothesis targets]

## 2. MVP launch criteria (all must pass before the pilot starts)

| Area | Criterion | Evidence |
|---|---|---|
| Integrity | 547 IDs, region/category counts, 525 pairs, 118 packs, 19 trends unchanged; storage key unchanged; old backup imports | `qa/integrity.mjs` JSON + fixture import log |
| Stability | 0 JS page errors across all views and the core flows | `qa/smoke.mjs` |
| Home | Date title + facts + primary CTA above the fold at 375×667 and 390×844; title + CTA at 320×568 | Screenshots ×5 widths |
| Variety | 153 consecutive OC "Different date" taps give 0 repeats, then an explained exhaustion | Scripted test log |
| Control | Lock holds; swap never re-offers the rejected stop; Undo restores the exact plan | Scripted test |
| Honesty | 547/547 place panels non-empty; 0 requests to blocked image hosts; 0 stock photos on venue surfaces; 0 people images in food categories | Scripted test + request log |
| Routing | 1/2/3-stop URLs: last stop = destination, n−1 ordered waypoints, no source; verified once on a real iPhone (iOS version recorded) | Unit test + device note |
| Accessibility | axe: 0 serious/critical; Lighthouse a11y ≥ 95; 0 sub-44px targets on main views; keyboard pass; reduced-motion = no animations; VoiceOver pass of F1/F2 | Reports + manual checklist |
| Performance | CLS < 0.1; TBT < 200 ms; first date visible < 2.5 s on a throttled "Fast 4G" Lighthouse run (images may load later) | Lighthouse JSON |
| Privacy | No new network hosts except fonts/images; no geolocation prompt; no internal tool names in copy | Request log + grep |

## 3. Metrics, targets and measurement

| # | Metric | Definition | Target (pilot) | How measured |
|---|---|---|---|---|
| M1 | Time to accepted plan | Open → "Open this date", Save, or Maps tap | Median ≤ 60 s; 8/10 participants ≤ 5 min for a 3-stop outing (the `CLAUDE.md` hypothesis) | Moderated sessions (stopwatch/screen recording, with consent) |
| M2 | First-suggestion acceptance | Share of sessions where the first Home date is accepted, or accepted after ≤ 1 swap | ≥ 40% [Hypothesis] | Local counters `accept`, `swap`, `different` |
| M3 | Reroll depth | Median "Different date" taps before accept | ≤ 3; 90th percentile ≤ 8 | Local counters |
| M4 | Targeted fix usage | Share of accepted plans that used lock/swap instead of full reroll | ≥ 25% (shows the feature is understood) | Local counters |
| M5 | Commitment rate | Accepted plans → Save, Maps or Share | ≥ 60% | Local counters |
| M6 | Taken dates (north star) | "We went" or check-in confirmed | ≥ 1.0 per active couple per month | Check-ins + exported counters |
| M7 | Failed visit rate | Taken dates where a stop was closed/wrong/unexpected cost | ≤ 10% of stops; every report logged to the ledger | Check-ins |
| M8 | Trust score | "I trusted the information shown" (1–5) | Mean ≥ 4.0; 0 reports of an image mistaken for the venue | Post-session survey |
| M9 | Usability | System Usability Scale | ≥ 75 | SUS after session |
| M10 | Accessibility | Tasks completed with a screen reader / keyboard only | 100% of core tasks | Moderated a11y session (≥ 1 assistive-tech user) |
| M11 | Repeat use | Pilot couples who open the app again within 14 days | ≥ 50% | Check-in + local `open` counter |
| M12 | Data health (OC) | OC pair stops with address + source + checked date | ≥ 90% of the 153 pairs' stops before pilot week 3 | Verification ledger |
| M13 | Price coverage (OC) | OC places with a sourced price band | Unknown ≤ 40% in OC (from today's level, to be recounted) | Ledger recount |

Counters (`state.metrics`) store integers only: `open`, `accept`, `swap`, `different`,
`lock`, `save`, `maps`, `share`, `went`. They are never sent anywhere. Pilot couples export
them by choice.

## 4. Qualitative success signals
- Couples describe the app as "it just gave us something" rather than "lots of options".
- Couples can explain why a date was suggested (the "Why this date?" disclosure is understood).
- Partners use share links to agree ("sent it to my partner, they said yes").
- No participant believes an illustration is a photo of the venue.

## 5. Anti-goals (we will not optimise for these)
- **Time in app / scroll depth / session count** as goals. The product succeeds when people
  leave the app and go out.
- **Reroll volume:** many rerolls means the first suggestion failed.
- **Catalog size:** no adding places to hit counts (`CLAUDE.md`).
- **Fake precision:** no ETAs, price totals, "open now", or popularity claims without data.
- **Engagement tricks:** streaks, push nags, gamified pressure, autoplay media.
- **Paywalling basics or accessibility**, or letting any partner/sponsor change ranking.
- **Data collection:** no accounts, location harvesting or remote tracking in the MVP.

## 6. Kill / pivot criteria (decide at week 8)
- M1 median > 3 min **and** M2 < 20% → the Home recommendation is not working. Revisit
  ranking and copy before adding features.
- M7 > 25% → stop growth work. Fix data verification first.
- M8 < 3.5 or any image-misrepresentation report → fix photo policy before continuing.
