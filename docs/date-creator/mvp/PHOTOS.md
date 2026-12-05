# Photography — research, policy and pipeline (MVP)

> Adopted from Plan C, reconciled with Plans A/B, the S3 package and the owner prompt. **Binding rule (R2/R3 in `RECONCILIATION.md`):** venue slots show only a licensed photo of the actual place or branded `dc-art`; the 443 unlicensed hotlinks are hidden by default; stock is for mood/category surfaces only, labelled "Illustrative photo".

Research date 2026-12-05. **Verification level:** every URL below came back from a live web search
on that date, with titles/authors/licences taken from the search extract. Direct page fetches (unsplash.com,
pexels.com, pixabay.com, commons.wikimedia.org) were **blocked by this environment's network policy**.
So nothing here was *visually* inspected. A human must open each page, view the image and re-confirm the
licence on the day it is committed. Items marked ⚠ have a specific caveat.

## 1. Current state in the app (measured)

- `IMAGES` covers 443 IDs. Images are hotlinked from venue sites, press and CDNs (top hosts: squarespace-cdn 76,
  simpleviewinc 26, homes.com 22, wixstatic 21, tripadvisor 17, cloudinary 16, yelpcdn 16, latimes/brightspot 15,
  loopnet 13, timeout 12…). **No licence, author or permission is recorded for any of them.**
- 8 entries already use `upload.wikimedia.org` (SD05, SD06, IE12×2, LA18, X043×2, OC33). Their credits still need
  author + licence. **OC33's "source" link is a Reddit thread**, not the Commons file page. That is wrong provenance.
- Fallback is the text "{city} · Photo unavailable" over an "OC ✳" stamp. In a network-restricted headless capture,
  every card fell back to it. That is what users see whenever a hotlink dies.

## 2. Licence terms (summary, not legal advice)

| Source | Use & attribution | Key restrictions | API / hotlinking | Sources |
|---|---|---|---|---|
| **Unsplash** (Unsplash License) | Free for commercial and non-commercial use; attribution *not required* but appreciated | No compiling photos to replicate a similar/competing service; Terms bar selling unaltered copies (prints/physical goods). **Unsplash+** photos are a separate paid licence. Exclude them. Brand/identifiable-person content can carry separate rights | API apps **must hotlink** the returned `urls` (keep `ixid`), **must attribute** "Photo by X on Unsplash" with links + `?utm_source=…&utm_medium=referral`, must call `download_location` on download-like actions, and must keep keys secret (needs a proxy client-side, so **not viable for our no-secrets static app**). Without the API: download under the licence and self-host | https://unsplash.com/license · https://unsplash.com/terms · https://help.unsplash.com/api-guidelines/unsplash-api-guidelines · https://help.unsplash.com/api-guidelines/guideline-attribution · https://help.unsplash.com/api-guidelines/guideline-hotlinking-images · https://help.unsplash.com/articles/2646379-what-if-there-s-a-brand-or-identifiable-person-depicted-in-a-photo-that-i-download |
| **Pexels** (Pexels License) | Free; attribution not required ("Photo by X on Pexels" suggested) | Don't sell unaltered copies as stock/prints/products; don't show identifiable people in a bad light or imply endorsement by people/brands; identifiable people/logos may carry separate rights | API users must show a **prominent link to Pexels** and credit photographers "when possible"; unlimited quota requires attribution to both | https://pexels.com/terms-of-service · https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos · https://www.pexels.com/api/documentation/?language=javascript · https://help.pexels.com/hc/en-us/articles/900005851903-How-should-I-give-credit-Can-I-use-your-logo |
| **Pixabay** (Content License) | Free, no attribution required, modification allowed | No standalone sale/distribution (incl. prints, merch, NFTs, stock); content with trademarks/logos can't be used commercially for goods/services; no immoral/illegal use of recognisable people; summary is not binding, the full licence is | API docs: **permanent hotlinking not allowed.** Download images to your own server; show where results come from; ~100 requests/60 s | https://pixabay.com/en/service/license/ · https://pixabay.com/service/terms/ · https://pixabay.com/api/docs/ |
| **Wikimedia Commons** | Licence varies **per file** (CC0, PD, CC BY, CC BY-SA, GFDL). Copy author + licence from the file page and publish them with the image. Linking to the file page is accepted as meeting attribution/licence-link needs | CC BY-SA: adaptations must be shared under BY-SA, so apply overlays/crops in CSS and never bake them into the file. ⚠ US has freedom of panorama for **buildings only**, not sculptures/murals: photos of e.g. *The Greeter* statue or Wyland's *Whaling Wall* may carry the artist's copyright | Hotlinking from Wikimedia servers is **allowed but not recommended** (files can be renamed, changed or deleted). Licence duties still apply | https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia · https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/technical · https://commons.wikimedia.org/wiki/Commons:Licensing · https://commons.wikimedia.org/wiki/Commons:Simple_media_reuse_guide |

