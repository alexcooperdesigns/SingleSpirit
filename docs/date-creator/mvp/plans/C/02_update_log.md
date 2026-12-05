# 02 — Update log

## 2026-12-05 — Planning session, Director C (independent mirror plan)

**Type:** planning and research only. No app source, git, GitHub or Notion changes. All output is in `plan_C/`.

### Reviewed
- `CLAUDE.md` (binding), `README.md`, `context/01–04`.
- `qa/runtime.js`: `home`, `randomPlan`, `pickDifferent`, `replacePlan`, `undoPlan`, `pairsFor`, `pairIt`,
  `combos`, `comboCard`, `builderPanel`, `schedule`, `savePlan`, `route`, `imageHTML`, `nextPhoto`, `credit`,
  `detailsSource`, `card`, `tile`, `cleanState`, `importBackup`, `shareLink`, `saved`, `render`/nav.
- `app/index.html` CSS structure (style blocks, tokens, keyframes, reduced-motion rules), `<title>`, release attribute.
- `qa/check_baseline.py`, `qa/baseline_results.json`. The earlier browser smoke run was blocked, so it is partial.
- Screenshots at 390×844 (home, home_full, dates, saved, explore, build) and `reference/approved_brand_board.png`.
- Web research (search only; direct fetches blocked by network policy): photo licences, Commons files,
  competitors, market signals, Open-Meteo terms.

### Observed (evidence)
1. **First screen has no date.** The brand hero occupies ~580 px. "Picked for your region" starts ≈ y 900 at 390×844.
2. **Featured Home date is deterministic** (`combos(region).find(all stops have IMAGES)`), so the same pair shows every visit.
3. **Dates screen:** tabs + region tiles + 3 filters fill the viewport. The first date is below the fold.
4. **`explore.png` and `build.png` are byte-identical to each other and show Home.** The capture script called
   `go('explore')`/`go('build')`, but view names are `discover`/`builder`, and `render()` silently falls back to Home.
   This is a tooling bug, but it also means deep links like `#build` land on Home. Proposed hash aliases.
5. **CSS debt:** 5 `<style>` blocks, 4 `:root` sets, ~189 unique hex colours, 49 `!important`. Small text at 13px.
6. **Contrast:** champagne `#D8B781` on ivory is 1.72:1, so it can never carry text/icons on light surfaces.
   `#8A6130` gives 4.95:1 as "gold ink".
7. **Images:** 443 IDs hotlinked from venue/press/CDN hosts with no licence recorded. OC33 credits a Reddit thread.
   Fallback text "{city} · Photo unavailable" over a legacy "✳" stamp. Zodiac glyph map `Z` still present.
8. **Off-brand legacy:** `CATART` pastel greens/purples, zodiac glyphs, prominent "♫ Music" pill in header.
9. **User-facing copy leaks internal tooling:** Saved says "Keep sensitive notes in Notion".
10. **Data limits that block Build Kit v2 Phase 3 features:** no lat/lng; hours 89/547; `band` Unknown on
    166/372 base rows; source links 111/547.
11. `importBackup()` whitelists keys, so new state fields must be added there and sanitised in `cleanState()`.
12. Open-Meteo's free API tier is **non-commercial only** (commercial use needs a paid plan) and requires CC BY 4.0
    attribution. That conflicts with the monetization roadmap and adds a network dependency.
13. Direct competitors exist (Cobble, Cupla, LoveTrack, Cupple, Best Date Ever) but none found leads with
    *hand-curated multi-stop local plans with explicit evidence*.

### Decided (Plan C positions)
- MVP = **hierarchy + trust + polish**, not new data-hungry features. Ship: suggested date above the fold, lock & swap,
  bounded no-repeat, multi-undo, always-useful venue sheet, rights-gated photos with branded art fallback,
  a consolidated design layer, then share link + .ics.
- **Cut from MVP:** weather, travel-time estimates, single-number budget totals, "plan for a time" enforcement,
  `data/venues.json` split, "verification by exposure".
- CSS strategy: append one `#dc-system` layer and do not rewrite legacy in MVP.
- Stock photos only on category/mood surfaces, labelled. Never in a venue slot.
- Suggestion stability: daily seed per region. Rerolls are bounded and exhaust explicitly.
- North star kept in spirit but measured per *enrolled pilot couple* (no analytics in MVP).

### Open decisions for the owner
1. `SHOW_UNCLEARED_PHOTOS` default in the public build (recommend `false`).
2. Allow an `assets/` folder beside `index.html` (recommend: not for MVP; SVG art only).
3. Pilot measurement via sessions + diary (recommended) vs. a privacy-first counter service.
4. Release label "Signature S3".
5. Whether to send venue photo-permission emails (generic project address needed).

### Not done / limits
- No code executed against the app beyond reading. No browser QA, no device tests.
- External URLs verified via search index only; not visually checked. Re-confirm before committing any photo.

### Next action
Owner reviews `09_plan_summary.md`. If approved, run god prompt Phase 0 and stop for report.
