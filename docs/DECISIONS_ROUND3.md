# Round 3 decisions

Running log of decisions and findings for round 3 (catalogue restructure and course writing).

## Baseline (before any change)

- `git init` (local only, no remote). Baseline commit: "baseline before round 3" (400 files).
- Database backed up with `npm run backup` (written to `backups/`, git-ignored).
- `npm test`: **116 tests, 116 pass, 0 fail** (so later failures are new, not pre-existing).
- Playwright (`npm run test:e2e`): 25 pass at the start of round 3.
- Test databases are throwaway; `data/dailyai.db` and `.env` are never modified or deleted.

## Archived course ids: database references

Queried the main database for rows that mention any archived course id (`genai-under-the-hood`, `genai-essentials`,
`llm-engineer`, `llm-evaluation`, `mcp`, `google-adk-agents`, `agentic-system-design`, `python-for-beginners`):

| Table | Rows |
|---|---|
| entitlements | 0 |
| order_items | 0 |
| progress | 0 |
| chapter_state (bookmarks, notes) | 0 |
| reading | 0 |
| ratings | 0 |
| quiz_attempts | 0 |
| card_state | 0 |

Nothing was deleted or changed in the database. Archived courses keep their ids so any future rows would still resolve.

## Decisions

(Added as the work proceeds.)
