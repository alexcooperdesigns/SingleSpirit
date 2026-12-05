# MRD — Date Creator MVP (SoCal pilot)

> Adopted from Plan C (the best-sourced of the three mirror plans) and reconciled with Plans A and B. Labels: **[FACT]** sourced, **[H]** hypothesis, **[EST]** estimate. Sources were found by live web search on 2026-12-05; direct page fetches were blocked in this environment, so re-open each source before external use.

Date: 2026-12-05. **Labels:** **[FACT]** = sourced (URL given); **[H]** = hypothesis to test;
**[EST]** = arithmetic on sourced numbers with stated assumptions.
Verification note: sources were confirmed to exist via web search on 2026-12-05. Direct page fetches
were blocked by this environment's network policy, so quoted figures come from search-result extracts.
Re-open each source before external use.

## 1. Market problem

- Couples who plan regular couple time report better relationship outcomes. In the 2023 *Date Night
  Opportunity* report (National Marriage Project / Wheatley Institute; YouGov survey of 2,000 married
  US adults aged 18–55), spouses with frequent date nights were more likely to say divorce was "not
  at all likely" (63% of wives, 60% of husbands). The authors encourage dates beyond "dinner and a
  movie". **[FACT]** https://nationalmarriageproject.org/2023-date-night-opportunity ·
  PDF: https://nationalmarriageproject.org/sites/g/files/jsddwu1276/files/inline-files/NMP-DateNightReport_2023-Final-Copy.pdf
  (Correlational, not causal. It is not evidence for this product.)
- Dates are getting more expensive. BMO's Real Financial Progress Index (Ipsos, 2,501 US adults,
  Dec 2025–Jan 2026) puts the average all-in cost of a date at **$189**, up from $168. Daters report going
  out ~12 times a year, down from ~14. 14% say a typical date costs nothing. **[FACT]**
  https://fortune.com/2026/05/05/is-dating-worth-it-anymore-average-cost-of-dating-nears-200-dollars/ ·
  https://www.bmo.com/en-us/main/about-bmo/news-insights/blog/bmo-rfp-survey-americans-dating/
  (The survey covers "daters" broadly, not only established couples.)
- **[H]** The bottleneck for established couples is *decision effort and planning time*, not
  discovery. Competitor positioning echoes this: Tinydates' listing says "Couples don't struggle with
  ideas. They struggle with time." https://apps.apple.com/la/app/tinydates/id6745665946
- **[H]** Rising cost + falling frequency creates demand for *good free/low-cost dates*.
  125 of the 372 base catalog rows are already banded Free.

## 2. Segments

| # | Segment | Job to be done | Pilot priority | Evidence level |
|---|---|---|---|---|
| S1 | Established couples 25–40 living in OC/LA/IE/SD ("rut breakers") | "Give us a good plan for Saturday in under a minute" | **Primary** | [H] |
| S2 | Budget-conscious couples 18–30 (students, early career) | "Make a cheap date feel intentional" | Secondary | [H], cost trend [FACT] above |
| S3 | Structure-seeking / neurodivergent partners | "Fewer choices, predictable steps, readable" | Design constraint across all | [H] (owner direction) |
| S4 | Planner partner (power user) | "Let me pick the core place and build around it" | Retain, don't optimise | [H] |
| S5 | Visiting couples / staycations | "What's a good date near where we're staying" | Later | [H] |

## 3. Size signals

| Signal | Value | Source |
|---|---|---|
| Population, 5 pilot counties (LA, Orange, San Diego, Riverside, San Bernardino) | LA ≈ 9.9M (DOF, July 2025); San Diego 3,298,799; Orange 3,170,435; Riverside 2,529,933; San Bernardino 2,214,281 (Census Vintage 2024; SB figure needs confirmation) | **[FACT]** https://dof.ca.gov/media/docs/forecasting/Demographics/estimates/PressRelease_July2025.pdf · https://www.census.gov/newsroom/press-releases/2025/population-estimates-counties-metro-micro.html · DOF tables: https://dof.ca.gov/Forecasting/Demographics/Estimates/E-2/index.html |
| Combined pilot-area population | ≈ 21 million | **[EST]** sum of the above, mixed vintages |
| Married-couple share of US households (2025) | 47% | **[FACT]** https://www.census.gov/newsroom/press-releases/2025/families-and-living-arrangements.html |
| Same-sex couple households (2024, US) | ~836k married, ~551k unmarried | **[FACT]** https://www.census.gov/library/stories/2026/04/same-sex-couples.html |
| Average spend per date (US) | $189 all-in; Millennials $252, Gen Z $205 | **[FACT]** BMO/Fortune above |
| Direct competitor funding signal | Cobble raised a $3M seed for couples' date-idea swiping | **[FACT]** https://builtin.com/articles/cobble-raises-3m-seed-hiring |
| Paid willingness signal | "Best Date Ever" lists a $5.99/month subscription | **[FACT]** https://apps.apple.com/us/app/-/id6748460083 |

**[EST] Pilot-relevant reach (illustrative only):** if ~21M people live in the area and (assumption **[H]**, not
sourced) roughly half of adults are in a couple, there are several million adults in couples in SoCal. The pilot target is
**20 couples**, so market size is not the MVP constraint. Do not use these numbers for revenue claims.
The owner's commercialization scenarios remain unvalidated hypotheses.

## 4. Competitive landscape

