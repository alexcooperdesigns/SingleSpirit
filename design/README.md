# Date Creator — SoCal · v2 design mockups

These are static, high-fidelity design mockups for the next version of Date Creator. They are a design deliverable only. **The live app (`/index.html`), `brand-crest.svg` and the 547-place / 525-pair data are unchanged.** Nothing here is wired to the app, and nothing here has been tested on real devices.

- Gallery: `design/mockups/index.html` (open it in a browser; it links every screen)
- Overview of all phone screens: `design/screens/overview.png`
- Per-screen PNGs (2× device scale): `design/screens/*.png`; `*-full.png` shows the whole scroll length

![Overview](screens/overview.png)

## Screens

| File | What it shows |
| --- | --- |
| `00-design-system` (1200 px wide) | Brand (crest, wordmark, heart-centred divider); colour core + derived ramps; a live WCAG contrast table computed from the tokens; type scale; spacing, radius and elevation; buttons (primary, secondary, tertiary, icon) in default, pressed, focus-visible, disabled and loading states; chips; badges (“Checked Dec 2026”, “Not yet checked”, “Illustrative photo”, “Price unknown”, “Hours not confirmed”); inputs (search, segmented, toggle, rating with source); photo treatments; cards; the full icon set; tab bar; bottom sheet. |
| `01-home` | Burgundy header with crest badge, gold script wordmark and region chip. A time-aware date idea card (“Your date idea · This afternoon”): real OC pair **OCP99, Nick’s Laguna Beach + Heisler Park**, with stop times, durations, the planning buffer, a cost band, “same area” travel, a one-line “why this works”, and one primary (“Let’s go”), one secondary (“Swap a stop”) and one tertiary (“Show me another”). Below: an occasion rail (First date, Anniversary, Under $30, Rainy day, Late night, Outdoors) and four mood tiles with real OC counts (27 / 29 / 40 / 24). |
| `02-explore` | Results first. Search field, a sticky “Filters 2” button with removable active chips (Orange County, Restaurants), a result count (40, real) and sort, then venue cards: placeholder photo area, heart, area and category, name, rating with count, source and snapshot date, service score where one exists, and price band. One card shows the “Illustrative photo” label. |
| `03-filter-sheet` | Bottom sheet over Explore: Area (with real counts 547 / 219 / 86 / 107 / 135), Category, Spend, Rating, a toggle to include places with no price, “Reset” (tertiary) and “Show 67 places” (primary; 67 is the real OC Restaurants + Views count). Honest helper text: 341 of 547 places have no price on file; 116 of 547 have a rating. |
| `04-venue-detail` | Nick’s Laguna Beach. Hero photo area with the credit overlay pattern and a 1/2 counter, back / share / save buttons; “Not yet checked” and “Price unknown” badges; rating card (4.8, 3,916 reviews, service 4.8, OpenTable, checked Dec 5 2026, view source); Map (secondary) and a disabled Website button with the reason shown; info rows for hours, address, parking and accessibility, all in their honest unknown state; “Good for”; “Pairs well with” (the two real pairings); sticky bottom bar with primary “Pair it”. |
| `05-build-timeline` | A three-stop plan (Heisler Park → The Cliff Restaurant → Gelato Paradiso) as a vertical timeline: times, durations, editable buffers (“drive time unknown”), drag handles plus a non-drag menu alternative, one stop locked, “Add a stop”, and a sticky summary bar (3 hr, 5:00–8:00 PM, Free + 2 prices unknown) with primary “Save date”. Date, start time and plan name are example user input. |
| `06-share-preview` | What a partner sees when opening a shared link: crest, wordmark, “Jordan planned a date for you”, the plan with stops and buffers, and a sticky action bar with secondary “Open in Build” and primary “Save to my dates”, plus a short note that hours are unconfirmed and that saving keeps a copy on this device only. |
| `07-saved` | Segmented control Upcoming / Past / Favorites; an upcoming date card (date tile, countdown badge, route, Open plan / share / maps); a past date (real pair OCP4, Balboa Pier + Balboa Fun Zone) with a “How was it?” 1–5 heart rating and “Add a note or memory”; a reminder that plans live on this device with an “Export a backup” link (keeps the existing JSON backup path visible). |
| `07b-saved-empty` | Empty-state pattern (Favorites with 0 items): emblem, heading, one sentence, primary “Explore places”, tertiary “Surprise us with a date”. |
| `08-onboarding` | Step 2 of 3, optional and skippable: Back, Skip, progress dots, crest, “What do you enjoy together?” with nine selectable interest tiles that map to existing data categories, “4 selected”, primary “Continue”. |

