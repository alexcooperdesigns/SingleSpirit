# Venue social-proof audit — 547 locations · 2026-12-05

For every location in the Date Creator catalog (`date-creator` @ `0d95f54`), this audit looks for a review or testimonial with a back link. Where none was found, it records the closest credible validation instead: an official site, a social account, or a government or park page.

**This audit is documentation only. The app, its pinned release and the catalog are unchanged.**

Files: [`venue_social_proof.csv`](venue_social_proof.csv) and [`venue_social_proof.json`](venue_social_proof.json), one row per venue ID.

## Result

| Evidence level | Venues | Meaning |
| --- | ---: | --- |
| review | 391 | Customer rating/reviews on a platform (Yelp, Google, TripAdvisor, OpenTable, Restaurantji, AllTrails, Leafly …) |
| press | 66 | Editorial write-up (Time Out, Infatuation, Eater, OC Register, SD Reader, OC Weekly, Michelin …) |
| fallback | 88 | No review found; official site, social handle, agency/park page or directory listing instead |
| none | 2 | Nothing credible found |

| Region | review | press | fallback | none |
| --- | ---: | ---: | ---: | ---: |
| OC | 144 | 30 | 44 | 1 |
| LA | 65 | 13 | 8 | 0 |
| IE | 85 | 3 | 18 | 1 |
| SD | 97 | 20 | 18 | 0 |

| Category | review | press | fallback | none |
| --- | ---: | ---: | ---: | ---: |
| Restaurants | 84 | 15 | 2 | 1 |
| Mexican snacks | 59 | 3 | 27 | 0 |
| Vibes | 47 | 20 | 20 | 1 |
| Parks | 37 | 4 | 14 | 0 |
| Third spaces | 41 | 6 | 7 | 0 |
| Views | 37 | 3 | 10 | 0 |
| Culture | 29 | 11 | 7 | 0 |
| Museums | 23 | 2 | 0 | 0 |
| Art | 17 | 2 | 0 | 0 |
| Beaches | 15 | 0 | 1 | 0 |
| Dispensaries | 2 | 0 | 0 | 0 |

Mexican snack vendors are the weakest category. Many are mobile, unnamed or new, so a third of them rest on a fallback link only.

## How it was done

- Each venue had 1–3 web searches, run by parallel research agents. URLs, ratings and counts were copied exactly as they appeared in the results.
- Quotes were kept only where the source text was verbatim, so most `quote` fields are empty.
- The results were merged with the 116 ratings already in the app (`in_app_rating*`) and 224 evidence rows from the Notion research databases (`notion_research_*`).
- `evidence_level` takes the strongest of the three sources. `best_back_link` uses the web result first, then the in-app source, then the Notion research link.

## Fields added for integration (2026-12-05, reconciliation)

