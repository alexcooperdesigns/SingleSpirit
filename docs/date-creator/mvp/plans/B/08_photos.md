# 08 — Photography research and photo policy (Plan B)

Research date: 2026-12-05.

**How URLs were verified:** every URL below appeared as a live result in a web search on
2026-12-05. Direct page loading (fetch/curl) was blocked in this environment, so I have
**not** viewed the images. Titles, photographers and licences come from the search-result
text of each page. Before shipping, each image needs (a) a visual check, (b) a re-check of the
licence on the page, and (c) a recorded download date.

---

## 1. Licence terms (summary, not legal advice)

| Source | Commercial use | Attribution | Key prohibitions | Hotlinking / API | Citations |
|---|---|---|---|---|---|
| **Unsplash** (Unsplash License) | Yes, free | Not required, appreciated | Compiling Unsplash photos to replicate a similar or competing service (e.g. mass scraping and republishing). Unsplash+ images are a separate paid licence; avoid them. | **API use** (not planned): must hotlink the returned `urls` (keep `ixid`), call the `download_location` endpoint when a photo is "used", attribute photographer + Unsplash with links, and keep the access key confidential, which for client-side apps means a proxy. This conflicts with our no-secrets/no-backend constraint, so **do not use the API at runtime**. | https://unsplash.com/license · https://help.unsplash.com/en/articles/2612331-why-can-t-i-compile-photos-from-unsplash-to-replicate-a-similar-or-competing-service · https://help.unsplash.com/api-guidelines/more-on-each-guideline/guideline-hotlinking-images · https://help.unsplash.com/api-guidelines/guideline-triggering-a-download · https://help.unsplash.com/api-guidelines/more-on-each-guideline/guideline-attribution |
| **Pexels** (Pexels License) | Yes, free | Not required per Pexels help/terms, appreciated (I could not read the licence page directly; verify) | Selling unaltered copies (prints, merch). Redistributing on stock/wallpaper sites. Implying endorsement by people/brands shown. Using in trademarks. Portraying identifiable people offensively; political use of identifiable people. | **API** (not planned): needs an API key. Credit photographers when possible ("Photo by X on Pexels" with link) and show a prominent Pexels link. Default limits are 200 req/hour and 20,000/month. | https://www.pexels.com/license/ (localized copy surfaced: https://www.pexels.com/el-GR/license/) · https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos · https://help.pexels.com/hc/en-us/articles/360042790573-Can-I-sell-photos-or-videos-from-Pexels · https://pexels.com/terms-of-service · https://help.pexels.com/hc/en-us/articles/900005852323 |
| **Pixabay** (Content License) | Yes | Not required | Standalone sale/distribution of unmodified content. Content with recognisable trademarks/logos cannot be used commercially for goods/services or merch. No implied endorsement by depicted people/brands. Pixabay disclaims that any model/property releases were obtained. | **API** (not planned): show users where images come from; **permanent hotlinking is not allowed**, so download to your own server. No systematic mass downloads. | https://pixabay.com/en/service/license/ · https://pixabay.com/service/terms/ · https://pixabay.com/api/docs/ |
| **Wikimedia Commons** | Depends on each file's licence (PD, CC0, CC BY, CC BY-SA, GFDL) | **Required** for CC BY / CC BY-SA: author, licence (with link), and source/title. Some authors request a specific credit line. | Share-alike files: adaptations must stay under the same licence. Keep edits to resize/crop and record them. Personality/trademark rights are separate from copyright. | Hotlinking from `upload.wikimedia.org` is possible but discouraged. Licence terms still apply. File changes or deletion affect your site. | https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia · https://commons.wikimedia.org/wiki/Commons:Simple_media_reuse_guide · https://c.enwp.org/wiki/Commons:Reusing_content_outside_Wikimedia/technical |

**Implications for Date Creator**
1. **Real venues → Wikimedia Commons first**, then venue permission, then branded illustration.
   Stock photos never represent a venue.
2. **Category/mood tiles → Unsplash/Pexels by manual download**, no API. They are labelled
   "Illustrative". Only ~11–22 images are used, so we are not "compiling a competing service".
