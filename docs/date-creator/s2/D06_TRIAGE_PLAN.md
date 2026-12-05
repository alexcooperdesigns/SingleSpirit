# D06 — Venue-audit triage plan (S2)

> **PLAN / PROPOSAL. Nothing in this folder is verification.** No venue site was opened: the sandbox blocks venue hosts. Every figure, quote and link below is copied from the 2026-12-05 audit (`evidence_status = raw_search_snapshot_unverified`). Every ledger row has `status = "pending"`. Nothing here changes `index.html`, its data or saved user state.

| Item | Value |
| --- | --- |
| Task | D06 (BACKLOG §1): integrate the venue audit as raw evidence, triage the 134-venue queue, check X096/X103 and X098/X101 |
| App read | branch `s2-work` HEAD `2fb7f51`; `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` (the same blob as baseline `0d95f54`). Catalog read offline at runtime (Playwright, network aborted), the same way `verify_audit.js` reads it. Re-checked at HEAD `fd84081` (app commit `0bd3b0b`, `index.html` blob `803ef8c4b460e564b2cfb1fa3876e1376d6941f6`): `DATA`, `revs`, `pairList`, `PACKS`, `stories`, `IMAGES` keys, `get()` and `cleanState()` are identical, so every count here still holds. |
| Catalog at that blob | 547 places · 525 pairs (OC 153 / LA 94 / IE 114 / SD 164) · 118 routes (`PACKS`: 18 `D*` date routes + 100 `W*` OC walks) · 19 stories · 116 `revs` rating snapshots |
| Inputs | `handoffs/claude-tender-thompson-819iu3/triage_queue.json` (134 rows), `venue-audit/2026-12-05/venue_social_proof.json` (547 rows) and its README |
| Output | [`D06_triage_ledger.json`](D06_triage_ledger.json): 138 rows (the 134 queue rows plus the 4 duplicate-candidate IDs, which are not in the queue) |

## 1. What is in the queue

| Tier | Issue type (ledger `issue_type`) | Rows | Queue `reason` |
| --- | --- | ---: | --- |
| P0 | `suspected_closed` | 2 | suspected_closed |
| P0 | `moved` | 3 | moved |
| P0 | `possible_closure` (a suspected-closed sub-type: weaker or older evidence) | 12 | possible_closure |
| P1 | `identity_unclear` | 31 | identity_unclear |
| P1 | `duplicate_candidate` (added by D06, not in the queue) | 4 | — |
| P2 | `mobile_unverified` | 30 | mobile_unverified |
| P2 | `rating_without_review_link` | 21 | rating_without_review_link |
| P3 | `area_entry` | 35 | area_not_venue |
| | **Total** | **138** | |

The queue covers 142 distinct pairs (by current index key) and 94 of the 118 routes. 52 rows have no pair or route exposure: P0 2, P1 11, P2 34, P3 5.

## 2. P0 first, ordered by exposure

Exposure = the number of two-stop pairs (`pairList`) plus the number of routes (`PACKS`) that name the ID. A failed venue in a route or pair breaks a ready-made date, so these go first. Stories (the 19 social ideas) and the brunch list are counted separately. Ties are broken by stories, then severity (suspected closed > moved > possible closure), then ID.