| Product | Type | Strength | Gap Date Creator can own | Source |
|---|---|---|---|---|
| Cobble | Swipe-to-match date ideas (both partners swipe) | Joint decision mechanic; large idea library | Needs both partners on an account; ideas are single activities, not multi-stop plans | https://builtin.com/articles/cobble-raises-3m-seed-hiring · https://apps.apple.com/app/id1472811526 |
| Cupla | Shared couples calendar with a date-night planner | Scheduling and habit | Ideas are secondary to the calendar; not locally curated | https://apps.apple.com/us/app/id1557764033 |
| LoveTrack | Couples app with hundreds of pre-planned dates | Breadth, free | Generic, not region-curated; no venue evidence | https://apps.apple.com/us/app/-/id6608982670 |
| Best Date Ever | AI-generated local date suggestions with booking links | Personalization; monetized ($5.99/mo) | AI venue facts risk errors; paywall | https://apps.apple.com/us/app/-/id6748460083 |
| Cupple | Full itinerary by city/budget/vibe | Itinerary framing (closest concept) | Unclear evidence/provenance; generic | https://apps.apple.com/us/app/-/id6757566178 |
| Paired | Relationship questions, games, expert content | Daily habit, polished UI | Not about going out | https://apps.apple.com/app/id1469609343 |
| Fever | Ticketed experiences (e.g., Candlelight concerts in LA) | High-production "special" nights | Paid single events; no free/low-cost pairing | https://feverup.com/en/los-angeles/candlelight |
| The Infatuation | Editorial restaurant guides incl. LA date-night lists, "Perfect for" tags | Trusted voice, curation | Restaurants only; no plan/itinerary | https://www.theinfatuation.com/los-angeles/guides/the-best-date-night-restaurants-in-los-angeles |
| Wanderlog | Trip itinerary + map | Best-in-class itinerary UX | Built for travel, not a 3-hour local date | https://apps.apple.com/us/app/wanderlog/id1476732439 |
| Google Maps / Yelp | Generic local search | Coverage, reviews, hours | Users must assemble the date themselves (the effort we remove) | — (well-known) |

Note: several "best date apps 2026" rankings found in search are published by competitors (e.g.,
Cupla's blog). They are treated as marketing, not evidence.

## 5. Differentiation (what must be true to win the pilot)

1. **A complete, complementary plan, not an idea.** Two (up to eight) genuinely different stops in one
   area, curated by hand: 525 pairs plus 118 longer routes. No competitor above leads with curated multi-stop
   local plans. [H]
2. **Honest by design.** Explicit unknowns, dated evidence, licensed photos only, no fake ETAs or "open
   now". The bet is that trust drives completed dates. [H] AI-first competitors are exposed on exactly this.
3. **No account, no paywall, works in a browser.** A share link sends a plan to a partner who has no app. [H]
4. **Accessible luxury.** Free/low-cost dates presented with the same polish as expensive ones. [H]
5. **Calm UX for structure-seekers.** One suggestion, targeted swaps, no infinite feed. [H]

## 6. Positioning

> For SoCal couples who want more time out together but are tired of planning it, **Date Creator**
> gives you a ready, thoughtfully paired date in under a minute, with honest details and free options
> treated as first-class. Unlike swipe apps or generic maps, it hands you a complete plan you can
> tweak, save, share and go.

Tagline candidates (owner approval needed; do not ship unapproved): "Less planning. More living."
(existing proposal) · "A date, ready when you are." [H]

## 7. Go-to-market: SoCal pilot (MVP)

**Objective:** learn whether a suggested-plan-first app produces *completed* dates and trust. Growth is not the objective.

| Item | Plan |
|---|---|
| Size | 20 couples: 5 per region (OC, LA, IE, SD) [H: enough to see qualitative patterns, not stats] |
| Duration | 4 weeks after MVP release + a 10-person moderated usability round before it |
| Recruitment | Owner's personal network and second-degree referrals; local university community boards; neurodivergent-adult community groups *with organiser permission*; one post each in local subreddits **only if each subreddit's rules allow it** [H] |
| Offer | Free; no account; a thank-you (non-cash or small gift card, owner's call) for completing the diary |
| Instrumentation | No analytics SDK. Use (a) moderated sessions (screen + think-aloud), (b) a weekly 3-question diary form, (c) in-app local "We went" marks, which the participant exports and sends voluntarily |
| Consent & privacy | Plain-language consent. Store diaries outside the public repo. Never commit participant data |
| Distribution artefacts | Share-link plans (`#builder?plan=`) as the viral unit; 4 "free date" sample links per region for recruitment posts [H] |
| Exit criteria | See `SUCCESS.md`. If met, expand to 100 couples and test a second region template; if not, iterate on suggestion quality before any growth spend |

**Explicitly deferred:** paid acquisition, partnerships, affiliate links (Viator/GetYourGuide etc.),
sponsorship, app stores, press. Revisit only after the pilot shows repeat completed dates.
Any later affiliate or sponsored placement must be disclosed (FTC Endorsement Guides:
https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) and must
never alter organic ranking.

## 8. Market risks

| Risk | Signal to watch | Mitigation |
|---|---|---|
| Couples want ideas, not plans [H] | Users open the plan but rebuild it from scratch | Track swaps vs full rebuilds in sessions |
| Trust is fragile: one closed venue ruins it | "Failed visit" diary entries | Verification tranches; evidence badges; report-a-problem link (mailto) |
| Low frequency (≈1 date/month) makes habit-building hard | Week-3/4 diary drop-off | Optimise for "planned in 60s when needed", not daily use |
| Photo poverty after rights gating makes the app feel less premium | Session comments | Licensed landmark photos + strong category art; P2 illustrative tiles |
| Competitors with AI personalization | — | Lean into curation + honesty; avoid claims we can't verify |
