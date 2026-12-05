# 05 — MRD: Date Creator SoCal (Plan B)

Date: 2026-12-05. Labels used below: **[Fact]** means sourced (URL given). **[Hypothesis]**
means my estimate or assumption, to be tested in the pilot. Sources were confirmed through
web search results. I could not load pages directly in this environment, so re-check the
figures before external use.

## 1. Market problem

Couples want regular, meaningful time out together. The barrier is often deciding and
planning, not money or venues.

- **[Fact]** In the 2023 *Date Night Opportunity* report (Wheatley Institute + National
  Marriage Project), a YouGov survey of 2,000 married U.S. adults aged 18–55 found about
  48% of couples had date nights once or twice a month. Regular date nights were associated
  with higher relationship satisfaction.
  Sources: https://nationalmarriageproject.org/2023-date-night-opportunity ·
  https://wheatley.byu.edu/date-night-report ·
  report PDF https://nationalmarriageproject.org/sites/g/files/jsddwu1276/files/inline-files/NMP-DateNightReport_2023-Final-Copy.pdf
- **[Fact, weak signal]** A consumer poll reported couples take an average of 17 minutes to
  decide where dinner comes from, and 16% take 30+ minutes. This is a sponsored poll
  (Panera/OnePoll), so treat it as directional only.
  https://www.foxnews.com/food-drink/american-couples-argue-about-dinner
- **[Fact, older]** Eventbrite/Harris Poll research found that about 3 in 4 millennials prefer
  spending on experiences over things (78% in the original study, date not confirmed; 76%
  in an August 2015 follow-up).
  https://rss.globenewswire.com/news-release/2015/08/19/1334354/0/en/Eventbrite-and-Harris-Poll-Find-Baby-Boomers-Share-the-Live-More-Mentality-With-Millennials.html ·
  https://www.eventbrite.com/blog/?p=49569
- **[Hypothesis]** The planning burden falls unevenly on one partner. Generic tools (Maps
  lists, Yelp, Instagram saves, TikTok) produce options but not a sequenced, doable plan.
  Validate in pilot interviews.

## 2. Segments

| Segment | Who | Need | Size signal | Priority |
|---|---|---|---|---|
| S1 Planner partner, established couple | 25–40, together 1+ yrs, SoCal resident, smartphone-first | One good plan fast; low effort; variety without research | Date-night frequency above; SoCal population below | **Pilot core** |
| S2 Budget-conscious couples | Students/young professionals | Free/low-cost but intentional dates | 125 Free places already in catalog [Fact: app data] | Pilot core |
| S3 Structure-seeking / neurodivergent users | Users who benefit from predictable, short, plain-language choices | Low cognitive load, no time pressure, accessible UI | Product direction in `CLAUDE.md`; size not sourced [Hypothesis] | Design constraint for all |
| S4 Explorers | Couples who like browsing places by area | Rich discovery + Pair it | Existing Explore/Dates usage [unmeasured] | Keep |
| S5 Visitors / day-trippers | Weekend visitors to SoCal | Weekend routes, walks | 18 weekend routes [Fact: app data] | Later |

## 3. Size signals (SoCal pilot geography)

| Area | Population (Census Vintage 2024, Jul 1 2024) |
|---|---:|
| Los Angeles County | 9,757,179 |
| San Diego County | 3,298,799 |
| Orange County | 3,170,435 |
| Riverside County | 2,529,933 |
| San Bernardino County | 2,214,281 |
| **Total** | **≈ 20.97 million** |