3. **Packaging:** the single-file constraint means either (a) hotlinking, which is discouraged
   by Commons, against Pixabay API rules, and fragile, or (b) a small `assets/` folder (owner
   decision), or (c) inlining ~11 WebP thumbnails (~480 px wide, ~25–35 KB each, adding about
   300–400 KB to the file). **Recommendation:** (b) if allowed; otherwise (c) for category
   images only, and Commons hotlinks with full attribution for venues.
4. **Current catalog images are a rights risk.** 705 entries come from 285 hosts with no
   recorded permission. Spot check of 10 landmarks:
   - Griffith Observatory (LA25) uses `a.cdn-hotels.com` and `imagescdn.homes.com` (a
     real-estate site).
   - Santa Monica Pier (LA17) uses a pilates studio's site.
   - La Jolla Cove (SD09) uses `quartzmountain.org`, which needs checking (it may be the wrong
     place).
   - Hotel del Coronado (SD30) uses Hearst/Condé Nast press images.

   This is the evidence behind D02 (rights triage).

---

## 2. Illustrative category photos (Unsplash / Pexels)

Rules applied: no identifiable people as the subject; **food categories show food only**; avoid
famous identifiable landmarks (users could mistake them for a specific venue); avoid visible
brands/logos; prefer warm, golden-hour or burgundy-friendly tones that sit well with the brand
palette. Each is used only on category/mood tiles or empty states, with the "Illustrative" label.

