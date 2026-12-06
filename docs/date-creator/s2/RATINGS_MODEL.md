# Ratings model: raw → accepted → app (S2 · R01 / R02 / R03)

> **PROPOSAL. No rating has been re-read or accepted.** The counts below describe data already in the repository: the app's `revs` snapshots and the 2026-12-05 audit (`raw_search_snapshot_unverified`). The sandbox cannot open review sites, so nothing here verifies any figure. `index.html` is not changed.

Read at: branch `s2-work` HEAD `2fb7f51`, `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3`. The catalog was read offline at runtime. Re-checked at HEAD `fd84081` (app commit `0bd3b0b`, `index.html` blob `803ef8c4b460e564b2cfb1fa3876e1376d6941f6`): `DATA`, `revs`, `pairList`, `PACKS`, `stories`, `IMAGES` keys, `get()` and `cleanState()` are identical, so every count here still holds.
Schema: [`ratings_accepted.schema.json`](ratings_accepted.schema.json) (JSON Schema 2020-12; checked against sample records: it accepts a valid platform, hygiene and area record, and rejects a mirror figure without a "via" site, a derived service score, a displayable record without a terms check, a hygiene record without an inspection record, and a personal name as verifier).

## 1. Owner rules this model encodes

| Source | Rule | Where it lives in the model |
| --- | --- | --- |
| OD-3 | Show review ratings **and** service ratings. Each shows score, count, source name, the date it was read, and a link | `overall`, `review_count`, `platform`, `date_read`, `source_url` |
| OD-3, CONTEXT §5 | A service rating only where the source gives a **dedicated** service score. Never derived from overall stars. "Best service" excludes places without one | `service.dedicated_on_source: true` (schema `const`) |
| OD-4 | Mirror/aggregator figures are allowed, labelled "via ‹site›", naming the original platform where known | `read_from_kind: mirror` requires `via_site` |
| OD-4, K2 | Hygiene **only from official county (or city) inspection records**, with inspection date and agency | `observation_type: hygiene_inspection` requires `hygiene.{agency, jurisdiction, inspection_date, record_url}` and `read_from_kind: official_agency` |
| OD-4 | Food quality only from sources that score it separately | `food_quality.dedicated_on_source: true` |
| OD-5 | The 35 area entries get district-level proof, labelled as area-level | `scope: area`, `area_label`, `observation_type: area_proof` |
| Guard-rail | Raw audit strings are never imported as numbers. No "live reviews" claim: every figure is a dated snapshot | Three separate layers (§2). `display_eligible` is computed |
| K1 | A mirror site's terms may forbid republishing its figures | `terms_check.status` per source site. Only `allows_display_with_attribution` is shown |
| K3 | The audit used search snippets only | Every accepted value is re-read at `source_url` |

## 2. The three layers

```
Layer 1  RAW EVIDENCE    venue_social_proof.json (547 rows) + existing index.html revs (116)
         (read-only)     strings like "~4.5-4.6/5 (OpenTable)", "several thousand"; never parsed into the app
            │  human / networked agent re-reads the page, confirms branch identity
            ▼
Layer 2  ACCEPTED        one JSON record per source read (ratings_accepted.schema.json)
         OBSERVATIONS    platform, via_site, overall+scale, count, service, food, hygiene,
                         source_url, date_read, date_checked, verifier, confidence, terms_check
            │  import script: only display_eligible records, newest per venue+type
            ▼
Layer 3  APP FIELD       compact per-ID data embedded in index.html (EX owns the edit)
```

- **Layer 1 stays as it is.** Corrections go into layer 2 records, which point back with `raw_evidence_ref`.
- **Layer 2 is append-only.** A re-read creates a new record with `supersedes`. `stale_after` defaults to `date_read` + 90 days (PRD proposal).
- **Layer 3 is generated.** One record per venue per type: the newest eligible one.

