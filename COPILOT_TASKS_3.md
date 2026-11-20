# DailyAI: round 3 (brief for an AI coding agent) - restructure the app

## Goal and scope
Restructure the app (catalogue, content model, navigation and pages) for the new course plan. **This round is about
structure only.** Do not write, rewrite, move or rename lesson content: lesson markdown, quiz JSON, cheat sheets and
project guides stay exactly as they are. Course content will be written later, one chapter at a time, in separate rounds.

## How to work
Work autonomously. Do not stop to ask questions: when something is ambiguous, pick the option that best matches this
brief, record it in `docs/DECISIONS_ROUND3.md`, and continue. The owner reviews everything at the end. Stop only if a
hard safety rule would be broken.

Read first: `README.md`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `server/catalog.js`,
`server/store.js`, `server/access.js`, `public/lib.js` (`NAV`), `public/ui.js`, `public/pages.js`, `public/app.js`.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked`, vanilla ES-module SPA in `public/` (hash routing, no
build step). `npm test` runs `node:test`; `npm run test:e2e` runs Playwright. The app runs on http://localhost:3000.

## Hard safety rules (this is an employer-managed laptop)
- **Local only.** Never deploy, publish, push to a remote, or create cloud resources. No hosting work: do not touch
  the `Dockerfile`, and do not add deployment configs or CI/CD.
- **Payments stay in mock mode.** `PAYMENT_MODE` stays `mock`. Add no keys (Razorpay, MSG91, Twilio, Resend, WhatsApp,
  Plausible, GA4, LinkedIn) and make no calls to those services. Leave every key in `.env` and `.env.example` empty.
- **No installs.** No global packages, npm dependencies (including dev dependencies), pip packages or browser binaries.
  For Playwright use the installed Edge/Chrome (`channel: 'msedge'` or `'chrome'`).
- **No system changes.** No scheduled tasks, services, registry/firewall edits or admin-elevated commands. Leave no
  processes running when you finish (stop any server you start).
- **Never delete** `data/dailyai.db`, `.env`, or user data (orders, entitlements, progress, notes, ratings).
  Use throwaway databases for tests.
- **Do not change prices or coupon values** in `server/catalog.js`, except making the two free courses free (below).
  Do not invent testimonials, reviews, student counts or statistics.
- **Do not modify existing content files** in `content/` (lessons, quizzes, cheat sheets, projects), except moving
  archived course folders as described in Step 1 and editing `course.json` outlines as described.
- Do not fetch anything from other course websites.
- Match the existing code style and comment density. All dynamic front-end text goes through the escaping `html` tag.

## Step 0: Baseline
1. The project is not under version control. Run `git init` (local only, never add a remote). Make sure `.gitignore`
   covers `data/`, `.tmp/`, `test-results/`, `node_modules/` and `.env`, then commit the current state as
   "baseline before round 3". Commit again at the end of every step.
2. Run `npm run backup`.
3. Run `npm test` and record the result in `docs/DECISIONS_ROUND3.md`, so later failures can be told apart from existing ones.

## Step 1: Course catalogue
Target catalogue:

| Order | Course id | Title | Price |
|---|---|---|---|
| 1 | `python-for-ai` | Python for AI | Free (sign-in) |
| 2 | `prompt-engineering` | Prompt & Context Engineering | Free (sign-in) |
| 3 | `ai-engineer` | AI Engineer | Paid |
| 4 | `agentic-ai-engineer` | Agentic AI Engineer | Paid |
| 5 | `rag-engineering` | RAG Engineer | Paid |
| 6 | `forward-deployed-engineer` | Forward Deployed Engineer | Paid |
| 7 | `ai-product-management` | AI Product Management | Paid |

1. **Archive** `genai-under-the-hood`, `genai-essentials`, `llm-engineer`, `llm-evaluation`, `mcp`, `google-adk-agents`,
   `agentic-system-design` and `python-for-beginners`: move their folders to `content/_archive/courses/` (not loaded).
   - Redirect their old URLs (`/item/<id>` and `#/item/<id>`) to the course that now covers the topic:
     mcp, google-adk-agents, agentic-system-design -> `agentic-ai-engineer`; llm-evaluation, genai-under-the-hood,
     genai-essentials, llm-engineer -> `ai-engineer`; python-for-beginners -> `python-for-ai`. Remove them from the sitemap.
   - Query the database for entitlements, orders, progress, notes or ratings that reference archived ids. Do not change
     or delete them; list the counts in `docs/DECISIONS_ROUND3.md`. Anyone who bought an archived course must keep
     access to the course it redirects to (implement this mapping in the access rule and test it).
