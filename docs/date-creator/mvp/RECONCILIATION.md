# Date Creator — Reconciled MVP plan ("Signature S3")

**Date:** 2026-12-05 · **Status:** proposal for owner approval. No app code changed.
**Baseline:** `date-creator` @ `0d95f54`, `index.html` blob `fd02b7ec` (byte-identical to the handoff package).

## 1. Inputs reconciled

| Plan | Author | Approach | Strongest contribution |
|---|---|---|---|
| **A** | Lead director (this session) | Ready-pool hero, CSS-only depth, design tokens + working concept | Measured that **8 real OC pairs are already fully source-checked**, and that ~15 more venue checks unlock ≥10 trustworthy pairs per region. `tokens.css`, `mvp-concept.html`. |
| **B** | Mirror sub-agent | "One good date, ready now" | The best task list (testable acceptance per row). Image-rights evidence (landmarks shown with hotel/real-estate/pilates photos). Measurement without a backend. |
| **C** | Mirror sub-agent | "Hierarchy and trust, not features" | Sourced MRD. 10 Wikimedia Commons venue photos with author and licence. `!important`/`:root` debt. Caught wrong view names in screenshot tooling. |
| **D** | Parallel session (S3 design package, branch `claude/funny-johnson-pvubgs`) | Premium design + motion + photography | Component set, wax-seal moment, visual QA rubric, brand-board fidelity. |
| **E** | Earlier session (Notion Build Kit v2) | 7-phase pro-app spec | Safety-net-first ordering, success metrics, lookalikes. |
| **Owner** | Design god prompt "Royal Romance in Motion" | Removable **Vibes layer** | Graphics built fully now, but removable in one cut. Adopted as the canonical prompt, with 12 evidence-based corrections (`GOD_PROMPT.md`). |
| UX-flow audit | Sub-agent | Navigation, back links, dead ends, motion spec | Its findings feed the routing rules in `GOD_PROMPT.md` Phase 2 (see `UPDATE_LOG.md`). |

## 2. Where all plans agree (locked decisions)

1. **The problem is hierarchy and trust, not missing features.** Home must lead with one ready date. Explore, Pair it, manual Build, Dates, Saved, Trends and Beach all stay.
2. **Safety net before redesign**: integrity script, Playwright smoke, legacy-save fixture, release-label fix.
3. **One design system**: tokens, a ranked button system with every state, chips, cards, sheet, toast, timeline, empty states, 44px targets, AA contrast.
4. **Lock one stop, swap the other.** Bounded no-repeat with an explicit exhaustion message. Undo everywhere.
5. **Honest place panel**: never empty; unknowns explicit; evidence badge.
6. **Single-file app stays.** No `data/venues.json` split, no backend, no keys in source.
7. **Storage key `dateCreatorSoCal.v1` untouched.** New prefs go in a separate key.

## 3. Conflicts and how they were resolved