| Field | Meaning |
| --- | --- |
| `best_link_kind` | `review_platform` (Yelp, TripAdvisor, OpenTable …), `aggregator_mirror` (MapQuest, Wanderlog … relaying another platform's score), `press`, `official_or_other`, `government_agency`, `social`, `delivery_listing`, `maps_search` |
| `evidence_level_strict` | Same as `evidence_level`, except a rating with no review-type link becomes `review_unlinked` (25 rows). Strict counts: review 366 · review_unlinked 25 · press 66 · fallback 88 · none 2 |
| `review_basis` | Where a rating came from: `web_search`, `in_app`, `notion_research` (joined with `+`) |
| `checked_date` / `evidence_status` | `2026-12-05` / `raw_search_snapshot_unverified` for every row |

Of the 366 strict reviews, 213 link to a mirror page rather than the original platform. Do not show a mirror's figure as a Yelp or Google score without re-checking it.

Run `node docs/date-creator/venue-audit/2026-12-05/verify_audit.js` to re-check that the IDs, names, regions and counts still match `index.html`.

## Limits — read before using in the app

- **Snapshot, not live data.** Ratings and counts are what search snippets showed on 2026-12-05.
- **Many figures are second-hand.** Many Yelp figures came through mirror pages (MapQuest, Wanderlog, Airial) rather than Yelp itself. Ratings that differ between platforms are given as ranges.
- **Links not loaded.** This environment's network policy blocks the venue sites, so no back link was opened. Each one is exactly as the search engine returned it.
- **Some fallbacks are weak.** A few Notion research links are Google Maps *search* URLs, which are not proof the venue exists.
- **No new testimonials.** Nothing was collected from real users. "Testimonial" here means public reviews and press.
- **Mobile vendors.** Their locations and hours were not confirmed.

## Status flags (ok: 399, other: 47, area_not_venue: 35, identity_unclear: 31, mobile_unverified: 30, moved: 3, closed: 2)

### Closed (2)
- `X109` Blackmarket Bakery Costa Mesa (Costa Mesa) — Pre-closure Birdeye ~4.5/613 reviews. Verify closure date; likely closed.
- `X110` Old Vine Kitchen and Bar (Costa Mesa) — OpenTable and Airbnb listings say permanently closed; date unconfirmed.

### Moved (3)
- `LA02` Kinokuniya Los Angeles Little Tokyo (Los Angeles) — Rafu Shimpo (Aug 2026) reports relocation from Weller Court (123 Astronaut Onizuka St) to Kajima Building, 101 San Pedro St; reviews may refer to old location.
- `N15` Las Cuatro Milpas (San Diego) — Axios (May 2026): reopened in new space at Mercado del Barrio, 1985 National Ave (was 1857 Logan Ave); earlier closures/tax debt/health issues.
- `N23` Zion Market (San Diego) — Kearny Mesa/Convoy store moved to a new location (reportedly ~Jan 2025); confirm current address; reviews may mix old/new.

### Possible closure — verify before showing
- `LA04` Japanese American National Museum (Los Angeles) — Time Out listing says museum closed for renovation, reopening late 2026; verify current status.
- `LA27` Autry Museum of the American West (Los Angeles) — Klook snippet claimed closed to public for safety concerns (garbled, unverified); check official status
- `LA32` Book Soup (West Hollywood) — Was reported for sale early 2024 (LAmag headline); confirm still open
- `LA43` Malibu Country Mart (Malibu) — Pepperdine Graphic (Nov 2025) reports several tenant closures after economic stress and Palisades fire; verify current state
- `IE28` Seccombe Lake Park (San Bernardino) — Reports of $13.8M renovation with park closure from March 3 (iecn.com); possibly closed/limited access; dates inconsistent
- `SD18` Seaport Village (San Diego) — MapQuest shows 'permanently closed' (possibly stale); verify current status, site reportedly emptying
- `X052` Jack’s Surfboards Main Street (Huntington Beach) — MapQuest listing flagged Permanently closed (possibly stale; last review Aug 2025); address 101 vs 111 Main St unclear. Verify.
- `X062` Colony Wine Merchant Anaheim (Anaheim) — MapQuest shows Closed status; verify whether still open
- `N4` Salvation Army Thrift Store · PCH (Torrance) — Salvation Army paused thrift retail in 2020; Caring Magazine says Torrance store reopened (undated). MapQuest shows Closed. Confirm open, phone (310) 378-0538.
- `N28` Altitude Sky Lounge (San Diego) — MapQuest shows 'Closed' and a Sluurpy page asks about permanent closure; unverified, check current status
- `N50` Molly’s Souper (Upland) — Possibly closed (unreliable source); address claimed 1315 N Euclid Ave, Upland; verify on Google/Yelp
- `YX126` Sushi Enya Little Tokyo (Los Angeles) — MapQuest shows Permanently closed for this address; unconfirmed, verify before use

### Identity unclear — the app entry may be the wrong name, branch or address
- `IE24` San Antonio Park Upland (Upland) — No reliable reviews; MapQuest Yelp hit was a different San Antonio Park (Oakland)
- `X012` Orange Depot historic station (Orange) — No reviews found; 'Orange Depot' likely Orange Metrolink station/Santa Fe depot; address 100 vs 194 N Atchison conflicts
- `X015` Whaling Wall Laguna Beach Broadway (Laguna Beach) — Search did not support a Broadway address; mural likely on Coast Hwy/Hotel Laguna; 2019 version temporary canvas
- `X026` Balboa Island Museum gift shop (Newport Beach) — Gift shop is part of Balboa Island Museum; address conflicts 331 vs 210 Marine
- `X029` Park Avenue Public Dock Balboa Island (Newport Beach) — Dock itself not found; island-level proof only. Could be a street/area rather than a distinct venue
- `X038` TEAque Los Rios (San Juan Capistrano) — Name TEAque not found; likely refers to Tea House on Los Rios (31731 Los Rios St) but unconfirmed; proof is for that venue
- `X065` Muzeo Museum Store Anaheim (Anaheim) — Museum store not separately reviewed; also Muzeo is not in Packing District itself (Carnegie building)
- `X091` San Clemente Pier historic marker (San Clemente) — Search summary did not confirm which hmdb entry (190447 vs others) is the exact marker; verify before use
- `X140` Honeymee Walnut (Irvine) — Name may be misspelled or not a findable business; no results at all.
- `X153` Dollar Tree Rio Vista (San Diego) — Could not confirm which store 'Rio Vista' refers to; chain store; no branch-specific reviews.
- `X155` Stella Jean’s Ice Cream (San Diego) — Multiple branches (University Heights, Kensington, Point Loma, PB); no branch specified in input; mapping of 4.5/1,041 figure to this exact MapQuest page is unc
- `S0` Erikas Kreation Bionicos (Hesperia) — Name spelling may differ (Erika's Kreations); not verified.
- `S5` La Michoacana All Natural Fruit — Hook Boulevard (Victorville) — Restaurantji secondary is for La Michoacana Monarca on Palmdale Rd, a different branch.
- `S17` Chino Night Market (Chino) — Address differs from row (13220 Central Ave); no customer reviews found.
- `S24` La Palmita — Maclin market (Indio) — Link looks like a spice business; Wanderlog covers Maclin's market only. Vendor unconfirmed.
- `S33` Churros Don Guicho (San Bernardino) — Search returned only Don Churros (Anaheim), a different business.
- `S36` La Michoacana Fruteria — mobile (Chula Vista) — Second targeted search also failed.
- `S45` Chavos Snack Shack (Hesperia) — Link taken from the Notion hub research; not independently re-verified. Listed to close 8:30 pm.
- `S49` Titis Drips — Victorville (Victorville) — Very weak validation; confirm operator, location and hours directly.
- `S51` La Michoacana Monarca — Bear Valley (Victorville) — Reviews are for the Palmdale Rd location; no Bear Valley Rd branch found (Uber Eats also lists 14712 La Paz Dr). App address likely wrong.
- `S55` El Kiosko 1 — Hesperia (Hesperia) — Not confirmed these reviews are for 12027 Hesperia Rd; several El Kiosko businesses exist.
- `S60` La Michoacana Ice Cream at Kings — Orangewood (Anaheim) — Only other La Michoacana branches surfaced.
- `S70` Monchis / La Botana Night Market — South LA (Los Angeles) — Market not found by name; unrelated 'Tacos y Cemitas El Monchis' truck on S Atlantic surfaced.
- `S84` Raspados y Bionicos El Machin — Whittier Boulevard (East Los Angeles) — Consider replacing with Chamo Fruit or Fruteria Huerta (4972 E Whittier).
- `S87` Old Town Victorville Friday Night Market (Victorville) — Search surfaced only Fresno's Old Town market and a Thursday High Desert Farmers Market in Victorville; event existence unconfirmed.
- `K0` Awakenings Center for Conscious Living (Laguna Hills) — Name similar to Awakenings Treatment Center (Agoura Hills), unrelated. Weak evidence.
- `K2` The Dragon and The Rose (Orange) — Search returned only unrelated restaurants.
- `N2` Hom Mali by The NoodBar (San Diego) — Reviews are for The Nood Bar at 4596 30th St; Hom Mali appears to be same address/rebrand but a directory showed no reviews for Hom Mali itself. Relationship un
- `N25` Old Town Market (San Diego) — Old Town Market, 4010 Twiggs St; easily confused with Old Town Urban Market and Old Town Saturday Market. Only one 5-star Trip.com review seen.
- `N41` Miniso · Diamond Jamboree (Irvine) — App likely lists the wrong center. Re-point to Irvine Spectrum or remove.
- `J4` Le Horse (San Diego) — No result mentioned Le Horse; src OpenTable link not verified; Time Out link is for the hotel

### Areas, not venues (show district-level proof only)
`OC19` Newport Beach Balboa Peninsula, `OC27` Old Towne Orange Historic District, `OC34` Los Rios Historic District, `OC48` Downtown Fullerton, `LA10` Arts District Los Angeles, `LA23` Abbot Kinney Boulevard, `IE33` Big Bear Lake Village, `IE46` Downtown Palm Springs, `SD28` Newport Avenue Ocean Beach, `SD33` Pacific Beach, `SD43` Downtown Encinitas, `SD45` Carlsbad Village, `X004` Orange Plaza Historic District, `X021` Heisler Park picnic tables, `X023` Main Beach Boardwalk, `X035` Balboa Island Bridge, `X053` Huntington City Beach sand at Main Street, `X054` Huntington Beach Pier south side shoreline, `X064` Anaheim Packing House outdoor patio, `X067` Packard Building exterior Anaheim, `X070` Artists Village Promenade, `X104` The LAB barrel fountain, `X105` The LAB ARTwalk Costa Mesa, `X108` The CAMP courtyard Costa Mesa, `X112` The LAB courtyard Costa Mesa, `X113` The CAMP courtyard garden Costa Mesa, `X115` The LAB Anti-Mall public art installations, `X118` Diamond Jamboree, `X130` University Avenue North Park, `X131` Ray Street North Park, `S31` McKinley fruit-cart area, `S44` Collett / Promenade fruit-cart corridor, `S47` Samson & Ocean View — late-night elote lead, `N34` Prospect Street and Girard Avenue, `N43` Forest Avenue Promenade

### Low ratings worth a second look
- `N42` Takashima · Diamond Jamboree: Birdeye 2.2/5 (101). Complaints about pricing and the refund policy.

### Data corrections suggested by the research (not applied)
- `OC52` Laguna Hills Community Center is in Laguna Hills, not Laguna Woods. `OC50` Laguna Coast Wilderness Park is in Laguna Beach.
- `OC49` The Artist Tree is at 24902 Moulton Pkwy. `K3` The Green Man is at 824 N Hollywood Way, Burbank.
- `N41` No Miniso exists at Diamond Jamboree. The Irvine store is at Irvine Spectrum.
- `S51` The La Michoacana Monarca with reviews is at 14560 Palmdale Rd, not on Bear Valley Rd.
- `IE26` San Bernardino County Museum is in Redlands.
- `X121` Booth by Bryant: The CAMP is at 2937 Bristol St.
- Duplicates: `X096`/`X103` (Fox Fullerton) and `X098`/`X101` (Fullerton station).
- `S84` If El Machin can't be confirmed, nearby verified alternatives are Chamo Fruit (6166 Whittier Blvd) and Fruteria Huerta.

## Suggested next steps
1. Quarantine the 2 closed and 3 moved venues, and check the possible-closure list. These are the venues that can cause failed dates.
2. Fix the identity-unclear rows, or mark them **Not yet checked** in the app.
3. Import `rating/count/source/best_back_link/checked=2026-12-05` into the app's review snapshot. This would cover the ~431 venues that have none. Show the source name and date beside every rating, and keep `fallback` rows labelled as "Official site" rather than as reviews.
4. Re-check ratings on a fixed schedule (the PRD proposes 90 days).
