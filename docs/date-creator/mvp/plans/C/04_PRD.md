# 04 — PRD: Date Creator MVP ("Signature S3"), Plan C

Status: proposal · Date: 2026-12-05 · Owner decision required on items marked **[DECIDE]**.
Scope: the existing static single-file app. No backend.

## 1. Problem

Couples in Southern California want to go out more. Choosing *what* to do is the hard part, more
than finding *where*. The current app has a good catalog (547 places, 525 curated two-stop pairs, 118 routes)
and strong power tools, but:

1. **No date is visible when the app opens.** At 390×844 the brand hero uses the first ~580 px. The first
   concrete date starts at ~900 px. The Dates tab is the same: tabs, region tiles and filters
   push the first date below the fold.
2. **Randomness substitutes for recommendation.** "Surprise me" picks a random pair and avoids only the
   immediate repeat. It may jump regions. The featured Home date is deterministic (the first pair with images),
   so it repeats every visit. Users must re-roll to find something acceptable. There is no "keep this stop,
   change that one".
3. **Trust gaps are visible.** Only 262/547 places have an address, 89 have hours, 111 a source link. The
   detail panel can be empty. Missing photos render as "Photo unavailable". 443 IDs hotlink scraped photos with
   no licence recorded (rights risk), and one cites a Reddit thread as its source.
4. **Visual system debt.** There are 5 stacked style blocks, 4 token sets, ~189 colours and 49 `!important`. Off-brand
   pastel category colours and zodiac glyphs remain from earlier brands. Small text is 13px.

## 2. Users (pilot)

| Persona | Need | Implication |
|---|---|---|
| **"Stuck in a rut" partners** (25–40, established couple, SoCal resident) | A good date in under a minute, without planning | One suggested plan first; swap one stop; save; Maps |
| **Budget-conscious young couple** (18–30) | Free/low-cost dates that still feel special | Budget cap; honest price bands; "Free" is first-class |
| **Structure-seeking / neurodivergent user** | Predictable UI, short copy, few choices at once, no surprise motion | Progressive disclosure; reduced motion; readable mode; no endless shuffle |
| **The planner partner** (power user) | Full control: pick a core place, pair it, edit times, share | Explore → Pair it → Build stays first-class in the nav |

Out of pilot: tourists, singles/matchmaking, groups, businesses.

## 3. Goals and non-goals

**Goals (MVP):** (G1) An acceptable date is visible and actionable at first paint. (G2) Change a plan
deliberately (lock, swap, another idea, undo) instead of re-rolling blindly. (G3) Every place has an honest,
useful detail view and only rights-cleared photos. (G4) A polished, coherent Royal Romance visual system
that meets AA. (G5) Carry the plan out of the app: Maps, share link, calendar.

**Non-goals (explicitly out):** accounts/sync/couples mode; backend or analytics SDK; live hours,
weather, traffic or travel-time estimates; total-cost calculation as one number; AI/LLM generation;
bookings/affiliate/partners/monetization; new regions; growing the catalog; a map view; push notifications;
native app wrappers; rewriting legacy CSS beyond what blocks new components.

## 4. Requirements

