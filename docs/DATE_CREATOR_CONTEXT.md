# Date Creator — project context and continuity
Snapshot: 2026-12-05 | Product: SoCal | Royal Romance Signature Edition
This file captures product decisions, current implementation evidence, constraints and next actions, not private user memories or hidden reasoning. Recheck HEAD and the published build before using any snapshot as current.

## 1. Purpose and audience
Date Creator is a date discovery and itinerary-planning companion for couples, not a matchmaking app. Help people overcome planning friction and decision overload, discover nearby experiences, spend meaningful time together, and explore new places. Design for neurodivergent and dyslexic users without restricting the audience; short, clear language, progressive disclosure and easy exits matter. The launch market is Southern California; longer-term vision is repeatable regional editions with a shared platform, collaborative planning, memories, optional gamification and social discovery. Accessible luxury means free and inexpensive outings should feel just as special as upscale experiences. Market fit and revenue are not yet validated.

## 2. Approved design direction
- Option 1, Royal Romance: ornate crowned heart with couple, landscape, winding road and a star; elegant script Date Creator wordmark. Do not revert to generic star/heart icons or the old celestial scrapbook visual direction.
- Palette: burgundy #6B0D24, champagne #D8B781, ivory #F8F3E8, blush #E7C2C7, charcoal #2B2B2B. Great Vibes decorative wordmark, Cormorant Garamond display headings, system sans-serif for functional UI; extra-readable plain-font alternative.
- Premium mobile-first hierarchy, real venue imagery, intentional artwork, gold accents and restrained transitions. User clarified WebGL-like depth, not Web3 or blockchain. Current implementation uses lightweight layered CSS/SVG, no WebGL dependency. Add actual WebGL only if justified by measured value and performance; no unrequested wallet/crypto.
- Keep touch targets at least 44px where practical, visible focus, reduced motion, explicit text labels, non-drag alternatives, no autoplay. Never represent decorative/AI imagery as a real venue photo.
- Tagline/copy may be refined; no assumption of trademark clearance or certified accessibility.

## 3. Source of truth and release snapshot
Repository: alexcooperdesigns/SingleSpirit; application branch: date-creator. Default main is not the app branch (README only when inspected). Do not overwrite unrelated game projects.
- Signature implementation commit: 0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d. Entry: index.html. Blob: 94799e5979cad01b8ec521e0b03c0ba605e86c4c.
- Published link at snapshot: https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d/index.html
- Artwork: brand-crest.svg (reference-derived raster within SVG wrapper), inline embedded raster crest in header, hero and favicon. Native app-icon suite and standalone production assets still need review.
- Historical R2 preview: date-creator-royal-r2.html. Initial Royal Romance implementation 0682258fd0094773823602326cd88486e16fe739; Coast rollback 9a2abdb1dc4ccc8c4d20fc47c68e81e130c1827a. Do not describe these as the latest release.
- Hosted HTML has no backend. The private editorial workspace links to an immutable commit. Changing docs alone does not update the executable; publish the new pinned link and embed after release QA. Do not replace a working pinned release with a docs-only commit.
- Browser state: localStorage key dateCreatorSoCal.v1. Saved data is origin/browser-specific, not synced across devices. Preserve key, schema and stable IDs. Export backup before migration; do not expose private schedules or API credentials in public repo.

## 4. Existing behavior and scope
Home / Explore / Build / Dates / Saved tabs; trends and beach reachable via Home. Home search, illustrated categories, regional suggestions, service/review filters, pair-it, surprise me, regional shuffle and undo; location details with map/review links and source where available. Build up to eight stops, reorder with controls and drag/drop, edit start time/duration/gaps, name/save/edit/remove, share/copy/SMS, Apple Maps ordered route links. Favorites, personal ratings, notes, memories, JSON backup/import, poster export and optional music. Keep these paths intact; no forced redesign that hides existing functions. Confirm actual operating hours and route feasibility rather than treat sample gaps as ETA. Dispensary directory, if retained, is informational and age-separated; exclude from general random date construction.

| Region | Places | Two-stop pairs |
| --- | ---: | ---: |
| Orange County | 219 | 153 |
| Los Angeles | 86 | 94 |
| Inland Empire | 107 | 114 |
| San Diego | 135 | 164 |
| Total | 547 | 525 |

118 longer itineraries documented (18 weekend routes + 100 OC walks); 19 editorial social ideas. Different stops must be meaningful distinct activities, not two redundant food stops. Prefer nearby clusters; longer travel requires explicit choice. IE is a region, not one county. 208-entry legacy Notion catalogs and original 52-card gallery are preserved historical research, not synchronized with the expanded live snapshot.

