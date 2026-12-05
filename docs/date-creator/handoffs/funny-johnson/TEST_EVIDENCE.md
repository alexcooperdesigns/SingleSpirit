# Test evidence — `claude/funny-johnson-pvubgs` handoff

All results are **structural checks** on git objects. No app was run: the branch changes no runtime file.

| # | Check | Command | Result |
| --- | --- | --- | --- |
| 1 | Live heads | `git ls-remote origin` | date-creator `0d95f54`; funny-johnson `131c89b`; also sleepy-franklin `0d95f54`, tender-thompson `01b15b1`, wizardly-meitner `a91e112`, snacks `0c0973a`, main `c2e1297` |
| 2 | Divergence | `git rev-list --left-right --count origin/date-creator...origin/claude/funny-johnson-pvubgs` | `13 2` |
| 3 | Merge base | `git merge-base …` | `c2e129770fb4…` |
| 4 | Clean merge | `git merge-tree --write-tree origin/date-creator origin/claude/funny-johnson-pvubgs` | exit 0, no conflicts |
| 5 | Additions only | `git diff --name-status origin/date-creator...<branch>` | 9 × `A`, 0 `M`/`D` |
| 6 | Baseline blob | `git show origin/date-creator:index.html \| git hash-object --stdin` | `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` (matches protocol) |
| 7 | Private data | grep both commits for Notion URLs / 32-hex IDs | only git SHAs matched; no Notion links, emails or keys |
| 8 | Commit author | `git log --format='%an <%ae>'` | `Claude <noreply@anthropic.com>` |
| 9 | Open PRs | `gh api repos/…/pulls?state=all` | none |

**Not run (and not claimed):** browser, device, Lighthouse, axe, data integrity. Those belong to stage C on the combined PR.
