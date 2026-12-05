# 04 — PRD: Date Creator SoCal, "Signature Pro" MVP (Plan B)

Status: proposal · Owner: product owner (TBD) · Date: 2026-12-05 · Platform: static single-file web app

## 1. Problem

Couples who want to go out lose the evening to choosing. "What should we do?" turns into
scrolling, comparing and negotiating. The current app has the raw material: 547 places,
525 curated two-stop pairs, 118 longer routes, manual Build, Apple Maps handoff, and
saved memories. But it hides that material behind a brand hero, filters and region tiles.
A first-time visitor at 390×844 sees no date on the first screen. A returning visitor
sees the same featured pair every time. To get an alternative, the user rerolls the whole
date, sometimes into another region. The data is also uneven: 62% of places have no price
band, 84% have no hours, there are no coordinates, and image rights are unrecorded. Any
"smart" claim about cost, travel time or quality would be invented.

**Job to be done:** *"When we have a free evening or weekend afternoon and no plan, give us
one good, doable date nearby that we both feel fine about, fast, and let us tweak it
without starting over."*

## 2. Users

| Segment | Description | MVP priority |
|---|---|---|
| **Primary: the planner partner** | Partner (25–40, SoCal resident) who usually ends up planning. Mobile, short on time, values not having to research. Includes neurodivergent users who benefit from predictable structure and short, plain copy. | Design target |
| Secondary: the browser | Enjoys exploring places by region, price and category, then building a custom outing. | Keep fully working (Explore, Pair it, Build) |
| Secondary: the low-budget couple | Wants free/low-cost but intentional dates (park + matcha + shop). | Budget preference + "Free" first-class |
| Out of scope | Singles seeking matches, groups/events, tourists booking tickets | Not targeted |

Accessibility users (screen reader, keyboard, low vision, reduced motion, dyslexia) are part
of every segment, not a separate one.

## 3. Goals and non-goals

**Goals (MVP)**
1. A ready, region-correct date is visible and actionable on first load, above the fold.
2. A disliked stop can be fixed in ≤ 2 taps while the liked stop stays (lock & swap).
3. Alternatives never repeat until the eligible set is exhausted. Exhaustion is explained.
4. Every place shows useful, honest information, including explicit unknowns.
5. Visual quality matches the approved Royal Romance board: tokens, buttons, timeline,
   depth and motion, all accessible.
6. Zero regressions in existing features, IDs, counts and stored data.

**Non-goals (MVP)**
- Accounts, sync, couples collaboration, backend, analytics SDKs.
- Weather, computed travel time/ETA, budget totals, opening-now claims, bookings, payments.
- New catalog volume, and new regions beyond SoCal.
- Stock photos standing in for venues.
- WebGL/3D engines.

## 4. Scope

| In (MVP) | Out (later / hypothesis) |
|---|---|
| Home "Your date" hero, compact context chips, 2 more ideas | Personalised learning across devices |
| Preferences sheet (region, when, budget, mood) | Quiz onboarding |
| Recommendation scoring with "Why this date?" | Popularity/trending claims |
| Lock & swap one stop; bounded "Different date"; Undo | Unlimited reroll |
| Always-useful place panel + evidence chips | Live hours/availability |
| Image honesty: rights metadata, blocklist, branded art fallback, credits | Licensed photo library/CDN |
| Build timeline restyle, gap stepper, Maps handoff note | Route optimisation, ETA |
| Share-by-link (hash IDs) with confirm | Shared editing |
| Design system: tokens, buttons, chips, cards, sheets, timeline, motion, skeletons, empty states | Theming/dark mode (P2) |
| Local pilot counters (opt-in export) | Remote analytics |
| Title/version fix, copy fixes | Rename/rebrand |

## 5. Requirements

### R1 Home leads with one date (P0)
- R1.1 On load, Home renders the top-ranked pair for `state.prefs.region` (default
  `state.region`, initially OC). Acceptance: at 390×844 and 375×667 the date title, facts row
  and "Open this date" button are fully visible without scroll. At 320×568, title and button
  are visible.