2. **Course skeletons.** Create `content/courses/python-for-ai/course.json` and replace the module lists of
   `prompt-engineering`, `agentic-ai-engineer`, `rag-engineering`, `forward-deployed-engineer` and
   `ai-product-management` with the module skeletons below: module `id`, `title`, one-line `description`,
   `plannedLessons` estimate, **no chapters** (they show as "Lessons coming soon"). Update `title`, `level`, `tagline`
   and `tags` to match. **Leave `ai-engineer/course.json` and its lessons exactly as they are**; it is restructured in
   a later content round.
   - `python-for-ai`: Setup and first program; Variables, types and strings; Conditions and loops; Lists, dicts, sets
     and tuples; Functions and modules; Files, JSON and errors; Classes and objects; NumPy essentials; Pandas for data
     work; Environments, packages and calling APIs.
   - `prompt-engineering`: How prompts work; Examples and few-shot; Structured output; Reasoning techniques; Context
     engineering and grounding; Multimodal prompts; Testing and improving prompts; Prompt security basics.
   - `agentic-ai-engineer`: Placement check; How agents work; Tool calling from scratch; LangChain essentials;
     LangGraph workflows; Multi-agent systems; Model Context Protocol (MCP); Agents with Google ADK; Memory and
     long-running workflows; Evaluating and securing agents; Agentic system design case studies; Capstone.
   - `rag-engineering`: Placement check; Retrieval fundamentals; Ingestion and chunking; Choosing embedding models;
     Vector databases in depth; Hybrid search and re-ranking; Query transformation; Advanced RAG architectures;
     Agentic and corrective RAG; Evaluating RAG; Securing RAG; RAG in production; Capstone.
   - `forward-deployed-engineer`: The forward deployed engineer role; [shared] LLM APIs in practice (from
     `ai-engineer/gen-ai-with-python`); [shared] RAG basics (from `ai-engineer/rag-with-plain-python`); [shared] Building
     APIs with FastAPI (from `ai-engineer/fastapi-mastery`); [shared] Operating LLM apps (from `ai-engineer/llmops`);
     Client discovery and scoping; Enterprise data access and integration; Architecture decisions for enterprise AI;
     Security, compliance and human review; Stakeholder communication and handover; FDE interview preparation; Capstone.
   - `ai-product-management`: AI product foundations; The model lifecycle for PMs; ML and deep learning for PMs;
     Taking AI products to market; Building AI-native products and teams; Metrics and growth for AI products;
     Customising AI for industries and clients; Bringing AI into non-AI organisations; Evolving existing products with
     AI; Trends and staying current.
3. **Free courses.** Add course-level `"free": true` in `course.json`: price 0, no buy button, every lesson readable by
   any signed-in user, outline public. Apply it to `python-for-ai` and `prompt-engineering`. Update cards, course page,
   pricing page and `quote()` so a free course can never be added to the cart.
4. **Shared modules.** Support a module that reuses another course's module:
   `{ "id": "fde-fastapi", "title": "...", "sharedFrom": { "course": "ai-engineer", "module": "fastapi-mastery" } }`.
   The loader resolves it to the same chapters and lesson files (a fix updates both). Lesson ids get the module id as
   a prefix so they stay unique per course; progress is tracked per course. The module shows "Also in AI Engineer".
   Startup validation rejects a missing source, a shared module pointing at another shared module, and cycles.
   Owning either course does not unlock the other.
5. **Lesson levels and deep dives.** Optional lesson fields `"level": "beginner" | "intermediate" | "advanced"` and
   `"optional": true` (a deep dive not needed to finish the course). Show them as small badges in the outline and
   reader. Optional lessons do not count towards course completion or the certificate. Validate values at startup.
6. **Placement quiz support.** A quiz lesson with `"placement": true` whose questions each carry a `"module"` id.
   After submitting, the learner sees "Start from: <module title>" (the first module with a wrong answer) with a link.
   It never marks other lessons complete. Build the feature and test it with fixtures only; the real placement
   questions are written in a later content round.
7. **Catalogue texts.** Update section texts in `server/catalog.js` so they no longer mention archived courses. Keep
   `itemPrice`, `bundlePrice` and Pro prices unchanged; the Courses bundle covers the five paid courses.
8. Add tests and fixtures for every feature in this step. Existing tests must still pass.

## Step 2: Navigation
Brand stays **DailyAI**. Keep every existing feature: **cheat sheets**, courses, AI projects, interview flashcards
(practice), DSA, 1:1 calls, dashboard, profile, admin. Only reorganise how they are reached. No app sidebar.

Top bar (`NAV` in `public/lib.js`, header in `public/ui.js`):
- Logged out: `Logo | Courses ▾ | Cheat Sheets | Roadmaps | Practice ▾ | Pricing | [Search] [Log in] [Start free]`
- Logged in: `Logo | Home | My Learning | Courses ▾ | Cheat Sheets | Roadmaps | Practice ▾ | [Search] [Profile ▾]`
  - Courses ▾: Free courses, Paid courses, AI Projects, "Not sure where to start?" (-> Roadmaps)
  - Practice ▾: DSA, Interview flashcards, 1:1 mock interviews & mentorship
  - Profile ▾: Bookmarks, Profile & account, Admin (admins only), Log out
