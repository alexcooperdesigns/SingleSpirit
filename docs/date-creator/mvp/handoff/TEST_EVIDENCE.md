# Test evidence — `claude/wizardly-meitner-klr6o9`

Evidence levels: **source** (read in code) · **headless** (Playwright/Chromium in a sandbox) · **web** (primary docs) · **device** (person, real phone: none so far).
Tools: Node v22.23.5, Playwright 1.63.0 with its bundled Chromium. Run 2026-12-05.

## Concept (`design/mvp-concept.html`, sha256 `22dadfb8…0b5045`)
| Check | Command | Result |
|---|---|---|
| Screens, overflow, small targets, errors (390×844 + 1440 desktop) | `node concept_shots.js <concept> <out>` | 0 targets < 44px · overflow false · 0 page errors (mobile, desktop) |
| Cold deep link `#place?id=OC07` + Escape | `node deeplink.js <concept>` | Opens Noguchi Garden; Escape → `#home` (stays in app) |
| Show another / Undo | same | Show another → "Cuban dinner & a comedy show"; Undo → "Dumplings & a sculpture garden" |
| Both stops locked | same | Note "Both stops are locked. Unlock one to swap it." |
| Exhaustion | same | "You've seen every nearby option for this stop." + Start over / Browse all of OC; no silent reset |
| Maps href | same | `maps.apple.com/directions`, destination = last stop, `waypoint` = first, no `source` |
| Prefs storage | same | Only `dateCreator.prefs` written; `dateCreatorSoCal.v1` untouched |
| Back paths | `node back2.js <concept>` | place → builder → home; empty Saved CTA → home; browser back ×2 → home; 0 errors |

The scripts are session scratch files, not committed. They can be committed under `qa/` in S2 (T04) if the controller wants them.

## Catalog facts used by the plan (at `0d95f548`)
| Fact | Level |
|---|---|
| 547 places (OC 219 / LA 86 / IE 107 / SD 135), 525 pairs, 0 JS errors | headless (runtime `DATA`) |
| Field coverage: addr 262, hours 89, src 111, website 1, no lat/lng | headless |
| 8 of 525 pairs have both stops QA1-checked, all OC; 318 distinct pair endpoints | headless (`combos()`) |
| About 15 more checks give ≥10 Ready pairs per region | headless (greedy over `combos()`) |
| `IMAGES` covers 443 IDs, hotlinked, no licence recorded | source |
| Router hashes `#home #discover #builder #dates #saved #beach #trends`; unknown → Home silently | source |
| Apple unified Maps URL: repeatable `waypoint`; no `source` = current location | web (developer.apple.com) |

## Not tested
Real iPhone Safari, Android Chrome, Notion embed, the Maps hand-off on a device, real external images (blocked here), Lighthouse, axe on the app.