| # | ID | Venue (region) | Issue | Pairs | Routes | Other | Evidence on file (quoted from the audit) | Best link kind |
| ---: | --- | --- | --- | ---: | ---: | --- | --- | --- |
| 1 | X109 | Blackmarket Bakery Costa Mesa (OC) | suspected closed | 0 | 6 | W091 W092 W095 W096 W099 W100 | "Patch reports Blackmarket Bakery closed Costa Mesa (and Oceanside) locations; date not shown." — patch.com/california/newportbeach/popular-local-bakery-closes-orange-county-location | press |
| 2 | X110 | Old Vine Kitchen and Bar (OC) | suspected closed | 0 | 5 | W092 W094 W096 W098 W100 | "OpenTable and Airbnb listings say permanently closed; date unconfirmed." — opentable.com.au/r/old-vine-kitchen-and-bar-costa-mesa | review_platform |
| 3 | LA04 | Japanese American National Museum (LA) | possible closure | 5 | 0 | — | "Time Out listing says museum closed for renovation, reopening late 2026; verify current status." — wanderlog.com/place/details/123493 | aggregator_mirror |
| 4 | X052 | Jack's Surfboards Main Street (OC) | possible closure | 0 | 5 | W042 W044 W045 W047 W050 | "MapQuest listing flagged Permanently closed (possibly stale; last review Aug 2025); address 101 vs 111 Main St unclear." — startpage.mapquest.com/…/jacks-surfboards-303492648 | aggregator_mirror |
| 5 | X062 | Colony Wine Merchant Anaheim (OC) | possible closure | 0 | 5 | W051 W053 W056 W058 W059 | "MapQuest shows Closed status; verify whether still open" — startpage.mapquest.com/…/colony-wine-merchant-365520889 | aggregator_mirror |
| 6 | N4 | Salvation Army Thrift Store · PCH (LA) | possible closure | 4 | 0 | 1 story ("Thrift a look for each other"); in-app rating ThriftGold 3.7/184 | "Salvation Army paused thrift retail in 2020; Caring Magazine says Torrance store reopened (undated). MapQuest shows Closed." — mapquest.com/…/the-salvation-army-family-store-donation-center-10924847 | aggregator_mirror |
| 7 | LA02 | Kinokuniya Los Angeles Little Tokyo (LA) | moved | 4 | 0 | — | "Rafu Shimpo (Aug 2026) reports relocation from Weller Court (123 Astronaut Onizuka St) to Kajima Building, 101 San Pedro St" — startpage.mapquest.com/…/kinokuniya-bookstore-los-angeles-638719521 | aggregator_mirror |
| 8 | N50 | Molly's Souper (IE) | possible closure | 4 | 0 | brunch list | "Possibly closed (unreliable source); address claimed 1315 N Euclid Ave, Upland" — no link on file | — |
| 9 | IE28 | Seccombe Lake Park (IE) | possible closure | 3 | 0 | — | "Reports of $13.8M renovation with park closure from March 3 (iecn.com); possibly closed/limited access; dates inconsistent" — ci.san-bernardino.ca.us/…/seccombe_lake_park | government_agency |
| 10 | LA43 | Malibu Country Mart (LA) | possible closure | 3 | 0 | — | "Pepperdine Graphic (Nov 2025) reports several tenant closures after economic stress and Palisades fire" — startpage.mapquest.com/…/malibu-country-mart-10885553 | aggregator_mirror |
| 11 | SD18 | Seaport Village (SD) | possible closure | 3 | 0 | — | "MapQuest shows 'permanently closed' (possibly stale); verify current status, site reportedly emptying" — tiqets.com/en/seaport-village-l233616 | review_platform |
| 12 | YX126 | Sushi Enya Little Tokyo (LA) | possible closure | 3 | 0 | in-app rating OpenTable 4.9/173, service 4.9 | "MapQuest shows Permanently closed for this address; unconfirmed, verify before use" — opentable.ca/r/sushi-enya-little-tokyo-los-angeles | review_platform |
| 13 | N15 | Las Cuatro Milpas (SD) | moved | 2 | 0 | — | "Axios (May 2026): reopened in new space at Mercado del Barrio, 1985 National Ave (was 1857 Logan Ave)" — theinfatuation.com/san-diego/reviews/las-cuatro-milpas | press |
| 14 | LA27 | Autry Museum of the American West (LA) | possible closure | 2 | 0 | — | "Klook snippet claimed closed to public for safety concerns (garbled, unverified); check official status" — feverup.com/m/405559/reviews | review_platform |
| 15 | LA32 | Book Soup (LA) | possible closure | 2 | 0 | in-app rating Wanderlog 4.8/624 | "Was reported for sale early 2024 (LAmag headline); confirm still open" — mapquest.com/…/book-soup-10840285 | aggregator_mirror |
| 16 | N23 | Zion Market (SD) | moved | 0 | 0 | — | "Kearny Mesa/Convoy store moved to a new location (reportedly ~Jan 2025); confirm current address" — reviews.birdeye.com/zion-market-149231232300508 | review_platform |
| 17 | N28 | Altitude Sky Lounge (SD) | possible closure | 0 | 0 | — | "MapQuest shows 'Closed' and a Sluurpy page asks about permanent closure; unverified" — wanderlog.com/place/details/92709/altitude-sky-lounge | aggregator_mirror |