- R1.2 The facts row shows only computable facts: span "~2 h 30 min (estimate)" (durations +
  default gaps), price composition ("Free + Mid", "1 price unknown"), and evidence ("2 of 2 have
  sources"). Acceptance: no currency totals and no travel minutes anywhere in Home.
- R1.3 The "Why this date?" disclosure lists the scoring reasons from real fields
  (roles, mood match, budget match, evidence, history). Acceptance: every reason maps to a
  code path. Unit test with three fixtures.
- R1.4 The Home pick is stable for a calendar day and preference set (seeded). Acceptance:
  reload gives the same pick. Changing a preference changes it.
- R1.5 Brand presence: crest + wordmark in header. The large hero moves below the date as a
  ≤ 160px band, or is removed (owner decision).

### R2 Alternatives without endless reroll (P0)
- R2.1 "Different date" advances through the ranked list for the region and preferences. It
  never repeats a stable pair key until all eligible pairs have been shown. Acceptance:
  153 consecutive OC taps give 153 unique keys, then the exhaustion notice.
- R2.2 Exhaustion notice offers "Start over" (clears history for that region) and "Widen"
  (opens the preferences sheet). No silent reset.
- R2.3 Every change goes through `replacePlan`. Undo toast is offered. `undoPlan` restores plan,
  timing, title and mode exactly.
- R2.4 "Surprise me" (cross-region) remains available in Dates and More ways.

### R3 Lock & swap (P0)
- R3.1 Each stop has a lock toggle (`aria-pressed`). Locked stops never change through
  swap or Different date (Different date with a lock filters to pairs containing the locked stop,
  using `pairsFor`). If none remain, show a notice.
- R3.2 "Swap" opens a sheet with ≤ 5 alternatives: same cluster first, then same city, in a
  compatible role/category, not already in the plan and not previously rejected in this session.
  Acceptance: scripted test on 20 random plans; the rejected ID never reappears.
- R3.3 Swapped plans that are not a curated pair are labelled "Your mix" (not "curated").

### R4 Honest place information (P0)
- R4.1 `openPlace` shows Area, Address (or "not verified" + Maps search), Hours (or "not
  listed"), Price (or "unknown"), Suggested time, Reviews (snapshot + date/provider, or none),
  Source links (or "none yet"), Evidence chip. Acceptance: all 547 render ≥ 5 rows.
- R4.2 "Best service" ranking uses only the dedicated service score (38 places). Unknown is
  excluded, never treated as zero (existing behaviour preserved and tested).
- R4.3 Mobile vendors show "Confirm location before you go".

### R5 Image honesty (P0)
- R5.1 Optional image metadata (`kind`, `licence`, `author`, `credit`, `rights`, `subject`).
- R5.2 Default-blocked hosts are never requested. Fallback is branded category art labelled
  "Illustration — not a photo of this place".
- R5.3 Food categories never render images whose subject is people.
- R5.4 A Credits view lists the author, licence and source of every rendered image.
- R5.5 Stock/illustrative photos never appear on venue cards, details or timelines.

### R6 Build timeline (P0/P1)
- R6.1 Mobile: plan first, then search/results. Desktop ≥ 960px: two columns, sticky plan.
- R6.2 Numbered timeline with time ranges, transfer rows ("Gap 30 min · your estimate",
  ±15 stepper), next-day badge, lock/swap/details/move/remove per stop.
- R6.3 Maps: existing `route()` semantics unchanged (last stop = destination, earlier stops =
  ordered waypoints, no source), plus a device-dependence note and a per-stop list fallback.
- R6.4 Save, Save a copy, Clear (danger style, with undo), share, poster export all work.

### R7 Share by link (P1)
- R7.1 `#builder?plan=ID,ID&t=HHMM-minutes&m=mode&n=title`, max 8 validated IDs.
- R7.2 Opening a link shows a confirm sheet. Accepting uses `replacePlan` (Undo available).
  Invalid IDs are dropped and reported.

### R8 Design system and motion (P0 tokens/buttons, P1 rest)
- Tokens, buttons, chips, cards, sheet, timeline, skeleton, toast and empty states exactly as
  specified in `01_god_prompt.md`. Acceptance: axe 0 contrast violations; 0 targets under 44px
  on main views; no animation under reduced motion; CLS < 0.1.

### R9 Integrity and privacy (P0)
- Storage key, IDs, counts and features preserved. Old backups import. No new network calls
  except images and fonts. No location requested by the app. No internal tool names in copy.

### R10 Pilot instrumentation (P1)
- `state.metrics` counters (open, accept, swap, different, save, maps, share, went). Local only,
  shown in Saved → "Your stats" with Export and Reset. No content or identifiers in counters.

## 6. UX flows

**F1 First visit (target < 60 s to an accepted date)**
Open → Home shows "Your date in Orange County" → read facts → *Open this date* → Build
timeline → *Open route in Apple Maps* or *Save*.

**F2 Fix one stop**
Home or Build → tap lock on the liked stop → *Swap* on the other → sheet with ≤ 5 alternatives
→ pick → toast "Swapped · Undo" → continue.

**F3 Change context**
Tap context chips "OC · Today · Any budget" → sheet: Region LA, When "Tonight 7 PM",
Budget "Free–Low" → *Show date* → Home re-ranks; assumptions line updates.

**F4 Browse power path (unchanged, restyled)**
Explore → filter region/price/category/search → place card → *Pair it* → Build. Or
*+ Add* several places → Build → reorder → save.

**F5 Exhaustion**
*Different date* ×N → notice "You've seen all 153 Orange County dates for these settings" →
*Start over* or *Widen*.

**F6 Shared link**
Friend opens link → confirm sheet "Open shared date: A + B?" → *Open* → Build (own draft kept
in Undo).

**F7 Offline / images blocked**
Every tile shows branded art + label. The app stays fully usable.

## 7. Dependencies and risks
See `09_plan_summary.md` for the top risks. Key dependency: the device-level behaviour of
Apple Maps waypoints (verify on iOS 17/18). Key data constraint: 62% unknown price, no
coordinates.

## 8. Release criteria
See `06_success.md` §2 (MVP launch criteria).
