# Test evidence — claude/sleepy-franklin-j8gabx

Scope: **headless Chromium review of the unchanged baseline** (`date-creator` @ `0d95f5489aafb3fe0dad1835f152de9b61553e93`, `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3`). This branch changes no runtime code, so these results describe the baseline, not a candidate.

| Item | Value |
| --- | --- |
| Tooling | Node v22.23.5, Playwright 1.63.0, bundled Chromium (headless) |
| Command | `node docs/date-creator/handoffs/claude-sleepy-franklin-j8gabx/evidence/review-tour.cjs index.html` |
| Raw output | `evidence/review-tour-output.json` |
| Viewport | 390×844, deviceScaleFactor 1 |
| Run date | 2026-12-05 (run twice, identical results) |

## Results (observed)

| Check | Result |
| --- | --- |
| Page errors across 7 views (home, discover, dates, builder, beach, saved, trends) | 0 |
| Horizontal overflow (all 7 views) | none |
| Images without `alt` (Home) | 0 |
| Buttons without accessible name (Home) | 0 |
| Buttons/links with rendered height < 44px (Home) | **11** |
| `document.title` | `Date Creator — Royal Romance R2` (stale; should be Signature) |
| `data-release` | `royal-romance-r2-20261205` (stale) |
| Explore default count | `545 places · 116 rated` — 547 minus the 2 entries behind the 21+ opt-in |
| Dates default (OC) | `153 dates` (matches OC pair baseline) |

## Not tested / blocked (not passes)
- External images and web fonts were blocked by the sandbox network; "Photo unavailable" in this run is **not** evidence of broken live images.
- No physical iPhone/Android, Notion embed, CDN, Maps handoff, keyboard or screen-reader testing.
- No data-integrity script run on this branch (none exists yet in the repo).
