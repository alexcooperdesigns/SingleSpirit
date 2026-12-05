# D08: Mexican-snack catalog reconciliation note (S2)

> **NOTE / PROPOSAL, not verification.** Counts come from the app catalog (read offline) and from a **read-only** query of the private Notion snack database, made on 2026-12-05. Nothing was written to Notion. No venue was checked live. This public file holds no Notion links and no personal data: vendor names, regions, cities and the Notion status labels only.

| Item | Value |
| --- | --- |
| Task | D08 (BACKLOG §1, P1, RS): reconcile the Notion snack rows with the in-app snacks by ID, with no duplicates and no unverified venues |
| App read | branch `s2-work` HEAD `2fb7f51`, `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` (the same blob as baseline `0d95f54`). Re-checked at HEAD `fd84081` (app commit `0bd3b0b`, `index.html` blob `803ef8c4b460e564b2cfb1fa3876e1376d6941f6`): `DATA`, `revs`, `pairList`, `PACKS`, `stories`, `IMAGES` keys, `get()` and `cleanState()` are identical, so every count here still holds. |
| Notion read | Database "Mexican Snack Trucks — SoCal", columns Vendor, Region, City, Address, Vendor type, Verification, Source and created time. Read 2026-12-05. Archived/trashed rows were **not** included (that filter needs a plan feature this session did not use) |

## 1. Counts

| | OC | LA | IE | SD | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| App, `cat = "Mexican snacks"` | 12 | 15 | 44 | 18 | **89** |
| Notion rows at read time | 15 | 17 | 53 | 21 | **106** |
| Matched by exact name (same region in every case) | 12 | 15 | 44 | 18 | 89 |
| Notion-only | 3 | 2 | 9 | 3 | 17 |
| App-only | 0 | 0 | 0 | 0 | 0 |

App IDs: `S0`–`S88` with **`S25` absent** (88 IDs), plus `IESN01` (Punto Culichi Snacks, added by the snacks branch `0c0973a`, identical in the base). The count has been 89 in every app commit since the snack catalog was added (checked with `git show <sha>:index.html` for each commit touching `index.html`). `S25` does not appear in any commit (`git log --all -S'"S25"'` is empty).

## 2. The 97 vs 89 gap, explained by creation time

The backlog figure of **97 Notion rows is no longer current: the database now holds 106.** Grouped by Notion creation time (UTC):

| Rows created up to | Running total |
| --- | ---: |
| 2026-12-05 17:xx | **89** (every one of them matches an app entry) |
| 2026-12-05 18:05 and 18:59 (+5, +3) | **97** (the backlog figure) |
| 2026-12-05 20:08 and 20:59 (+3, +2) | 102 |
| 2026-12-05 22:06 (+4) | 106 |

So the gap is not a set of lost or mismatched entries. **All 89 app entries are present in Notion, and the 17 extra Notion rows were added after the app catalog was built.** None of the 17 is in the app or has an app ID.

### The 17 Notion-only rows (not in the app; no IDs assigned)

| Region | Vendor (as named in Notion) | City | Notion type | Notion verification |
| --- | --- | --- | --- | --- |
| IE | Antojos Locos — Moreno Valley mobile trailer | Moreno Valley | Truck | Candidate |
| IE | Dulce Canella — Hesperia | Hesperia | Storefront | Confirmed |
| IE | El Toro Churros — High Desert mobile truck | Victorville / Adelanto | Truck | Needs recheck |
| IE | Fruit Ave — Hook Boulevard | Victorville | Storefront | Confirmed |
| IE | Hesperia Holly Jolly Market — New Life Chapel | Hesperia | Stand | Candidate |
| IE | Market760 Festival of Lights — Adelanto seasonal vendor hotspot | Adelanto | Stand | Candidate |
| IE | Papas & Corn — Riverside rotating stand | Riverside | Stand | Candidate |
| IE | Raspados Jarochito — Waterman Avenue | San Bernardino | Storefront | Confirmed |
| IE | Raspados SinaLokos — Fontana Arrow Boulevard | Fontana | Storefront | Confirmed |
| LA | Memo's Munchies — Boyle Heights street corn lead | Los Angeles | Stand | Needs recheck |
| LA | Rowan & César Chávez — East LA snack-vendor corridor | East Los Angeles | Stand | Needs recheck |
| OC | Cascada Refrescante — Buena Park | Buena Park | Storefront | Confirmed |
| OC | Golden West College Swap Meet — historical elote stall lead | Huntington Beach | Stand | Needs recheck |
| OC | Orange Coast College Swap Meet — elote stall lead | Costa Mesa | Stand | Candidate |
| SD | Hellote — Chula Vista outdoor corn stand lead | Chula Vista | Stand | Needs recheck |
| SD | National City Swap Meet — Churros El Tigre / elote lead | National City | Stand | Confirmed |
| SD | Spring Valley Swap Meet — Churros El Tigre snack stall | Spring Valley | Stand | Confirmed |