Full URLs, second links and every audit field are in the ledger rows. None of the 17 P0 venues has an `addr` in the app today.

**Concentrations to note:**
- **Little Tokyo (LA):** LA02, LA04 and YX126 are all P0 and are paired with each other: LA02–LA04, LA02–YX126 and LA04–YX126. Together the three touch 9 distinct LA pairs. Checking that cluster first clears the most pair risk per hour.
- **Costa Mesa walks W091–W100:** X109 and X110 together sit in 8 of these 10 walks (W091, W092, W094, W095, W096, W098, W099, W100). If both are confirmed closed, most of that walk set needs an editorial fix before quarantine.
- **Walks W042–W050 (Huntington Beach) and W051–W059 (Anaheim):** X052 and X062 each sit in 5 walks.
- In total the 17 P0 venues touch **32 distinct pairs** and **18 routes**.

## 3. What to check, and what to do with the result

Each ledger row holds the full `required_check` and `proposed_disposition_rule` text for its issue type, plus row-specific `triage_note` and `secondary_flags`. In summary:

| Issue type | The check a human or networked agent must do | Proposed disposition rule |
| --- | --- | --- |
| suspected_closed | Official site/social plus one platform listing for the exact address; closure marker or announcement, with date; any successor business at the address | Closed → quarantine (§5). Open → clear the flag. Inconclusive → "Not yet checked" label, kept out of random generation, re-check in the next batch |
| possible_closure | As above. Separate permanent closure, temporary closure (with reopening date) and open. An aggregator "closed" flag alone proves nothing either way | Permanent → quarantine. Temporary → quarantine until the reopening date, then re-check. Open → clear |
| moved | Current address from the operator; old address status; move date (reviews before it are pre-move) | Confirmed → propose an addr/city/cluster correction for EX, **keep the ID**, re-check its pairs/routes for distance. Not confirmed → quarantine from recommendations |
| identity_unclear | Does this exact name exist at this branch and address? | Confirmed → clear. Same place, different name/address → propose a correction (keep the ID). Not found or a different place → quarantine; any replacement gets a **new** ID |
| mobile_unverified | Operator-posted, recent, **public** location with days/hours. Never record a private address | Found → keep, labelled "Mobile · seen at ‹place› on ‹date›". Historical only → keep in Explore with "location not confirmed", kept out of random generation and late-night mode. Nothing → quarantine |
| rating_without_review_link | Find the review page the rating came from; re-read score, scale and count | Re-read → accepted observation ([RATINGS_MODEL.md](RATINGS_MODEL.md)). Not found → the rating is not shown |
| area_entry | District-level source (city, BID, visitor bureau, agency) and what the entry covers | Found → area-level proof labelled as covering the area (OD-5 / R03). Never shown as a venue rating |
| duplicate_candidate | Same physical place? Which facet does each ID represent? | Never merge. See §4 |

Secondary flags carried in the ledger: the README's suggested data corrections (OC49, OC50, OC52, K3, N41, S51, IE26, X121, S84), the duplicate pairings, and N42's low rating ("Birdeye 2.2/5 (101)"). Only OC52, N41, S51 and S84 of these are also in the queue; the others are noted where they appear. They are proposals, not applied.

### Recording outcomes
Fill `status` (`pending` → `verified` | `needs_review` | `closed` | `quarantine_proposed` | `cleared`), `checked_by`, `checked_date`, `outcome`, and `outcome_evidence[]` (`url`, `date_read`, `quote`, `platform`). Keep the raw audit block untouched. Work in the CONTEXT §5 batches of at most 100. Before merging any outcome, reconcile by stable ID with the separate earlier QA work (the "11 officially checked venues", task T16). Do not count an unchecked row as verified.

