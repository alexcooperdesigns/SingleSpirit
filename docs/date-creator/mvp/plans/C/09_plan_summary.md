# 09 — Plan C summary (one page)

**Thesis:** the app's problem is hierarchy and trust, not missing features. The MVP should put one honest,
good date on the first screen, let users change it deliberately, and look the part. New data-hungry features
should wait until the data exists.

## MVP scope

**In (P0):** preservation and integrity tests · `#dc-system` design layer (tokens, 6-variant button
system, AA, 44px) · branded category art replacing "Photo unavailable" · **Suggested date card above the fold**
(daily-stable, data-derived "why") · **lock & swap a stop** · **bounded no-repeat with explicit exhaustion** ·
multi-step undo · always-useful venue sheet with evidence badges · **photo rights gating** + credits · copy
hygiene (no "Notion", no zodiac, new release label).
**In (P1):** preferences sheet (region incl. explicit "Any", budget cap, time of day, mood) · Build timeline
re-skin · share link `#plan=` · `.ics` · "We went" · 10 Commons landmark photos.
**P2:** mesh/sheen/parallax/view-transition polish · illustrative category tiles · legacy CSS cleanup.
**Out:** weather, travel-time/ETA, single total cost, opening-hours enforcement, accounts/sync, AI, map view,
monetization, catalog growth, `venues.json` split.

## Milestones

1. **M0 Safety net (2–3 days):** baseline copy, integrity + route scripts, fixed screenshot tooling, labels, hash aliases.
2. **M1 System + trust (1–1.5 weeks):** tokens, buttons, cards, sheet, art fallback, venue sheet, photo gating, credits.
3. **M2 Suggested date (1 week):** `suggest()`, hero card, lock & swap, no-repeat, undo, preferences.
4. **M3 Hand-off + polish (1 week):** timeline, share link, .ics, "We went", motion/graphics within the perf budget.
5. **M4 Prove it (2 + 4 weeks):** release QA gates, 10-person moderated test, 20-couple SoCal pilot.

## Top 5 risks

| # | Risk | Mitigation |
|---|---|---|
| 1 | Rights gating leaves most cards photo-less and the app feels less premium | Strong branded art; 10+ Commons landmarks; venue permission emails; owner decides flag default |
| 2 | New CSS layer collides with 49 legacy `!important`s and 4 token sets | Append-last layer, `dc-` prefix, `:where()` resets, remove only blocking declarations, screenshot diffs |
| 3 | Suggestion quality is weak (pairs uneven, prefs sparse because of unknown prices) | Evidence-weighted scoring, unknowns pass-and-label, swap instead of reroll, measure acceptance in sessions |
| 4 | Breaking saved data or backups with new state fields | Optional fields, `cleanState` sanitising, `importBackup` whitelist, old-backup import test, baseline rollback |
| 5 | Venue facts go stale and cause failed visits, which destroys trust | Evidence badges with dates, tranche verification in parallel, diary "anything wrong?" metric ≤5% |

## Where Plan C most disagrees with Build Kit v2

1. **Phase 3 "deep features" build on data that doesn't exist.** Travel estimates need coordinates (0/547
   have lat/lng). Budget totals hit Unknown bands (166 of 372 base rows). "Plan for a time" needs hours (89/547).
   Open-Meteo weather is non-commercial on its free tier and adds a network dependency. Shipping these now
   creates *precision theatre*, which contradicts CLAUDE.md's honesty rules. Keep only lock & swap, share link,
   .ics and presets. Defer the rest until verification tranches supply the data.
2. **`data/venues.json` + "verification by exposure".** Splitting data into a fetched JSON breaks `file://`
   use and the single-file release (browsers block `fetch` of local files). Showing unverified data to users is not
   verification. Keep data inline, validate with a Node script, and verify through the tranche ledger.
3. **Photo pipeline ordering and the "Illustrative" stock fallback.** v2 puts Unsplash/Pexels images labelled
   "Illustrative" in the fallback chain for venues, and does not stop the 443 unlicensed hotlinks first. Plan C
   makes rights gating P0, never puts stock in a venue slot (branded art instead), and confines stock to
   category tiles. (A smaller note: call the hero "Suggested date", not "Tonight's date". "Tonight" implies
   open-now knowledge we don't have.)
