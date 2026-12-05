# Date Creator: navigation flow audit

**Build tested:** `app/index.html` (`data-release="royal-romance-r2-20261205"`), opened from a `file://` URL in Playwright Chromium at **390×844, deviceScaleFactor 1**. Each test started with empty storage unless a step says otherwise. External fonts and images are blocked in the sandbox, so photo tiles show the region placeholder.
**Method:** I clicked the app's real buttons, selects and links through Playwright and took a screenshot after each step. For each state I recorded the hash, the internal `view`/`deck`, whether the dialog was open, the active tab, back affordances, buttons styled as primary, the Y position of the first content item, the number of controls above it, and visible controls under 44 px in either dimension. I tested browser Back/Forward, Escape and reload. I also read the routing code (`nav`, `go`, `back`, `render`, the `hashchange` handler, `openPlace`, `ask`, and others) with `String(fn)`.
**Evidence files:** screenshots are in `ux_flow/shots/` (A_ = main tour, B_ = builder/saved tour, C_ = dialog/back tour). Raw metrics are in `tour_results.json`, `tour2_results.json`, `tour3_results.json` and `jobs_today.json`. Logs are `log_tour1-3.txt`. Scripts are in `ux_flow/scripts/`. The `STEP ERR` lines in log_tour1 come after the stale-filter state shown in A_27 (0 results); those steps were re-run cleanly in tours B and C. `shots/_superseded_runs/` holds unprefixed screenshots from earlier runs; ignore them.

---

## 0. How navigation works today (from source)

| Mechanism | Code | Behaviour observed |
|---|---|---|
| Tab bar | `navItems` was reassigned at runtime to **5 tabs**: `home, discover(Explore), builder(Build), dates, saved`. Source line 6 still declares 7 (with `beach`, `trends`). | The bottom bar is 75×51 px per tab. The top `#nav` is `display:none` at 390 px. |
| View switch | `go(to)`: closes the dialog, sets `view`, `page=0`, sets `location.hash=to`, then `render()` and `scrollTo(0,0)`. `nav(to)` only sets the hash. | Every tab tap and every `go()` call **pushes** a history entry: 22 entries after a short session. |
| Router | `hashchange` sets `view = hash.split('?')[0]`, `page=0`, `render()`, `scrollTo(0,0)`. On boot, `view = location.hash.slice(1)` **without the split**. | Hash params are ignored. A cold deep link with `?` falls back to Home. |
| Sub-states | `deck` (regions/weekend/walks), `dateRegion`, `pairQuery`, `focusType`, `pairOrder`, `filters`, `page`, `trendType`, `trendArea`, `beachRegion` are **in-memory globals**. | Reload or a new tab loses them. `filters` is shared by Explore and Build. |
| Detail and confirms | One native `<dialog id="dialog">` is used for place detail (`openPlace`), the 21+ gate, delete, and import (`ask`). | The dialog is not in history. Escape closes it. Browser Back does **not** close it (see P0-2). |
| Back links | `back(to='home',label='Home')` renders a `.crumb` text link. | It appears on tab roots too: "← Home" on Explore, Dates and Saved, and "← Explore" on Build. |
| Music | The header `♫ Music` button toggles `#mixPanel` (an inline panel, not a dialog). | Escape closes it (it has its own keydown handler). |
| Persistence | `localStorage['dateCreatorSoCal.v1']` stores plan, saved, favorites, ratings, notes, timing, mode, region, adult, readable, and more. | The plan, saved dates and favorites survive reload. View survives through the hash. Filters, deck, page and dialog do not. |

---

## 1. View inventory

The **Y of first item** column gives the document Y of the first real content (the card, ticket or plan the user came for). The usable viewport is 844 − 51 (tab bar) = **793 px**, so any value above 793 means the content starts below the fold. The **Ctrls above** column counts interactive controls above that item. **<44** is the number of visible in-app controls under 44 px in width or height.