Priority: P0 = MVP blocker, P1 = MVP if time allows, P2 = post-MVP.

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| R1 | P0 | **Preservation.** All IDs, features, storage key, routing contract and backup format preserved | Integrity script passes (547/525/118/19, unique IDs, key `dateCreatorSoCal.v1`); route tests for 0/1/2/3 stops pass; a pre-upgrade backup imports and renders all saved dates |
| R2 | P0 | **Suggested date above the fold** on Home | At 320×640 *and* 390×844: plan title, both stops and the primary CTA are fully visible without scrolling (scripted check) |
| R3 | P0 | **Stable, explainable suggestion.** Uses the selected region only, unless "Any region" is chosen. Stable within a day (daily seed). "Why this works" uses data-derived statements only | Same suggestion on 5 reloads on one day. Region never changes without user action. A copy audit finds no adjective/claim that isn't in the data |
| R4 | P0 | **Another idea with bounded no-repeat** and graceful exhaustion | 30 consecutive "Another idea" taps in OC (153 pairs) give 30 distinct pairs. At exhaustion an explicit "Start over / Change preferences" state appears. `seen` persists across reloads |
| R5 | P0 | **Lock & swap a stop** | Locking A and swapping B 10× never changes A. Alternatives show "Curated pair" first, then "Nearby, not a curated pair". Empty alternatives show a message and never a dead end |
| R6 | P0 | **Undo** (multi-step, ≥5) for every plan replacement | Undo restores the exact prior plan + timing + title. Every replacement toast offers Undo |
| R7 | P0 | **Venue detail always useful** | For all 547 IDs the sheet renders: name, category, region/city, description, evidence status, address or "Address not on file", hours or "Hours not checked", price band or "Price unknown", duration labelled "estimate", Maps action, source links when present |
| R8 | P0 | **Photo rights gating** | With `SHOW_UNCLEARED_PHOTOS=false`, only photos with a recorded licence render. All others show branded category art labelled "No verified photo yet". Every rendered photo shows a credit linking to its source and licence. A Credits screen lists them all. **[DECIDE]** the flag default for the public build (Plan C recommends `false`) |
| R9 | P0 | **Design system + AA** | Tokens and button system per the god prompt. Every interactive target ≥44px at 320px. Text contrast ≥4.5:1, UI/focus ≥3:1. Visible focus. Reduced motion removes all transform/parallax/shimmer. axe: 0 serious/critical on 7 views + 3 sheets |
| R10 | P0 | **Copy and release hygiene** | Title/release marker updated in the candidate. "Notion" removed from user-facing copy. Zodiac glyphs and "Photo unavailable" removed. Hash aliases `#explore`, `#build` work |
| R11 | P1 | **Preferences sheet** (region incl. explicit "Any", budget cap, time of day → default start time, mood) | Defaults visible on Home ("Showing: …"). Unknown prices are never filtered out silently; they are labelled. Changing prefs recomputes the suggestion and keeps undo |
| R12 | P1 | **Build timeline** re-skin with editable buffer labelled as estimate, midnight crossing, ↑/↓ reorder | All existing timing behaviours pass the old tests. No "travel time" wording. "+1 day" shown when crossing midnight |
| R13 | P1 | **Share link** `#plan=` with validation and preview-before-replace | Round-trips 1/2/8 stops. Malformed links are rejected with no state change. Undo works after "Use this date" |
| R14 | P1 | **Add to calendar (.ics)** | RFC 5545-valid file. Imports in Apple Calendar and Google Calendar (manual, environment recorded) |
| R15 | P1 | **"We went"** marker on saved dates (local only) | Persisted, included in export/import, visible as "Went on {date}" |
| R16 | P1 | **Licensed landmark photos** for ≥10 IDs from Wikimedia Commons | Each has author, licence, file-page link, CSS-only overlays |
| R17 | P2 | Graphics polish (mesh, one-shot sheen, scroll-driven parallax, view transitions, heart burst) | Lighthouse mobile Perf ≥85, A11y ≥95, CLS <0.1. Effects absent under reduced motion |
| R18 | P2 | Illustrative category photos (Unsplash/Pexels) on **category/mood tiles only** | Labelled "Illustrative photo". Never in a venue photo slot. Never people as the subject for food |

## 5. UX flows

**F1 — First open → date in under 60 seconds (core).**
Open → Home shows the *Suggested date* card (region default OC or last used) → read 2 stops + why →
"Open this date" → plan timeline (Build view) with times from the combo's default timing → "Save date"
or "Open in Maps". Optional: "Swap a stop" / "Another idea" / undo.

**F2 — Not quite right → targeted change.**
Suggested date → lock the stop you like → "Swap a stop" → sheet with curated partners → pick → plan
updates, A unchanged → toast "Swapped. Undo".

**F3 — Exhausted pool.**
"Another idea" × n → "You've seen all 41 matching OC dates" → [Start over] [Change preferences].

**F4 — Power path (preserved).**
Explore → filter (region, price, category, sort incl. Best service, which uses the dedicated service score only)
→ place card → "Pair it" → plan → Build edits → save/share.

**F5 — Trust check.**
Any card → Details sheet → evidence badge + facts with explicit unknowns → "Open listing" / "Check
reviews" → back with focus restored.

**F6 — Hand-off.**
Build/Saved → Maps (current-location route, unchanged) · Messages/Share/Copy (text, unchanged) ·
Link (`#plan=`) · Calendar (.ics) → later "We went".

## 6. Information architecture (unchanged nav, re-ranked content)

Home: Suggested date (hero) → search → moods → more ways → regions → feed → brand band.
Explore / Build / Dates / Saved in the bottom nav. Trends, Beach, Weekends, OC walks via Home chips.
Preferences, Music and readable mode via the header sliders icon. Credits via the footer.

## 7. Dependencies and data notes

- No lat/lng exists, so there are no distances, travel estimates or "nearby" by geometry. "Nearby" means the same `cluster`.
- `band` is Unknown for a large share (166 of the 372 base rows), so budget filtering must treat unknown as pass-and-label.
- Hours exist for 89/547, so "Evening" preference only sets the start time and never claims places are open.
- Pair roles (`u,v` in `pairList`) give the "Taste + Shows" vocabulary for titles.

## 8. Open decisions **[DECIDE]**

1. Default of `SHOW_UNCLEARED_PHOTOS` for the public build (recommend `false`; app will look plainer
   until licensed photos are added).
2. Whether a sibling `assets/` folder is acceptable for ~11 illustrative category images (≈40 KB each),
   or category art stays SVG-only (recommend SVG-only for MVP; add photos in P2).
3. Pilot measurement method: moderated sessions + diary (recommended) vs adding a privacy-first
   counter service (not recommended for MVP).
4. Release label ("Signature S3" proposed).
