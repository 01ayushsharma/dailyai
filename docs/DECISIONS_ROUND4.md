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

### Step 2: roadmaps
- Data: `content/roadmap-topics.json` (the library) and `content/roadmaps.json` (stage > group > topic ids). Extra fields beyond the brief: `aliases` (old roadmap ids that redirect), `estWeeks`, and an optional stage `milestone` `{ title, link? }` for the hands-on milestone. `role` is a DSA role id or `null`; the AI Product Manager roadmap uses `null` because none of the six DSA roles fits it and it has no DSA step.
- Library and roadmaps are loaded and validated by `server/roadmaps.js`; the test environment points at `test/fixtures/roadmap-topics.json` and `roadmaps.json` (`ROADMAP_TOPICS_FILE`, `ROADMAPS_FILE`). The old `steps` format is refused with a message that says so.
- "Done" = ticked, or every required lesson it links to is complete. Links of type `lesson` count, and a `module` link counts as all the written, non-optional lessons of that module. Course, cheat-sheet, project and DSA links never complete a topic. Planned (unwritten) lessons and optional lessons are ignored, so a topic whose only lessons are unwritten or optional is completed by a tick only. A topic finished through its lessons shows a locked, checked box.
- Counts (`3/9`, per stage, progress bar) include optional topics, so 100% means everything. "Continue" goes to the first unfinished required topic (optional ones only when no required topic is left), to its first ready link, or to the topic page when nothing is written yet.
- Old roadmap ids: `developer-to-ai-engineer` -> `ai-engineer`, `agentic-ai-path` -> `agentic-ai-engineer`, `forward-deployed-engineer-path` -> `forward-deployed-engineer`, `ai-product-manager-path` -> `ai-product-manager`; `beginner-to-ai-engineer` keeps its id. The router redirects and the server answers `/roadmaps/<old id>` with a 301.
- The home "Recommended next" tile uses the followed roadmap only (`users.roadmap_id`); without one it invites the learner to follow a roadmap.
- Roadmaps and topics were authored as structure only (titles, one-line summaries, levels, minutes). About 70% of topics have no material yet and say "Material coming soon" with a Notify me button; links point at the real AI Engineer lessons, modules, cheat sheets, projects and DSA topics where they exist, and at not-yet-written course modules where the course outline has them. Minutes are rough estimates, and `estWeeks` is the total minutes at eight hours a week.

### Step 3: DSA data (server)
- `RAW` and `TIER` moved from `server/dsa.js` to `content/dsa/core.json` (140 problems); `python.json` still holds 19 extra problems and the solutions for the others. Loading is in `server/dsa-data.js`: any `content/dsa/*.json` file (except `companies.json`, `roles.json` and names starting with `_`), read in file-name order. A later file may only extend a problem from an earlier file (pitch, edge, solutions, companies, roles, patterns). `DSA_DIR` points the app at another folder (tests, e2e).
- `test/fixtures/dsa-baseline.json` holds a hash of every field of the 159 problems as loaded before the split; `test/round4-dsa.test.js` checks ids, order and each hash, and allows extra problems to be added.
- Company tags are a file written by `scripts/import-company-tags.js` (`content/dsa/tags.json`, plus `_import-report.json` for the admin tab). No company data is shipped: `companies.json` has two example entries (`"example": true`, ignored) and the CSV two rows whose source starts with `EXAMPLE` (skipped).
- Role defaults (editorial, in `content/dsa/roles.json`): AI Engineer: Arrays & Hashing, Strings, Two Pointers, Sliding Window, Stack, Heap, Graphs, Trees. ML Engineer: Arrays & Hashing, Strings, Math, Binary Search, Heap, Dynamic Programming, Graphs. Forward Deployed Engineer: Arrays & Hashing, Strings, Greedy & Intervals, Graphs, Trees, Stack, Linked List. Backend Engineer: Arrays & Hashing, Linked List, Stack, Trees, Graphs, Heap, Binary Search, Greedy & Intervals, Tries. Data Scientist: Arrays & Hashing, Strings, Two Pointers, Sliding Window, Binary Search, Math, Heap. Software Engineer: every topic. The owner can edit these freely.
- `patterns` is supported but left empty for the existing problems (their text field `pattern` is unchanged); the pattern view appears once any problem has patterns.
- DSA sub-pages (By role, By company, By pattern) are tabs on the DSA pages, not main-menu entries; the company tab and filter are absent while no problem has company data.

### Roadmap and topic counts (real content)
| Roadmap | Stages | Groups | Topics | est. weeks |
|---|---|---|---|---|
| AI Engineer | 14 | 62 | 336 | 29 |
| Beginner to AI Engineer | 9 | 25 | 157 | 15 |
| Agentic AI Engineer | 11 | 20 | 98 | 9 |
| RAG Engineer | 10 | 14 | 64 | 6 |
| Forward Deployed Engineer | 12 | 27 | 137 | 13 |
| AI Product Manager | 8 | 8 | 55 | 4 |

The library has 491 topics (32 optional); 343 have no material yet. Roadmaps share topics through the library.

### Step 4: review fixes
- Placeholder detection: an example/test domain for the email, and a number that is empty or has eight or more repeated digits for WhatsApp. The server still uses the configured email for contact-form notifications and invoices; only what the browser shows is filtered (`config.publicContact`).
- The WhatsApp button is also hidden while any dialog or the cart is open (the checkout), besides the reader, quiz and DSA problem pages.
- Global search matches a course through its lesson titles, lists lessons from shared modules only under their source course, and shows up to 12 rows per list group.
- "What you will build" lists the last mini project of each module (written or planned); estimated hours are the reading time of the lessons written so far and are left out when nothing is written.
- Overflow fixes: single-column grids use `minmax(0, 1fr)`, lesson rows wrap, and the header is compacted at 380 px and below.
- e2e sign-in uses extra admin addresses (`admin4` to `admin6@e2e.local`) because login codes are limited per address.
- Access rules are unchanged. Titles, topics, companies, roles and patterns are public (like titles today); judge links, hints and solutions still need the unlock. Company filters and company or role pages follow the same rule.
