# Lookalikes and design references — Date Creator MVP

> Adopted from Plan C, plus the luxury/stationery references from the S3 design package (section D below).

Existence was confirmed by web search on 2026-12-05. Page fetches were blocked in this environment, so
descriptions come from search extracts and store listings. Treat feature claims as "per listing".
"Borrow" means the *pattern*. Never copy assets, copy text or trade dress.

## A. Date and couple products (direct and adjacent)

| # | Product | URL | What it is | Borrow | Avoid |
|---|---|---|---|---|---|
| 1 | **Cobble** | https://apps.apple.com/app/id1472811526 · funding: https://builtin.com/articles/cobble-raises-3m-seed-hiring | Both partners swipe date ideas; a mutual "yes" becomes a match, then you book a time | The *joint decision* moment. Later (post-MVP) a share link where the partner taps "Yes / Swap this stop" works the same way without accounts | Requiring both partners to sign up before value; single-activity ideas instead of plans; swipe-feed endlessness |
| 2 | **Cupla** | https://apps.apple.com/us/app/id1557764033 | Shared couples calendar with a date-night planner and wishlist | "Put it on the calendar" as the natural end of planning → our `.ics` export | Calendar-first complexity; account + sync dependency |
| 3 | **LoveTrack** | https://apps.apple.com/us/app/-/id6608982670 | Couples app with "hundreds" of pre-planned dates, local eats/things to do | Framing ideas as "fully planned" packages | Generic, non-local ideas with no provenance |
| 4 | **Cupple** | https://apps.apple.com/us/app/-/id6757566178 | Builds a full itinerary for a city, budget and vibe | Closest concept: the *itinerary as the product*; budget/vibe as the only inputs | Unverifiable generated venue facts; we keep curated pairs and explicit unknowns |
| 5 | **Paired** | https://apps.apple.com/app/id1469609343 | Daily couple questions, games, expert content; answers revealed when both respond | Warm, premium editorial tone; card-based daily ritual visuals; paired reveal | Science claims in marketing; paywall gating of core value |
| 6 | **Fever** (Candlelight, LA) | https://feverup.com/en/los-angeles/candlelight | Ticketed "special night" experiences | Atmospheric photography standards; event-card hierarchy (title, venue, price-from, date) | Price-led, paid-only framing; urgency/scarcity patterns |

## B. Best-in-class UI pattern references

| # | Product | URL | Borrow | Avoid |
|---|---|---|---|---|
| 7 | **Spotify Home** | https://newsroom.spotify.com/tag/new-home-feed/ · https://techcrunch.com/2022/08/09/spotify-updates-home-screen-with-new-personalized-discovery-feeds-music-podcasts | The owner's own reference: *one obvious thing first* (shortcuts/"continue" at the top), deeper catalogs below, filters as light chips. Maps to: "Picked for you" hero → moods → more ways | Infinite vertical feeds and autoplay previews. These are engagement patterns we list as anti-goals |
| 8 | **Airbnb (2025 redesign: Homes / Experiences / Services)** | https://news.airbnb.com/product-releases/airbnb-2025-summer-release/ | Listing detail anatomy: media → title → key facts row → sticky bottom CTA; soft depth, generous radius, crisp photography crops, skeletons while loading | Heavy photo dependence (we must look good *without* photos); booking/pricing pressure |
| 9 | **Wanderlog** | https://apps.apple.com/us/app/wanderlog/id1476732439 | Itinerary timeline per day with places + gaps; "plan" and "map" as two views of one object; offline-friendly plan | Route "optimizer" and travel-time claims. We have no coordinates, so don't imply them |
| 10 | **Citymapper** | https://apps.apple.com/app/id469463298 | Step-by-step journey list with clear time column and "GO" primary action; plain-language status copy | Live-data UI (ETAs, countdowns) we cannot back |
| 11 | **AllTrails** (trail page) | https://www.alltrails.com/blog/what-goes-into-an-alltrails-trail-page | Facts-first detail page: key stats at top (length, time, difficulty), then conditions and reviews; data provenance explained | Paywalled conditions; community-photo licensing assumptions |
| 12 | **The Infatuation** (LA date-night guides) | https://www.theinfatuation.com/los-angeles/guides/the-best-date-night-restaurants-in-los-angeles | "Perfect for" tags; short, opinionated, confident editorial blurbs; closed-venue labels on listings (they mark "Temporarily/Permanently Closed") | Restaurant-only scope; reviewer voice we can't support with evidence. Our "why" lines must stay data-derived |

## C. Pattern → Date Creator mapping

| Pattern | Source(s) | Where in Date Creator | Milestone |
|---|---|---|---|
| One hero action first, catalog below | Spotify | Home hero ("Picked for you") | M2 |
| Facts row + sticky CTA detail sheet | Airbnb, AllTrails | Place panel | M1 |
| Day timeline with gaps | Wanderlog, Citymapper | Build timeline | M2 |
| Joint yes/swap on a shared plan | Cobble, Paired | `#builder?plan=` share preview (partner "swap" reply later) | M3 / later |
| "Perfect for" short tags | The Infatuation | Pair role titles ("Taste + Shows") and mood chips | M2 |
| Calendar hand-off | Cupla | `.ics` (P2) | after MVP |
| Closed/unknown status honesty | The Infatuation, AllTrails | Evidence badge | M1 |

## D. Luxury and ritual references (from the S3 design package)

| Reference | Borrow | Avoid |
|---|---|---|
| Luxury hotel apps and booking sites (e.g. Aman, Rosewood) | Restraint, generous whitespace, editorial serif headings over photography, one quiet gold accent | Tiny low-contrast text, image-only navigation |
| Resy | Premium restaurant presentation; calm, confident list rhythm; clean booking hand-off | Reservation-scarcity pressure |
| Wedding stationery (letterpress, wax seals, foil) | The ritual of "sealing" a plan (wax-seal save moment); foil and hairline framing; monogram | Ornament that competes with content or hurts legibility |

All references: borrow patterns only. Never copy assets, copy text or trade dress.
