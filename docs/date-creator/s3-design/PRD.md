# PRD — Date Creator S3 "Royal Romance Premium"

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the reconciled MVP v3 plan in `docs/date-creator/mvp/` and the canonical backlog `docs/date-creator/integration/2026-12-05/BACKLOG.md`. Founder decisions win where this file conflicts (e.g. no swipe card stack). See `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.

| | |
| --- | --- |
| Product | Date Creator — SoCal (web app, single-file `index.html`, branch `date-creator`) |
| Release | S3 — Royal Romance Premium (UX/UI, motion, web graphics, photography) |
| Status | Draft for approval · 2026-12-05 |
| Baseline | `0d95f54` (Signature + current-location routing) · rollback `0bca9a6` |
| Companion | `MRD.md`, `TASKS.md`, `SUCCESS.md`, `LOOKALIKES.md`, `GOD_PROMPT.md` |

## 1. Problem

The planner works: 547 places, 525 two-stop pairs, 118 routes, saving and routing. But it still **looks and feels like a prototype**:

- Inconsistent buttons, cards and spacing; no single component system.
- Few transitions, so view changes feel abrupt and nothing feels "native".
- Photos are hotlinked from many third-party hosts with unknown licenses, often off-subject, and some cards have none.
- The approved brand board (crest, wax seal, DC monogram, line icons, "Picked for You" card) is only partly reflected in the UI.

Couples judge trust and taste in seconds. A date app that looks unfinished undermines the core promise: *we'll plan something lovely for you.*

## 2. Goals

1. **Look professional:** a stranger should believe it is a shipped App Store-quality product.
2. **Feel alive:** smooth, purposeful motion and moments of delight that never get in the way and can be turned off.
3. **Show beautiful, honest imagery:** every card has a good image, and every image is licensed and correctly labelled (venue / food / stock mood / illustration).
4. **Stay fast and accessible:** meet the performance and WCAG 2.2 AA targets in `SUCCESS.md`.
5. **Regress nothing:** data, IDs, saves, routing, export and readable mode all keep working.

### Non-goals (S3)

Accounts or sync, couple collaboration, a backend, booking or payments, venue verification of all 547 places (that is the S2 QA track), a native iOS/Android build, a Profile tab, or changing the information architecture.

## 3. Users and jobs

| Persona | Job to be done | S3 design implication |
| --- | --- | --- |
| **The Planner** (plans most dates, 25–40) | "Find something special tonight without 30 minutes of research." | Fast Home → "Picked for You" → Build → Save in under 90 seconds. Clear CTAs. |
| **The Couple browsing together** | "Scroll ideas on one phone and pick together." | Big photos, swipeable Shuffle, keep/skip gestures, delight on save. |
| **Readability-first user** (dyslexia, low vision, cognitive load) | "Understand options without strain." | Extra-readable mode, sans UI text, high contrast, reduced motion, predictable layout. |
| **Budget-minded couple** | "Make it feel premium without spending much." | Price chips, "Under $40" rail, honest cost estimates. Luxury feel, affordable content. |

## 4. Experience principles

1. **Accessible luxury:** ornament frames the content and never replaces it. Gold is for accents, burgundy for action, ivory for calm.
2. **One hero action per screen**, in the gold CTA style.
3. **Photos sell, facts reassure:** a big image on top, practical details below, and unknowns stated plainly.
4. **Motion explains:** transitions show where things came from and went. There is no decoration-only motion in task flows.
5. **Honest by default:** verification and photo-provenance badges are part of the design language, not fine print.

## 5. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| D-1 | Design tokens (color scales, gradients, type scale, spacing, radius, elevation, motion) in one CSS block; every component uses tokens only | P0 |
| D-2 | Component library with all states (default, hover, pressed, focus, disabled, loading) and a hidden `#/styleguide` page | P0 |
| D-3 | Buttons: Primary (burgundy), Gold CTA (foil), Secondary (outline), Ghost, Icon (glass); 44px minimum target | P0 |
| D-4 | Cards: hero ("Picked for You"), place, pair (split photo + gold seal), route timeline | P0 |
| D-5 | Floating glass bottom tab bar (5 tabs) with safe-area support and an animated indicator; desktop layout ≥1024px is not a stretched phone | P0 |
| D-6 | Bottom sheets for detail, filters and share on mobile; modal/side panel on desktop; focus trap; Esc/drag to close | P0 |
| D-7 | Home redesign per brand board: royal header, crest parallax, search pill, 4 category tiles, Picked for You, horizontal rails | P0 |
| D-8 | Explore: sticky search, chip filters (region, mood, price, evidence, open-late when known), grid/list, sort sheet | P0 |
| D-9 | Place detail: shared-element transition, swipe gallery with credit line, Visit details with explicit unknowns, action row | P0 |
| D-10 | Build: animated SVG route timeline, inline time editing, drag reorder, estimate chips, summary card, sticky Save | P0 |
| D-11 | Save moment: wax-seal stamp animation + "Sealed ♡" toast (static under reduced motion) | P1 |
| D-12 | Dates: swipeable Shuffle card stack with button equivalents and Undo | P1 |
| D-13 | Saved as a memory journal; illustrated empty states everywhere | P1 |
| D-14 | Skeleton loaders, blur-up images, fixed aspect ratios (no layout shift) | P0 |
| D-15 | Motion setting Full / Subtle / Off (separate storage key) + OS reduced-motion/transparency respected | P0 |
| D-16 | Hero graphics: gold-foil shimmer (`@property`), canvas sparkles (≤40, paused offscreen), crest glow | P1 |
| D-17 | View Transitions API between views with instant fallback | P1 |
| D-18 | Line-icon set (heart, mountains, glasses, calendar-heart, sparkle + UI icons) as inline SVG | P0 |
| D-19 | App icons (32/48/180/192/512, maskable), DC monogram alternate, wax seal SVG, OG share image | P1 |
| P-1 | Photo manifest with kind, source, license, author, URLs, verifiedForPlaceId, alt, dominantColor, checkedDate | P0 |
| P-2 | 40–60 curated royalty-free mood/category images (Unsplash/Pexels/Pixabay) for Home rails, tiles, Dates, Trends, empty states | P0 |
| P-3 | Venue photo pass for the top 100 surfaced places via Wikimedia Commons / Openverse CC images or permitted official imagery | P1 |
| P-4 | Responsive `srcset`, lazy loading, LCP hero priority, `onerror` → illustrated regional stamp | P0 |
| P-5 | Credits: caption in galleries + "Image credits" screen | P0 |
| P-6 | Image audit of existing hotlinked photos; off-subject or unlicensable images replaced or downgraded to link-outs | P0 |
| P-7 | Mexican snack vendors: food-only photos enforced | P0 |
| R-1 | No regression: 547/525/118/19, IDs, `dateCreatorSoCal.v1`, routing, export/share, extra-readable | P0 |

