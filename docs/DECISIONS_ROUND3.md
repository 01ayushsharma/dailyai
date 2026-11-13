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

- Display order is set in `server/catalog.js` (`COURSE_ORDER`) because `ai-engineer/course.json` must stay untouched.
- Placement quizzes are free to take and optional; they complete nothing else.
- A free source module stays free when shared into a paid course.
- Free courses get no certificate, PDF, ratings or buy button, and can never enter the cart.
- "Log in" and "Start free" share one OTP sign-in/sign-up flow.
- Optional lessons are excluded from progress and the certificate.
- `PREREQUISITES` in `catalog.js` supplies the AI Engineer prerequisite line (recommended: Python for AI) without editing its `course.json`.
- "Level check" copy only shows when a placement quiz exists.
- Archived-course buyers keep access to the replacing course; old URLs 301 to it.
- Landing page preview lesson is the first paid project or non-free-module lesson.
- Prices are unchanged; only Python for AI and Prompt & Context Engineering are free.