Sources: U.S. Census Bureau QuickFacts (county tables, e.g.
https://www.census.gov/quickfacts/orangecountycalifornia) and the county estimates release
https://www.census.gov/newsroom/press-releases/2025/population-estimates-counties-metro-micro.html.
California DOF publishes slightly different figures
(https://dof.ca.gov/media/docs/forecasting/Demographics/estimates/PressRelease_July2025.pdf).

- **[Fact]** Orange County: 1,074,654 households, 2.90 persons per household (ACS 2019–2023,
  QuickFacts https://www.census.gov/quickfacts/fact/table/orangecountycalifornia,US/PST045219).
  The EDD ACS profile reports 54.1% married-couple households for "Balance of Orange County",
  which excludes Anaheim and Santa Ana
  (https://labormarketinfo.edd.ca.gov/file/Census2023/dp2023-orangeco.pdf).
- **[Hypothesis] Top-down:** about 0.5 couple-households per household gives ~540k couple
  households in OC. About half go out at least monthly (NMP 48%), so ~270k OC couples have a
  recurring "what do we do" moment. If 5–10% are reachable smartphone planners in year one of
  a local brand, the OC opportunity is 13k–27k couples. This is a sizing heuristic, not a
  forecast.
- **[Hypothesis] Bottom-up pilot:** 8–12 moderated couples, then 100–300 organic OC couples
  over 8 weeks via share links and local community posts.

## 4. Competitors and alternatives

| Alternative | Type | What it does well | Gap vs Date Creator | Source |
|---|---|---|---|---|
| Google Maps / Apple Maps lists, Yelp | Generic local search | Coverage, reviews, navigation | No sequencing, no "date" framing, choice overload | (common knowledge) |
| The Infatuation / Time Out / Resy editorial guides | Editorial | Taste, trust, restaurant depth | Restaurant-centric; lists, not plans; no free/park pairing | https://www.theinfatuation.com/los-angeles/guides/the-best-date-night-restaurants-in-los-angeles · https://blog.resy.com/2025/01/date-night-los-angeles/ |
| Fever | Ticketed experiences marketplace | Event discovery, LA coverage, personalised picks | Paid events; not everyday low-cost dates; not two-stop plans | https://feverup.com/en/los-angeles/search · https://apps.apple.com/us/app/-/id497702817 |
| Airbnb Experiences (relaunched May 2025) | Hosted experiences | Vetted local hosts, strong photography, 650 cities at launch | Booking-centric, priced; not a quick evening plan | https://news.airbnb.com/en-uk/2025-summer-release-now-you-can-airbnb-more-than-an-airbnb |
| Dateful | AI date itinerary app | Vibe → itinerary with venue details, swap stops; free tier limited to 3 plans/week | Only one city (Madison, WI) per listing; subscription-gated | https://apps.apple.com/app/id6768337441 |
| Cupple — Date Planner | AI itinerary app | Full itinerary from city/budget/mood | Generic AI; venue truth unverified; IAP | https://apps.apple.com/us/app/-/id6757566178 |
| Best Date Ever | Date planner + deals | Planning + deals | $5.99/mo or $59.99/yr | https://apps.apple.com/us/app/-/id6748460083 |
| DateMatch, WeDo, Tinydates, DateMore | Couple idea swiping / memories | Shared decision via swipes, memories | Idea lists, not local doable plans | https://apps.apple.com/us/app/-/id6759534445 · https://apps.apple.com/us/app/-/id6757436887 · https://apps.apple.com/app/id6745665946 · https://apps.apple.com/app/id6756402865 |
| AI Date Night | Free idea generator | Zero friction | No real venues or plans | https://apps.apple.com/us/app/-/id6467193274 |
| General chat assistants | Ad-hoc | Flexible | Hallucination risk on hours, prices and closures; no saved plans or memories | [Hypothesis] |

**[Fact]** Several AI date planners launched in 2025–2026 (app-store IDs above). The category
is crowded and generic. **[Hypothesis]** None of them combines a hand-curated SoCal catalog,
explicit evidence and unknowns, free/low-cost pairing and an accessible no-account web app.

## 5. Differentiation

1. **Curated, local, complementary pairs** (525 two-stop pairs written for SoCal clusters)
   rather than generated lists. Each pair has different roles (Taste + Views, Browse + Art).
2. **Honesty as a feature:** evidence chips, "price unknown", "hours not listed",
   "Illustration — not a photo of this place". This trust contrasts directly with AI
   planners that may invent details.
3. **Lock & swap, not reroll:** keep what you like, fix what you don't, with bounded variety.
4. **Free, no account, works offline-ish, private by default.** Plans live in the browser.
   Sharing is by link.
5. **Accessible luxury brand:** a romantic, premium visual identity that is still usable
   (44px targets, reduced motion, readable mode).

## 6. Positioning

*For SoCal couples who want to spend time together but don't want to spend the evening
planning, Date Creator is a free date planner that hands you one ready, doable date nearby.
You can tweak it in a tap and go. Unlike review apps and AI planners, every suggestion
comes from a curated local catalog and tells you plainly what's verified and what isn't.*

Tagline candidates (owner to approve; do not replace approved copy silently):
"One good date, ready now." · "Less planning. More us." (variant of the existing proposal
"Less planning. More living. More memories together.")

## 7. Go-to-market: Orange County pilot (8 weeks) [Hypothesis plan]

**Why OC first:** largest region in the catalog (219 places, 153 pairs). It holds all 11
source-checked records. A single region keeps verification effort bounded.

| Week | Activity | Output |
|---|---|---|
| 0–1 | Ship MVP candidate; verify OC pair stops (D03/D04); fix rights (D02) | Pilot build, ledger |
| 1–2 | **Moderated sessions**: 8–12 couples (recruit via personal networks, local university communities such as UCI/Chapman/CSUF, and accessibility/neurodivergent community groups with permission) | Task success, time-to-accept, SUS, trust quotes |
| 2–4 | Fix top issues; add "We went" prompt on saved dates | Iteration |
| 3–8 | **Organic soft launch**: share links from pilot couples; posts in local community spaces only where rules allow self-promotion; short vertical videos "OC date in 60 seconds" using real venue photos with permission | 100–300 couples (hypothesis) |
| 4–8 | **Venue relationships (non-commercial):** ask featured free/low-cost venues (parks, museums, independent cafés) for photo permission and fact checks, which improves the data and earns goodwill | Permissioned photos, verified facts |
| 8 | Decision review against `06_success.md` | Go / iterate / stop; next region |

Channels to avoid in the pilot: paid ads (no measurement backend) and influencer
sponsorships without disclosure.

**Pricing/monetization:** core planning and accessibility stay free (per `CLAUDE.md`).
Affiliate/partner ideas stay hypotheses until retention is proven and disclosure rules are
designed. Sponsorship must never change ranking.

## 8. Market requirements (→ PRD)

| MR | Requirement | Rationale |
|---|---|---|
| MR1 | Time from open to an accepted plan under 60 s for a first-time user | Decision fatigue is the core pain |
| MR2 | Free, no sign-up | Matches the "planning burden" segment; avoids paywalled competitors |
| MR3 | Visible truthfulness (unknowns, evidence, image labels) | Differentiates from AI planners |
| MR4 | Low-cost options first-class | 125 free places; accessible-luxury promise |
| MR5 | Shareable plan without app install | Partner alignment; organic growth (Partiful-style link sharing) |
| MR6 | Premium, calm visual identity that meets WCAG AA | Brand promise + accessibility segment |