| Category | Candidate (page URL) | Platform / photographer (from page text) | Notes |
|---|---|---|---|
| **Restaurants** | https://unsplash.com/photos/a-plate-of-food-and-a-glass-of-wine-MzqVY7Kh-e0 | Unsplash · Doğu Tuncer | Plate + wine glass; tags food/restaurant/pasta. Top pick. |
| | https://www.pexels.com/photo/traditional-dumplings-on-steamer-15915267/ | Pexels | Xiao long bao in bamboo steamer, food-only close-up. |
| | https://www.pexels.com/photo/fresh-dim-sum-in-bamboo-steamer-on-table-7363947/ | Pexels | Check that chopsticks/hands are not the subject. |
| **Mexican snacks** | https://www.pexels.com/photo/delicious-mexican-elotes-in-white-cups-on-yellow-background-33661250/ | Pexels | Esquites/elote cups on a plain background, food only. Top pick. |
| | https://www.pexels.com/photo/churros-on-a-plate-17778856/ | Pexels | Cinnamon-sugar churros with dip. |
| | https://www.pexels.com/photo/elotes-asados-27551886/ | Pexels | Grilled street corn. |
| | *Rejected:* https://www.pexels.com/photo/a-person-holding-an-elote-10735628/ (a person is the subject); the Unsplash "chamoyada" photos by Jarritos, e.g. https://unsplash.com/photos/watermelon-ice-cream-on-white-plastic-cup-wM6FWZkfyk8 (brand-sponsored, risk of trademark/endorsement implication) | | |
| **Vibes** | https://unsplash.com/photos/outdoor-cafe-with-string-lights-at-dusk-nFRRqDEkzMs | Unsplash · Nikita Kulikov | String lights at dusk. Top pick. |
| | https://unsplash.com/photos/outdoor-picnic-table-illuminated-by-colorful-string-lights-at-night-49uK0y4TMN8 | Unsplash · Katja Ano | Night patio. |
| | https://www.pexels.com/photo/reflection-of-neon-light-1936741/ | Pexels | Neon reflection. Check for legible brand text. |
| **Parks** | https://www.pexels.com/photo/scenic-pathway-in-lush-green-park-32659616/ | Pexels | Tree-lined path. |
| | https://www.pexels.com/photo/serene-tree-lined-path-in-sunlit-park-34135551/ | Pexels | Dappled light path. |
| | https://unsplash.com/photos/palm-trees-during-golden-hour-5sxpH7VQOhU | Unsplash | Palms at golden hour; SoCal feel, location not stated. |
| **Third spaces** | https://unsplash.com/photos/cup-of-latte-on-table-Ic8RmXGyfNc | Unsplash · Nathan Dumlao | Latte on table. Top pick. |
| | https://www.pexels.com/photo/shelves-with-books-a-bookstore-interior-17910625/ | Pexels · Zeynep M. | Warm bookstore interior. |
| | https://unsplash.com/photos/a-light-filled-cafe-interior-with-plants-vygFIMTe5l4 | Unsplash | Café interior with plants. |
| **Views** | https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-hill-189Tk034Mok | Unsplash · Lena Kristin Müller | City lights from a hill (Mulholland). Generic enough; label "Illustrative". |
| | https://www.pexels.com/photo/grasses-on-hill-overlooking-ocean-2520501/ | Pexels | Ocean overlook. |
| | https://www.pexels.com/photo/pacific-ocean-coast-in-california-usa-20768924/ | Pexels | California coast. |
| **Culture** | https://unsplash.com/photos/an-empty-theater-with-red-curtains-and-seats-25OeoEKoNP8 | Unsplash · Richard Heinen | Empty red theatre; burgundy matches the brand. Top pick. |
| | https://www.pexels.com/photo/elegant-historic-hall-with-vintage-interior-design-36137715/ | Pexels | Historic hall, chandeliers. |
| **Museums** | https://unsplash.com/photos/a-large-room-with-a-skylight-above-it-8F_a_8esOkw | Unsplash · Richard Stachmann | Neoclassical skylit hall (Budapest). Not a SoCal venue. |
| | https://www.pexels.com/photo/statues-inside-a-museum-6310437/ | Pexels | Sculpture gallery. Check for identifiable visitors. |
| | https://unsplash.com/photos/a-long-hallway-with-white-walls-and-a-skylight-fyTsTnM5WFo | Unsplash · Egor Myznik | White skylit corridor (GES-2). |
| **Art** | https://unsplash.com/photos/modern-art-gallery-with-white-walls-and-concrete-floor-aTgHXxcEBSo | Unsplash · Julia Taubitz | Empty concrete gallery. Top pick. |
| | https://www.pexels.com/photo/greyscale-photo-of-gallery-photo-2097218/ | Pexels | Gallery wall with framed works. Check that the works shown are not the main subject (third-party artwork). |
| | https://www.pexels.com/photo/abstract-green-brush-strokes-on-canvas-29756547/ | Pexels · Julian Cabrera S | Paint texture close-up. Artwork-copyright caveat: use only if it is the photographer's own work. |
| **Beaches** | https://unsplash.com/photos/aerial-view-of-waves-crashing-on-a-sandy-beach-zWFa7mlQAYk | Unsplash · Hameen Reynolds | Minimal surf lines. Top pick. |
| | https://www.pexels.com/photo/wave-of-ocean-washing-empty-sandy-beach-5707680/ | Pexels | Empty sand + wave. |
| | https://www.pexels.com/photo/golden-sun-above-ocean-waves-4061681/ | Pexels | Golden sunset over waves. |
| | *Avoid:* tropical aerials (Maldives/Costa Rica). They misrepresent SoCal beaches. | | |
| **Dispensaries** (21+, 2 places) | **Recommendation: no photo.** Use branded art only, behind the existing 21+ gate. | | Cannabis imagery adds platform/age-gating risk for little value. If the owner insists, use neutral botanical texture: https://www.pexels.com/photo/green-leaf-close-up-photo-2233992/ or https://www.pexels.com/photo/textured-veins-of-green-plant-leaf-in-daytime-6044486/ |

A note on Pexels **venue** photos: search surfaced Pexels pages that depict catalog venues, e.g.
"Sunset Cliffs Natural Park" (https://www.pexels.com/photo/sunset-cliffs-natural-park-13071777/,
catalog SD26). Under this policy such a photo may be used as a **venue** photo only after a visual
check confirms the place, and it must be credited as "Photo: {author} / Pexels". It is still
not an "official" venue photo.

---

## 3. Real venue photos on Wikimedia Commons (catalog landmarks)

All 10 are catalog IDs (checked against `DATA`). Author and licence come from the search
result for each file page. Re-check on the page before use.

