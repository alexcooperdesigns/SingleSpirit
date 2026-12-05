# MRD — Date Creator (market requirements for the S3 premium experience)

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the reconciled MVP v3 plan in `docs/date-creator/mvp/` and the canonical backlog `docs/date-creator/integration/2026-12-05/BACKLOG.md`. Founder decisions win where this file conflicts (e.g. no swipe card stack). See `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.

> Status: draft · 2026-12-05. Market statements are **hypotheses to validate**, not measured facts. No sizing figures are asserted here. Gather them from cited sources before using them in any pitch.

## 1. Market problem

Couples in Southern California have more date options than ever, but choosing one costs time and energy. The planner has to search maps, review sites, social video and event listings, check hours and costs, and then stitch two or more stops into a plan the partner will love. The friction is **decision and coordination**, not supply.

Existing tools each solve one slice:

| Category | Examples | What they do well | Gap for couples |
| --- | --- | --- | --- |
| Restaurant booking | OpenTable, Resy, Tock | Reservations, editorial food photography | Single venue; no "what do we do after dinner?" |
| Experience/event discovery | Fever, Eventbrite, Airbnb Experiences | Ticketed activities, strong imagery | Event-centric; not paired into a date; often pricey |
| Trip/itinerary planners | Wanderlog, Mindtrip, Google Maps lists | Multi-stop itineraries, maps | Built for travel, not a 3-hour local date; no romance framing |
| Couple relationship apps | Paired, Lasting, Between | Connection prompts, shared spaces | Not local; no real venues or plans |
| Social inspiration | TikTok, Instagram, local blogs | Trend-driven ideas, aspiration | Unverified, scattered, quickly stale, not plannable |

**Opportunity hypothesis:** a curated, local, two-stop date builder with luxury-feeling design and honest practical details fills the gap between inspiration and a confident plan.

## 2. Target market

- **Initial:** Southern California: Orange County, Los Angeles, Inland Empire, San Diego.
- **Primary segment:** couples aged 25–40 (dating to married), middle income, who want dates that feel special without luxury prices. The earlier pilot framing was 18–32; S3 broadens toward the brand board's "modern couples" positioning. *Validate in the pilot.*
- **Secondary:** a readability-first audience (dyslexia, low vision, cognitive load) underserved by cluttered review apps; budget-conscious couples; partners planning surprises.
- **Later:** other metro regions using the same catalog and pairing model.

## 3. Customer needs (ranked hypotheses)

1. **Confidence:** "Will this actually be good, open and affordable?" → honest details, real photos, evidence badges.
2. **Speed:** "Give me a great plan in a minute." → Picked for You, one-tap Pair it, Shuffle.
3. **Delight and pride:** "I want it to feel romantic and look beautiful when I share it." → premium UI, wax-seal save, shareable itinerary card.
4. **Variety:** "Not dinner and a movie again." → meaningfully different two-stop pairs, trends, categories.
5. **Budget control:** "Keep it under $X." → price chips, Under $40 rail, cost summary.
6. **Memories:** "Remember what we loved." → Saved journal, notes, ratings.

## 4. Why design is a market requirement (S3 rationale)

- In consumer lifestyle apps, visual quality is read as a signal of trust and of curation quality. *(Hypothesis; test with first-impression tests.)*
- The brand promise of "accessible luxury" must be felt in the interface itself. The approved Royal Romance brand board sets that expectation.
- Shareable, beautiful itineraries are the most natural organic growth loop. The partner sees the plan, and friends see the shared card.

## 5. Competitive positioning

**Positioning statement (draft):** *For modern couples in Southern California who want memorable dates without the planning headache, Date Creator is a date-idea companion that builds beautiful, practical two-stop dates in a minute. Unlike review and booking apps, it plans the whole outing and tells you honestly what's known and what to check.*

**Differentiators:** two-stop pairing logic, curated local catalog, honesty badges, readability mode, luxury-romantic design, free core experience.

## 6. Business model hypotheses (not validated, P2)

- **Freemium utility:** free planning; optional premium for advanced filters, multi-device sync, couple sharing, anniversary reminders and themed date packs.
- **Transparent partnerships/affiliate:** booking links (restaurants/experiences) clearly labelled. **Sponsored placement never affects quality rankings**, and it is always marked.
- **Local partner features:** venues claim listings to supply verified hours, photos and offers.
- **Gifting:** printable or wax-seal "date invitation" cards.

Validate willingness to pay only after the pilot shows repeat use.

## 7. Go-to-market hypotheses

- Pilot with a small cohort of SoCal couples (friends and family, then local communities).
- Content loop: weekly "Picked for You" date cards shared on social, using licensed imagery.
- Regional SEO pages per area and date type (future, if moved to a hosted site).

## 8. Market requirements → product

| MR | Requirement | Addressed by |
| --- | --- | --- |
| MR-1 | First impression communicates premium and trustworthy | PRD D-1…D-7, D-19 |
| MR-2 | Plan a date in ≤ 90 s | Picked for You, Pair it, Build redesign |
| MR-3 | Images that make people want to go, and are honest | PRD P-1…P-7 |
| MR-4 | Accessible to readability-first users | Tokens, contrast, extra-readable, motion settings |
| MR-5 | Shareable output that looks great | Share card, OG image, wax seal |
| MR-6 | Works on any phone browser, fast | Performance budget |

## 9. Validation plan

- **5-second test** (n ≥ 10): "What is this app and would you trust it?" Before vs after S3.
- **Task test:** time to a saved two-stop date, and success rate.
- **Preference test:** S3 vs Signature screenshots (A/B).
- **Pilot metrics:** see `SUCCESS.md`.
