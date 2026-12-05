# Test evidence — tender-thompson handoff · 2026-12-05

Environment: Linux cloud sandbox · Node v22.23.5 · Playwright 1.63.0 · headless Chromium 158.0.8127.88. Outbound network to venue hosts is blocked by the sandbox proxy, which returned 403 "no rule allows this host".

## Commands and results

| # | Command | Result | Kind |
| --- | --- | --- | --- |
| 1 | `node docs/date-creator/venue-audit/2026-12-05/verify_audit.js` (against index.html blob fd02b7e) | **PASS 12/12** (output below) | structural, headless-browser catalog read |
| 2 | `git rev-parse HEAD:index.html origin/date-creator:index.html` | both `fd02b7ec716db7cced4aaac3eaf27b898a1a7ed3` | source verification |
| 3 | `git diff --stat origin/date-creator HEAD` | additions under docs/date-creator/{venue-audit,handoffs} only | source verification |
| 4 | HTTP check of the 975 unique back links (curl through the sandbox proxy) | **BLOCKED**: proxy denies venue hosts; 0 links could be opened | not a pass |

## Verifier output

```
PASS  app catalog has 547 places  [547]
PASS  audit has 547 rows  [547]
PASS  audit ids unique
PASS  every app id present in audit
PASS  no audit id outside app
PASS  name and region match app for every id
PASS  region counts OC219 LA86 IE107 SD135  [{"OC":219,"LA":86,"IE":107,"SD":135}]
PASS  csv has header + 547 rows
PASS  evidence levels are known values  [{"review":391,"fallback":88,"press":66,"none":2}]
PASS  no Notion workspace URLs
PASS  no email addresses
PASS  all links are https

12/12 passed
```

## Not tested here (out of scope for an evidence-only branch)

- App behavior, UI, routing, storage. This branch changes no runtime file.
- Live link resolution, current hours, parking and closure status. These need an unblocked network or manual checks in S2.