**Implications for a static, no-secrets app:** do not use the Unsplash or Pexels *APIs*. Hand-pick a small set,
download under the licence, optimise (WebP ≈ 40 KB at 800 px) and self-host, with a voluntary credit.
For Commons, hotlinking is permitted but fragile, so prefer self-hosting once an `assets/` folder is approved.
Until then, hotlink via `https://commons.wikimedia.org/wiki/Special:FilePath/<FileName>?width=800`
(a redirect to the current file; ⚠ confirm behaviour when implementing).

## 3. Illustrative category images (Unsplash / Pexels)

**Where these may appear:** category/mood tiles and Explore category headers only, with a visible
"Illustrative photo" label. **Never** in a venue's photo slot (use branded `dc-art` there). Food tiles show
food only. Prefer images with no identifiable landmark, because a recognisable *other* place would mislead.

| Category | Candidate 1 | Candidate 2 | Candidate 3 | Notes |
|---|---|---|---|---|
| Restaurants | Pexels: "Cooked Food on White Ceramic Plate", cottonbro studio. https://www.pexels.com/photo/cooked-food-on-white-ceramic-plate-4253318/ | Pexels: "Gourmet Dining Experience with Elegant Plating", Klaudia Rak. https://www.pexels.com/photo/gourmet-dining-experience-with-elegant-plating-38431749/ | Unsplash: "A table set for dinner with a lit candle", Yimeng Zhao. https://unsplash.com/photos/a-table-set-for-dinner-with-a-lit-candle-O0toycp-Vd0 | ⚠ #1 extract mentions wine glasses. Confirm no people. Avoid "Fine Dining… Delicate Food Plating" (chef's hands) |
| Mexican snacks | Pexels: "Elotes Asados", Leonardo Aquino. https://www.pexels.com/photo/elotes-asados-27551886/ | Pexels: "Cup with Vegetables" (spicy fruit cup with lime, cucumber, chamoy). https://www.pexels.com/photo/cup-with-vegetables-17653879/ | Pexels: "Close-Up Shot of Churros", K Zoltan. https://www.pexels.com/photo/close-up-shot-of-churros-12035620/ | Alt: "Corn Cobs on a Plate", Ashley Glazer. https://www.pexels.com/photo/corn-cobs-on-a-plate-12242700/. **Avoid** "A Person Holding an Elote" and "Man Hands Holding Fruit Cocktails" (people/hands) and Unsplash Jarritos images (brand logos) |
| Parks | Pexels: "Serene Park Pathway Lined with Trees". https://www.pexels.com/photo/serene-park-pathway-lined-with-trees-31342352/ | Pexels: "Scenic Pathway in Lush Green Park". https://www.pexels.com/photo/scenic-pathway-in-lush-green-park-32659616/ | Pexels: "A walkway in a park with trees and grass". https://www.pexels.com/photo/a-walkway-in-a-park-with-trees-and-grass-27877755/ | ⚠ Lush northern-climate greenery may not read as SoCal. Prefer the driest-looking one |
| Beaches | Unsplash: "The sun is setting over the ocean waves", Joshua Woroniecki (Los Angeles). https://unsplash.com/photos/the-sun-is-setting-over-the-ocean-waves-xzz_onP2ndM | Unsplash: "Sea waves crashing on shore during sunset", Carlos Bastias (Newport Beach). https://unsplash.com/photos/sea-waves-crashing-on-shore-during-sunset-jYP1-DmuuW4 | Unsplash: "Brown sand beach during sunset", Jeremy Bishop. https://unsplash.com/photos/brown-sand-beach-during-sunset-elhHQjpZi6g | Avoid "People walking on beach during sunset" (people) |
| Views | Pexels: "Cliffs and Beach in Davenport, California at Sunset", Matvey Jenssen. https://www.pexels.com/photo/cliffs-and-beach-in-davenport-california-at-sunset-16607220/ | Pexels: "Pacific Ocean Coast in California, USA", Leon Bastian. https://www.pexels.com/photo/pacific-ocean-coast-in-california-usa-20768924/ | Unsplash: "A view of a city at night from a hill", Hassi Clicks. https://unsplash.com/photos/a-view-of-a-city-at-night-from-a-hill-gVcNOS_pksg | ⚠ #3 is Pittsburgh, a recognisable non-SoCal skyline, so use as last resort. Exclude the Unsplash+ "top of a hill" photo |
| Third spaces | Pexels: "Shelves with Books, A Bookstore Interior", Zeynep M. https://www.pexels.com/photo/shelves-with-books-a-bookstore-interior-17910625/ | Unsplash: "A cup of coffee sits on a wooden table". https://unsplash.com/photos/a-cup-of-coffee-sits-on-a-wooden-table-OfEeho7o_XI | Pexels: "Cozy Bookstore Interior with Leather Sofa and Bookshelves", Ercan Evcimen. https://www.pexels.com/photo/cozy-bookstore-interior-with-leather-sofa-and-bookshelves-30574285/ | — |
| Culture | Unsplash: "An empty auditorium with red seats and a stage", Evan Jeung. https://unsplash.com/photos/an-empty-auditorium-with-red-seats-and-a-stage-l0SiVK5WBH0 | Unsplash: "Landscape photography of red seats inside a theater", Claire P. https://unsplash.com/photos/landscape-photography-of-red-seats-inside-a-theater-tAFPfaSVjNQ | — | Red seats suit the burgundy palette. Exclude the Unsplash+ "empty theater… red seats". Avoid identifiable Seville courtyards for "historic" |
| Museums | Unsplash: "A classical statue stands near a window", Alison Tu. https://unsplash.com/photos/a-classical-statue-stands-near-a-window-BoGZRbkbqBw | Pexels: "Art Exhibit". https://www.pexels.com/photo/art-exhibit-1604991/ | Pexels: "Paintings Inside Building". https://www.pexels.com/photo/paintings-inside-building-3004909/ | ⚠ Artworks shown inside a photo can carry their own copyright. Prefer classical/PD works |
| Art | Pexels: "Greyscale Photo Of Gallery Photo". https://www.pexels.com/photo/greyscale-photo-of-gallery-photo-2097218/ | Unsplash: "A wall with a large colorful graffiti on it", Jon Tyson. https://unsplash.com/photos/a-wall-with-a-large-colorful-graffiti-on-it--iIjsVCvYI0 | — | ⚠ Murals/graffiti are the muralist's copyright. The photographer's licence does not clear it. Prefer #1 |
| Vibes | Pexels: "Yellow String Lights in Bokeh Photography". https://www.pexels.com/photo/yellow-string-lights-in-bokeh-photography-722432/ | Pexels: "Selective Closeup Photography Of String Lights". https://www.pexels.com/photo/selective-closeup-photography-of-string-lights-861547/ | Pexels: "Shallow Focus Photography of String Lights". https://www.pexels.com/photo/shallow-focus-photography-of-string-lights-754263/ | Warm bokeh pairs well with the burgundy mesh overlay |
| Dispensaries | Pexels: "Cannabis Buds in a Glass Jar". https://www.pexels.com/photo/cannabis-buds-in-a-glass-jar-8139090/ | Pexels: "Close-up of Cannabis Buds". https://www.pexels.com/photo/close-up-of-cannabis-buds-8139077/ | — | **Not recommended.** Only 2 places, behind an age gate. Product imagery adds youth-appeal and platform-policy risk. Use `dc-art` (leaf motif) only |