## Key design decisions

1. **Approved brand, applied with restraint.** Royal Romance Signature only: the approved crest file is reused as-is (masked into a circle badge or a soft radial vignette on burgundy; never redrawn), Great Vibes is used for the wordmark only, Cormorant Garamond for display headings and venue names, and the system sans stack for every functional label. Burgundy carries action and hierarchy; champagne is decoration and focus; blush is used for soft tiles; ivory is the canvas. Cues from the owner’s brand board (gold script on deep burgundy, heart-centred dividers, thin burgundy line icons in blush tiles) are echoed without copying the board image.
2. **The Home hero is time-aware, not evening-only.** “Tonight’s date” was a working label. The card’s label adapts to the time of day (for example “This morning”, “This afternoon”, “This evening”, “Late night”); the mock shows 9:41 AM, so it shows the afternoon idea that starts at 12:00 PM, which is the pair’s default start time in the data.
3. **Shared links have no backend, so partner reactions are not sent back.** The share preview keeps “Save to my dates” as the single primary and offers “Open in Build” (a local copy the partner can edit) instead of “Love it / Swap something”. The copy says plainly that saving keeps a copy on this device only. Two-way reactions need accounts or a sync service (P1 in the product context) and must not be implied before they exist.
4. **One primary per screen.** Every screen has exactly one filled burgundy button; secondary actions are outlined; tertiary actions are underlined text.
5. **Results first in Explore.** Search and active filters sit above the results, and the result count updates in the sheet’s primary button, so people see what a filter will do before they apply it.
6. **Honest unknown states are a designed component, not an error.** Unknown hours, address, parking, accessibility, price and website each get a calm, specific line (“Hours not confirmed”, “Price unknown”, “No official website on file yet”) in a warm amber that passes AA. Disabled buttons stay visible and say why.
7. **Ratings always carry their provenance.** Score, review count, source name and snapshot date travel together; a service score appears only where the data has a dedicated one. Places without a snapshot say “No rating on file”.
8. **Verification is never implied.** The “Checked Dec 2026” badge exists in the system, but no venue in these mockups wears it, because the separate venue QA work has not been reconciled into this data. Every detail screen shows “Not yet checked”.
9. **Photo honesty.** All photo areas are designed placeholders (gradient, champagne line pattern, a small “Photo” mark). Two overlays are specified: an “Illustrative photo” label for artwork or generic scenes, and a credit line (“Photo: Author / Wikimedia Commons, CC BY-SA”) for real venue photos. The credit in the mock is a format template, not a real attribution.
10. **Travel time is not invented.** The data has planning buffers (gaps), not routed travel times, so the UI says “30 min buffer · drive time unknown” and “Same area” (both stops share a cluster) rather than an ETA.
11. **Lock and reorder without dragging.** Drag handles are paired with a menu that can move a stop up or down, and the lock is an explicit toggle with an accessible label.
12. **Information architecture.** Tabs: Home, Explore, Build (centre emphasis), Dates (ready-made pairs and itineraries), Saved (your plans, past dates and favourites). The existing Beach and Trends views would move under Home and Explore rather than disappear. This is a proposal; no existing app path is removed.
13. **Restrained motion.** 160–240 ms ease-out on press, sheet and card transitions, no autoplay, and `prefers-reduced-motion` removes transitions. Depth comes from layered gradients and shadows, not WebGL.

## Tokens (see `mockups/styles.css`)

