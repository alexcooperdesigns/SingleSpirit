# 09 — Plan B summary (one page)

**Thesis: "One good date, ready now."** The app already has the content (547 places, 525
curated pairs). What fails is the hierarchy and trust. Fix those first. Add no new data-hungry
features.

## MVP scope

| In | Out (deferred, and why) |
|---|---|
| Home leads with **one region-correct date above the fold** (facts that can be computed: span estimate, price *composition*, evidence) + "Why this date?" | **Weather**: Open-Meteo's free API is non-commercial only, and it adds a network dependency |
| **Lock & swap** one stop; **bounded "Different date"** (no repeats until exhausted, explicit reset); Undo toast | **Travel-time estimates**: there is no lat/lng, so any number would be invented |
| Optional **preferences sheet** (region, when, budget, mood); daily-stable pick | **Budget totals**: 62% of places have unknown price |
| **Always-useful place panel** + evidence chips; Best service only from service scores | `.ics`, occasion presets, gamification, accounts/sync |
| **Image honesty**: rights metadata, blocklist of aggregator/press/real-estate hotlinks, branded illustration fallback, Credits view; no stock photos on venues | Stock photos as venue stand-ins (never) |
| **Build timeline** (plan first on mobile, gap stepper "your estimate", Apple + documented Google multi-stop handoff) | Route optimisation / ETA |
| **Share by link** (hash IDs, confirm before replacing) | Shared editing |
| **Design system**: tokens, button states, chips, cards, sheet, timeline, CSS mesh/grain/foil, scroll-driven parallax, view transitions, skeletons, empty states, all under reduced motion | WebGL, `data/venues.json` split |
| Safety net scripts; title/version fix; copy fixes; local pilot counters | Remote analytics |

## Milestones

1. **M0 Safety net (≈ 2 days):** baseline freeze, integrity/smoke/a11y scripts, version label. *Gate:* counts match, 0 errors.
2. **M1 Look & trust (≈ 1 week):** tokens, buttons, icons, honest place panel, image rights + illustration fallback, Credits. *Gate:* 0 contrast violations, 547/547 panels, no blocked hosts requested.
3. **M2 One good date (≈ 1–1.5 weeks):** Home hero, recommend(), preferences sheet, lock & swap, bounded alternatives, undo. *Gate:* above-the-fold at 375/390; 153 OC taps with no repeats.
4. **M3 Plan & share (≈ 1 week):** Build timeline, Maps handoff + device check, share by link, motion/graphics polish, empty states. *Gate:* route tests, Lighthouse a11y ≥ 95, CLS < 0.1, reduced-motion check.
5. **M4 OC pilot (8 weeks, parallel data work from M1):** OC verification tranche + price evidence, Commons photos, 8–12 moderated couples, then organic share-link growth. *Gate:* `06_success.md` targets.

## Top 5 risks

| Risk | Mitigation |
|---|---|
| **Image rights / wrong-place photos.** 705 unlicensed hotlinks; landmarks shown with hotel-OTA, real-estate and unrelated-business images | P0 blocklist + illustration fallback; Commons/permission pipeline; public "report a wrong photo" link |
| **Recommendation feels random or wrong** on day one (sparse price/hours data) | Transparent "Why this date?"; lock & swap; OC-first data tranche; pilot measures first-suggestion acceptance |
| **Apple Maps multi-stop handoff may not honour waypoints** on some iOS versions (only `saddr`/`daddr` are documented in the legacy scheme) | Real-iPhone verification; documented Google Maps `waypoints` URL; per-stop fallback list |
| **Regression in a 525 KB single file** (state, IDs, features) | Additive delimited CSS/JS blocks, baseline copy, integrity + smoke scripts each phase, backup fixture import |
| **Polish hurts accessibility/performance** (motion, mesh, large inline file) | Token-level reduced-motion, CSS-only effects, no scroll listeners, Lighthouse/axe gates, perf reported honestly |

## Where I most disagree with Build Kit v2

1. **Phase 3 "deep features" are mostly fake-precision under current data.** Travel
   estimates need coordinates (none exist). Budget totals need prices (62% unknown). Weather
   via Open-Meteo is non-commercial-only on the free tier. I cut all three. I keep lock & swap,
   plan-for-a-time (as an assumption, not a feasibility claim) and share-by-link. `.ics` and
   occasion presets move to P2.
2. **The photo pipeline order is wrong, and it is not P0 enough.** Build Kit v2 lets
   Unsplash/Pexels "Illustrative" images fill venue slots (step 4 of 5). I never put stock on
   venue surfaces. Stock is only for category tiles; venues fall back to branded illustration.
   I also make **removing high-risk hotlinks** a P0 launch gate, not a later phase. The current
   images are an active legal and trust problem in a public repo.
3. **Data and measurement architecture.** Moving the catalog to `data/venues.json` breaks the
   single-file contract for no MVP benefit. Validation scripts can read inline data. Also,
   "completed dates per active couple per month" cannot be measured in a backend-free app as
   Build Kit v2 implies. I keep it as the north star but measure it through the moderated
   pilot, a local "We went" tap and commitment proxies (Save/Maps/Share). I add explicit
   anti-goals.

(I agree with Build Kit v2 on the safety-net-first ordering, the "Tonight's date" hero idea, the
timeline Build, and the Lighthouse/CLS gates. I re-scope the performance gate to "report"
because hotlinked images are outside the code's control.)
