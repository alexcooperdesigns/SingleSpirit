# Date Creator — share links (drafts and live app)

All links point at an **immutable commit**, so a link always shows exactly the reviewed bytes, even after later commits. They are served by rawcdn.githack.com from this public repository.

**Status as of 2026-12-05:** the live app is unchanged. Everything under "Drafts" is a design preview or concept: it is not the app and not a release. Venue data in the drafts comes from the app's embedded catalog, and any data the catalog doesn't have is shown as unknown.

## Live app (pinned release)

| What | Link | Commit |
|---|---|---|
| Date Creator app (Royal Romance Signature) | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/0d95f5489aafb3fe0dad1835f152de9b61553e93/index.html | `0d95f548` (index.html blob `fd02b7ec`, identical on `date-creator` @ `2fb7f51`) |
| Previous release (rollback) | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/0bca9a6f4e4bd5d72f75ff8c18dcafef5eee5c4d/index.html | `0bca9a6f` |

Known in the live app: the tab title still says "R2" (task T06), and Home search fails on submit (task T41). Both are S2 P0.

## Drafts (preview only)

Commit `754a62d0` (PR #2 head reviewed for these links). Each page was rendered headlessly at 390×844 with 0 page errors and 0 missing local files. Not tested on real devices.

| What | Best on | Link |
|---|---|---|
| **MVP concept**: working prototype of the "Picked for you" Home, lock/swap, Show another, Undo | Phone | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/754a62d0e8e1d03457436742b26d59ed186baf8b/docs/date-creator/mvp/design/mvp-concept.html |
| **v2 design mockups gallery** (10 screens) | Phone or desktop | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/754a62d0e8e1d03457436742b26d59ed186baf8b/design/mockups/index.html |
| Mockup: Home | Phone | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/754a62d0e8e1d03457436742b26d59ed186baf8b/design/mockups/01-home.html |
| Design system sheet (colour, type, buttons, contrast) | Desktop (1200 px wide) | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/754a62d0e8e1d03457436742b26d59ed186baf8b/design/mockups/00-design-system.html |
| Ornate graphics specimen (dividers, frames, monogram, wax seal, icons) | Desktop | https://rawcdn.githack.com/alexcooperdesigns/SingleSpirit/754a62d0e8e1d03457436742b26d59ed186baf8b/design/ornaments/index.html |

The concept keeps its own prefs in a separate storage key; it never reads or writes `dateCreatorSoCal.v1`. The ornament and app-icon direction is pending owner approval (DN-6).

## Updating these links

Use a full commit SHA, never a branch name, for anything you share. A branch link changes when the branch moves, and githack's CDN caches it unpredictably. When a new release is approved, update the pinned link **and** the Notion embed together (protocol E).