### Proposed layer-3 shape (for EX, R01)
The app's `score()`, `filterRows()` and "Best service" logic read `revs[id][0]`, `[1]` and `[4]`. To avoid changing them, keep the 6-slot `revs` tuple and add a parallel map:

```
revs[id]  = [overall, count, sourceLabel, link, service|null, dateLabel]   // unchanged positions
rmeta[id] = { p: "OpenTable", via: null | "MapQuest", scale: 5, read: "2026-12-10",
              food: null | 4.6, scope: "venue" | "area",
              hyg: null | { agency, jur, date: "2026-11-01", fmt: "letter_grade", grade: "A", score: null, url } }
```

Display rules: "★ 4.8 overall · 3,916 reviews · 4.8 service — OpenTable · read 10 Dec 2026". Add "via MapQuest" when `via` is set. Hygiene is shown on its own line with agency and inspection date, never merged into stars. Area proof reads "Area · ‹source›", never as a venue rating. These are proposed labels; final copy is for EX/T16.

## 3. How the app's existing rating data fits

`revs` in the current blob: 116 venues. The tuple is `[overall, count, sourceLabel, link, service, checkedLabel]`, rendered by `review(x)` as "★ x overall · n reviews · s service — ‹label› · ‹checkedLabel›, 2026".

| Model field | Present today | Notes |
| --- | ---: | --- |
| overall score | 116 / 116 | Range 2.8–5.0 |
| scale | 0 stored | Implicitly /5 |
| review count | 116 / 116 | One entry is labelled "Tripadvisor · approximate count" |
| source name (label) | 116 / 116 | Free text. The platform and the mirror are mixed in one label |
| source link | 116 / 116 | |
| dedicated service score | **38 / 116** | All 38 are OpenTable. Every OpenTable entry has one |
| food quality score | 0 | |
| hygiene | 0 | |
| date read | 116, as a label without the year | "Dec 5" (68), "Dec 4–5" (24), "Nov 27" (24). The year is hard-coded as ", 2026" in `review()`. Layer 3 should store an ISO date |
| via / mirror as a field | 0 | 7 labels say "via" in free text ("Google via Wanderlog" 5, "Google via ThriftNearby" 2) |
| verifier, confidence, terms check | 0 | |

By region: OC 28 · LA 23 · IE 27 · SD 38. By category: Restaurants 48, Mexican snacks 24, Vibes 14, Third spaces 11, Views 5, Museums 4, Culture 4, Parks 3, Beaches 2, Art 1.

**Mapping the 116 to the model** (each needs a re-read before it becomes a layer-2 record; these are existing app data, not verified):

| Group | Count | Label → host as stored | Model treatment |
| --- | ---: | --- | --- |
| Original platform, with service | 38 | OpenTable → opentable.com | `read_from_kind: original_platform`. Re-read overall, count, service, and food if OpenTable shows it separately (the audit notes OpenTable sub-scores, e.g. OC01 "value scored lowest (4.1)") |
| Original platform | 12 | Tripadvisor → tripadvisor.com (10), tripadvisor.co.uk (1), "approximate count" (1) | `original_platform`. Re-read the count exactly |
| Mirror, original platform named | 6 | "Google via Wanderlog" → wanderlog.com (4); "Google via ThriftNearby" → thriftnearby.com (2) | `mirror`, `platform: Google`, `via_site`. Needs a K1 check |
| Mirror, original platform **not** named | 30 | "Wanderlog · first listed score" → wanderlog.com | `mirror`, but the platform is unknown, so **not display-eligible** until the original platform is identified on re-read |
| Label/link mismatch | 1 | X155 Stella Jean's Ice Cream: label "Google via Wanderlog", link tripadvisor.com. X155 is also in the D06 queue as identity unclear (multiple branches) | Re-read. Fix the label or drop it |
| Aggregator with its own score: classification needed | 29 | Restaurantji → restaurantji.com (26), ThriftGold → thriftgold.com (2), "Birdeye aggregate" → reviews.birdeye.com (1) | The audit's classifier calls Restaurantji and Birdeye `review_platform`. Decide per site whether it is an original platform or a mirror, and run K1 |
| **Total** | **116** | | |

