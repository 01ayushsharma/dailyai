# DailyAI: round 4 (brief for an AI coding agent) - one course catalogue, detailed roadmaps, DSA companies and roles

## Goal and scope
**Structure only.** Build and change features, data formats, pages and tests. Do not write course lessons, quizzes,
cheat sheets, project guides or DSA problem statements/solutions; those are written later in separate content rounds.
Small amounts of structural data are allowed where stated (roadmap topic titles, role definitions, sample/fixture data).

## How to work
Work autonomously. Do not stop to ask questions: when something is ambiguous, pick the option that best matches this
brief, record it in `docs/DECISIONS_ROUND4.md`, and continue. The owner reviews everything at the end. Stop only if a
hard safety rule would be broken.

Read first: `README.md`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `docs/ROUND3_REPORT.md`,
`docs/DECISIONS_ROUND3.md`, `server/catalog.js`, `server/dsa.js`, `server/store.js`, `content/roadmaps.json`,
`public/lib.js` (`NAV`), `public/ui.js`, `public/pages.js`, `public/roadmaps.js`, `public/dsa.js`, `public/app.js`.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked`, vanilla ES-module SPA in `public/` (hash routing, no
build step). `npm test` runs `node:test`; `npm run test:e2e` runs Playwright. The app runs on http://localhost:3000.
The project is a local git repository (no remote): commit at the end of every step.

## Hard safety rules (this is an employer-managed laptop)
- **Local only.** Never deploy, publish, push to a remote, or create cloud resources. Do not touch the `Dockerfile`;
  add no deployment configs or CI/CD.
- **Payments stay in mock mode.** `PAYMENT_MODE` stays `mock`. Add no keys for any provider and make no calls to
  payment, SMS, email, WhatsApp or analytics services. Leave every key in `.env` and `.env.example` empty.
- **No installs.** No global packages, npm/pip dependencies or browser binaries. For Playwright use the installed
  Edge/Chrome (`channel: 'msedge'` or `'chrome'`).
- **No system changes**: no scheduled tasks, services, registry/firewall edits or elevated commands. Stop any server
  you start; leave no processes running.
- **Never delete** `data/dailyai.db`, `.env` or user data. Run `npm run backup` before any schema change. Use
  throwaway databases for tests.
- **Do not change prices or coupon values.** Do not invent testimonials, reviews, student counts or statistics.
- **No made-up facts.** Never invent which company asked a DSA question. Company tags come only from data the owner
  provides (see Step 3). Do not scrape or fetch other websites (LeetCode, Glassdoor, course sites, roadmap sites).
- Do not modify existing lesson, quiz, cheat-sheet, project or DSA problem text.
- Match the existing code style and comment density. All dynamic front-end text goes through the escaping `html` tag.

## Step 0: Baseline
Run `npm run backup`, run `npm test`, and record the result in `docs/DECISIONS_ROUND4.md` so later failures can be told
apart from existing ones.

## Step 1: One course catalogue (no separate free section)
The owner does not want free courses presented as a separate section. All courses appear together; each card shows its
price, and free courses simply show the price as **Free**.

1. `#/courses` shows all 7 courses in one list in learning order (`order` in `course.json`). Remove the
   "All / Free / Paid" tabs. `#/courses/free` and `#/courses/paid` redirect to `#/courses`.
2. Course cards (everywhere they appear: courses page, landing page, roadmaps, search, dashboard) show the same price
   block: `Free` for free courses, the rupee price otherwise, and "Included in Pro" for paid ones. Use one shared card
   component so they cannot drift apart.
3. Remove "Free courses" / "Paid courses" from the top-bar dropdown, footer, empty states and buttons
   ("Open a free course" -> "Browse courses"; "Browse paid courses" -> "Browse courses"). Links that pointed to a free
   course on purpose (for example "I'm new to coding" -> Python for AI) stay.
4. Allowed filters on the courses page: Level (beginner / intermediate / advanced) and a text search. No price filter.
5. Use the same course title everywhere: the card shows "AI Engineering: From Python to Production" while the menu and
   roadmaps say "AI Engineer". Use the short names from the round 3 catalogue (Python for AI, Prompt & Context
   Engineering, AI Engineer, Agentic AI Engineer, RAG Engineer, Forward Deployed Engineer, AI Product Management) as the
   `title`, and keep the longer line as the `tagline`.
6. Courses whose modules are all unwritten show a "Coming soon" badge on the card and a "Notify me" button that adds the
   signed-in user's email to a per-course waitlist (reuse the `subscribers` table with a `topic` column or add a small
   table; show counts in the admin panel; include it in data export and deletion). No email is sent.
7. The pricing page keeps its comparison, but describes free courses inside the same table rather than as a separate
   product line.

