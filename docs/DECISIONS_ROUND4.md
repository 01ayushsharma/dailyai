# Round 4 decisions

Running log of decisions and findings for round 4 (one catalogue, detailed roadmaps, DSA companies and roles).

## Baseline (Step 0)

- Uncommitted round 3 follow-up edits (`public/*.js`, `e2e/round3.spec.js`, `COPILOT_TASKS_3.md`) were committed first as "baseline before round 4".
- Database backed up with `npm run backup` before any change (`backups/`, git-ignored).
- `npm test`: **133 tests, 133 pass, 0 fail**. Later failures are new, not pre-existing.
- The app server started for a quick run before the round was stopped.

## Decisions

### Step 1: one catalogue
- The short course name is applied in `server/catalog.js` (`SHORT_TITLES`: `ai-engineer` -> "AI Engineer") because `ai-engineer/course.json` was left untouched in round 3; its longer line stays the tagline. Shared-module labels ("Also in AI Engineer") use it too.
- Waitlist is a small new table `waitlist(user_id, topic, created_at)` rather than a `subscribers` column: `subscribers` is keyed by email with no user link, and deletion/export need the user. Topics are `course:<id>`, `module:<course>/<module>` and `topic:<roadmap topic id>`. Joining needs a signed-in user with an email (phone-only users are told to add one on Profile). Nothing is emailed. Admin overview lists counts and has a CSV of waiting emails.
- `users.roadmap_id` (chosen roadmap) and `topic_progress` were added in the same schema change (backup taken in Step 0).
- The price block shows "Free", "Owned" (when the learner already has it) or the rupee price with "Included in Pro". It lives in `public/cards.js` with the shared card; the dashboard card uses it too.
- A "Coming soon" course card shows "View course" and "Notify me" instead of "Buy"; the price stays visible and the course page is unchanged. Prices, coupons and the purchase flow were not touched.
- `#/courses/free`, `#/courses/paid` and `#/section/courses` redirect to `#/courses` in the router; the server answers `/courses/free` and `/courses/paid` with a 301 to `/courses`. `/section/courses` still renders on the server (SEO) and is not in the way.
- The pricing table has one "Courses (7)" row instead of separate free and paid rows.
- Test fixture `fx-soon` (paid, nothing written) was added to exercise "Coming soon".