Notion's "Confirmed" is the research database's own label. It is not app verification under CONTEXT §5, and none of these rows has been through the D06 ledger. Several are "lead", "corridor" or "seasonal" rows, which look like area entries (R03) or temporary events rather than single venues.

## 3. Status of the 89 that are in the app

- Notion verification: Candidate 49 · Confirmed 27 · Needs recheck 13.
- Notion vendor type vs app `mobile` flag agree for every row: Storefront 34 = `mobile: false` 34. Stand 32 + Truck 19 + Unconfirmed 3 = `mobile: true` 54. One "Unconfirmed" (IESN01) has no `mobile` field.
- **51 of the 89 are in the D06 triage queue:** mobile_unverified 30 · identity_unclear 14 · rating_without_review_link 4 · area_not_venue 3. Only 38 have no flag.
- **The labels disagree:** 7 rows Notion calls "Confirmed" are flagged by the audit: S0, S17, S55 (identity unclear), S10, S53, S73 (rating without review link) and S30 (mobile unverified). Example: S17 Chino Night Market is Confirmed in Notion at "13220 Central Ave", but the audit notes "Address differs from row (13220 Central Ave)" and quotes county listings for "Chino Town Square, 5525 Philadelphia St". D06 must settle these. Neither label counts as verification.
- **Same-address entries in the app (not duplicates, but nested):** S10 Junior Foundation Vendor Market, S33 Churros Don Guicho and S23 Poppin Funnels all give 654 W 4th St, San Bernardino; the audit separately notes that the county lists S10 at 1881 W Baseline St. S8 Food Truck Lane — Tyler Street and S38 Fresco's Mariscos both give 3520 Tyler St, Riverside. A vendor inside a market is a legitimate entry, but generators should not pair a market with a vendor inside it as two distinct activities. The same "site key" proposal as D06 §4 applies.
- **Same brand, different branches (not duplicates):** S16 / S32 909 Tacolandia (Pomona / San Bernardino); S14 / S27 Churros Los Cuates (Jurupa Valley / Santa Ana); S57 Raspados Sinalokos — Rialto (app) vs "Raspados SinaLokos — Fontana Arrow Boulevard" (Notion-only); S86 Churros El Tigre — Las Americas kiosk (app) vs two Notion-only swap-meet stalls under the same brand.

## 4. What data is needed to finish the reconciliation

1. **A stable key in Notion.** Add an "App ID" property and fill in the 89 matched IDs. Today the only join is the exact vendor name, which breaks on any rename. Doing this means writing to Notion, which is an owner/RS action and was not done here.
2. **A field-level diff for the 89 matches:** Address, City, Source/Menu link, Friday hours, Vendor type and Verification in Notion against the app's `addr`, `city`, `src`, `hours`, `mobile` and `social`. This read only compared names and regions.
3. **Archived and deleted Notion rows.** Confirm that none of the 89 has been archived or removed since the catalog was built, and whether anything stood behind the gap at `S25`.
4. **Exact export time of the app catalog,** to fix the cut-off. The creation-time evidence puts it between 17:07Z and 18:05Z on 2026-12-05. Record it in the D08 ledger.
5. **For each of the 17 Notion-only rows:** decide whether it is a venue, an area/corridor lead (R03) or a temporary event (seasonal market). Then put it through the same D06 checks (identity; mobile public location and hours; no private addresses) before it gets an ID.

