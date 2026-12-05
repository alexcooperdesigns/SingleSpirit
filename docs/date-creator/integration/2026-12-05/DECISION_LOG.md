# Date Creator — decision log (integration, 2026-12-05)

Protocol DC-INTEGRATION-01, stage B. Earlier decisions are kept in their source documents and are not rewritten here; this log records what the owner decided at the integration gate and the defaults that apply where no answer was given.

## Owner decisions, 2026-12-05

| ID | Question | Decision | Effect |
|---|---|---|---|
| OD-1 | Wait for the App visibility (sleepy-franklin) handoff, or proceed? | **Proceed.** | Branch integrated at `16eb502`; its Notion handoff is recorded as missing. Later commits on that branch are not in this PR. |
| OD-2 | Open the combined draft PR against `date-creator`? | **Yes.** | Draft PR opened. Not a release; merge and deploy need QA acceptance and a separate owner approval. |
| OD-3 | Can review ratings be shown in the app (tender-thompson Q1)? | **Yes, and service ratings too.** | Backlog R01 (S2). Each shown rating carries score, review count, source name, the date the review data was read, and a link. A service rating is shown only where a source gives a dedicated service score; it is never derived from an overall score. |
| OD-4 | Can ratings read through mirror/aggregator sites be shown, or only linked (tender-thompson Q2)? | **Yes, especially for service, food quality and hygiene.** Supersedes the branch's "link out" recommendation. | Backlog R02 (S2). Show with a "via ‹site›" label naming the mirror and, where known, the original platform. Hygiene comes from official county health inspection records where available; quality and service only from sources that score them separately. |
| OD-5 | Should the 35 area entries show district-level proof (tender-thompson Q3)? | **Yes.** | Backlog R03 (S2). Proof is labelled as covering the district/area, not one venue. |
| OD-6 / D-FJ1 | Commit `brand-board-reference.png` to the public repo? | **No.** | Excluded from this PR. The image stays on branch `claude/funny-johnson-pvubgs` @ `32fad13` and in the private Notion brand page. Docs that mention the file name (`s3-design/GOD_PROMPT.md`, `PRD.md`, `LOOKALIKES.md`, `mvp/GOD_PROMPT.md`) are left unedited as historical text; the reference resolves to the private copy. |

### Guard-rails that still apply to OD-3 / OD-4

These come from the founder non-negotiables and do not undo the decisions above; QA checks them.

- Raw strings from the audit are never imported as numeric scores. A rating enters the app only after it is re-read and normalised into the accepted layer (raw → accepted → app field stay separate).
- No "live reviews" claim: ratings are labelled as snapshots with a date.
- A Google Maps search link, a press story or an official site is not a review.
- The audit's 213 mirror-sourced figures (of 366 strict reviews) may be shown under OD-4, labelled "via ‹site›". Whether the mirror site's terms allow republishing its figures is a QA item, logged as risk K1 in the QA plan.

## Defaults applied (no answer given; owner can override)

| ID | Source | Default applied |
|---|---|---|
| D-FJ2 | funny-johnson | S3 package included as historical docs, bannered "do not execute". |
| D-FJ3 | funny-johnson | 10-criterion visual rubric (`s3-design/SUCCESS.md` §2) adopted as backlog V01. |
| D1–D6 | `mvp/RECONCILIATION.md` §6 | Recorded as **pending**, with their stated defaults, until S3 starts: Ready-pool hero; hide uncleared hotlinked images; no Unsplash/Pexels keys; dark mode Auto; `assets/brand/` folder allowed; couples only from behind/silhouette. |

## Decisions still needed (logged, not blocking this PR)

| ID | Question | Controller's proposed default |
|---|---|---|
| DN-1 | Two token sets exist: `mvp/design/tokens.css` (wizardly-meitner) and `design/mockups/styles.css` (sleepy-franklin). Core brand colours match; derived ramps differ (e.g. gold text `#8A6A33` vs `#6E5223`, muted ink `#5E5552` vs `#5A504D`). Which is canonical? | `mvp/design/tokens.css` is canonical (it belongs to the canonical MVP plan). Take sleepy-franklin's contrast-checked values where they score higher, during T08. |
| DN-2 | Build Kit F22 (move catalog to `data/venues.json` + build to one file) conflicts with MVP locked decision 6 ("single-file app stays"). The protocol allows source/data separation only after behaviour-equivalence tests. | Deferred to after S3; single file stays for S2–S3. |
| DN-3 | sleepy-franklin proposes moving Beach and Trends under Home and Explore (tab IA). The founder rule is to keep every current feature reachable. | Allowed only if both stay directly reachable in one tap; decide in S3. |
| DN-4 | sleepy-franklin's Home card says "Your date idea · This afternoon"; MVP R8 says "Picked for you / Your date, ready to go" with no time claims. | Use R8 wording; the time-of-day label is allowed only as a neutral label, never "open now". |
| DN-5 | Build Kit F13 onboarding (sleepy mockup 08) is not in the MVP. | P2, after the pilot; the preferences sheet (T30) covers the need. |

## Revision 2 (PR #2, closing QA conditions)

- **PR #1 merged** as `2fb7f51` under the owner's conditional approval: QA reported ACCEPTED on the unchanged reviewed head `3f534c78`.
- **sleepy-franklin handoff** now exists in the repo, so OD-1's "missing handoff" no longer applies. Its owner questions map as follows:
  1. Canonical planning set: answered. MVP v3 (`docs/date-creator/mvp/`) is canonical; Build Kit v2 and the S3 package map in through `BACKLOG.md`.
  2. Photo sources: covered by MVP D3 (pending, default: no paid keys; Commons/Openverse, hand-picked and credited).
  3. **DN-6 (new):** approve the ornament/app-icon direction in `design/ornaments/` before any app use. Default: reference only; no app use until approved.
  4. **DN-7 (new):** keep about 19 MB of design preview PNGs in the public repo? Default: keep. They are the owner's own renders with no third-party media; they can move out later without code impact.
- **QA findings:** QC-02 Home search defect added as T41 (S2 P0). QC-03 banners applied.
