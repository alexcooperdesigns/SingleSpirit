# Date Creator MVP: navigation, motion and dark-mode spec

**Status:** this is a proposal for the owner to review. Nothing here is shipped.
**Constraints honoured (CLAUDE.md §1–3):**
- All current features stay reachable.
- The 5 tabs stay: Home, Explore, Build, Dates, Saved.
- No framework, backend or new dependency (a vanilla hash router of about 150 lines).
- The `dateCreatorSoCal.v1` storage key and all stored fields are unchanged. Only an optional `theme` field and an optional `motion` field are added, both ignored by older builds.
- Restrained motion, 44 px targets, reduced-motion support.
- Royal Romance palette: burgundy #6B0D24, champagne #D8B781, ivory #F8F3E8, blush #E7C2C7, charcoal #2B2B2B.

Defect IDs (P0-1…) refer to `flow_audit.md`.

---

## 1. Navigation model

### 1.1 Information architecture

| Tab (bottom bar) | Root route | Owns (pushed pages) | Absorbs today's |
|---|---|---|---|
| **Home** | `#/home` | the suggested plan preview, preference sheet | Home hero, mood tiles, shortcuts |
| **Explore** | `#/explore` | place detail, pair results | `discover`, Best service, Savory breakfast, Mexican snacks, 21+ directory |
| **Build** | `#/plan` | stop swap, plan settings, share | `builder` (draft), edit saved date |
| **Dates** | `#/dates` | pairs, weekends, OC walks, route preview, **beach**, **feed (Trends)** | `dates`, `beach`, `trends`, My links/feed |
| **Saved** | `#/saved` | saved date detail, favorites, backup | `saved`, export/import, Save image |

Beach and Trends move under Dates, so the Dates tab stays lit (fixes P1-4). Home keeps its shortcut buttons, which now deep-link into those routes.

### 1.2 Route table (all hash-based, all deep-linkable)

Params use `URLSearchParams` after `?`. Unknown params are ignored. Invalid IDs show a "Not found" page with a primary action back to the parent (never a silent fallback to Home).