Overlap with the audit: 113 of the 116 are `evidence_level_strict = review`. The other 3 are `review_unlinked`: thrift stores X136, X146 and X152, whose in-app figures come from ThriftNearby/ThriftGold. 14 of the 116 are in the D06 triage queue: LA32, N2, N4, S38, S50, S55, S60, S80, X136, X140, X146, X152, X155 and YX126. Their ratings stay unchanged until D06 settles the venue's identity and status. YX126 (OpenTable 4.9, service 4.9) and LA32 are P0 possible closures. None of the 35 area entries has an in-app rating.

## 4. Display eligibility (computed, layer 2 → 3)

A record is `display_eligible` only if **all** of these hold (most are enforced in the schema):
1. `identity_match.matches_app_entry = "yes"` (right name, branch and address).
2. `confidence` is `high` or `medium`.
3. `terms_check.status = allows_display_with_attribution` for the site actually read (K1).
4. A platform rating names a real `platform`. A mirror record also has `via_site`.
5. A service or food score is a dedicated sub-score on the source.
6. Hygiene comes only from an official agency record, with `inspection_date`.
7. Scope `area` is never rendered as a venue rating.
8. The record is not past `stale_after`; if it is, it is flagged for re-read and shown with its date.
9. The venue is not quarantined by D06. If it is, the rating is hidden along with the venue in recommendation surfaces.

Ranking note for EX: `score()` uses a Bayesian prior of `(r·n + 400) / (100 + n)`, which assumes a /5 scale. Normalise any other scale before ranking, or exclude it.

## 5. Which audit rows can become accepted observations after a re-read

Audit totals (547 rows), by `evidence_level_strict` × `best_link_kind`:

| evidence_level_strict | Rows | best_link_kind breakdown | Path to layer 2 |
| --- | ---: | --- | --- |
| review | 366 | **aggregator_mirror 213** · review_platform 119 · official_or_other 19 · press 9 · delivery_listing 5 · social 1 | Candidates. The 119 review_platform rows are the cleanest. The 213 mirror rows are allowed under OD-4 only with "via ‹site›", the original platform named, and K1 cleared. The 34 others have a rating in the text but a non-review best link: find the review page first |
| review_unlinked | 25 | official_or_other 17 · delivery_listing 5 · press 1 · government_agency 1 · maps_search 1 | Not candidates as they stand. A review page must be found first |
| press | 66 | press 43 · official_or_other 23 | Not ratings. They can support identity/status in D06 |
| fallback | 88 | official_or_other 40 · aggregator_mirror 15 · press 9 · government_agency 8 · social 7 · review_platform 6 · delivery_listing 3 | Not ratings. The 6 review_platform-linked rows are worth one look for a score |
| none | 2 | — | — |

**Flag: 213 of the 366 strict reviews (58%) are mirror links.** By host (these 213 only): MapQuest variants 124 (startpage.mapquest.com 108, mapquest.com 12, phoenix.aws.mapquest.com 4), Wanderlog variants 62, airial.travel 11, atly.com 10, frankiapp.com 4, spinach.guide 1, maps.roadtrippers.com 1. (A further 15 mirror links sit on `fallback` rows: 228 mirror best links in all.) By category: Vibes 30, Parks 29, Third spaces 28, Restaurants 25, Views 25, Mexican snacks 22, Culture 17, Art 14, Museums 14, Beaches 9.

