# 02 — Update log (Plan B)

## 2026-12-05 — Planning session, Director B (independent plan, no code changes)

### Scope of this session
Independent planning pass for the Date Creator "Pro app" MVP. I did not edit any app file,
repo, Notion or GitHub. The only outputs are the 9 markdown files in `plan_B/`. Working
screenshots and two small Playwright measurement scripts are in `scratchpad/b_work/`. They
are not deliverables.

### Reviewed
- `CLAUDE.md` (binding), `README.md`, `context/01–04`.
- `app/index.html` (grep/sed only) and `qa/runtime.js`: `home`, `randomPlan`, `pickDifferent`,
  `replacePlan`, `undoPlan`, `pairsFor`, `pairIt`, `combos`, `comboCard`, `duo`,
  `builderPanel`, `builder`, `route`, `shareLink`, `saved`, `imageHTML`, `nextPhoto`,
  `credit`, `detailsSource`, `tile`, `card`, `art`, `go`, hash router, CSS `:root` blocks,
  reduced-motion rules, font link.
- `qa/location_audit.json` structure (547 rows; `status` field, 11 "official source checked").
- `qa/baseline_results.json`: the previous browser smoke test was **blocked** in that environment.
- Approved brand board PNG; provided screenshots (home, home_full, dates, build, saved).
- My own Playwright run (Chromium, 390×844, `file://`, no network images) of `discover` and
  `builder` views, because the provided `explore.png`/`build.png` are byte-identical to
  `home.png`. The capture script called `go('explore')`/`go('build')`, but the real view
  names are `discover`/`builder`.

### Observed (evidence)
1. **Hierarchy:** At 390×844 Home spends the whole first screen on brand hero + search +
   two CTAs. The first real date card starts at about y = 1,000 px (home_full.png). On Dates,
   the first pair is below the fold after the tabs, region cards and three filters.
2. **Static featured date:** `home()` always features the first combo with images
   (`OCP0` = Habana + Irvine Improv for OC). It never changes between visits.
3. **Region jump:** `randomPlan(true)` ("Surprise me") excludes the current region when a plan
   exists. `pickDifferent` only blocks an immediate identical repeat.
4. **Unstable pair identity:** combo IDs are index-based (`OCP0`…). The bounded no-repeat
   history needs a stable key (sorted stop IDs).
5. **Price data is mostly unknown:** of 547 places, 341 (62%) are `Unknown` band, 125 Free,
   23 Low, 41 Mid, 17 Treat. Only 89 have hours. There is no lat/lng.
   → Budget totals and travel estimates cannot be honest at MVP.
6. **Images:** 705 image entries in the inline `IMAGES` literal cover 371 IDs (443 at runtime)
   from 285 distinct hosts. Only 8 are Wikimedia. 141 images (123 IDs, 27 of them with no
   other image) come from Yelp, Tripadvisor, LA Times, Time Out, homes.com, LoopNet, MapQuest,
   airial.travel and similar hosts. None has a recorded licence. Offline, every tile becomes
   a burgundy "OC ✳ · Photo unavailable" block (see screenshots). This reads as broken,
   not as intentional.
   Spot check of landmarks: Griffith Observatory uses hotels.com and homes.com (real estate)
   images; Santa Monica Pier uses a pilates studio's image; La Jolla Cove uses
   `quartzmountain.org`, which may be the wrong place.
7. **Build page:** a 2-stop plan produces an 8,074 px tall page at 390 px. The plan panel
   sits after the "Random region"/"Shuffle" buttons. 20 of 134 interactive elements in that
   view measure under 44 px in one dimension (rough count, includes inline links).
8. **Copy leak:** Saved says "Keep sensitive notes in Notion". That names an internal tool
   in a public app.
9. **CSS debt:** four stacked `:root` blocks still carry the old pink/purple/celestial
   tokens. `art()` still prints zodiac glyphs (`Z` map) on category art.