## 4. Duplicate candidates: X096/X103 and X098/X101

Read from the app data (same blob). **Recommendation only. No IDs are merged.**

### X096 "Fox Fullerton Theatre marquee" / X103 "Fullerton Fox Theatre exterior"

| Field | X096 | X103 |
| --- | --- | --- |
| cat / duration | Views / 20 min | Culture / 30 min |
| cluster / city / addr | Downtown Fullerton / Fullerton / empty | Downtown Fullerton / Fullerton / empty |
| desc | "Downtown Fullerton" | "Downtown Fullerton" |
| Photos (app `IMAGES`) | marquee photo (cinelog.org); Culture OC article photo | exterior photo (losangelestheatres.blogspot.com); 1940 photo (fullertonlibrary.org) |
| Audit evidence | Culture OC article, same URL for both; note: "Duplicate venue of X103. Address ~500-512 N Harbor Blvd." | Same Culture OC URL; note: "Duplicate of X096. State OHP lists it as Fox Fullerton Theatre Complex." |
| Pairs / routes | 0 / 5 (W081 W082 W084 W088 W090) | 0 / 4 (W084 W085 W088 W089) |

**Finding:** same building. Both names, both photo sets and the shared audit link describe the Fox Fullerton Theatre. The IDs differ only by facet: the marquee as a view, and the building as culture. **W084 and W088 use both as consecutive stops**: W084 stop 5 → 6 at 14:32 → 15:00, and W088 stop 1 → 2 at 12:00 → 12:28. A date that counts the same building as two activities goes against the founder rule that stops be "meaningful distinct activities".

### X098 "Fullerton Downtown Train Station plaza" / X101 "Fullerton Santa Fe Depot exterior"

| Field | X098 | X101 |
| --- | --- | --- |
| cat / duration | Parks / 20 min | Views / 20 min |
| cluster / city / addr | Downtown Fullerton / Fullerton / empty | Downtown Fullerton / Fullerton / empty |
| Photos (app `IMAGES`) | aerial of the train station (livabl.com); Caltrans photo of the revitalised transit depot | aerial of the Santa Fe depot and a 1978 building survey (both fullertonlibrary.org) |
| Audit evidence | Wikipedia "Fullerton Transportation Center", summary: "120 E Santa Fe Ave; Amtrak/Metrolink/bus hub; historic 1930 Santa Fe Depot." | **Same Wikipedia URL**; summary: "1930 Spanish Colonial Revival Santa Fe Depot, NRHP nomination; now houses Old Spaghetti Factory." Note: "Overlaps X098." |
| Pairs / routes | 0 / 5 (W082 W083 W087 W088 W089) | 0 / 5 (W083 W085 W086 W087 W089) |

**Finding:** same site, and arguably two sub-spots. By the audit's own sources the depot building is part of the Fullerton Transportation Center, which the plaza belongs to. **W083, W087 and W089 use both as consecutive stops** (stop 2 → 3, 13:03 → 13:31). This is less clear-cut than the Fox pair, because a plaza and a facade can be two short photo stops. Still, neither has an address or a source of its own.

### Recommendation (for owner/EX decision)
1. **Do not merge or delete either ID.** Saved dates, favourites, notes and ratings may hold any of the four IDs (§5).
2. Add a proposed **site key** in the data layer: `site: "fox-fullerton"` for X096 and X103, and `site: "fullerton-transportation-center"` for X098 and X101. Generators (pairs, Surprise, the future `recommend()`) would then treat two IDs with the same site as one activity.
3. **Editorial review of W084, W088 (Fox) and W083, W087, W089 (depot):** either swap one of the two consecutive stops for another distinct Downtown Fullerton stop, or relabel the two stops as one combined stop. That is an EX change to `PACKS`, and the owner must approve it first.
4. Each ID still needs its own address, source and checked date. Both pairs are currently `fallback`/`press` evidence only.

## 5. "Quarantine without breaking old saves": what the data model requires