## 5. Next step

1. Extend the D06 ledger with a `D08` section: one row per app snack ID (89), carrying the Notion verification label as *input*, not as status.
2. Owner/RS: add the "App ID" column in Notion (write access needed) and freeze an export.
3. RS with network: run the D06 checks on the 51 flagged snack IDs first. Mobile vendors need recent public location and hours. Then run the checks on the 17 Notion-only rows.
4. EX: add only rows that pass, under **new** IDs (S89 onward, or a new prefix). Never reuse `S25`. Keep trucks, carts and temporary stalls labelled separately from storefronts (CONTEXT §5). The app count then moves from 89 by deliberate, documented additions only.

## 6. The 89 in-app snack places, by region and ID

Columns: app `mobile` flag (`mobile` / `fixed` / `unset`), and the Notion vendor type and verification label for the row with the same name. The D06 queue column shows the triage priority and reason.

**OC (12)**

| ID | Name | City | App `mobile` | Notion type | Notion verification | D06 queue |
| --- | --- | --- | --- | --- | --- | --- |
| S13 | La Michoacana 100% Tradicional — Euclid | Anaheim | fixed | Storefront | Candidate | — |
| S15 | El Pepino Loco | Santa Ana | mobile | Truck | Needs recheck | — |
| S18 | La Michoacana Sabor Mexico — Fairview | Santa Ana | fixed | Storefront | Candidate | — |
| S27 | Churros Los Cuates — Santa Ana | Santa Ana | mobile | Stand | Candidate | P2 mobile_unverified |
| S30 | Sweet Stuff Truck | Santa Ana | mobile | Truck | Confirmed | P2 mobile_unverified |
| S35 | Veracruz Fresh Fruit | Santa Ana | mobile | Truck | Needs recheck | — |
| S40 | Los Reyes del Elote Asado | Santa Ana | mobile | Truck | Candidate | P2 mobile_unverified |
| S42 | Frutas Regionales Iris | Anaheim | mobile | Truck | Needs recheck | P2 mobile_unverified |
| S50 | Raspados Estilo Guerrero — Warner & Flower | Santa Ana | mobile | Stand | Candidate | P2 mobile_unverified |
| S60 | La Michoacana Ice Cream at Kings — Orangewood | Anaheim | fixed | Storefront | Candidate | P1 identity_unclear |
| S76 | Friday Night Munchies — Santa Ana | Santa Ana | mobile | Stand | Confirmed | — |
| S77 | 17th Night Market — Santa Ana Mini Mall | Santa Ana | mobile | Stand | Candidate | P2 mobile_unverified |

**LA (15)**

| ID | Name | City | App `mobile` | Notion type | Notion verification | D06 queue |
| --- | --- | --- | --- | --- | --- | --- |
| S16 | 909 Tacolandia — Pomona | Pomona | mobile | Stand | Candidate | P2 mobile_unverified |
| S20 | La Michoacana Snack Bar | Los Angeles | fixed | Storefront | Confirmed | — |
| S28 | El Rinconcito de los Raspados Naturales | San Fernando | fixed | Storefront | Candidate | — |
| S39 | Corn Man | Lincoln Heights | mobile | Stand | Candidate | — |
| S53 | Antojitos Martin — Florence Avenue | Inglewood | fixed | Storefront | Confirmed | P2 rating_without_review_link |
| S61 | Imperial Night Market | Downtown Los Angeles | mobile | Stand | Candidate | — |
| S62 | Elotes Los Santaneros — Hollywood roaming carts | Los Angeles | mobile | Stand | Needs recheck | P2 mobile_unverified |
| S64 | Ave 26 Family Night Market — Pico Rivera | Pico Rivera | mobile | Stand | Candidate | — |
| S65 | Raspados El Chilango | Los Angeles | mobile | Stand | Candidate | P2 mobile_unverified |
| S67 | La Chinantla — Sunset & Western | Hollywood, Los Angeles | mobile | Truck | Needs recheck | P2 mobile_unverified |
| S70 | Monchis / La Botana Night Market — South LA | Los Angeles | mobile | Stand | Candidate | P1 identity_unclear |
| S71 | La Chancla Night Market | Los Angeles | mobile | Stand | Confirmed | — |
| S80 | Elotes y Raspados Yuli — Los Angeles | Los Angeles | mobile | Truck | Needs recheck | P2 mobile_unverified |
| S81 | Algo Dulce — San Fernando Valley mobile dessert truck | Van Nuys / San Fernando Valley | mobile | Truck | Candidate | P2 mobile_unverified |
| S84 | Raspados y Bionicos El Machin — Whittier Boulevard | East Los Angeles | mobile | Truck | Needs recheck | P1 identity_unclear |

