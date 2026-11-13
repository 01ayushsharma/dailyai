# Round 3 report

Structure only: no lessons were written, and `ai-engineer` is untouched.

## What changed
- **Catalogue**: 14 courses became 7 (two free, five paid). Eight were archived to `content/_archive/courses/` and their URLs redirect. No database rows referenced them. Prices are unchanged.
- **Course features**: course-level `free`, shared modules, lesson levels, optional deep dives, placement quizzes.
- **Navigation**: new desktop top bar, phone bottom bar, Profile menu. `#/explore` and `#/programs` redirect.
- **Pages**: landing, signed-in home, courses (all/free/paid), roadmaps, bookmarks, four-plan pricing, badges and prerequisites on the course page, related course on cheat sheets.
- **Tooling and docs**: `scripts/content-status.js`, `content/CONTENT_PROGRESS.md`, `docs/CONTENT_GUIDE.md`, README, ARCHITECTURE, CHANGELOG (1.3.0), `docs/DECISIONS_ROUND3.md`.

## Tests
- Unit: 133 pass.
- E2E: full suite run; four stale expectations in older specs were updated to the new copy (lesson count excludes quizzes, "Continue learning", "Buy all N").
- Checked in a browser at desktop and 360 px with no console errors.

## Decisions
See [DECISIONS_ROUND3.md](./DECISIONS_ROUND3.md).

## Open questions for the owner
1. `ai-engineer` is about 14 h of reading against the 4–6 h target. Split it into two courses?
2. Should Forward Deployed Engineer get a discount given its four shared modules?
3. Placement quiz questions still need to be written.
4. Five courses are outlines only and show "coming soon".