## 5. Data quality and media rules
Never fabricate ratings, service scores, URLs, hours, photos, menus, TikTok posts or verification. Separate overall rating, dedicated service rating, personal rating, count, source and checked date. Best service excludes places without a dedicated service rating; do not infer from general stars. Use actual venue identity/branch/city and reliable current source; independent directories/social posts are leads, not final proof. Distinguish review link search fallback from direct source.
- Snapshot audit, executed on Signature index.html: 547 unique IDs, 0 missing name/city/description, 0 duplicate/unresolved pair endpoints, 434 missing addr, 435 missing both src and website, 431 missing review snapshots, 104 missing photo entries. Counts are field presence only; photos and sources may be invalid, stale or misidentified.
- Prior separate QA work reported 11 venues officially checked and lower missing address/source counts (423/424). Not yet reconciled into this Signature snapshot. Do not claim these were merged or count all other venues as verified. Recover the venue patch/evidence, match by stable ID and identity, review the diff, and merge only verified changes.
- Validate all 547 in batches of 100 (100/100/100/100/100/47). Record stable ID, name, exact address/branch, current operator/open status, hours (day/time), category, price evidence or unknown, source URL and checked date, review count/rating/service score provenance, photo relevance/source/rights, real TikTok URL or unavailable, location confidence and notes. Keep a per-ID ledger with status pending/verified/needs review/closed; do not replace unknown with guesses. Counts do not equal validation.
- Mexican snack/antojito research: keep trucks/carts/temporary stalls separate from permanent shops; dedicated storefront snack cafes may be discoverable separately. Confirm actual mobile status, where and when operating, menu and recent evidence. Prefer true food/venue photos, not unrelated people. Late-night mode must check closing/arrival and fallback; snack adventure pairs different experience types.
- Social trends: 19 curated ideas, separate from verified venues. Authorized API/feed and twice-weekly review pipeline are future work, not live automation in the app. No invented TikTok endorsement; use search fallback clearly labeled. Preserve data licensing and attribution.

## 6. QA evidence and open gates
Current readback: JavaScript syntax compiled; static/mocked audit confirms counts, nav tabs and field gaps above. Earlier initial Royal Romance mock tests rendered seven views, generated different two-stop routes, saved and opened details. Signature release notes report seven-view mock and 13 assertion pass, including search, categories, service ranking, state restore, timing, route references and extra-readable mode. Mock tests are not real Safari/Android/desktop browser QA, visual/performance measurements, accessibility certification or live venue verification.
- P0: reconcile the separate venue QA work and fix missing-information states; validate in batches of 100. Recheck all data integrity and preserve source IDs.
- P0: real iPhone Safari, Android and desktop plus Notion embed/CDN checks; narrow/landscape layouts, font fallback, overflow, safe areas, nav, search/filter, pair, shuffle/undo, edit/reorder, save/reload, share/poster, maps, external images, storage and backup. Record evidence and exact commit, no claim without testing.
- P1: production artwork/icon variants, reduce visual clutter, improve exact-venue photos and graceful no-photo states; profile motion/frame rate and layout stability. Page title still reads Royal Romance R2 in Signature source, a low-risk polish issue to fix in a future app edit.
- P1: practical date constraints (actual hours, realistic transfer, parking, cost range, schedule, lock one stop, accessible alternatives), verified TikTok links and authorized trend data.
- P1: secure accounts/couples mode, collaborative saved dates and voting, consent and private memories, cross-device sync/export/delete; no keys or private details in public HTML.
- P2: repeatable regional platform, pilot user research, optional gamification/social features and monetization. Proposed free core + optional paid planning/collaboration, clearly disclosed affiliate or partner offers later; validate retention, willingness to pay and source/provider economics before business commitments. Do not degrade recommendation trust for paid placement.

## 7. Working method and definition of done
Read AGENTS.md and current index.html plus latest private project release/QA notes. Treat user-approved decisions as binding; proposals remain proposals. Identify concurrent edits, compare latest branch and pinned deploy, avoid stale full-file replacement. Keep app and docs commits separate. Preserve unrelated research, no force pushes. Run syntax, field/pair integrity, interaction regressions and actual device QA where available. Keep evidence, note blockers and exact SHA. Update the pinned app link and embed together only for a verified app release; document rollback. Update this context snapshot/QA log after significant work. If context runs low, write a cold-start handoff with current branch, exact app commit, completed changes, incomplete gates, source evidence and next task.