| ID | Venue | Recommended Commons file page | Author | Licence | Alternate |
|---|---|---|---|---|---|
| LA25 | Griffith Observatory | https://commons.wikimedia.org/wiki/File:Griffith_Observatory_2012_01.jpg | Mike Peel (credit: "Photograph by Mike Peel (www.mikepeel.net)") | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Griffith_observatory_2006.jpg (Matthew Field; GFDL 1.2+ / CC BY 2.5) |
| LA17 | Santa Monica Pier | https://commons.wikimedia.org/wiki/File:Santa_Monica_Pier_from_Santa_Monica_State_Beach_01.jpg | Cayambe | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Santa_Monica_Pier_-_5404865545.jpg (FairbanksMike; CC BY 2.0) |
| SD30 | Hotel del Coronado | https://commons.wikimedia.org/wiki/File:Hotel_del_Coronado.JPG | Djh57 (EXIF: Dirk Hansen; credit both) | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2019_Hotel_del_Coronado_from_beach.jpg (Beyond My Ken; CC BY-SA 4.0 + earlier versions) |
| OC41 | Huntington Beach Pier | https://commons.wikimedia.org/wiki/File:Huntington_Beach_Pier.jpg | Bamsb900 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Huntington_Beach_Pier_at_Sunrise_(2014).jpg (Jeff Turner; CC BY 2.0) |
| OC33 | Mission San Juan Capistrano | https://commons.wikimedia.org/wiki/File:Mission_san_juan_capistrano_2014.jpg | Larry D. Moore | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Mission_san_juan_capistrano03.jpg (Jon Sullivan, PD Photo.org; public domain) |
| SD09 | La Jolla Cove | https://commons.wikimedia.org/wiki/File:La_Jolla_Cove_2020.jpg | Mollymcc | CC0 | https://commons.wikimedia.org/wiki/File:La_Jolla_Cove,_San_Diego.jpg (Stephen Bay; CC BY 4.0; requested credit "Stephen Bay, stephenbayphotography.com") |
| LA07 | Walt Disney Concert Hall | https://commons.wikimedia.org/wiki/File:WaltDisneyConcertHall.jpeg | Jon Sullivan (PD Photo.org) | Public domain | https://commons.wikimedia.org/wiki/File:Walt_Disney_Concert_Hall.jpg (Antoine Taveneaux; CC BY-SA 3.0) |
| SD06 | Botanical Building, Balboa Park | https://commons.wikimedia.org/wiki/File:Balboa_Park_Botanical_Building_01.jpg | Bernard Gagnon | CC BY-SA 3.0 / GFDL 1.2 (Commons "valued image") | https://commons.wikimedia.org/wiki/File:Balboa_Park_Botanical_Building_1.jpg (Stan Shebs; CC BY-SA 3.0 / 2.5) |
| SD17 | USS Midway Museum | https://commons.wikimedia.org/wiki/File:San_Diego_(California,_USA),_USS_Midway_Museum_--_2012_--_5368.jpg | Dietmar Rabich (credit: "Dietmar Rabich / Wikimedia Commons") | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:USS_Midway_Museum.jpg (preserveamerica.gov; public domain, US government work as claimed on the page) |
| OC17 | Balboa Pier | https://commons.wikimedia.org/wiki/File:Balboa_Pier,_Newport.JPG | Adrián Cerón | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:BalboaPier1.jpg (Alienburrito at English Wikipedia; CC BY-SA 3.0) |

Prefer PD/CC0/CC BY over CC BY-SA when quality is similar: less attribution complexity and no
share-alike question if an image is cropped. Commons categories for more options:
https://commons.wikimedia.org/wiki/Category:Balboa_Pier and
https://commons.wikimedia.org/wiki/Category:Balboa_Peninsula.

Credit format (in app, under the image and on the Credits view):
`Photo: Mike Peel, CC BY-SA 4.0, via Wikimedia Commons ↗` with links to the file page
and the licence deed. Record any crop.

---

## 4. Recommended photo policy and pipeline