How the app refers to venues today (read from the blob above):

| Mechanism | What it does | Risk if an ID is removed from `DATA` |
| --- | --- | --- |
| `get(id)` = `id==="OC02" ? RETIRED : DATA.find(…)` | The only ID lookup. **OC02 is already a retired venue**, kept resolvable through the single `RETIRED` object | Any other removed ID returns `undefined` |
| `cleanState()` runs **at every page load** and after a backup import | `known = a => [...new Set(a.filter(id => get(id)))]` filters `state.plan` and every `state.saved[].ids` | **Removed IDs are silently dropped from saved dates and the current plan.** The cleaned state is written to `localStorage['dateCreatorSoCal.v1']` at the next `persist()` (any edit, save or plan change). That is a silent storage migration, which the founder rules forbid |
| `state.favorites`, `state.ratings`, `state.notes`, `state.videos` (keyed by ID) | Not cleaned. The favourites view renders `DATA.filter(x => favorites.includes(x.id))` | A removed or retired ID disappears from the Favourites view, but its data stays in storage. This already happens to OC02 |
| `schedule()`, `exportPoster()`, `planText()`, `builderPanel()` | Call `get(id).duration` / `.name` / `.city` with no guard | Would throw if a dangling ID got past `cleanState` |
| Saved view | `get(id)?.name \|\| id` | Tolerant |
| `pairList` → `combos()` | Pair ID = region + `'P'` + **array index**. `combos()` calls `get(a).name` | Deleting a pair entry renumbers every later pair. Index keys are unstable (T20) |
| `PACKS` routes | Stop arrays of `[id, start, dur]` | A missing ID breaks the route |
| Backup import | Replaces state, then runs `cleanState()` | The same silent drop applies to imported backups |

**Requirements for quarantine (proposal for EX):**
1. **Never remove a quarantined place from the lookup.** Generalise the OC02 pattern: either keep the record in `DATA` with a status field, or move it to a `RETIRED` map (`{id: record}`) that `get()` consults. Prefer an in-record field, e.g. `q: {status: 'closed'|'moved'|'unverified'|'temporarily_closed', note, checked, source}`, so that `get()` stays unchanged.
2. **Filter at the point of use, not in storage.** Exclude quarantined IDs from `filterRows()` defaults, `combos()`/`pairsFor()`/`randomPlan()`/`pickDifferent()`, Home picks and the regional deck, and offer of routes (`loadPack` should warn, not silently substitute). Do **not** delete `pairList` entries, because that renumbers index keys until T20 lands. Hide them at render time instead.
3. **Saved dates, the current plan, favourites, notes and ratings keep the ID** and show the place with a clear badge ("Reported closed · checked ‹date›" / "Moved · see new address"), plus a user action to remove or replace the stop. Never auto-remove.
4. **No change to the storage key `dateCreatorSoCal.v1` or to the state schema.** `cleanState()` keeps working because `get()` still resolves the ID. Add a regression test with a legacy fixture whose saved date holds a quarantined ID (fits T04/T20).
5. Moved venues keep their ID; only `addr`/`city`/`cluster` change, after evidence. A place that turns out to be a *different* business gets a **new** ID. The old ID is never reused.

## 6. Limits and open items

- **No live checks.** No venue link was opened. Every P0 still needs a networked check, and none of this is evidence of closure or of being open.
- The audit's `best_link_kind` classifier has quirks: `tripadvisor.co.uk`, `.com.au` and `.co.nz` and `expedia.co.kr` are classed `official_or_other`, and `orangecountyinsiders.com` is classed `government_agency`. Re-classify during the check; do not rely on the kind alone.
- N50 has no link on file at all.
- The earlier QA work (11 venues) is not in the repo. It must be recovered and reconciled by ID before any merge (T16).
- Field presence at this blob (for reference, not validation): `addr` is non-empty for 113/547 (262 rows carry the key, many of them empty), `src` for 111, `hours` for 89. These differ from the CONTEXT §5 snapshot counts, which were taken at the earlier Signature commit `0bca9a6`.