## 6. Design specification summary

- **Palette:** Burgundy `#6B0D24`, Champagne `#D8B781`, Ivory `#F8F3E8`, Blush `#E7C2C7`, Charcoal `#2B2B2B`. Body text is charcoal on ivory or ivory on burgundy. Gold text only at ≥24px display size or decorative.
- **Type:** Great Vibes (wordmark/hero script only), Cormorant Garamond (headings), system sans (UI and facts, 16–17px body).
- **Shape:** radius 10/16/24/pill. Warm burgundy-tinted shadows in 5 levels.
- **Motion:** 120/200/320/480 ms; ease-out `cubic-bezier(.2,.8,.2,1)`; animate only transform and opacity.
- **Iconography:** 1.75px burgundy line icons with rounded caps, as on the brand board.
- **Reference:** `brand-board-reference.png` (approved).

## 7. Imagery and licensing policy

| Source | Use for | License notes (re-check terms at implementation time) |
| --- | --- | --- |
| **Unsplash** | Mood, category, hero, rails | Unsplash License: free commercial use, attribution appreciated. The API requires hotlinking `images.unsplash.com`, crediting photographer + Unsplash, and download tracking. Needs an access key. |
| **Pexels** | Mood, category | Pexels License: free use, attribution not required. The API asks for a visible credit link. Needs a key. |
| **Pixabay** | Mood, illustrations | Pixabay Content License: free use. The API needs a key. Do not use images as standalone stock. |
| **Openverse** | CC images, including specific venues/landmarks | Aggregates CC-licensed works. The license varies per image: record it and attribute. The anonymous API is rate-limited. |
| **Wikimedia Commons** | Exact venue/landmark photos | Per-file license (CC BY / BY-SA / PD). Attribution and license link required. |
| **Venue official site / press kit** | Exact venue | Use only with permission or explicit press terms; otherwise link out. |
| **Google Places / Yelp / OpenTable / Instagram photos** | — | Do not copy or hotlink outside their terms. Link out or use official embeds only. |
| **AI-generated** | Brand illustration only | Never presented as a real venue, food item or event. |

**Label rules:** venue/food photos must be the exact place. Stock photos are mood imagery only, and when one appears near a venue it carries a "Stock photo" badge. The fallback is an illustrated regional stamp. No people on snack/food cards.

## 8. Technical constraints

- Single-file `index.html` app, with additive optional assets (icons, manifest) in the repo. No build step required.
- No heavy dependencies for decoration. Native CSS/WAAPI/SVG/canvas first.
- Performance budget: LCP ≤ 2.5 s, CLS ≤ 0.05, INP ≤ 200 ms, Lighthouse mobile Perf ≥ 85 and A11y ≥ 95.
- API keys only through the environment credential mechanism, never in source. The repo is public.

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Visual richness hurts performance on low-end phones | Motion tiers, particle caps, IntersectionObserver pausing, Lighthouse gate |
| Gold-on-ivory contrast failures | Token contrast table; gold restricted to large/decorative use |
| Photo license ambiguity | Manifest with mandatory license field; unknown means not shown as a venue photo |
| Stock imagery read as "this venue" | Badges, captions, and venue cards prefer the illustration fallback |
| Single-file size growth | Images stay remote; SVG icons sprite; no inlined raster beyond the crest |
| Regressions in saves/routing | Legacy-save fixture tests and routing assertions in the gate |
| Concurrent sessions editing the branch | Fetch HEAD before each write; small commits; no force push |

## 10. Release plan

S3 ships in this order: tokens and components, then screens, then motion, then photos, then icons, then QA. There are mid-run screenshot check-ins with the owner. The release is pinned by commit SHA with a visible marker `signature-s3-premium-YYYYMMDD`. Rollback: `0d95f54`.

## 11. Open questions for the owner

1. Approve stock photos showing couples (faces) in hero/mood areas? (Default: yes for hero/mood, silhouettes or from-behind preferred, never on venue or food cards.)
2. Provide Unsplash / Pexels API keys via the environment credential form? (Without them: Openverse + Wikimedia only.)
3. Is splitting the app into `index.html` + `assets/` acceptable, or must it stay one file?
4. Should the DC monogram replace the crest as the small-size favicon (≤32px) for legibility?