### 4.1 Policy (put in the app's Credits view and in the repo `PHOTO_POLICY.md`)
1. **A venue image must show that venue** (or that vendor's food), checked by a human. Search
   snippets, filenames and alt text are not verification.
2. **Source priority for venues:** (1) Wikimedia Commons (PD/CC0/CC BY preferred, CC BY-SA
   OK); (2) the venue's own media with **written permission** (email template below);
   (3) the owner's own photos; (4) a stock photo that verifiably depicts the venue, credited
   to its photographer; (5) **branded SVG illustration**. Stock photos of other places never
   stand in for a venue.
3. **Never:** Yelp/Tripadvisor/Google user photos, press/news photos, real-estate listing
   photos, social posts, or AI-generated venue imagery.
4. **Food categories:** food only. No portraits, diners, influencers or crowds. Truck exteriors
   and logos are also excluded (per `context/04`).
5. **Labels:** venue photo = "Photo: {credit}"; stock category image = "Illustrative photo";
   SVG = "Illustration — not a photo of this place".
6. **Alt text:** describes the image content, not marketing ("Griffith Observatory dome at
   dusk"). Decorative art uses `alt=""` plus the visible label.

### 4.2 Data fields (backward-compatible extension of `IMAGES` tuples)
```js
// [url, sourcePage, alt, meta?]
meta = {
  kind: 'venue' | 'illustrative',
  subject: 'place' | 'food' | 'people',          // people never shown in food categories
  author: 'Mike Peel',
  licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  credit: 'Photograph by Mike Peel (www.mikepeel.net)',
  rights: 'pd' | 'cc' | 'permission' | 'own' | 'unknown',
  checked: '2026-12-05', checkedBy: 'initials', crop: 'none' | 'center 4:3'
}
```
The audit ledger (`qa/location_audit.json` or a sibling `qa/photo_ledger.json`) stores the same
fields plus a decision (`keep` / `replace` / `drop`) and the permission email date, if any.

### 4.3 Pipeline
1. **Triage (P0, D02):** classify all 705 existing entries by host into `blocklist`
   (aggregators, press, real estate, map, hotel OTAs), `venue-own` (venue's domain) and
   `other`. Blocklisted images are hidden by default; 27 IDs fall back to illustration.
2. **Commons pass (D01):** for each landmark/public place (Beaches, Parks, Views, Museums,
   Culture: ~260 IDs), search Commons by exact name. Visually confirm. Record meta. Start with
   the 10 above.
3. **Permission pass:** for venue-own images on businesses (restaurants, cafés, snack vendors),
   email for permission:
   > Subject: Permission to show a photo of {Venue} in a free date-planning guide
   > Hi {Venue} team, we run Date Creator, a free, non-commercial guide that suggests local
   > date ideas in {city}. We'd like to show {photo URL} on your listing, credited to you
   > and linked to your site. May we use it? You can ask us to remove it at any time. Thank you!

   Record yes/no/date. No answer within 14 days → illustration.
4. **Category illustrative set:** pick one image per category from §2. Download it manually
   (no API). Resize to 960 px and 480 px WebP. Store in `assets/illustrative/` or inline it.
   Record photographer, page URL and date.
5. **Render rules (code):** `imageHTML()` checks `meta.rights !== 'unknown'` or the
   `SHOW_UNVERIFIED_IMAGES` flag, skips the blocklist, skips `subject:'people'` for food,
   and falls back to branded art. `nextPhoto()` keeps failover. `credit()` uses `meta.credit`
   and the licence link.
6. **Credits view:** lists every image that can render, with author, licence, source and
   checked date, plus a "Report a wrong photo" mailto (owner's public contact) or a GitHub
   issue link.
7. **Re-check cadence:** each pilot region before launch, then quarterly. Commons hotlinks are
   checked for 404 in `qa/smoke.mjs` when network is available.

### 4.4 Fallback design
Branded SVG category art (burgundy/champagne/ivory, line motif per category: plate, cup,
tree, wave, arch, frame, moon, spark, leaf), 4:3, with a small ivory label chip
"Illustration". It is never a text-only "Photo unavailable" box. Images that fail at
runtime fade to the art without layout shift.