**IE (44)**

| ID | Name | City | App `mobile` | Notion type | Notion verification | D06 queue |
| --- | --- | --- | --- | --- | --- | --- |
| IESN01 | Punto Culichi Snacks | Bloomington | unset | Unconfirmed | Candidate | P2 mobile_unverified |
| S0 | Erikas Kreation Bionicos | Hesperia | fixed | Storefront | Confirmed | P1 identity_unclear |
| S4 | Rico Tejuino El Primo | Bloomington | fixed | Storefront | Candidate | — |
| S5 | La Michoacana All Natural Fruit — Hook Boulevard | Victorville | fixed | Storefront | Candidate | P1 identity_unclear |
| S6 | La Michoacana USA — Cherry Avenue | Fontana | fixed | Storefront | Confirmed | — |
| S7 | Cantaritos El Chivo | Riverside | mobile | Truck | Candidate | P2 mobile_unverified |
| S8 | Food Truck Lane — Tyler Street | Riverside | mobile | Stand | Candidate | P2 mobile_unverified |
| S9 | La Michoacana Premium — Ontario | Ontario | fixed | Storefront | Candidate | — |
| S10 | Junior Foundation Vendor Market | San Bernardino | mobile | Stand | Confirmed | P2 rating_without_review_link |
| S11 | Funnel Cake Friday's | San Bernardino | mobile | Stand | Candidate | P2 mobile_unverified |
| S14 | Churros Los Cuates — Friday pop-up | Jurupa Valley | mobile | Stand | Candidate | P2 mobile_unverified |
| S17 | Chino Night Market | Chino | mobile | Stand | Confirmed | P1 identity_unclear |
| S19 | The Churro Truck | Moreno Valley | mobile | Truck | Candidate | P2 mobile_unverified |
| S21 | Churros y Atoleria Santa Ana | Ontario | mobile | Stand | Candidate | P2 mobile_unverified |
| S23 | Poppin Funnels | San Bernardino | mobile | Stand | Candidate | P2 mobile_unverified |
| S24 | La Palmita — Maclin market | Indio | mobile | Stand | Candidate | P1 identity_unclear |
| S26 | Hub City Night Market | Colton | mobile | Stand | Candidate | P2 mobile_unverified |
| S31 | McKinley fruit-cart area | Corona | mobile | Stand | Needs recheck | P3 area_not_venue |
| S32 | 909 Tacolandia — San Bernardino | San Bernardino | mobile | Stand | Confirmed | — |
| S33 | Churros Don Guicho | San Bernardino | mobile | Stand | Candidate | P1 identity_unclear |
| S34 | Tacos La Madrina | Hesperia | mobile | Truck | Confirmed | — |
| S37 | East LA Tacos | Hesperia | mobile | Truck | Candidate | P2 mobile_unverified |
| S38 | Fresco’s Mariscos | Riverside | mobile | Truck | Candidate | P2 mobile_unverified |
| S43 | Mead Valley Outdoor Marketplace | Perris | mobile | Stand | Candidate | — |
| S44 | Collett / Promenade fruit-cart corridor | Corona / Riverside | mobile | Stand | Needs recheck | P3 area_not_venue |
| S45 | Chavos Snack Shack | Hesperia | fixed | Storefront | Candidate | P1 identity_unclear |
| S48 | La Michoacana Drive Thru — San Bernardino | San Bernardino | fixed | Storefront | Confirmed | — |
| S49 | Titis Drips — Victorville | Victorville | mobile | Unconfirmed | Candidate | P1 identity_unclear |
| S51 | La Michoacana Monarca — Bear Valley | Victorville | fixed | Storefront | Candidate | P1 identity_unclear |
| S52 | Frosty Sipz | Corona | mobile | Truck | Candidate | P2 mobile_unverified |
| S54 | Hesperia Community Farmers Market | Hesperia | mobile | Stand | Candidate | — |
| S55 | El Kiosko 1 — Hesperia | Hesperia | fixed | Storefront | Confirmed | P1 identity_unclear |
| S57 | Raspados Sinalokos — Rialto | Rialto | fixed | Storefront | Candidate | — |
| S58 | La Michoacana Monarca — Palmdale Road | Victorville | fixed | Storefront | Needs recheck | — |
| S63 | Botanas El Calentano | Hesperia | fixed | Storefront | Candidate | P2 rating_without_review_link |
| S66 | Paleteria La Piña Loca — Hesperia | Hesperia | fixed | Storefront | Confirmed | — |
| S69 | Tropicana Ice Cream — Arlington Avenue | Riverside | fixed | Storefront | Confirmed | — |
| S73 | Fries Galore — Apple Valley Inn | Apple Valley | fixed | Storefront | Confirmed | P2 rating_without_review_link |
| S74 | Raspados La Pasadita — Rialto | Rialto | fixed | Storefront | Confirmed | — |
| S75 | Elotes Moys — Victorville | Victorville | fixed | Storefront | Confirmed | — |
| S78 | La Piña Loca — Victorville Bear Valley Road | Victorville | fixed | Storefront | Candidate | — |
| S79 | La Michoacana of the High Desert — Main Street Suite 100 | Hesperia | fixed | Storefront | Confirmed | — |
| S85 | The Donut House — Adelanto | Adelanto | fixed | Storefront | Confirmed | — |
| S87 | Old Town Victorville Friday Night Market | Victorville | mobile | Stand | Needs recheck | P1 identity_unclear |