## 4. Real venue photos from Wikimedia Commons (≥ 8 catalog landmarks)

| App ID | Venue | Commons file page | Author (per page) | Licence (per page) |
|---|---|---|---|---|
| LA25 | Griffith Observatory | https://commons.wikimedia.org/wiki/File:Griffith_Observatory_2012_01.jpg | Mike Peel | CC BY-SA 4.0 |
| LA17 | Santa Monica Pier | https://commons.wikimedia.org/wiki/File:Santa_Monica_Pier_in_Los_Angeles.jpg | GillyBerlin (via Flickr, FlickreviewR-confirmed) | CC BY 2.0 |
| OC41 | Huntington Beach Pier | https://commons.wikimedia.org/wiki/File:Huntington_Beach_Pier.jpg | Bamsb900 (own work, 2019) | CC BY-SA 4.0 |
| OC33 | Mission San Juan Capistrano | https://commons.wikimedia.org/wiki/File:Mission_san_juan_capistrano_2014.jpg | Larry D. Moore | CC BY 4.0 |
| OC17 | Balboa Pier | https://commons.wikimedia.org/wiki/File:Balboa_Pier,_Newport.JPG | Adrián Cerón (2015) | CC BY-SA 4.0 |
| SD06 | Botanical Building, Balboa Park | https://commons.wikimedia.org/wiki/File:Balboa_Park_Botanical_Building_-4_-_2010-04-27.JPG | Captain-tucker | CC BY-SA 3.0 |
| SD09 | La Jolla Cove | https://commons.wikimedia.org/wiki/File:La_Jolla_Cove_2020.jpg | Mollymcc | CC0 1.0 |
| SD30 | Hotel del Coronado | https://commons.wikimedia.org/wiki/File:Hotel_del_Coronado.JPG | Djh57 (2008) | CC BY 3.0 |
| IE01 | Mission Inn Hotel & Spa | https://commons.wikimedia.org/wiki/File:Mission_Inn_Hotel_in_Riverside,_California.jpg | Maliagould | CC BY-SA 4.0 |
| SD26 | Sunset Cliffs Natural Park | https://commons.wikimedia.org/wiki/File:Sunset_Cliffs_San_Diego_2013.jpg | Tuxyso | CC BY-SA 3.0 |