| Route | View | Kind | Parent (back label) | Params kept in URL |
|---|---|---|---|---|
| `#/home` | Home | tab root | – | `r` (region) |
| `#/home?sheet=prefs` | Preferences (region, budget, time, mood) | sheet | Home | `r,budget,when,mood` |
| `#/explore` | Explore list | tab root | – | `r, cat, price, q, sort, strong, brunch, fav, adult, p` |
| `#/explore?sheet=filters` | All filters | sheet | Explore | as above |
| `#/explore?sheet=age` | 21+ confirmation | sheet (alert) | Explore | – |
| `#/place/OC05` | Place detail | page | the entry it was pushed from (Explore / Plan / Dates / Saved). Cold open → "Explore" | `from` (optional) |
| `#/place/OC05?sheet=pair` | Pair results for OC05 (3 ranked partners) | sheet | Place | `price` (inherits) |
| `#/plan` | Current plan (Build) | tab root | – | – |
| `#/plan?edit=ID` | Editing saved date ID | tab root (edit mode) | "Cancel" returns to `#/saved/ID` | `edit` |
| `#/plan?sheet=swap&stop=OC01` | Swap alternatives for one stop | sheet | Plan | `stop, cat, price` |
| `#/plan?sheet=add` | Add-stop picker (Explore results in a sheet) | sheet (large detent) | Plan | Explore params namespaced `a_r, a_cat…` (separate from Explore's own filters, fixes P1-2) |
| `#/plan?sheet=share` | Share / export plan | sheet | Plan | – |
| `#/dates` | Dates hub (segmented: Pairs · Weekends · Walks · Beach · Feed) | tab root | – | `seg` |
| `#/dates/pairs` | Two-stop pairs | page (segment) | Dates | `r, activity, top, q, p` |
| `#/dates/weekends` | Weekend routes | page (segment) | Dates | `q, p` |
| `#/dates/walks` | OC walks | page (segment) | Dates | `q, p` |
| `#/dates/route/D2` | Route-pack preview (stops, times, Use this date) | page | Weekends / Walks | – |
| `#/dates/beach` | Beach day | page (segment) | Dates | `r` |
| `#/dates/feed` | From the feed (Trends) | page (segment) | Dates | `theme, r` |
| `#/dates/feed/links` | My links and optional feed (manual trends, JSON feed URL) | page | Feed | – |
| `#/saved` | Saved dates list (compact cards) | tab root | – | `sort` |
| `#/saved/ID` | Saved date detail (route, notes, memory, rank, share, image) | page | Saved | – |
| `#/saved/favorites` | Favorite places | page | Saved | – |
| `#/saved/backup` | Export / Import backup | page | Saved | – |
| `#/saved/backup?sheet=import` | Import preview and confirm | sheet (alert) | Backup | – |
| `?sheet=music` (any route) | Music player | sheet | current page | – |
| `?sheet=display` (any route) | Theme, extra-readable text, reduce motion | sheet | current page | – |

**Legacy redirects** use `history.replaceState`, so old bookmarks and the footer link keep working:

| Legacy | New |
|---|---|
| `#home`, `''` | `#/home` |
| `#discover` | `#/explore` |
| `#builder` | `#/plan` |
| `#dates` | `#/dates/pairs` (or `/weekends` / `/walks` depending on the last `deck` in this session) |
| `#beach` | `#/dates/beach` |
| `#trends` | `#/dates/feed` |
| `#saved` | `#/saved` |

The boot path must use the same parser as `hashchange`. Today's boot skips the `?` split (P1-1).

### 1.3 History rules

1. **Push** for page navigation (tab root → page, page → page) and for **opening any sheet or dialog**. A sheet adds a history entry with the same path plus `sheet=…`, so the system Back gesture closes the sheet first (fixes P0-2).
2. **Replace** for filter, sort, segment and pagination changes made on the same page. This keeps Back meaningful instead of stepping through 12 filter tweaks.
3. **Tab switch** pushes one entry to the tab's **last-visited route**. Each tab keeps its own stack in memory and in `sessionStorage['dc.tabs']`. Re-tapping the active tab pops to that tab's root, then scrolls to top (smooth unless reduced motion).
4. **Back button in the app bar**: if `history.state.idx > 0` and the previous entry is this page's parent, call `history.back()`. Otherwise (cold deep link) `replaceState` to the parent route. The in-app Back must never leave the app.
5. **Scroll restoration**: set `history.scrollRestoration='manual'`. Store `scrollY` per entry key in `sessionStorage`. On `popstate`, render first, then restore inside two `requestAnimationFrame` calls. On push, scroll to top. Pagination lives in the URL (`p=`), so Back returns to the same page and position (fixes P1-8).
6. **Escape**: closes the topmost sheet or dialog through `history.back()`, so it behaves the same as the Back gesture. On a pushed page with no sheet, Escape does nothing (the browser and OS own Back). The Music sheet follows the same rule.
7. **Focus**:
   - On push, focus the page `<h1 tabindex="-1">` and announce the title through a polite live region.
   - On pop, return focus to the element that launched the page (`data-return-focus`).
   - On sheet close, return focus to the invoker (fixes P2-4).
8. **Reload** restores everything in the URL. Draft plan, saved dates and favorites restore from localStorage as today. An open sheet in the URL reopens, except `age` and `import` alerts, which drop back to their parent.

### 1.4 App bar and back pattern

```
┌──────────────────────────────────────────────┐ 56px + safe-area-top
│ ‹ Explore        Din Tai Fung        ♡  ⋯   │  pushed page
└──────────────────────────────────────────────┘
┌──────────────────────────────────────────────┐
│ [crest] Date Creator · OC ▾          ♫  ⋯   │  tab root (no back)
└──────────────────────────────────────────────┘
```

- **Tab roots** have no back control. The inline `.crumb` links ("← Home" on Explore, Dates and Saved; "← Explore" on Build) are removed (P1-3).
- **Pushed pages** show a leading back button: chevron plus **the parent's name** ("‹ Explore", "‹ Weekends", "‹ Saved", "‹ Feed"). The hit area is at least 44×44 px. The label truncates after 14 characters; past that it shows the chevron only and puts the full parent name in `aria-label="Back to Weekend dates"`. Labels come from the route table, never from internal IDs ("discover", "builder").
- The **title** is the page name, one line with ellipsis. Up to 2 trailing actions, each at least 44×44 px.
- Inside sheets: a grabber, a title, and a trailing **Done** or ✕ (44×44). Never "Back to X".
- The region chip "OC ▾" on Home, Explore and Dates roots opens `sheet=prefs`. The region is global (`state.region`) and **always respected** by suggestions and shuffles (P0-3).
- The footer's "Back to home ↑" is removed. "Extra-readable text" moves to `sheet=display`. "Maps docs" moves to the Backup page's "About data" section.

### 1.5 Sheet vs page rules

| Use a **page** (push, own route, deep-linkable) when… | Use a **sheet** (modal `<dialog>`, `?sheet=`, history entry) when… |
|---|---|
| The content is a destination people will share, bookmark or return to (place, saved date, route pack, feed). | The task is short and scoped to the current page (swap a stop, pick a pair, filters, share, music, display, preferences). |
| It has its own secondary navigation or long scrolling content. | The user should keep context of what is underneath (the plan stays visible above the medium detent). |
| It can lead to further pages. | It ends in one decision: **Done**, **Use**, or Cancel. Sheets never push pages. A link from a sheet to a page first closes the sheet with `replaceState`, then pushes. |
| | Destructive or high-stakes confirmations (delete, import replace, 21+) use an **alert dialog** (centred, 2 buttons, verb labels such as "Delete date" / "Keep", "Replace my data" / "Cancel", "I'm 21 or older" / "Not now"), with the safe option focused first. |

Sheet detents: **medium** at 60% of the viewport (swap, pair, share, display, music) and **large** at 92% (add-stop picker, filters, import preview). Drag-to-dismiss works from the grabber or the header. Body scroll is locked underneath.

### 1.6 "No dead ends" rule

Every screen must have **exactly one filled primary** (the next step) and **a way back** (tab root: the tab bar; page: app-bar back; sheet: Done or ✕ plus Back/Escape). List items use **tonal or secondary** buttons. "+ Add" on cards becomes a tonal icon-button "＋" (44×44) with `aria-label="Add {name} to plan"`, which fixes P1-5.

| Screen | One primary (filled) | Secondary (tonal / text) | Way back |
|---|---|---|---|
| Home | **Open plan** (suggested date card, above the fold) | Show another (same region), Change preferences, mood tiles, shortcuts | tab |
| Explore | none on the list. A sticky mini-bar **Plan · N stops →** appears when the plan is not empty | chips (region, price, category), card ＋, Pair it | tab |
| Place detail | **Pair it** (opens pair sheet); **Add to plan** if the plan already has stops | Add / Remove, ♡, Maps, reviews, notes, Nearby (each nearby is a push, so it can be stepped back, fixing P1-9) | ‹ parent |
| Pair sheet | **Use this pair** (preselected #1 of 3) | choose #2/#3, "Add place only" | Done/✕/Back |
| Plan (Build) | **Save date** (sticky bottom bar); after saving, **Start route** | Swap per stop, reorder, times, travel mode, Share, Clear (with undo) | tab |
| Swap sheet | **Use** on the chosen alternative | Search other places (`sheet=add`) | ✕/Back |
| Dates (any segment) | none on the list. Each card has a tonal **Preview** | Shuffle within filters | tab |
| Route preview | **Use this date** | stop details (push) | ‹ Weekends/Walks |
| Beach | **Make a beach date** | checklist, tides, water quality, cards | ‹ Dates |
| Feed | none on the list. Card tonal **Build this date** | sources, filters | ‹ Dates |
| Saved list | none. Each compact card has a tonal **Start route** | open detail, Favorites, Backup | tab |
| Saved detail | **Start route** | Edit, Share, Save image, rank, notes, memory, Delete | ‹ Saved |
| Backup | **Export backup** | Import (preview sheet) | ‹ Saved |

**Plan-replacing actions** (Surprise / Show another / Use this date / Use this pair / Build this date):
- If the current draft has 2 or more stops and is **unsaved or edited**, show the alert "Replace your current plan?" with "Replace" / "Keep current". The current plan is kept as a 1-tap Undo in the toast.
- Otherwise replace immediately and show the toast "New plan · Undo".
- Edit mode is never dropped silently (P1-7).

### 1.7 Empty states (each one has an action)

| State | Copy (matter-of-fact) | Primary | Secondary |
|---|---|---|---|
| Plan empty | "No stops yet. Start from a suggested date or add places." | **Use suggested date** (in-region) | Add stops (`sheet=add`) |
| Saved empty | "No saved dates yet. Saved dates stay in this browser." | **Plan a date** → `#/home` | Import backup |
| Favorites empty | "Tap ♡ on any place to keep it here." | **Explore places** | – |
| Explore, no results | "No places match {chips}." with active filters as removable chips | **Clear filters** | Widen to all regions |
| Pairs / Walks / Weekends, no match | "No dates match." | **Clear filters** | Try another region |
| Feed, no match | "No feed ideas for {area} yet." | **Show all areas** | – |
| Beach, no match | "No shoreline spots in {region}." (IE note kept) | **Show all regions** | – |
| Place / saved ID not found | "This place isn't in this version." | **Back to {parent}** | Search Explore |
| Storage blocked | existing `#storageWarning` | **Export backup** | Copy backup |
| Home search, no hits | lands on `#/explore?q=…` with the Explore empty state | (as Explore) | – |

### 1.8 Five jobs under this model

| Job | Path | Taps |
|---|---|---|
| a | Home (in-region plan visible) › **Open plan** | 1 |
| b | Plan › stop **Swap** › choose alternative (other stop locked; Undo toast) | 2 |
| c | Explore › Region chip › Price chip › **Pair it** (card) › **Use this pair** | 5 (chips are 1 tap each vs 2 for today's selects; partner is a real choice, filtered by price) |
| d | Build › ＋ ×3 (inline picker under compact plan) › sticky **Save date** | 5, no long scroll |
| e | Saved › **Start route** on compact card | 2 (1 from a shared `#/saved/ID` link) |

---

## 2. Motion spec

### 2.1 Tokens

```css
:root{
  --dur-1: 100ms;  /* state change: pressed, toggle */
  --dur-2: 150ms;  /* tab content cross-fade, toast exit */
  --dur-3: 220ms;  /* small layout change, indicator, sheet close */
  --dur-4: 280ms;  /* push / pop */
  --dur-5: 320ms;  /* sheet open, shared element */
  --ease-standard: cubic-bezier(.2,0,0,1);        /* most transitions */
  --ease-decel:    cubic-bezier(.2,.75,.25,1);    /* = existing --ease; things entering */
  --ease-accel:    cubic-bezier(.3,0,.8,.15);     /* things leaving */
  --ease-emph:     cubic-bezier(.05,.7,.1,1);     /* sheet open, shared element */
}
```

Only `transform` and `opacity` are animated; layout properties are never animated. Height changes (swap and remove rows) use FLIP with transforms. No looping motion except the existing hero twinkle, which keeps its current reduced-motion kill.

### 2.2 Per transition

| Transition | Spec (default) | Reduced motion (`prefers-reduced-motion: reduce` **or** Display › Reduce motion) |
|---|---|---|
| **Tab switch** | App bar and tab bar stay static. Content cross-fades: old opacity 1→0 over 150 ms (accel), new 0→1 over 150 ms (decel), overlapping by 50 ms. The active tab pill slides to the new tab in 220 ms (standard). No horizontal slide, because tabs are peers. | Instant swap. Pill jumps. |
| **Push** (page) | View Transition. Old page: `translateX(0→-20%)` and opacity 1→0.85 over 280 ms (standard). New page: `translateX(30%→0)` and opacity 0→1 over 280 ms (decel). The app-bar title cross-fades over 150 ms. | Opacity cross-fade 100 ms, no translate. |
| **Pop** (Back) | Mirror of push: new page from -20%, old page to +30%, 240 ms (accel for leaving). Direction comes from `html[data-nav-dir="back"]`, set before `startViewTransition`. | As push. |
| **Sheet open** | Backdrop opacity 0→0.48 over 200 ms. Sheet `translateY(100%→0)` over 320 ms (emph). Content inside fades in from 8 px over 200 ms, delayed 80 ms. Focus moves to the sheet title. | Backdrop and sheet fade 100 ms, no slide. |
| **Sheet close** | `translateY(0→100%)` over 220 ms (accel), backdrop to 0 over 200 ms. Drag dismiss: release past 30% of height or at velocity > 0.5 px/ms, then finish from the current position. | Fade 100 ms. |
| **Alert dialog** | Scale 0.96→1 and opacity 0→1 over 180 ms (decel). Backdrop 200 ms. | Opacity 100 ms. |
| **Card → place detail (shared element)** | `document.startViewTransition()`. Just before the call, set `view-transition-name: place-hero` on the tapped card's image and `place-title` on its `<h3>`. The detail page renders the same names on its hero and `<h1>`. Duration 320 ms (emph). The rest of the page uses the push animation. Names are cleared in `transition.finished` (they must be unique per document). Pop runs the reverse on the card in the restored list (after scroll restore). | Skip `startViewTransition`. Cross-fade 100 ms. |
| **Fallback (no View Transitions API)** | `if(!document.startViewTransition)`: render, then add `.enter-push` or `.enter-pop` to `#app` (keyframes: 12 px translateX plus opacity, 200 ms decel). No shared element. | No animation. |
| **Toast (with Undo)** | Position: bottom, above the tab bar (`bottom: calc(64px + env(safe-area-inset-bottom) + 12px)`), never covering the primary bar. Enter: `translateY(16px→0)` and opacity 0→1 over 200 ms (decel). Exit: opacity over 150 ms (accel). Duration 3 s for info, **6 s with an action**. The timer pauses while hovered or focused and while the page is hidden. Action button "Undo" is at least 44×44. `role="status"`, one toast at a time (a new toast replaces the old). | Opacity only, 100 ms. Same durations. |
| **Save confirmation** | The Save button stays in place. The label changes "Save date" → "✓ Saved" and the check path draws via `stroke-dashoffset` over 300 ms. The button background tints to the success tone over 200 ms. A ♥ scale pulse 1→1.12→1 runs over 240 ms. **No auto-navigation** to Saved. Toast: "Saved in this browser · View". The primary then becomes **Start route**. | Label change only. No pulse or draw. |
| **Swap / remove / reorder stop** | The outgoing row fades over 150 ms and the incoming row fades in from 8 px over 220 ms. The siblings FLIP-move over 220 ms (standard). Toast: "Swapped Habana → X · Undo". | Instant re-render, toast kept. |
| **Pair sheet results** | 3 cards; each fades and rises 8 px over 200 ms, staggered by 40 ms (max 120 ms total). | No stagger. |
| **Pressed state** | `transform: scale(.98)` over 100 ms, on `:active` only. | none |

**Rules:**
- Never animate on load or autoplay. Never chain more than 2 animations per interaction.
- Total perceived navigation time is 320 ms or less.
- Respect the existing `@media (prefers-reduced-motion: reduce)` block and extend it to `::view-transition-*` with `animation: none !important`.
- The in-app "Reduce motion" setting sets `html[data-motion="reduce"]`, which the CSS treats the same as the media query. It is stored as `state.motion` (optional field).

---

## 3. Dark mode spec

### 3.1 Behaviour

- `state.theme ∈ {'system','light','dark'}`, default `'system'`. It is stored in the existing `dateCreatorSoCal.v1` object as an optional field and added to the export/import whitelist. Older builds ignore it.
- `<html data-theme="light|dark">` is set by a tiny inline script in `<head>`, **before first paint**, to avoid a flash. It reads localStorage defensively and falls back to `matchMedia('(prefers-color-scheme: dark)')`. While `'system'` is selected, it listens to `change` on that query.
- CSS: `:root{color-scheme:light dark}`. Light tokens are the default. Dark tokens apply under `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){…}}` and under `:root[data-theme="dark"]{…}`.
- Toggle: `?sheet=display` › segmented control **System · Light · Dark** (each 44 px tall), next to "Extra-readable text" and "Reduce motion". It also appears in Saved › Backup › Settings.
- Two `<meta name="theme-color">` tags with `media` (light `#6B0D24`, dark `#140A0E`).
- The crest artwork, the exported "Save image" poster and the share text stay light. The poster is a printed artifact, and the crest already carries burgundy.
- Photos get `filter: brightness(.92)` in dark mode. Region placeholder tiles keep burgundy and champagne.

### 3.2 Token mapping

| Token | Role | Light (today/proposed) | Dark (proposed) | Note |
|---|---|---|---|---|
| `--bg` | page background | `#F8F3E8` ivory | `#140A0E` burgundy-black | derived from burgundy and charcoal |
| `--surface` | cards, panels | `#FFFDF8` paper | `#221218` | |
| `--surface-raised` | sheets, dialogs, inputs | `#FFFFFF` | `#2E1A22` | elevation by lightness, not shadow |
| `--appbar` | header / hero | `#6B0D24` | `#4A0918` | deeper burgundy keeps the brand |
| `--tabbar` | bottom bar | `#FFFDF8` | `#1B0D13` | |
| `--ink` | body text | `#2B2B2B` charcoal | `#F8F3E8` ivory | |
| `--muted` | secondary text | `#655557` | `#C9B9AE` | |
| `--brand-text` | links, kickers, icons | `#6B0D24` | `#E58FA3` (burgundy-300) | **never** `#6B0D24` as text on dark (1.58:1) |
| `--accent` | primary button fill | `#6B0D24` | `#D8B781` champagne | primary flips to gold on dark |
| `--on-accent` | primary button text | `#F8F3E8` | `#2B0710` | |
| `--secondary-fill` | secondary/tonal button | `#F5E4E3` (pink) | `#6B0D24` | |
| `--on-secondary` | | `#6B0D24` | `#F8F3E8` | |
| `--gold` | decorative rules, crest, stars | `#D8B781` | `#D8B781` | decorative only on light (1.72:1 on ivory) |
| `--gold-text` | gold used as text | `#8A6130` | `#D8B781` | |
| `--chip-selected-bg / fg` | selected chip | `#E7C2C7` / `#6B0D24` | `#E7C2C7` / `#140A0E` | blush carries "selected" in both themes |
| `--tab-active-bg` | active tab pill | `#F5E4E3` | blush 18% over tabbar (≈`#402E33`) | |
| `--line` | decorative hairline | `#E2D5C5` | champagne 20% | non-essential, so 3:1 is not required |
| `--control-border` | inputs, selects, checkboxes (essential) | **`#8F7764`** (replaces `#D9CBB9`) | `#8A7360` | fixes the 1.59:1 failure |
| `--focus` | 2 px outline, 2 px offset | `#6B0D24` | `#D8B781` | |
| `--danger` | errors, delete | `#A4161A` | `#FFB4BE` | |
| `--success` | saved check | `#2F6B3A` | `#B9DDB0` | |
| `--toast-bg / fg` | toast | `#3B1820` / `#F8F3E8` | `#3A2029` / `#F8F3E8` | |
| `--shadow` | elevation | existing | `0 8px 24px #00000066` | |

### 3.3 Computed contrast (WCAG 2.x)

These ratios were computed by `ux_flow/scripts/contrast.js` (relative luminance; alpha colours composited over the stated background). The full table is in `ux_flow/contrast_table.md`. In the WCAG column, "UI 3:1" means the pair passes the 3:1 non-text minimum and is not meant for body text.

| Theme | Pair | Ratio | WCAG |
|---|---|---|---|
| brand | charcoal on ivory | 12.79:1 | AAA |
| brand | burgundy on ivory | 11.11:1 | AAA |
| brand | champagne on burgundy (hero, wordmark) | 6.45:1 | AA |
| brand | **champagne on ivory** | **1.72:1** | **FAIL: decorative only** |
| brand | burgundy on blush | 7.57:1 | AAA |
| light | current `--muted` #655557 on paper | 6.91:1 | AA |
| light | gold-text #8A6130 on ivory | 4.95:1 | AA |
| light | primary: ivory on burgundy | 11.11:1 | AAA |
| light | **current control border #D9CBB9 on white** | **1.59:1** | **FAIL (1.4.11)** |
| light | proposed control border #8F7764 on paper | 4.14:1 | UI 3:1 |
| light | decorative line #E2D5C5 on paper | 1.42:1 | non-essential only |
| light | error #A4161A / success #2F6B3A on paper | 7.63 / 6.29:1 | AAA / AA |
| dark | ivory text on bg #140A0E / surface #221218 / raised #2E1A22 | 17.58 / 16.25 / 14.74:1 | AAA |
| dark | muted #C9B9AE on bg / raised | 10.22 / 8.57:1 | AAA |
| dark | brand-text #E58FA3 on bg / raised | 8.14 / 6.83:1 | AAA / AA |
| dark | blush link #E7C2C7 on bg / surface | 11.99 / 11.08:1 | AAA |
| dark | champagne on bg / raised | 10.20 / 8.55:1 | AAA |
| dark | primary: #2B0710 on champagne | 9.65:1 | AAA |
| dark | secondary: ivory on burgundy #6B0D24 | 11.11:1 | AAA |
| dark | **burgundy #6B0D24 as text on bg** | **1.58:1** | **FAIL: never use** |
| dark | app bar: champagne / ivory on #4A0918 | 8.20 / 14.13:1 | AAA |
| dark | control border #8A7360 on surface / raised | 4.03 / 3.65:1 | UI 3:1 |
| dark | champagne 40% border on surface | 2.55:1 | FAIL, so use 55% (3.70:1) for essential borders |
| dark | focus ring champagne on bg | 10.20:1 | AAA |
| dark | inactive tab #B9A79D on tabbar #1B0D13 | 8.15:1 | AAA |
| dark | active tab: ivory on blush-18% pill | 11.46:1 | AAA |
| dark | selected chip #140A0E on blush | 11.99:1 | AAA |
| dark | error #FFB4BE / success #B9DDB0 on surface | 10.73 / 12.02:1 | AAA |

---

## 4. Implementation notes (vanilla, small)

1. **Router** (`route.js`-style block in the single file). It provides:
   - `parse(hash) → {path, segs, params}`
   - `navigate(path, params, {replace})`
   - `back()`
   - a `popstate` handler that re-renders from the URL
   - `history.state = {idx, key, parent, returnFocus}`

   Replace `go`/`nav`/`back()` call sites one by one. Today's `view` globals become derived from the route. `filters` becomes `route.params`. The Build add-picker gets its own namespaced params (`a_*`) so it no longer shares Explore's filters.
2. **Sheets**: reuse the existing `<dialog>` for alerts. Add a second `<dialog class="sheet">` for sheets. Both are opened only by the router when `params.sheet` is present, and closed by the router on pop. The `cancel` event (Escape) calls `history.back()`.
3. **Home search fix (P0-1)**: rename the function (e.g. `submitHomeSearch`) or bind with `addEventListener('submit', …)`. Navigate to `#/explore?q=…`.
4. **Surprise / Show another (P0-3)**: filter candidates to `state.region` and exclude the plans shown in this session (a ring buffer of the last 10 keys) before falling back.
5. **Swap (P0-4)**: candidates come from `DATA` in the same `region` and `cluster`, preferring the same price band and a different `cat` from the kept stop, plus `pairsFor(kept)`. Show 3 alternatives with the existing evidence and price labels. Retitle the plan from the current stops unless the user typed a custom name (`draftTitleCustom` flag).
6. **Acceptance tests** (Playwright, 390×844):
   - Every route in §1.2 cold-loads to the right view.
   - Back from a place detail returns to the same list page, scroll position ±20 px and filters.
   - Back closes an open sheet without changing the page.
   - No screen has more than 1 visible `.primary`.
   - No interactive element is under 44×44 px except inline prose links. Source links get `padding-block` to reach a 44 px box.
   - Each empty state renders a button.
   - With dark mode emulated, `--bg` resolves to `#140A0E`.
   - With reduced motion, `getAnimations().length === 0` after navigation.
   - The 5 jobs complete within the tap counts in §1.8.