10. **Release label:** title "Date Creator — Royal Romance R2", `data-release`
    "royal-romance-r2-20261205". No JS errors in my run.
11. **Explore count:** shows "545 places" because 2 dispensaries are behind the 21+ toggle.
    This is correct behaviour, but it differs from the 547 inventory. Document it so QA does
    not file it as a bug.
12. **Contrast math:** champagne #D8B781 on ivory measures 1.72:1. It must never be used
    for text on light surfaces. Burgundy/ivory is 11.1:1 and champagne/burgundy is 6.45:1.

### External research done (via web search; direct page fetch was blocked in this environment)
- Licence terms: Unsplash, Unsplash API guidelines, Pexels, Pexels API, Pixabay content licence
  and API, and Wikimedia Commons reuse. All are cited in `08_photos.md`.
- Specific photo pages on Unsplash/Pexels for 11 categories. Wikimedia Commons file pages for
  10 catalog venues, with author and licence taken from the search result text.
- Market and competitor sources (Census, National Marriage Project/Wheatley date-night report,
  app-store listings of date planners, Fever, Airbnb Experiences, Beli, Partiful, Wanderlog,
  Headspace) for `05_MRD.md` and `07_lookalikes.md`.
- Open-Meteo terms: free tier is **non-commercial only**.
- Apple Maps URL docs: the legacy scheme documents only `saddr`/`daddr`/`dirflg`. The
  current "unified map URLs" page did not expose waypoint parameters in search. The app's
  existing `waypoint` behaviour must be verified on device.

### Decisions (Plan B)
- **D1:** MVP = "one good date, now". Home's first screen shows one actionable plan for the
  selected region, plus lock/swap, bounded alternatives and undo. Everything else stays
  reachable but moves below the fold or into sheets.
- **D2:** Cut from MVP: weather, computed travel estimates, budget totals, `.ics`, occasion
  presets. Replace them with honest composition labels ("Free + Mid · 1 price unknown",
  "Gap 30 min · your estimate").
- **D3:** No stock photos on venue surfaces, ever. Stock (Unsplash/Pexels) is allowed only on
  category/mood tiles and empty states, labelled "Illustrative". Venue cards use the real
  photo when rights allow, otherwise branded SVG art labelled "Illustration".
- **D4:** P0 rights hygiene. Block hotlinks from aggregator/press/real-estate hosts by default.
  Add optional image metadata (`kind`, `licence`, `author`, `rights`, `subject`) without
  changing the tuple shape.
- **D5:** Keep the catalog inline. Validation scripts read the inline data. Do not split to
  `data/venues.json` in the MVP, because that would break the single-file contract.
- **D6:** The north-star proxy for the MVP is measured locally and in a moderated pilot, not
  with analytics infrastructure.
- **D7:** Share-by-link (hash with IDs) is in scope (P1) because it is cheap, private and
  backend-free. It never overwrites a draft silently.

### Open decisions for the owner
1. Keep or hide the 141 high-risk hotlinked images during the pilot (`SHOW_UNVERIFIED_IMAGES`)?
   I recommend hiding them.
2. Approve a multi-file packaging (`assets/` folder) for downloaded CC/stock images?
   Otherwise Wikimedia files are hotlinked from `upload.wikimedia.org` with attribution, and
   category stock photos are skipped.
3. Should the Home brand hero be removed from Home or kept as a compact band below the date?
4. Is in-person pilot recruitment (8–12 couples, SoCal) approved, and is a $25–$50
   thank-you gift card budget available? This is a hypothesis cost.
5. Should the "Music" control stay in the header or move into Saved/settings?
6. Pilot scope: OC only (219 places, 153 pairs, all 11 source checks) or all four regions?
   I recommend OC first.

### Not done / not verified
- No device testing. No live venue checks. Commons/Unsplash/Pexels pages were confirmed via
  search-index results, not by loading the page or viewing the image. Each image still needs
  a visual check before use.
- No Lighthouse run.