Alternates found: Griffith Observatory night (IIP Photo Archive, CC BY 2.0)
https://commons.wikimedia.org/wiki/File:The_Griffith_Observatory_at_night,_Mt._Hollywood,_Los_Angeles,_California,_U.S.jpg ·
La Jolla Cove (Stephen Bay, CC BY, requires named credit) https://commons.wikimedia.org/wiki/File:La_Jolla_Cove,_San_Diego.jpg ·
Mission Inn courtyard (Aaron Guzman, CC BY-SA 4.0) https://commons.wikimedia.org/wiki/File:Mission_Inn%27s_main_interior_courtyard.jpg ·
Sunset Cliffs on Pexels (Stephen Leonardi, Pexels License; real place, so valid as a *venue* photo for SD26)
https://www.pexels.com/photo/aerial-view-of-sunset-cliffs-in-san-diego-california-usa-18558685/.

Credit line format: `Photo: Mike Peel / Wikimedia Commons / CC BY-SA 4.0`. Link "Photo" to the file page and
the licence name to the licence deed.

## 5. Recommended photo policy

1. **Truth rule.** A venue's photo slot shows only (a) the actual venue/food, (b) with a recorded licence or written
   permission, (c) checked by a human. Otherwise it shows branded category art with "No verified photo yet".
2. **No stock as venue.** Unsplash/Pexels/Pixabay images are *illustrative* and may appear only on category/mood
   surfaces, labelled "Illustrative photo".
3. **Food = food.** Food/snack categories never use people, hands-as-subject, portraits, crowds, logos or truck exteriors.
4. **Rights gating.** The 443 legacy scraped entries are kept in data for research but not rendered while
   `SHOW_UNCLEARED_PHOTOS=false` (recommended public default **[owner decision]**).
5. **Provenance per photo**, stored alongside the URL:
   `[url, sourcePage, alt, licence, author, licenceUrl, kind, checked]` where
   `kind ∈ {venue-permission, commons, press-permission, illustrative}` and `checked` = ISO date of human visual check.
6. **Credits screen** lists every rendered photo, the icon licence and font licences (OFL), plus a takedown contact
   (a generic project email, not a personal address).
7. **Re-check cadence:** each verification tranche re-opens the photo URL and source. Broken or changed → fallback art.

## 6. Pipeline

```
Find (Commons category → venue site press kit → ask venue by email) 
  → Human check: correct place/branch? food not people? licence on page? 
  → Record 8 fields in ledger (qa/photo_ledger.csv, no private data) 
  → Optimise (800w WebP, ≤60 KB, strip EXIF GPS) → assets/photos/{ID}.webp   [if assets/ approved]
     else hotlink Commons Special:FilePath?width=800
  → Add to IMAGES with licence fields → integrity script asserts every rendered photo has licence+author+checked 
  → Credits screen auto-generated from IMAGES
```

**Venue permission template (short):** "We'd like to show one photo of {venue} in Date Creator, a free SoCal date
planner. We will credit you and link to your site. May we use {image URL}? Reply 'yes' to grant a non-exclusive,
revocable permission." Store replies outside the public repo. Record only "permission on file (date)".

**Fallback chain (render time):** licensed venue photo → next licensed photo for the same ID → branded `dc-art`.
Never an unlicensed image, never stock.
