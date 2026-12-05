# Date Creator QA

Automated checks for the single-file app (`index.html`). Run from the repo root:

```bash
npm ci                      # axe-core + playwright (CI also runs: npx playwright install --with-deps chromium)
npm run qa                  # all checks, ~25 s
APP=path/to/other.html npm run qa:smoke   # run against another copy
```

| Script | Task | What it proves |
|---|---|---|
| `extract.mjs` | T02 | The one inline script parses (`node --check`). |
| `integrity.mjs` | T03 | 547 places (OC 219 / LA 86 / IE 107 / SD 135), 525 pairs (153/94/114/164) with resolvable, distinct endpoints and two different roles, 118 routes, 19 curated ideas, storage key `dateCreatorSoCal.v1`, and place/pair/route ID sets identical to the frozen baseline. |
| `smoke.mjs` | T04, T06, T07, T20, T41 | 7 views by rendered heading at 320/375/390/430/1440 px with no overflow or page errors; release label; no internal tool names or zodiac glyphs in the UI; Home search; Surprise me + Undo; save → reload; export → import; legacy and damaged saves. |
| `routes.mjs` | T28a | Apple Maps URLs for 1/2/3/8 stops in Build, Saved and share text: no source, destination = last stop, ordered waypoints, mode kept. URL-level only. |
| `a11y.mjs` | T05 | axe-core (WCAG 2.x A/AA tags) and sub-44px target count per view; fails only on regression against the baseline. |
| `screens.mjs` | evidence | Before/after screenshots at 390×844, 360×800, 1440×900. |

All browser checks run headless Chromium with the network blocked, so missing photos/fonts are expected and are not failures. None of this replaces real-device, Notion-embed or screen-reader testing.

`baseline/index.baseline.html` is the frozen pre-S2 app (`date-creator` @ `0d95f54`, blob `fd02b7e`, SHA-256 in `baseline/SHA256SUMS`). Never edit it.