## Step 2: Detailed roadmaps
Replace the current course-level roadmaps with detailed skill roadmaps.

### Structure
```
Roadmap -> Stage (numbered) -> Topic group -> Topic
```
Example of the shape (design our own content; do not copy this or any external roadmap):
```
1  Programming Foundations
   Python core                0/9   (expand to show topics)
     - Variables, control flow, functions
     - Lists, dicts, tuples, sets
     - Comprehensions and generators
     ...
   Async Python               0/6
2  Data Handling
   ...
```

### Data model
- `content/roadmap-topics.json`: a **topic library**, so a topic is defined once and reused by several roadmaps and
  progress is shared. Each topic: `id`, `title`, one-line `summary`, `level` (beginner/intermediate/advanced),
  `optional` (true for "good to know"), `estMinutes`, and `links`: an ordered list of references to our own material:
  `{ "type": "lesson" | "module" | "course" | "cheatsheet" | "project" | "dsa-topic" | "dsa-question", "ref": "..." }`.
  `links` may be empty ("Material coming soon").
- `content/roadmaps.json` (new format): each roadmap has `id`, `title`, `role` (see Step 3 roles), `audience`,
  `description`, `estWeeks`, and `stages[]`; each stage has `title`, one-line `goal`, and `groups[]`; each group has
  `title`, optional `summary`, and `topics[]` (topic ids from the library).
- Validate both files at startup: unknown topic ids, unknown link targets, duplicate ids, empty stages or groups, and
  bad levels refuse to start with a clear message.

### Progress
- A topic is **done** when the user ticks it, or automatically when every required lesson it links to is complete.
  Store ticks in a new table `topic_progress (user_id, topic_id, done_at)` with an index; include it in account data
  export and deletion.
- Show counts per group (`3/9`), per stage, and a progress bar per roadmap. Signed-out users see the roadmap with a
  "Sign in to track progress" prompt; ticking asks them to sign in.
- "Continue" button on a roadmap: jumps to the first unfinished topic and its first link.

### Pages
- `#/roadmaps`: cards for each roadmap with role, audience, estimated weeks, number of stages/topics, and progress.
- `#/roadmaps/<id>`: numbered stages down the page; each group is collapsible (collapsed by default, showing its
  count); expanding shows topics with a tick box, level badge, "optional" badge, estimated time and links to our
  material. A sticky mini-map lists the stages with their progress for quick jumping. Works at 360 px.
- `#/roadmaps/<id>/<topicId>` (or a side panel): topic summary, all links, related cheat sheets and DSA questions,
  and which other roadmaps include this topic.
- The signed-in home "Recommended next" uses the user's chosen roadmap (add "Follow this roadmap" on the roadmap page;
  store the chosen id on the user) and its first unfinished topic.
- Roadmap topic titles and summaries are searchable from the global search.

### Structural data to create
Create these roadmaps with full stage / group / topic **titles and one-line summaries** (no lesson content), linking to
our existing lessons, modules, cheat sheets and DSA topics where they exist:
1. **AI Engineer** (main roadmap, about 14 stages): programming foundations (Python core, advanced Python, async,
   tooling, git, working with APIs); data handling; ML basics; deep learning basics; NLP for applications;
   transformers; LLM engineering (prompting, structured output, reliability, context management, cost and latency,
   security); RAG; agents and tool use; backend engineering (FastAPI, auth, architecture, testing); data stores (SQL,
   PostgreSQL, caching, queues); evaluation and observability; deployment and operations (containers, CI/CD, cloud
   concepts, operations); professional practice (portfolio, being findable, interviews, working with people).
   Make it better than a plain list: order topics by dependency, mark optional topics, give every stage a goal, and add
   a hands-on milestone at the end of each stage (an existing project or module task where one exists).
2. **Beginner to AI Engineer** (starts from zero programming, reuses the AI Engineer topics after the basics).
3. **Agentic AI Engineer**, 4. **RAG Engineer**, 5. **Forward Deployed Engineer** (adds client discovery,
   integration, security/compliance, stakeholder communication, interview preparation and DSA), 6. **AI Product
   Manager**.
Reuse topics across roadmaps through the library rather than duplicating them. Record topic counts per roadmap in
`docs/DECISIONS_ROUND4.md`.

Migrate the old `roadmaps.json` format: keep the old roadmap ids working (redirect to the new roadmap with the same
or closest id).

## Step 3: DSA - companies, roles and room for more questions
The DSA section has 159 problems (in `server/dsa.js` and `content/dsa/python.json`), filterable by topic, level and
importance. Extend the structure; do not add or change problem text.

