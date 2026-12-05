# Branch handoff — `claude/tender-thompson-819iu3`

Protocol DC-INTEGRATION-01 · Stage A (branch contributor) · 2026-12-05
Readiness: **RECONCILED, ready for combined PR as evidence-only docs.** Nothing here asks for an app change.

## Identity

| Item | Value |
| --- | --- |
| Base (date-creator, re-fetched) | `0d95f5489aafb3fe0dad1835f152de9b61553e93` · `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` |
| Original audit commit | `01b15b1ef04c220c9bf05f6a2baca63182b4a8e3` (built on `main`, 13 behind) |
| Baseline merge | `9536a8f` merges date-creator into this branch, so the branch now contains the baseline. No force push. |
| Handoff head | The commit that adds this file. The exact SHA is posted to Notion page 11. |
| Diff vs date-creator | Docs only: `docs/date-creator/venue-audit/2026-12-05/*` and `docs/date-creator/handoffs/claude-tender-thompson-819iu3/*`. `index.html`, `brand-crest.svg`, `AGENTS.md` and the context docs are untouched (blob verified identical). |

## Classification of changes

| Change | Class | Why |
| --- | --- | --- |
| `venue_social_proof.{json,csv}`: 547 rows, one per stable venue ID | **evidence-only, ready to integrate** | Raw search-snapshot evidence. Not accepted app data. Matches current catalog IDs, names and regions (verifier 12/12). |
| `README.md` audit report | evidence-only, ready | Method, limits, flags, suggested corrections |
| `verify_audit.js` | ready (QA fixture) | Re-runnable integrity check against `index.html` |
| `triage_queue.json` (134 rows, P0–P3) | evidence-only, ready | Suggested order for the S2 venue tranche work |
| Suggested data corrections (README section) | **deferred → S2** | Proposals only. Each needs evidence review by stable ID before any app edit. |
| Importing ratings or links into `index.html` | **deferred → S2, blocked on owner and QA gates** | The protocol forbids bulk-importing unverified ratings |

## What the evidence is, and is not

- **Coverage by `evidence_level`:** 391 review · 66 press · 88 fallback · 2 none.
- **Strict coverage, counting only rows with a review-type link:** 366 review · 25 review_unlinked · 66 press · 88 fallback · 2 none.
- **Mirror links:** 213 of the 366 strict reviews link to an aggregator mirror (MapQuest, Wanderlog …), not to the original platform.
- **Sources:** web-search snippets from 2026-12-05, 116 existing in-app ratings and 224 rows from the private Notion research databases. Only public URLs were copied, never Notion links.
- **Not verified:**
  - Links were not opened, because the sandbox network blocks venue hosts.
  - No hours or parking were checked.
  - No new user testimonials were collected.
  - The audit does **not** verify all 547 venues.
- **Not reviews:** `best_link_kind` marks press stories, official sites, delivery listings and the one Maps-search link, so none of them is treated as a review.
- **Flags:**
  - 2 suspected closed, 3 moved, ~12 possible closures (P0).
  - 31 identity unclear (P1).
  - 30 mobile unverified (P2), 21 ratings without a review link (P2).
  - 35 areas, not venues (P3).
- **Duplicate candidates, not merged:** X096/X103 and X098/X101.

## Dependencies and conflicts

- **No file conflicts.** These are new paths only.
- **Snack branch:** no overlap with `date-creator-snacks-2026-12-04`. Its delta, and the gap between 97 Notion snack rows and 89 in the app, is not covered here.
- **Schema dependency for S2:** the app's review snapshot needs fields for `rating`, `count`, `source`, `link`, `link_kind`, `checked` and `status`. The S2 owner should map `venue_social_proof.json` onto that schema; nothing should be copied in raw.

## Other workstreams discovered during reconciliation (for the controller)

- **`claude/wizardly-meitner-klr6o9` @ `a91e112feae325dae22ab875608618a753401407`. Not in the register.**
  - Contents: the "Signature S3" MVP plan pack (`docs/date-creator/mvp/...`) and a concept commit about localStorage tolerance.
  - It is built from `main`, not date-creator. Its diff against date-creator **deletes `index.html`** and other baseline files.
  - Integrate its documents selectively. Never merge its tree.
- **PRs:** no open or closed PRs existed at reconciliation time.

## Owner decisions needed (from this workstream)

1. May S2 use these snapshots as display data, shown with source and date, after spot-verification? Or must every rating be re-read from the original platform first?
2. Is it acceptable to show figures read through a mirror (MapQuest/Wanderlog → Yelp)? Recommended: no, link out instead.
3. For the 35 areas that are not single venues, show district-level proof or none?

## Rollback

Docs only. Reverting the handoff commit, `9536a8f` and `01b15b1` restores the branch. The app baseline `0d95f54` and its rollback `0bca9a6` are unaffected.