- **Colour:** burgundy `#6B0D24`, champagne `#D8B781`, ivory `#F8F3E8`, blush `#E7C2C7`, charcoal `#2B2B2B`; derived burgundy 950–50, gold 800–100 (gold-800 `#6E5223` is the only gold used for text), blush 700–100, ivory 0–300, ink-1/2/3 (`#2B2B2B`, `#5A504D`, `#6F6460`), success and warning pairs.
- **Spacing:** 4 / 8 / 12 / 16 / 24 / 32 / 48.
- **Radius:** 12 (buttons, inputs), 20 (cards), 28 (sheets), pill (chips, badges).
- **Elevation:** E1 rows and controls, E2 cards, E3 sheets and dialogs (burgundy-tinted shadows).
- **Type scale:** 34 / 28 / 22 (Cormorant Garamond, lining figures) · 18 / 16 / 14 / 12 (system sans). Body text is never below 16 px; 12 px is used only for captions and tab labels.
- **Controls:** buttons 52 px (44 px compact), icon buttons 44 × 44, chips 36 px with a 44 px hit area, inputs 48 px, toggles 51 × 31.
- **Focus-visible:** a 2 px champagne ring outside a 2 px ivory gap with a 1 px burgundy edge, so the ring reaches 3:1 on light surfaces.
- **Icons:** one hand-written 24 px line set (1.75 stroke, round caps and joins, `currentColor`), defined once in `mockups/kit.js`. No emoji or Unicode glyphs are used as icons.

## Accessibility notes

Contrast ratios are computed from the token values on the design-system sheet. Every text pairing used passes WCAG AA; champagne on ivory (under 2:1) is used only for decoration, never for text. Targets are at least 44 px. Status is always text plus an icon, never colour alone. These are design intentions checked in a headless renderer; they are not an accessibility audit and not real-device testing.

## Data used, and data that does not exist yet

All venue names, cities, categories, price bands, durations, pair memberships, default start times, gaps and rating snapshots come from the app’s embedded data. `node design/tools/check-data.js` prints every value the mockups rely on so it can be checked.

Shown as unknown because the data does not have it:

- **Opening hours.** No venue used here has hours; “Hours not confirmed” appears everywhere.
- **Address** for Nick’s Laguna Beach, Heisler Park, The Cliff Restaurant and Gelato Paradiso. Map falls back to a name and city search, as the app does today.
- **Official websites.** Only one place in all 547 has a `website` field; the Website button is shown disabled.
- **Price** for 341 of 547 places (band `Unknown`). The `$` / `$$` / `$$$` labels are a proposed display for the existing Low / Mid / Treat bands.
- **Parking and accessibility.** No such fields exist.
- **Routed travel time.** Only planning buffers exist.
- **Photo author and licence.** `IMAGES` stores an image URL, a page URL and a caption, but no author or licence, so the credit overlay cannot be filled honestly yet.
- **Verification status and checked date** per venue (the per-ID QA ledger is not merged).
- **Occasion tags** (first date, anniversary, under $30, rainy day/indoor, late night, outdoors). These need new fields or rules; for example “Late night” needs confirmed closing times.
- **“Good for” tags.** The mock derives them from the venue’s category and its pair roles; a real field would be better.
- **Accounts, sync and partner reactions.** Saved plans are per browser (`dateCreatorSoCal.v1`); sharing is one-way.

Example user content (not venue facts): the plan name “Laguna evening”, the dates Sat Dec 12 and Sat Nov 28, the 5:00 PM start, the partner name “Jordan”, and the interest selections in onboarding.

## Fonts

Google Fonts was reachable when these mockups were made, so the latin subsets of **Great Vibes** and **Cormorant Garamond** (regular and italic, variable weight) are bundled in `mockups/fonts/` with their SIL Open Font License files, and rendering is fully offline. SF Pro is not available on Linux, so the functional UI stack (`-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, …`) rendered with **Inter** in these PNGs; on iOS it renders as SF Pro.

## Rebuilding the images

```sh
node design/tools/render.js      # writes design/screens/*.png and overview.png
node design/tools/check-data.js  # prints the data facts the mockups use
```

Both scripts use the preinstalled Playwright Chromium, block all network requests and never modify the app.

## Not done here

- No changes to `index.html`, and no app release. Moving any of this into the app is separate work with its own QA gates.
- No real iPhone, Android or desktop testing, no screen-reader testing and no performance measurement.
- Production app icons and exported artwork variants are not part of this deliverable.