### Data format
1. Move problem metadata to content files so new problems can be added without editing code: support any number of
   files in `content/dsa/*.json`, validated at startup (unique ids, known topics/levels/tiers, solution kinds). Keep
   all 159 existing problems loading exactly as now; write a test that compares the loaded set before and after.
2. New optional fields per problem:
   - `companies`: `[{ "name": "Google", "year": 2025, "source": "short note or URL", "role": "ai-engineer" }]`.
   - `roles`: role ids this problem is relevant to.
   - `patterns`: e.g. `["sliding-window"]`, for pattern-based practice.
3. **Company data must come from the owner.** Create `content/dsa/companies.json` (company list: id, name, optional
   logo letter/colour) and `content/dsa/company-tags.csv` with the columns `question_id,company,year,role,source`, plus
   a no-dependency import script `scripts/import-company-tags.js` that validates the CSV (unknown question ids,
   unknown companies, missing source) and merges it into the problem data. Ship both files with headers and two
   clearly fake example rows marked `EXAMPLE` that the importer skips. Do not fill in real companies.
4. `content/dsa/roles.json`: role ids and names (AI Engineer, ML Engineer, Forward Deployed Engineer, Backend
   Engineer, Data Scientist, Software Engineer) with, for each role, the DSA topics that matter most and a short note.
   This is editorial guidance, not company data: you may set sensible defaults and record them in the decisions file.
   A problem matches a role if it lists the role in `roles` or its topic is in the role's topic list.

### UI
- New filters on `#/dsa`: **Company** (multi-select, with counts; hidden while no company data exists), **Role**
  (single select; "All roles" by default), plus the existing topic, level, importance and text filters. Filters are
  reflected in the URL (`#/dsa?company=google&role=ai-engineer`) so they can be shared and survive reload.
- Company chips on each problem row and on the problem page ("Asked at Google (2025), Amazon"), with the source shown
  on hover/tap. Show nothing when a problem has no company data; never a placeholder.
- `#/dsa/companies` and `#/dsa/companies/<id>`: problem lists per company with progress ("12/40 solved"), sorted by
  frequency then importance. Hidden from the nav while there is no company data.
- Role practice lists: `#/dsa/roles/<id>` shows the problems for that role grouped by topic with progress. Link each
  role list from the matching roadmap's DSA step.
- Pattern view: group problems by `patterns` when present.
- Keep the existing access rules for DSA (what is free vs Pro) unchanged, and apply them to the new pages.

### Admin
- Admin panel tab "DSA data": counts of problems per topic/level/role/company, problems without company data, and the
  result of the last CSV import (read-only; importing is done with the script).

## Step 4: Other fixes found during review
1. **Placeholder contact details are visible** ("+91 99999 99999", "hello@dailyai.example"). Hide contact links whose
   value is still a placeholder from `.env.example`, and list the placeholders in the startup warnings and the admin
   summary. Do not invent real values.
2. **Floating WhatsApp button** covers headings on phones and overlaps the bottom bar. Move it above the bottom bar,
   make it smaller on narrow screens, hide it on the lesson reader, DSA problem pages and checkout, and hide it
   entirely when the WhatsApp number is a placeholder.
3. **Horizontal scrolling at narrow widths**: find and fix the overflow (check every page at 320, 360 and 390 px).
4. **Search**: one global search across courses, lessons (titles), cheat sheets, roadmap topics, DSA problems and
   projects, with results grouped by type.
5. **Course page**: show estimated hours (from lesson word counts), "what you will build", prerequisites with links,
   and the roadmaps that include the course.
6. **Empty and coming-soon states**: modules and roadmap topics with no material say so plainly with a "Notify me"
   option; no page shows a lesson count of 0 as if it were content.
7. Keep keyboard navigation, focus states and contrast working for every new control (tick boxes, collapsible groups,
   multi-select filters).

## Step 5: Finish
1. `npm test` passes three runs in a row; `npm run test:e2e` passes with the installed browser. Add tests for: the
   single catalogue and redirects, the price block, waitlist, roadmap validation, topic progress (manual and automatic),
   roadmap migration redirects, DSA file loading (159 problems unchanged), CSV import validation, company/role filters
   and URL state, hidden placeholder contacts, and no horizontal overflow at 360 px on the main pages.
2. Check every changed page in the browser at 360 px, 390 px and desktop with no console errors.
3. Update `README.md`, `docs/CONTENT_GUIDE.md` (roadmap topic library, roadmaps format, DSA files, company CSV, roles),
   `docs/ARCHITECTURE.md` and `CHANGELOG.md` (version 1.4.0).
4. Stop any server you started. Final git commit.
5. Write `docs/ROUND4_REPORT.md`: what changed, roadmap and topic counts, DSA data status (problems, roles, companies
   with data = 0 until the owner imports), test results, decisions, and open questions for the owner.