**SD (18)**

| ID | Name | City | App `mobile` | Notion type | Notion verification | D06 queue |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | Famigos Ice Cream | Chula Vista / San Diego | mobile | Truck | Candidate | P2 mobile_unverified |
| S2 | Qué Sazón Deli — Old Town | San Diego | fixed | Storefront | Confirmed | — |
| S3 | Esquites y Elotes — Linda Vista Farmers Market | San Diego | mobile | Stand | Candidate | P2 mobile_unverified |
| S12 | Fruitilocos | Chula Vista | fixed | Storefront | Candidate | — |
| S22 | Fruteria Disfrutalas | San Diego | fixed | Storefront | Candidate | — |
| S29 | Churro Addict | San Diego | mobile | Truck | Candidate | P2 mobile_unverified |
| S36 | La Michoacana Fruteria — mobile | Chula Vista | mobile | Truck | Candidate | P1 identity_unclear |
| S41 | Raspatos SoCal Frozen MX | San Diego | mobile | Truck | Candidate | P2 mobile_unverified |
| S46 | Elote — Old Town Urban Market | San Diego | mobile | Stand | Candidate | — |
| S47 | Samson & Ocean View — late-night elote lead | San Diego | mobile | Unconfirmed | Needs recheck | P3 area_not_venue |
| S56 | 41st & Thorn — Families Market elote stand lead | San Diego / City Heights | mobile | Unconfirmed | Candidate | P2 mobile_unverified |
| S59 | Frutería Don Chamango #1 | San Diego | fixed | Storefront | Confirmed | — |
| S68 | Elote — Escondido | Escondido | fixed | Storefront | Confirmed | — |
| S72 | Elote Locos — San Diego roaming stand | San Diego | mobile | Stand | Needs recheck | P2 mobile_unverified |
| S82 | Mucha Fruta Taqueria y Fruteria — University Avenue | San Diego | fixed | Storefront | Confirmed | — |
| S83 | Teresita’s Fruiteria — Palm Avenue | San Diego | fixed | Storefront | Confirmed | — |
| S86 | Churros El Tigre — Las Americas kiosk | San Ysidro | mobile | Stand | Confirmed | — |
| S88 | Coty’s Deli — Imperial Avenue | San Diego | fixed | Storefront | Confirmed | — |