- Mobile: a bottom bar `Home · Courses · Cheat Sheets · Practice · Profile`; the existing menu button keeps working
  and lists everything.
- `#/explore` and `#/programs` keep working as redirects to the matching new pages.

## Step 3: Pages
**Landing page (`#/` logged out), in this order**
1. Hero: one-line promise ("Become an AI engineer: from Python basics to production") and one primary button "Start free".
2. Two entry points: "I'm new to coding" -> Python for AI; "I'm a developer" -> AI Engineer.
3. Course cards for the 7 courses: level, lesson/quiz/project counts **computed from the content** (written lessons
   only; modules with no lessons show "Coming soon"), Free/Paid badge, price.
4. Free cheat sheets strip (existing cheat sheets, sign-in to read).
5. "Try a free lesson": a link to an existing public preview lesson.
6. Projects showcase (existing projects section).
7. Pricing summary -> Pricing page.
8. FAQ (reuse existing wording where it exists; no invented claims).
9. Footer (existing).

**Home when logged in (`#/`)**: "Continue learning" card at the top (last lesson + Resume, from existing
continue-reading data), progress per enrolled course, recommended next step from the learner's roadmap, flashcards due
today, DSA summary. Reuse the dashboard code; `#/dashboard` remains "My Learning".

**Roadmaps (`#/roadmaps`, `#/roadmaps/<id>`)** - new.
- Data in `content/roadmaps.json`, validated at startup. Each roadmap: id, title, audience, description, ordered steps.
  A step points to a course, a module (`course/module`), a cheat sheet id, a project id, or the DSA section, with a
  one-line note. Steps pointing at unwritten modules show "Coming soon" but stay in the path.
- Create: "Beginner to AI Engineer" (Python for AI -> Prompt Engineering -> AI Engineer -> a project),
  "Developer to AI Engineer" (AI Engineer -> RAG Engineer -> a project), "Agentic AI path" (AI Engineer -> Agentic AI
  Engineer -> a project), "Forward Deployed Engineer path" (AI Engineer -> Agentic AI Engineer -> RAG Engineer ->
  Forward Deployed Engineer -> DSA), "AI Product Manager path" (Prompt Engineering -> AI Product Management).
  Add relevant cheat sheets as revision steps.
- Render each as a vertical visual path; when signed in, show progress per step from existing progress data.
- Add the routes to `seo.js` and the sitemap.

**Bookmarks (`#/bookmarks`)**: bookmarked lessons and cheat-sheet chapters grouped by course/sheet (data already in
`chapter_state`), removable.

**Course page**: level badges, optional/deep-dive badges, "Also in AI Engineer" labels on shared modules, placement
quiz link when present, a "Recommended first" line (e.g. Python for AI before AI Engineer), honest counts.

**Cheat sheets section**: keep as is; add a "Related course" link on each sheet (map in `server/catalog.js`, e.g.
`cs-rag` -> `rag-engineering`, `cs-mcp` and `cs-langgraph` -> `agentic-ai-engineer`).

**Pricing page**: Free (Python for AI, Prompt Engineering, all cheat sheets) vs single course vs Courses bundle vs Pro,
with prices from `server/catalog.js` only.

## Step 4: Content guide for later rounds
Update `docs/CONTENT_GUIDE.md` so later content rounds have a fixed format:
- The new fields: course `free`, `sharedFrom`, lesson `level` and `optional`, `placement` quizzes, `roadmaps.json`.
- The lesson template (markdown, 600-1200 words, no `#` title): `## Why this matters` -> `## The idea` ->
  `## Example` (complete, runnable code) -> `## Common mistakes` -> `## Try it` (exercise with expected result) ->
  `## Recap` (3-5 bullets). Quizzes: 5-8 questions, one correct answer each, explanation for every question.
  Interview Questions lessons: 8-12 `**Q1. Question?**` blocks. Tasks: goal, starter code, steps, expected output,
  self-check list.
- Create `content/CONTENT_PROGRESS.md` listing every course and module with status "outlined" or "written" and the
  number of written lessons, generated by a small script `scripts/content-status.js` (no dependencies) so it can be
  re-run after each content round.

## Step 5: Finish
1. `npm test` passes three runs in a row; `npm run test:e2e` passes with the installed browser. Add e2e coverage for
   the new nav (desktop and mobile), the roadmaps page, a free course, a shared module, cheat sheets still opening, and
   a redirect from an archived course.
2. Manual check at 360 px, 390 px and desktop widths for every changed page; keyboard-only walkthrough of the nav.
3. Update `README.md`, `docs/ARCHITECTURE.md` and `CHANGELOG.md` (version 1.3.0).
4. Stop any server you started. Final git commit.
5. Write `docs/ROUND3_REPORT.md`: what changed, catalogue before/after, archived courses and affected user data,
   test results, decisions taken, and open questions for the owner.
  