# PRD — Date Creator MVP "Signature S3"

**Version:** 3.0 (reconciled) · 2026-12-05 · Supersedes Build Kit v2 PRD for MVP planning. Earlier PRDs are kept as history.

## 1. Problem
Planning a date takes research: where to go, what pairs well, whether it's open, what it costs. Couples default to the same places or give up. Date Creator already holds 547 SoCal places and 525 hand-made two-stop pairs, but the first screen shows brand art and a search box, not a date. Only 11 venues are source-checked, and 443 images are hotlinked with no recorded right to use them. The product has content; it lacks **hierarchy** and **trust**.

## 2. Promise
**Open the app and get a thoughtful, local, two-stop date in under a minute, with details you can trust and a clear note on what isn't confirmed.**

## 3. Users
| Persona | Need | Design implication |
|---|---|---|
| Rut-breaker couple, 25–40 (primary) | A good plan without research | Hero date, one primary action |
| Budget-conscious couple, 18–30 | Special without spending much | Free/low-cost dates treated as premium; budget bands |
| Structure-seeking / neurodivergent partner | Few choices, predictable steps, readable | One suggestion, targeted swaps, extra-readable mode, short copy |
| Planner partner (power user) | Pick a core place, build around it | Explore + Pair it + manual Build kept one tap away |

## 4. Goals and non-goals
**Goals:** premium, coherent look; under-60-second path to an accepted date; honest data presentation; licensed imagery only; no lost features or saves.
**Non-goals (MVP):** matchmaking, chat, accounts/sync, payments/booking, weather, computed travel times, live availability, remote analytics, AI generation.

## 5. Requirements

### P0 — must ship
| ID | Requirement | Acceptance |
|---|---|---|
| P0-1 | Safety net: integrity + smoke scripts, legacy-save fixture | Baseline green; any count/ID/storage diff fails; 7 views verified by heading, not by hash |
| P0-2 | Release label + copy fixes | Title/`data-release` = `signature-s3-YYYYMMDD`; no "Notion" or zodiac glyphs in UI |
| P0-3 | Design-system Core layer (`tokens.css`, appended last, `dc-` prefix) | Every screen uses tokens; 6 button types × 6 states in `#styleguide`; axe 0 serious; 0 targets < 44px |
| P0-4 | Dark mode (Light/Dark/Auto) and Motion (Full/Subtle/Off) in `dateCreator.prefs` | Contrast ratios recorded; `dateCreatorSoCal.v1` untouched |
| P0-5 | Navigation: existing hashes + params, deep links, Back/Escape, no dead ends | Every view deep-linkable; a cold deep link + Escape lands on Home in-app; unknown hash shows a toast; every screen has a back path and one primary action |
| P0-6 | Home hero from the Ready pool, with lock/swap, "Show another", exhaustion, Undo ≥5 | Above the fold at 390×844/375×667; locked stop never changes; no repeat until the pool is exhausted; exhaustion offers Start over / Browse; same pick all day for the same settings |
| P0-7 | Honest place panel (port QA1 `evidenceStatus`/`photoFallback`) | `openPlace(id)` for all 547 IDs renders a useful panel; unknowns explicit; badge as text, not colour only |
| P0-8 | Image rights gating + `dc-art` fallback + credits | 0 requests to gated images; no stock in venue slots (DOM check); food categories never show people |
| P0-9 | Build/Plan timeline | Start time, 15/30 "your estimate" gaps, band per stop, reorder, Save, Start route via unchanged `route()`; 1-, 2- and 3-stop URL tests pass |
| P0-10 | Verification tranche 0 "Hero 15" | Ledger rows with evidence URL + date for each venue; every region has ≥10 Ready pairs |

### P1 — MVP if time allows (Vibes after Core gates)
Removable Vibes layer · filter sheet + active chips · preferences sheet · Google Maps secondary hand-off · 10 Commons venue photos · labelled category stock · brand assets · local pilot counters + "We went" · `.ics` (stretch).

### P2 — after MVP
Share by link (S4: read-only, validated, confirm before replace) · Weather (commercial-compatible source) · travel time (needs coordinates) · hours enforcement · totals · partner voting · accounts/sync · Mexican-snack generator · regions beyond SoCal.

## 6. Key flows (target taps from cold open)
1. **Accept a date:** open → Plan this date → Start route = **2 taps**.
2. **Swap one stop, keep the other:** lock → Swap a stop = **2 taps**.
3. **Region + price → Pair it:** Explore → Filters → region/price → place → Pair it = **≤6 taps**.
4. **Manual 3-stop build + save:** Build → add ×3 → Save = **≤6 taps**.
5. **Saved date → Maps:** Saved → Start route = **2 taps**.

Today's baseline (UX-flow audit at `0d95f548`, headless): (1) 1 tap, but the wrong region in most runs; (2) 5 taps + ~1,760 px scroll; (3) 6 taps, random partner; (4) 5 taps + ~3,900 px scroll; (5) 2 taps + scroll. See `ux/flow_audit.md`.

## 7. UX principles
Content first, controls on demand · one hero action per screen · every screen has a way back · show uncertainty, never fake it · affordable looks as intentional as expensive · short words, big targets, calm motion that can be switched off.

## 8. Data and photo rules
See `GOD_PROMPT.md` (non-negotiables, Phase 4) and `PHOTOS.md`. In short: unknown stays unknown; a source check isn't a certification; venue slots show only licensed actual-place photos or `dc-art`.

## 9. Risks
| Risk | Mitigation |
|---|---|
| Hiding unlicensed photos makes the app feel bare | Premium `dc-art`; Commons photos for landmarks; venue permission emails |
| New CSS collides with 49 `!important` and 4 `:root` sets | Append-last, `dc-` prefix, screenshot diffs per screen |
| Ready pool too small outside OC | Hero 15 first; "Not yet checked" badge rather than hiding regions |
| Regression in a 525 KB single file | M0 scripts every phase; small commits; baseline copy |
| Vibes hurt performance or readability | Removable layer, transform/opacity only, Motion Off, Lighthouse gate |

## 10. Open questions
See owner decisions D1–D6 in `RECONCILIATION.md`.
