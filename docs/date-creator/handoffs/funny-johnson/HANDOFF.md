# Branch handoff — `claude/funny-johnson-pvubgs`

Protocol DC-INTEGRATION-01 rev 1 · Stage A (branch contributor reconciliation) · 2026-12-05
**Readiness: RECONCILED.** Docs only. No app code, data or release pin changed. Nothing merged or deployed.

## 1. Identity

| Item | Value |
| --- | --- |
| Branch | `claude/funny-johnson-pvubgs` |
| Head before handoff | `131c89b4b9557f16cbf15c5db76b3c29ccb26645` (handoff commit goes on top; final SHA in Notion 11) |
| Base | `date-creator` @ `0d95f5489aafb3fe0dad1835f152de9b61553e93`, `index.html` blob `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` (read back) |
| Merge base | `c2e1297` (shared root commit; this branch was created from `main`, not `date-creator`) |
| Ahead / behind | 2 ahead (3 after this handoff) / 13 behind |
| Merge test | `git merge-tree` against `date-creator`: **clean, additions only** |

## 2. Commits

| SHA | What |
| --- | --- |
| `173a2be` | S2 "Signature Verified" QA God prompt (Notion IDs removed because the repo is public) |
| `131c89b` | S3 "Royal Romance Premium" design package + brand board image; moved the S2 prompt into `docs/date-creator/prompts/` |

## 3. Classification

| File | Disposition | Why |
| --- | --- | --- |
| `prompts/S2_QA_GOD_PROMPT.md` | **Evidence-only (historical)** | Superseded by protocol stage D/S2. Conflicts with the protocol: tells the agent to fast-forward `date-creator` and to run tranches by row order (C7). |
| `s3-design/GOD_PROMPT.md` | **Evidence-only (historical)**, conflicts C1–C6 | Already absorbed as "Plan D" by MVP v3 on `claude/wizardly-meitner-klr6o9`, whose reconciled prompt is more complete |
| `s3-design/PRD.md` | Evidence-only | Duplicates Build Kit v2 PRD / MVP v3 PRD. Unique bits: licence table §7, open questions §11 |
| `s3-design/MRD.md` | Evidence-only | Duplicates; MVP v3's MRD is sourced, mine is hypothesis-only |
| `s3-design/TASKS.md` | Evidence-only, crosswalk below | No task without an existing ID except the visual rubric |
| `s3-design/SUCCESS.md` | **Ready to integrate: §2 visual rubric only** | 10-criterion screen rubric not in Build Kit D. Its CLS target conflicts (C6) |
| `s3-design/LOOKALIKES.md` | Evidence-only | Unique bits: pattern-to-screen map §3, photo search terms §5 |
| `s3-design/UPDATE_LOG.md` | Evidence-only | Release history duplicates context docs |
| `s3-design/brand-board-reference.png` | **Blocked: owner decision D-FJ1** | 3.0 MB approved brand board supplied by the owner; on no other branch; contains AI-generated people imagery; public repo |

**Rejected:** none. **Deferred:** all S3 execution items (owned by the MVP v3 plan once authorized).

## 4. Backlog crosswalk (this branch → Build Kit v2 F task IDs)

| This branch | Build Kit F | Note |
| --- | --- | --- |
| T0.2 integrity baseline | #1 | |
| T0.3, T6.2 Playwright suite | #2 | |
| (CI) | #3 | not in mine |
| T5.4 release marker | #4 | |
| T1.1–T1.2 tokens | #5 | |
| T1.3–T1.4 buttons, chips | #6 | |
| T1.8 icon set | #7 | |
| T1.5, T1.7 cards, sheet, toast, skeleton, empty | #8 | |
| T2.1 Home hero | #9 | |
| T2.2 filters | #10 | |
| T2.3 detail + unknowns | #11 | |
| T2.4 Build timeline | #12 | |
| — lock & swap | #14 | gap in my package |
| T4.2 photo-source decision | #28 | |
| T4.6 venue photos (Commons) | #29 | |
| T4.3 stock mood photos | #30 | |
| T4.4, T4.8 fallback + credits | #31 | |
| T6.3–T6.4 Lighthouse/axe | #32 | |
| T4.7 / snacks | #33 | #33 already done (Punto Culichi is in the live source) |
| T7.3 Notion link + embed | #34 | |
| T1.9 styleguide, T3.1 motion setting, T3.6 wax seal, T5.1–T5.3 brand assets, T0.5/T4.5 image audit | none in F | All present in the MVP v3 plan (Core/Vibes layers, R3) |
| **T6.1 visual rubric scoring** | **none** | **Proposed new canonical task** |

## 5. Conflicts (resolve against founder decisions)

| # | This branch says | Authority says | Proposed resolution |
| --- | --- | --- | --- |
| C1 | Shuffle as swipe card stack | Founder: don't encourage swipe addiction; bounded alternatives | Follow founder / MVP v3 (bounded "Show another", lock/swap) |
| C2 | "Tonight in {Region}" rail | MVP v3 R8: no tonight/open-now claims | Drop |
| C3 | Captioned stock fallback allowed on venue cards | MVP v3 R2: never in a venue slot | Follow R2 |
| C4 | Keep existing on-subject hotlinked photos | MVP v3 R3: hide all uncleared by default | Follow R3 |
| C5 | Optional `assets/` + manifest split | MVP v3: single-file stays; protocol: generated single file after equivalence tests | Follow protocol |
| C6 | CLS ≤ 0.05 | Protocol: CLS < 0.1 | Use protocol; 0.05 as stretch |
| C7 | Tranches by row 1–100 | Exposure-ordered (Build Kit #25, MVP v3 R5) | Follow exposure order |

## 6. Integration instructions for the controller

Minimal path (no app impact): on the integration branch run
`git checkout 131c89b4b9557f16cbf15c5db76b3c29ccb26645 -- docs/date-creator/prompts docs/date-creator/s3-design ':!docs/date-creator/s3-design/brand-board-reference.png'`
(include the PNG only if the owner approves D-FJ1), then add the handoff folder from the final head. A merge also works (additions only). **Never** take any app file from this branch; it has none.

## 7. Registry gap found

`claude/wizardly-meitner-klr6o9` (head `a91e112`, 2 commits, 13 behind, `docs/date-creator/mvp/` incl. a design concept and `tokens.css`) is **not in the page 11 register**. It is the canonical reconciled S3 plan and supersedes most of this branch. Also note there are two Notion pages numbered "11" (MVP Plan v3 and Execution & Integration Control).

## 8. Owner decisions needed

- **D-FJ1** Commit the brand board PNG to the public repo? *Default: no; keep it in Notion and reference it.*
- **D-FJ2** Include this S3 package as historical docs, or exclude in favour of MVP v3? *Default: include under its current path, marked superseded.*
- **D-FJ3** Adopt the §2 visual rubric from `SUCCESS.md` into canonical success criteria? *Default: yes.*

## 9. Risks

Running a stale prompt from this branch would contradict founder decisions. Mitigation: superseded banners added to both prompts in the handoff commit. No runtime risk.