How ready the 366 rating strings are for a re-read (a text parse of the audit's `rating` / `review_count`; a guide to effort only, never imported):

| Shape of the raw string | Rows |
| --- | ---: |
| One score `x.x/5` and a plain count | 71 |
| One score, count missing or unclear | 55 |
| A range, an approximation (`~`) or several platforms in one string | 143 |
| Other free text | 38 |
| No rating text (the rating came from elsewhere) | 37 |
| Rating only from the in-app snapshot | 22 |

Union of possible rating candidates: 366 strict-review venues plus the 3 in-app-only thrift stores = **369 venues** (113 overlap with `revs`).

**Service and food evidence on file:** apart from the 38 OpenTable service scores already in `revs`, the audit holds **no dedicated service scores**. Ten rows mention service only in review text ("efficient service", "rude service"), and that is not a score. Two rows mention food only in text (IE44, YIE10). 54 venues have an OpenTable link somewhere in the audit (38 of them already have a service score in the app), so OpenTable is the cheapest route to more dedicated service and food sub-scores.

**Hygiene evidence on file: none.** The only county-agency links in the audit (`ehs.sbcounty.gov`, rows S10 and S17) are event/vendor listings, not inspection results. Hygiene needs a new pass against each jurisdiction's official inspection records. The four regions span several county health agencies, and some cities run their own health departments, so confirm the issuing agency for each venue address. Store each agency's own result format (letter grade, numeric score, placard or pass/fail) and never convert between systems. Mobile vendors may be inspected under a different permit type, so record exactly what the agency shows.

**Area entries (R03), 35 rows:** strict levels fallback 18, review 10, press 7; best links aggregator_mirror 13, official_or_other 7, press 5, review_platform 4, government_agency 3, social 3. The 10 "review" rows must not appear as venue ratings. Re-collect them as `area_proof` (city/BID/visitor bureau preferred), labelled as covering the area.

## 6. Re-read order (proposal)

1. **The 38 OpenTable venues in `revs`** (they already show service): re-read overall, count, service and any separate food score. Fastest R01 win, and no mirror risk.
2. **The 119 review_platform strict rows** not already covered.
3. **Venues with a P0/P1 D06 flag:** settle status and identity *before* any rating work.
4. **Mirror rows (the 213 strict, plus the 37 `revs` entries read through Wanderlog/ThriftNearby, including X155)**, only after the per-site K1 check (§7).
5. **Hygiene:** a separate pass by jurisdiction, starting with Restaurants (102 places) and Mexican snacks (89 places).
6. **Area proof** for the 35 area entries (R03).

Batches follow CONTEXT §5 (at most 100 per batch). Record each read as a layer-2 record. Never overwrite the raw audit.

## 7. Risk K1: a per-source terms check

K1 (QA_PLAN): showing figures read through mirror/aggregator sites may conflict with the terms of those sites or of the original platforms. Mitigation: label "via ‹site›" with date and link; check each source's terms during R02; drop a source whose terms forbid republishing.

| Source site (as read) | Where it appears | `terms_check` before display |
| --- | --- | --- |
| startpage.mapquest.com / mapquest.com / phoenix.aws.mapquest.com | 128 audit best links (124 on strict reviews) | not_checked |
| wanderlog.com (and app./extensionembed. subdomains) | 66 audit best links (62 on strict reviews); 34 in-app | not_checked |
| atly.com, airial.travel, frankiapp.com, maps.roadtrippers.com, spinach.guide | 34 audit best links (27 on strict reviews) | not_checked |
| restaurantji.com | 26 in-app; 18 audit best links | not_checked (also decide: platform or mirror) |
| thriftnearby.com, thriftgold.com, reviews.birdeye.com | 5 in-app; Birdeye 15 audit best links | not_checked |
| Original platforms (OpenTable, Tripadvisor, Yelp, Google) | 50 in-app direct; 119 audit | Also check, because a platform's own terms can restrict republishing its scores. `link_only` is a valid outcome |

Record the outcome once per site: `status`, `checked_date`, `terms_url`, and notes. Apply it to every record read from that site. Until a site is cleared, its records stay `display_eligible: false`. The existing `revs` display is not changed by this proposal; whether to keep showing un-rechecked snapshots meanwhile is an owner/QA decision.
