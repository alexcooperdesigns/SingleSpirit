# What success looks like — S3 "Royal Romance Premium"

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the reconciled MVP v3 plan in `docs/date-creator/mvp/` and the canonical backlog `docs/date-creator/integration/2026-12-05/BACKLOG.md`. Founder decisions win where this file conflicts (e.g. no swipe card stack). See `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.

## 1. The one-sentence test

> Put the S3 Home screen next to the brand board and a stranger says *"that's the same product, and it looks like a real app I'd download."*

## 2. Visual quality rubric (score each screen 1–5; ship at ≥ 4 everywhere)

| # | Criterion | 5 looks like |
| --- | --- | --- |
| 1 | **Brand fidelity** | Crest, script wordmark, burgundy/gold/ivory/blush, line icons and wax seal match the brand board |
| 2 | **Hierarchy** | One obvious hero action; title → subtitle → meta reads in that order at a glance |
| 3 | **Spacing rhythm** | Everything on the 4-pt grid; consistent card padding; nothing cramped or floating |
| 4 | **Typography** | Script only for brand; serif headings; sans body ≥ 16px; no orphan words in titles; no truncation of key info |
| 5 | **Components** | Every button/chip/card comes from the system; states visible; no one-off styles |
| 6 | **Imagery** | Sharp, warm, on-subject, consistent crop; no blank cards; credits present; honest labels |
| 7 | **Motion** | Smooth (no jank), purposeful, quick (≤ 480 ms), fully off in reduced motion |
| 8 | **Responsiveness** | No horizontal overflow; desktop is a designed layout, not a stretched phone |
| 9 | **Accessibility** | Visible focus, AA contrast, 44px targets, labelled icon buttons, readable mode works |
| 10 | **Polish details** | Safe-area insets, aligned icons, consistent radius/shadows, no flash of unstyled fonts |

## 3. Measurable release gates

| Area | Target | How measured |
| --- | --- | --- |
| Performance | Lighthouse mobile ≥ 85; LCP ≤ 2.5 s; CLS ≤ 0.05; TBT ≤ 200 ms | Lighthouse CLI, mobile preset |
| Accessibility | Lighthouse A11y ≥ 95; axe 0 serious/critical | Lighthouse + axe-core on every view |
| Motion smoothness | No long tasks > 50 ms during transitions; transform/opacity only | Playwright trace on throttled CPU |
| Functional | 100% of the suite green on iPhone 13, Pixel 7, 1440×900 | Playwright |
| Integrity | 547 / 525 / 118 / 19; IDs unchanged; 0 unresolved pairs | Baseline script diff |
| Back-compat | Legacy `dateCreatorSoCal.v1` fixture loads; saves intact | Playwright fixture test |
| Imagery | 0 cards blank; 100% of shown images have a license in the manifest; 0 stock images unlabelled near venues; 0 people on snack/food cards | Manifest audit script + screenshot review |
| Design system | 0 hard-coded colors outside the token block (allow-list for crest SVG) | grep audit |
| Honesty | 0 invented facts; unknowns displayed explicitly | Diff review + data audit |

## 4. User outcome targets (pilot hypotheses, measured after S3)

| Metric | Target | Notes |
| --- | --- | --- |
| Time from open to saved two-stop date | ≤ 90 s median | Task test |
| Task success (save a date unaided) | ≥ 90% | n ≥ 10 |
| 5-second trust test: "looks professional/trustworthy" | ≥ 80% yes (vs Signature baseline) | Before/after |
| Preference S3 vs Signature | ≥ 75% prefer S3 | Screenshot A/B |
| Dates actually gone on, per pilot couple per month | ≥ 2 | Self-report |
| Return within 14 days | ≥ 40% | Pilot cohort |
| Readability-first users rate ease ≥ 4/5 | ≥ 80% | Extra-readable mode cohort |

## 5. Evidence labels (always report which applies)

`structural check` · `mock-DOM test` · `headless real-browser test (Playwright/Chromium)` · `real-device test (owner's phone)` · `source-verified venue`. S3 can reach "headless real-browser". Real-device sign-off requires the owner.

## 6. Not success

- Pretty screenshots with broken saves, routing or data counts.
- Stock photos passed off as venues, or images with unknown licenses.
- Animations that stutter on a mid-range phone or ignore reduced motion.
- Gold body text that fails contrast.
- A desktop view that is just a centered phone.