| # | View / state (hash today) | How you get there (taps) | Back affordance: in-UI / browser Back / Escape | Restores scroll / filters on return | Primary action (count of primary-styled buttons) | Secondary actions | Dead end? | <44 | Y of first item (ctrls above) | Survives reload | Shot |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Home** (`#home` / empty) | Cold open, Home tab, brand logo, footer "Back to home ↑" | None (tab root) / Back exits or returns to the previous tab / n/a | Scroll is restored by the browser on Back. No filters. | **Surprise me** (5 primaries: Surprise me, Build date →, 3× Build this date →) | Search, Browse dates →, 4 mood tiles, More dates →, 4 region tiles, 7 shortcuts, 3 feed stories | No, but the search form is broken (P0-1) | 11 | Featured date **1042** (9) | Yes (only the view) | A_01, A_01b |
| 2 | Music panel (inline) | Header ♫ Music (1) | × "Hide player" / Back has no effect / **Esc works** | n/a | none | Spotify ↗, Load player, Change playlist, Offline tune | No | – | – | No (closed) | A_02 |
| 3 | **Explore** (`#discover`) | Explore tab (1); Home mood tile (1); Home shortcuts Best service, Savory breakfast, Mexican snacks (1) | "← Home" 57×17 on a tab root / previous hash / no effect | Scroll restored by the browser. Filters kept in memory but **lost on reload** and **leak into Build** (P1-2) | "+ Add" on every card (12 primaries) | Search, 4 selects, 3 toggle pills, Reset, How ratings work, 21+ checkbox, Details, Pair it, ♡, Prev/Next | Empty result: text only (P2) | 16 | First card **679** (12) | View yes, filters no | A_26, A_06, A_10–12, B_01 |
| 4 | Explore, no results | Search "zzzzqq" | as #3 | – | none | Reset is in the pill row above, not in the empty state | **Yes, soft**: "No matches. Try another filter." with no action | 4 | – (12) | – | A_33 |
| 5 | Explore with stale hidden filter | Home "Mexican snacks" → Dates → Explore tab → Area OC, Spend Low | – | – | – | – | Shows **0 results** with no hint that category "Mexican snacks" is still set | 4 | – | – | A_27 |
| 6 | **Place detail** (native dialog over current view) | Card Details or image (1); stop tile on Pairs/Trends tickets (1); Build stop Details (1) | "← Back to discover" / "Back to builder" (internal IDs) + ✕ / **Back changes the page underneath and leaves the dialog open** (C_02) / **Esc closes** | Scroll under the dialog is preserved (2037 → 2037 after Esc) | "+ Add to date" (1), at **855 px inside a 760 px dialog**, below the fold | Apple Maps, Google reviews, Yelp, Watch/Search TikTok, Change TikTok link, ♡, ranking select, notes, Nearby ideas (each replaces the dialog content) | No Pair it here. "Nearby" chain has no step back | 5 | Title 172 (2) | **No**: closes on reload, no route | C_01, C_00, B_04, C_02 |
| 7 | **Build / plan** (`#builder`) with stops | Build tab (1); Surprise me (1); any "Build date →" / "Use this date" / "Build this date →" / "Pair it" / "Make a beach date" / Shuffle (1) | "← Explore" 69×17 (wrong parent: Build is a tab) / previous hash / no effect | Scroll restored by the browser. Pagination of the place list resets | **♥ Save date** plus **12 "+ Add"** (13 primaries) | Random region, Shuffle {region}, Undo (after a replace only), Date name, Clear, per stop Arrive/Stay/Gap, ↑ ↓, Details, Remove, Travel select, Apple Maps, Messages, Share, Copy, plus the full Explore filter set and results below | No | 20–29 | Plan panel 265–321 (3); place results start ≈**1353** | Plan yes (localStorage) | A_03, A_03b, B_03 |
| 8 | Build, empty | Build tab with no plan; after Clear | as #7 | – | none (Random region and Shuffle are secondary) | Undo after Clear | **Soft**: "Add a place or shuffle a date." with no button in the panel | 4 | 321 (3) | – | A_32, A_99, B_05 |
| 9 | Build, **editing saved date** | Saved › Edit (1) | as #7 | – | "Save changes" (+ 12 "+ Add") | Save a copy, Clear | No, but the only cue is the button label. The heading still says "Build your date" | 18 | 321 (3) | Yes (`state.editing`) | B_07 |
| 10 | **Dates › Pairs** (`#dates`, deck=regions) | Dates tab (1, if the last deck was pairs); Home "More dates →" (1); region tile (1); "Browse dates →" (1) | "← Home" on a tab root / previous hash / no effect | `page` resets to 0 on any hashchange. Region, activity and sort survive in memory only | "Build date →" ×9 | Pairs/Weekends/OC walks chips, 4 region tiles, Place/city, Activity, Top stop, Shuffle matches, Prev/Next, stop tiles open detail | Empty state has "Clear filters" (good) | 3 | First ticket **811** (12): **below the fold** | View yes, deck/page/region no | A_08, A_09, A_25 |
| 11 | Dates › **Weekends** (deck=weekend) | Dates › chip "Weekends" (1); Home "Weekend trips" (1) | "← Home" / Back keeps deck, resets page / – | Back from Build to page 2 landed on **page 1** at a stale y=681 | "Use this date" ×12 (commits and replaces the plan) | Search, ✧ Shuffle, Prev/Next | **No preview**: you can only commit | 3 | 467 (6) | No (deck resets to Pairs) | A_14, A_21, A_22 |
| 12 | Dates › **OC walks** (deck=walks) | Dates › chip (1); Home "OC walks" (1) | as #11 | as #11 | "Use this date" ×12 | as #11 | as #11 | 3 | 467 (6) | No | A_15 |
| 13 | **Beach** (`#beach`), off-tab | Home › More ways › "Beach day" (1), **only entry point** | "← Home" / previous hash / – | Region select is in memory only | "Make a beach date" + 23 "+ Add" (24 primaries) | Tides ↗, Water quality ↗, packing checklist, region select, cards | No, but **no tab is highlighted** | 34 | 131 (1) | View yes, region no | A_13 |
| 14 | **Trends / From the feed** (`#trends`), off-tab | Home "Social trends" or "All 19 →" (1), **only entry points** | "← Home" plus a **second nested "← Home" crumb** inside "My links" / previous hash / – | Theme and area are in memory only | "Build this date →" ×19 | Theme, Area, source/TikTok links, "My links and optional feed" (manual trend form, JSON feed URL) | "Try another area." is text only | **57** | 308 (3) | View yes, filters no | A_16, A_17 |
| 15 | **Saved** (`#saved`) with dates | Saved tab (1); automatically after Save | "← Home" on a tab root / Back returns to Build / – | – | none styled as primary. The route link is a plain linkbutton | Rank select, Notes, Memory, **Apple Maps · From my location** (y=**801**, below the fold), Messages, Share, Copy, Save image, Edit, Delete, favorites grid, Export/Import backup | No | 3 | First card 224 (1); card is 754 px tall | Yes | B_06 |
| 16 | Saved, empty | Saved tab with no data | as #15 | – | none | Export/Import | **Soft**: "No saved dates yet. Build your first date!" is text, not a button | 3 | 224 (1) | – | A_31 |
| 17 | Delete confirm (dialog) | Saved › Delete (1) | Cancel / Back: not tested separately (same dialog as #6) / **Esc cancels** | – | Confirm | Cancel (listed first) | No | 0 | – | No | B_08 |
| 18 | Import confirm (dialog) | Saved › Import backup › choose file (1 + OS picker) | Cancel / Esc | – | Confirm ("Replace dates and settings in this browser?") | Cancel | No, but it **replaces all data** with no preview or merge. A malformed file shows the toast "Could not read backup" (verified) | 0 | – | – | A_30 |
| 19 | Export backup / Save image | Saved › Export backup or Save image (1) | – | – | – | – | Download fired: `date-creator-backup.json`, `our-date.png` | – | – | – | (download) |
| 20 | **21+ age gate** (dialog) | Explore › "Include 21+ directory" checkbox (1) | Cancel / Esc | – | Confirm | Cancel | No | 0 | – | `state.adult` persists | A_28 |
| 21 | Toast | After add, save, favorite, note, import | Auto-hides after 2.3 s; **no Undo action** | – | – | – | Covered the Saved card's Maps link at 390 px | – | – | – | B_06 |
| 22 | Home search result | Type "tacos" + Go/Enter | – | – | – | – | **Broken**: `TypeError: homeSearch is not a function`. The page reloads to `index.html?query=tacos#…` and shows Home | – | – | – | A_07, B_00 |

**Things that are not views but are reachable:** footer "Extra-readable text" toggle, "Maps docs" link, Spotify player load, offline tune (AudioContext), TikTok link attach per place (inside detail), share via `sms:`, Web Share or copy.

---

## 2. Screen-flow diagram (today)

```mermaid
flowchart TD
  classDef tab fill:#6B0D24,color:#F8F3E8,stroke:#D8B781
  classDef off fill:#E7C2C7,color:#2B2B2B,stroke:#6B0D24
  classDef dlg fill:#F8F3E8,color:#2B2B2B,stroke:#6B0D24,stroke-dasharray:4 3
  classDef bad fill:#fff,color:#9b1c1c,stroke:#9b1c1c

  H[Home #home]:::tab
  E[Explore #discover]:::tab
  B[Build #builder]:::tab
  D[Dates #dates · deck=regions]:::tab
  S[Saved #saved]:::tab
  DW[Dates · Weekends deck]:::tab
  DO[Dates · OC walks deck]:::tab
  BE[Beach #beach · no tab lit]:::off
  TR[Trends #trends · no tab lit]:::off
  ML[My links / feed · nested ← Home]:::off
  PD[(Place detail dialog)]:::dlg
  AG[(21+ confirm)]:::dlg
  DEL[(Delete confirm)]:::dlg
  IMP[(Import confirm)]:::dlg
  MU[[Music panel]]:::dlg
  SR[Home search → page reload, query lost]:::bad
  MAPS>Apple Maps external]

  H -- Surprise me · random region --> B
  H -- featured Build date → (scroll 1.3 screens) --> B
  H -- mood tile / shortcuts --> E
  H -- More dates / region tile / Browse dates --> D
  H -- Weekend trips --> DW
  H -- OC walks --> DO
  H -- Beach day --> BE
  H -- Social trends / All 19 --> TR
  H -- search Go --> SR
  H -- story Build this date --> B
  H -. header .-> MU
  E -- Details --> PD
  E -- Pair it · random partner, replaces plan --> B
  E -- 21+ checkbox --> AG
  E -. "← Home" .-> H
  PD -- Add to date --> E
  PD -- Nearby idea · replaces content, no back --> PD
  D <--> DW
  D <--> DO
  D -- Build date → --> B
  DW -- Use this date · replaces plan --> B
  DO -- Use this date / Shuffle --> B
  D -. "← Home" .-> H
  BE -- Make a beach date --> B
  TR -- Build this date --> B
  TR --> ML
  B -- Details --> PD
  B -- Save date --> S
  B -. "← Explore" (wrong parent) .-> E
  B -- Apple Maps --> MAPS
  S -- Edit --> B
  S -- Delete --> DEL
  S -- Import --> IMP
  S -- Apple Maps (below fold) --> MAPS
  S -. "← Home" .-> H
```

---

## 3. Ranked defects

### P0: blocks a key job or breaks navigation integrity

| ID | Defect | Evidence |
|---|---|---|
| **P0-1** | **Home search does not work.** In the form's inline `onsubmit="homeSearch(event)"`, `homeSearch` resolves to the form control `<input id="homeSearch">` (form named-property scope), not the global function. This throws `TypeError: homeSearch is not a function`. The form then does a native GET and reloads `index.html?query=tacos`, which lands on Home with the query lost. The most prominent input above the fold is a dead end. | pageerror in log_tour1/2; A_07, B_00; URL after submit was `index.html?query=tacos` |
| **P0-2** | **Browser/Android Back with a place detail open navigates the page underneath and leaves the modal open.** From Explore with the detail open, Back gave `hash=""`, `view=home`, `dialog.open=true` (with the "← Back to discover" link now pointing at a page you have left). Forward reopened Explore with the dialog still open. The confirm dialogs (`ask`) and the music panel are not in history either. On Android, Back is the main way to dismiss. | C_02; log_tour3 "DETAIL browser Back" |
| **P0-3** | **"Surprise me", the only primary above the fold on Home, ignores the user's region and opens the dense editor.** `randomPlan(true)` picks from all regions while the plan is empty (200 runs with region=OC: OC 54–67, the rest spread over SD/LA/IE, across two runs). Once a plan exists it **always excludes** the current region (200 runs: OC 0). A cold open in OC landed in **San Diego** and then **Los Angeles**. The result opens Build (7 sections, 100+ controls), not a plan summary. This contradicts brief §1 target flow step 1 ("ready-to-use suggested date in the chosen region"). | log_tour1 SURPRISE line; A_03 ("Shuffle San Diego"); jobs_today.json `a.region:"LA"` |
| **P0-4** | **No targeted "swap one stop, keep the other" flow.** Remove has **no undo** (only Clear and full replaces set `undoDate`). A replacement means scrolling about 760 px from the Remove button to the search, setting filters, adding, then using Move up to restore order (5 taps and 2 long scrolls). The date title stays stale ("Habana + Irvine Improv" after Habana was swapped out; a saved "The Night Owl + Fullerton Museum Center" had 1 stop). The brief requires "targeted alternatives for a rejected stop, and preserve an accepted/locked stop". | jobs_today.json `b`; B_06 |

### P1: wrong or confusing navigation, likely abandonment

| ID | Defect | Evidence |
|---|---|---|
| P1-1 | **Nothing is deep-linkable beyond the 7 view names.** Params are ignored. A cold load of `#discover?r=OC&cat=Parks` renders **Home** (boot code does not strip `?`). There are no routes for a place, a saved date, a deck, a pair or a page. Filters, deck, page, Trends theme/area and Beach region are lost on reload. A reload of Explore keeps scroll at y=910 but resets filters, so the user lands mid-list in a different result set. | log_tour3_cold; B reload logs |
| P1-2 | **Hidden shared filter state.** Explore and Build share the global `filters`. The Home "Mexican snacks" shortcut left `cat=Mexican snacks` active. Later the Build tab's place list showed only Mexican snacks, and Explore with OC + Low returned **0 places** with no visible reason (the category select was off-screen after scrolling). Builder Shuffle also rewrites `filters.region`. | tour_results.json filters column; A_27 |
| P1-3 | **Back affordances are semantically wrong and tiny.** Tab roots show a back crumb (Explore, Dates, Saved "← Home"; Build "← Explore", which goes to Explore even when you came from Home or Dates). Crumbs are **57×17 and 69×17 px**. The dialog says "Back to discover" or "Back to builder" (internal IDs) next to a redundant ✕. Trends shows a **second "← Home" crumb** nested inside the "My links" disclosure. | backs column in tour results; A_16/A_17 |
| P1-4 | **Off-tab views lose their place in the bar.** Beach and Trends light no tab. Each is reachable only from Home shortcuts (Beach 1 entry point, Trends 2). Weekends and OC walks hide behind chips on Dates. | activeTab `[]` for beach/trends |
| P1-5 | **Competing primaries.** Build has **13** primary-styled buttons (12 "+ Add" + Save), Beach 24, Trends 19, Explore 12, Dates 9–12, Home 5. The real next step on each screen (Save, Open plan, Start route) does not stand out. | primaries column |
| P1-6 | **Key content and actions sit below the fold.** Home featured date y=1042 (9 controls above). Dates first pair y=**811** > 793 (12 controls above). Explore: 12 filter controls above the first card (y=679). Place detail "+ Add to date" at 855 px inside a 760 px dialog. Saved "Apple Maps" at y=801. Build place picker starts at y≈1353 under the plan. | metrics, detailpos.js, jobs_today.json |
| P1-7 | **Plan-replacing actions are silent and lossy.** Surprise me, Build date →, Use this date, Build this date →, Pair it, Make a beach date and Shuffle all `replacePlan()` with a single-level Undo that is visible only inside the Build panel. They also drop `state.editing` (edit mode for a saved date). There is no confirmation when an unsaved, multi-stop custom plan exists. | source `replacePlan`, `useDraft` |
| P1-8 | **Pagination and position are not restored.** `hashchange` sets `page=0`. Back from Build to Weekends page 2 landed on **page 1** at a stale y=681. Each pager button calls `scrollTo(0,0)` or `scrollIntoView`. | log_tour2 "DATES back" |
| P1-9 | **Place detail is a dead-end stack.** "Nearby ideas" replaces the dialog content with no way back to the previous place: one Escape closes everything. **Pair it is not offered in detail**, only on cards. | log_tour3 NEARBY; detailpos.js `hasPair:false` |
| P1-10 | **Pair it is a slot machine.** It picks a random partner from `pairsFor()` (4 candidates for the tested place) with no preview or choice. It ignores the active price filter (a Low museum was paired with a "Unknown" price restaurant) and replaces the plan. | jobs_today.json `c`; log_tour2 PAIR |
| P1-11 | **Weekend and OC-walk cards can only be committed.** "Use this date" replaces the plan. You cannot preview stops or open stop details first. | A_14, A_15 |

### P2: polish, accessibility, consistency

| ID | Defect | Evidence |
|---|---|---|
| P2-1 | Tap targets under 44 px on every screen: source links 16–22 px tall (Trends 57 controls, Beach 34, Build 20–29, Explore 16), crumbs 17 px, footer links 19 px, Beach checklist checkboxes 20×22. | smallSample in results |
| P2-2 | Empty states without an action: Saved ("Build your first date!" as text), Build ("Add a place or shuffle a date."), Explore no results, Trends "Try another area." | A_31, A_32, A_33 |
| P2-3 | Every tab tap pushes history (22 entries). Re-tapping the active tab does not scroll to top or pop to root. | log_tour2 HISTORY |
| P2-4 | Focus stays on the tapped tab after a view change. There is no heading focus or live announcement, so screen-reader users get no cue that the page changed. | log_tour3 FOCUS |
| P2-5 | Save auto-navigates to Saved, and the 2.3 s toast overlaps the card's Maps link. No toast offers Undo. Delete, Import and Remove have no undo. | B_06 |
| P2-6 | Import replaces everything with no preview or merge, and Cancel is listed before Confirm. The confirm labels are generic ("Confirm"). The age gate uses the same generic dialog. | A_28, A_30 |
| P2-7 | Edit mode for a saved date is signalled only by the "Save changes" label. There is no "Editing: {title}" app-bar title or cancel action. | B_07 |
| P2-8 | **No dark mode.** With `prefers-color-scheme: dark` emulated, the app renders unchanged (no `prefers-color-scheme` rule exists in the CSS). The current input/select border `#D9CBB9` on white is **1.59:1**, below the 3:1 required by WCAG 1.4.11. | B_99/C_99; contrast_table.md |
| P2-9 | The footer repeats navigation ("Back to home ↑", "Extra-readable text", "Maps docs") on every screen, 19 px tall, below 4–11k px pages. | chrome sizes log |

---

## 4. Five key jobs: tap counts

Taps are counted as real Playwright clicks. A `<select>` counts as 2 taps (open + choose). Scroll is the extra distance the user must scroll on a 793 px usable viewport.

| Job | Today: path | Today: taps / scroll | Proposed path (nav_motion_spec.md) | Proposed taps / scroll |
|---|---|---|---|---|
| **a. Acceptable date from cold open** | Home › Surprise me opens the Build editor in a **random region** (cold: 54–67 of 200 runs landed in OC across two runs; repeat presses: 0 of 200). For an in-region date: scroll about 1.3 screens to the featured ticket (button y=1356) › Build date →. | **1 tap**, but wrong region most of the time; or **1 tap + ~610 px scroll** for in-region. Lands in a dense editor | Home shows a full in-region suggested plan above the fold (why it works, time, budget range) › **Open plan** (`#/plan`) | **1 tap, 0 scroll** (0 taps just to *see* it) |
| **b. Swap one stop, keep the other** | Build › Remove (no undo) › scroll ~760 px to search › Category select (2) › + Add › Move up | **5 taps + ~760 px down and ~1,000 px up**. Title goes stale | Plan › stop "Swap" › sheet with 3 targeted alternatives (same area, different category, price-aware) › pick one. The other stop is locked and an Undo toast appears | **2 taps, 0 scroll** |
| **c. Find a place by region + price, then Pair it** | Explore tab › Area select (2) › Spend select (2) › Pair it (random partner, replaces plan) | **6 taps**, no choice of partner, price ignored | Explore tab › Region chip › Price chip › Pair it › Pair sheet (3 ranked partners) › Use pair | **5 taps**, with a real choice of partner |
| **d. Build manually 3 stops and save** | Build tab › scroll ~1,350 px to the first card › + Add ×3 › scroll ~2,550 px back up › ♥ Save date (auto-jumps to Saved) | **5 taps + ~3,900 px scroll** | Build tab (empty state lists "Add stops" picker inline under a compact plan) › + Add ×3 › sticky bottom bar **Save date (3)** › toast "Saved · View" | **5 taps, ~0 scroll** |
| **e. Open a saved date and start Maps** | Saved tab › "Apple Maps · From my location" (first card at y=801, below the fold; each card is 754 px, so the Nth date needs about N screens of scrolling) | **2 taps + ≥1 scroll** | Saved tab › compact card (about 160 px) with a **Start route** button, or deep link `#/saved/ID` › Start route | **2 taps, 0 scroll** (1 from a shared deep link) |

---

## 5. What I could not test, and caveats

- **Real devices**: iOS Safari edge-swipe back, the Android system Back gesture, safe-area insets, and the on-screen keyboard covering inputs. I emulated these with `page.goBack()` and a 390×844 viewport only.
- **External handoffs**: Apple Maps, Google, Yelp, TikTok, Spotify, `sms:` and `tel:` links were not followed (network blocked). Route URLs were only inspected (e.g. `maps.apple.com/directions?destination=…&mode=driving` with waypoints).
- **Web Share / clipboard**: `navigator.share` does not exist in headless Chromium. The Share button fell back to copy, and I could not confirm the clipboard contents.
- **Images and fonts**: blocked, so visual weight of photo tiles and Great Vibes/Cormorant rendering is approximate. Layout positions may shift slightly once real images load.
- **Screen readers** (VoiceOver/TalkBack) and keyboard-only traversal order were not tested beyond the focus check.
- **Drag-and-drop** reorder in Build (desktop-only HTML5 DnD) was not exercised. I used ↑/↓ instead.
- `navItems` was read from runtime (5 tabs). The 7-item literal in source line 6 is overwritten later in the script. I treated the runtime value as current behaviour.
