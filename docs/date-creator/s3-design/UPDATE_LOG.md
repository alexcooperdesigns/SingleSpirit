# Update log — Date Creator

> **STATUS (2026-12-05): HISTORICAL — DO NOT EXECUTE.** Superseded by the reconciled MVP v3 plan in `docs/date-creator/mvp/` and the canonical backlog `docs/date-creator/integration/2026-12-05/BACKLOG.md`. Founder decisions win where this file conflicts (e.g. no swipe card stack). See `docs/date-creator/handoffs/funny-johnson/HANDOFF.md` §5.

Newest first. Each entry: date · what changed · commit · evidence level · next. Append; never rewrite history.

## 2026-12-05 · S3 design planning package (docs only)

- Added the S3 "Royal Romance Premium" package in `docs/date-creator/s3-design/`: `GOD_PROMPT.md`, `PRD.md`, `MRD.md`, `TASKS.md`, `SUCCESS.md`, `LOOKALIKES.md`, this log, and `brand-board-reference.png` (approved brand board supplied by the owner).
- Moved the earlier QA-focused prompt to `docs/date-creator/prompts/S2_QA_GOD_PROMPT.md` (S2 track: real-browser QA, QA1 merge, venue tranches). S3 is the design track. They can run in either order, but **S3 should not start while another session is editing `index.html`.**
- Findings while planning: current app photos are hotlinked from many third-party hosts (OpenTable CDN, Wix, homes.com, Cloudinary, Simpleview and others) with unrecorded licenses. The release marker still reads "Royal Romance R2". Only mock-DOM tests have ever run.
- **No app code changed.** Docs live on the session branch `claude/funny-johnson-pvubgs`, not on `date-creator`.
- Next: run `GOD_PROMPT.md` in a fresh session; the owner answers PRD §11 open questions (stock people, API keys, single-file vs assets, favicon).

## Release history (from project notes, for orientation)

| Date | Release | Commit | Notes |
| --- | --- | --- | --- |
| 2026-12-05 | Current-location routing | `0d95f54` | Apple Maps starts at device location; all stops as ordered waypoints. 18 simulated route assertions. **Current HEAD.** |
| 2026-12-05 | Docs: cold start + guardrails | `71f7a26`, `bbd54ef`, `dbdc8fc` | AGENTS.md, context, resume handoff |
| 2026-12-05 | Royal Romance Signature | `0bca9a6` | Reference-derived crest, 5-tab nav, Home rebuild, search. 13 mock-DOM assertions. **Rollback target.** |
| 2026-12-05 | Royal Romance R2 | `edc95f6` / `6dcf59d` | Unique release file, visible build ID |
| 2026-12-05 | Royal Romance (first) | `0682258` | Vector crest approximation, tokens, motion |
| 2026-12-05 | Coast edition | `98cd7ca` / `9a2abdb` | 525 pairs, review rankings, 19 social ideas, mobile redesign |
| 2026-12-04 | Weekend edition | `049c2d4` | Live time edits; 371 places / 326 routes |
| 2026-12-04 | Initial planner | `eddfb36` | Route timing, photo links, inline saving |

## Template

```
## YYYY-MM-DD · <title>
- Changed:
- Commit / blob:
- Evidence (label): 
- Counts (places/pairs/routes/ideas):
- Lighthouse / axe:
- Image tally (venue/food/stock/illustration/removed):
- Open issues:
- Rollback:
- Next:
```