| # | Conflict | A | B | C | D/E/Owner | **Decision** | Why |
|---|---|---|---|---|---|---|---|
| R1 | Graphics and motion in MVP? | CSS-only depth | Mesh/grain/foil P1, parallax P2 | Polish P2 | Owner: build fully now, removable | **Build the full Vibes layer in the MVP, as a removable layer that ships only after the Core layer passes its gates.** | The owner's explicit direction. Removability and the Core-first gate keep the risk contained. |
| R2 | Stock photos on venue cards | Labelled OK | Never | Never | E: labelled OK; D: captioned fallback | **Never in a venue slot.** Venue = licensed actual-place photo, else branded `dc-art`. Stock only on mood/category surfaces, labelled. | Project rules for the snack gallery forbid generic stock. A labelled stock photo on a venue card still misleads at a glance. |
| R3 | 443 unlicensed hotlinked images | Detail-only with credit | Blocklist high-risk hosts (P0) | Hide all (P0, flag) | D: audit, keep/replace | **Hide all by default (`SHOW_UNCLEARED_PHOTOS=false`). Re-enable per image only with licence/permission and a human subject check.** | Public repo, wrong-place evidence, no licence recorded for any image. The owner can override (Decision D2). |
| R4 | Hero pool | Ready pool (both stops checked) | Recommend with evidence count | Daily-stable suggest, evidence-weighted | Owner: "two real stops" | **Ready pool first; otherwise the best pair with a visible "Not yet checked" badge. Daily-stable pick for the same settings.** | Makes "trustworthy" literal. OC has 8 Ready pairs today. |
| R5 | Verification order | "Hero 15", then exposure | Rows 1–100 frozen | Tranche ledger | E: by exposure | **Tranche 0 = Hero 15 (unlocks ≥10 Ready pairs per region). Then tranches of 100 over the 318 pair endpoints, ordered by exposure. Then the 229 Explore-only places.** The 100-row tranche size the owner asked for is kept. | Puts verified data where users look first, without dropping the agreed batch size. |
| R6 | Weather, travel-time, budget totals, `.ics` | Out | Out | Out (`.ics` P1) | E: P1 | **Out of MVP. `.ics` is P1-stretch.** | 0/547 coordinates, hours 89/547, most prices unknown, Open-Meteo free tier is non-commercial. |
| R7 | Routes | Hash routes | `#builder?plan=` | `#plan=` | Owner: `#/home` | **Keep the existing hash names and extend them with `?params`.** | The app already routes this way. A new scheme breaks existing links. |
| R8 | Hero headline | "Tonight's date" | "Ready now" | "Suggested date" | D: "Picked for You" | **Eyebrow "Picked for you"; headline "Your date, ready to go."** No "tonight"/"open now" claims. | We have no live availability data. |
| R9 | North star measurement | Pilot | Pilot + local "We went" counter | Pilot diary + "We went" | E: per active couple | **Taken dates per pilot couple per month**, from local "We went" taps confirmed in the pilot diary. Local counters only, exported with the backup. No remote analytics. | No backend. Honest and measurable. |
| R10 | Device tilt | — | Desktop tilt P2 | — | Owner: tilt on Full | **Pointer and scroll parallax by default; tilt only after an explicit opt-in.** | Avoids an unprompted iOS motion-permission prompt. |
| R11 | Apple Maps multi-stop | Keep `route()` | At risk, add Google fallback | — | — | **Keep `route()`. Apple's unified Maps URL docs list a repeatable `waypoint` and current-location start when `source` is omitted. Add the Google `waypoints` URL as a secondary action. Confirm on a real iPhone.** | The primary source resolves the doubt. Real-device proof is still owed. |
| R12 | Dark mode | Midnight Royal tokens | — | — | Owner: yes, + toggle | **Light / Dark / Auto in Settings (default Auto).** | Owner direction. Ratios computed. |

## 4. The MVP: scope

**In (P0, must ship)**
1. Safety net + release label + copy fixes ("Keep sensitive notes in Notion", zodiac glyphs, R2 title).
2. Design-system Core layer: tokens (light + Midnight Royal dark), 6 button types × 6 states, chips, cards, sheet, toast, timeline, badges, `dc-art`, empty states, `#styleguide`.
3. Navigation: existing hashes plus params, deep links, Back/Escape (cold deep link goes Home, never out of the app), no dead ends, unknown hash → Home with a toast.
4. Home hero from the Ready pool: lock/swap, bounded "Show another", exhaustion message, multi-step Undo, daily-stable pick.
5. Honest place panel (QA1 port) with evidence badges. Best service only from service scores.
6. Image rights gating + `dc-art` fallback + credits screen. Food = food.
7. Build/Plan timeline: start time, 15/30 estimate gaps, budget bands, reorder, Save, Start route (unchanged `route()`).
8. Verification tranche 0 ("Hero 15").

**In (P1, MVP if time allows; Vibes ships after the Core gates pass)**
- Vibes layer (removable): aurora mesh, grain, foil shimmer, crest breathing, canvas sparkles, View Transitions, route-line draw, wax-seal save, header compress, scroll-driven reveals; Motion Full/Subtle/Off.
- Filters bottom sheet + active chips (Explore, Dates). Preferences sheet (region incl. "Any", budget, time, mood).
- Google Maps secondary hand-off. (Share by link moves to S4, per the control protocol; see §7.)
- 10 Wikimedia Commons venue photos. Labelled illustrative stock on category tiles.
- Brand assets (favicons, monogram, wax-seal SVG, OG image). Local pilot counters + "We went".

**Out (post-MVP):** weather, computed travel time/ETA, single total price, open-now/hours enforcement, accounts/sync, Google Places, booking/affiliate, AI generation, `venues.json` split, Mexican-snack generator, new regions.

## 5. Milestones and gates

| M | Name | Contents | Exit gate (evidence required) |
|---|---|---|---|
| **M0** | Safety net | T01–T07 | Integrity + smoke green on the untouched baseline; release label fixed |
| **M1** | Core look | Tokens, buttons, components, `#styleguide`, dark mode, `dc-art`, rights gating, honest panel | Styleguide screenshots approved; axe 0 serious; 0 targets < 44px; 547/547 panels non-empty; 0 requests to gated image hosts |
| **M2** | One good date | Ready-pool hero, lock/swap, no-repeat, undo, nav/back rules, Build timeline | Hero above the fold at 390×844 and 375×667; 5 key jobs within target taps; legacy saves load; Maps URL tests pass |
| **M3** | Vibes + share | Vibes layer, filter/pref sheets, share link, Commons photos, brand assets | "Vibes removed" build clean; Lighthouse a11y ≥95, perf ≥85, CLS ≤0.05; motion Off = 0 running animations |
| **M4** | Prove it | Real-device pass (iPhone Safari, Android Chrome, Notion embed), Hero 15 done, moderated test, OC pilot | `SUCCESS.md` launch criteria met; defect log with no open P0 |

Verification (tranche 0 = Hero 15, then tranche 1) runs in parallel from M1. It is research work, not code.

## 6. Owner decisions needed (defaults in bold apply if no answer)

- **D1** Ready-pool rule for the Home hero: **approve**.
- **D2** Hotlinked images with unknown licence: **hide all until cleared** / hide only high-risk hosts / keep.
- **D3** Unsplash/Pexels API key via the environment's secure credential form? **No: hand-pick and credit manually; Wikimedia/Openverse need no key.**
- **D4** Dark mode default: **Auto (follow the phone)** / Light.
- **D5** Packaging: allow an `assets/brand/` folder beside `index.html` for icons and the OG image: **yes, documented**.
- **D6** Couples in mood/hero stock photos: **only from behind or in silhouette; never on venue or food cards.**

## 7. Alignment with the owner's control protocol (DC-INTEGRATION-01, 2026-12-05)

The owner's control protocol sets the order: reconcile → combined PR → independent QA/QC → owner approval → execute. Releases are staged S2 → S3 → S4. Where it differs from this plan, the protocol wins. Changes made to this plan:

| # | Founder rule | Was in this plan | Now |
|---|---|---|---|
| F1 | Keep the current pairing/ranking as the pilot baseline; any change must be controlled, measurable and reversible | Ready-pool `recommend()` replaced the order | T21 runs behind a flag; off = the `date-creator` order. Local counters (T38) measure it |
| F2 | Don't encourage swipe-style rerolling | Vibes had a swipe card stack | Removed (T35, §4, `GOD_PROMPT.md`). "Show another" stays a button |
| F3 | No arbitrary regeneration cap | Bounded "Show another" with exhaustion | Compatible: no cap. No repeats until the pool is exhausted, then the user picks Start over or Browse |
| F4 | Share-by-link is S4: read-only, validated, size-limited | P1 in M3 | T31 moved to S4 / P2 |
| F5 | Apple Maps tests for 1/2/3/8 stops in Build, Saved and share text | 1/2/3 stops | T28 acceptance now covers 1/2/3/8 |
| F6 | S2 needs parking/access and recent-review fields for all 547, tranche of 100 first | Not in scope | New D05 |
| F7 | `tender-thompson` audit = raw evidence; triage closures and duplicates | Not covered | New D06 |
| F8 | Proposed CLS < 0.1 | CLS ≤ 0.05 | Kept the stricter target; both pass it |

### Crosswalk: milestone tasks → release stage
| Stage | Tasks |
|---|---|
| **S2 Signature Verified** | T01–T07 (safety net, R2 label, copy), T16 (honest panel, QA1 by stable ID), T20 (stable pair key, legacy tolerance), T41 (Home search fix), D00 Hero 15, D01 tranche 1, D05 parking/reviews, D06 audit triage, T40 (release QA, run per stage) |
| **S3 Royal Romance Premium** | T08–T15, T17 (design system, dark, icons, buttons, components, `dc-art`, rights gating, food rule, credits), T18–T19 (routes, Back), T21–T27 (recommended date, targeted lock/swap, Show another, Undo, timeline), T29–T30 (filter and preference sheets), T32–T37 (removable Vibes, motion levels, brand assets), D02–D03 (photos, rights triage) |
| **S4 Intelligent Planning** | T28 (Google secondary; the Apple route tests belong in S2), T31 share link, T39 `.ics`, X01 (weather, travel time, totals, hours) |
| **S5 Pilot** | T38 local counters + "We went", D04 pilot protocol |

M0–M4 still describe the build order inside S2–S3. They don't override the stage gates.
