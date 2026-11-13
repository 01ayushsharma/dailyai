# DailyAI: round 3 (brief for an AI coding agent) - restructure the catalogue and write the courses

## How to work
You are working autonomously. Do not stop to ask questions: when something is ambiguous, pick the option that best
matches this brief, record the decision in `docs/DECISIONS_ROUND3.md`, and continue. The owner reviews everything at
the end. Stop only if a hard safety rule below would be broken.

Read first: `README.md`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `server/catalog.js`,
`server/store.js`, `public/lib.js` (`NAV`), `public/ui.js`, `public/pages.js`, `public/app.js`.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked`, vanilla ES-module SPA in `public/` (hash routing, no
build step). `npm test` runs `node:test`; `npm run test:e2e` runs Playwright. The app runs on http://localhost:3000.

## Hard safety rules (this is an employer-managed laptop)
- **Local only.** Never deploy, publish, push to a remote, or create cloud resources. No hosting work: do not touch
  the `Dockerfile` and do not add deployment configs or CI/CD.
- **Payments stay in mock mode.** `PAYMENT_MODE` stays `mock`. Do not add any keys (Razorpay, MSG91, Twilio, Resend,
  WhatsApp, Plausible, GA4, LinkedIn) and make no calls to those services. Leave every key in `.env`/`.env.example` empty.
- **No installs.** Do not install global packages, npm dependencies (including dev dependencies), pip packages or browser
  binaries. For Playwright use the installed Edge/Chrome (`channel: 'msedge'` or `'chrome'`).
- **No system changes.** No scheduled tasks, services, registry/firewall edits, admin-elevated commands, and no
  processes left running when you finish (stop any server you start).
- **Never delete** `data/dailyai.db`, `.env`, or user data (orders, entitlements, progress). Use throwaway databases for tests.
- **Do not change prices or coupon values** in `server/catalog.js`, except setting the two free courses to free (below).
  Do not invent testimonials, reviews, student counts or statistics.
- **No scraping and no copying.** Do not fetch or copy content from other course websites. You may consult official
  documentation (python.org, docs of the libraries taught) for accuracy, but write everything in your own words and
  never paste text from any source.
- Match the existing code style and comment density. All dynamic front-end text goes through the escaping `html` tag.

## Step 0: Baseline (before any change)
1. The project is not under version control. Run `git init` (local only, never add a remote), add a `.gitignore` entry
   check for `data/`, `.tmp/`, `test-results/`, `node_modules/`, `.env`, and commit the current state as "baseline before round 3".
   Commit again at the end of every step below with a clear message.
2. Run `npm run backup` (database backup).
3. Run `npm test` and record the result in `docs/DECISIONS_ROUND3.md` (so later failures can be told apart from existing ones).

## Step 1: New course catalogue
Target catalogue (everything else is archived):

| Order | Course id | Title | Price | Notes |
|---|---|---|---|---|
| 1 | `python-for-ai` | Python for AI | **Free** (sign-in) | Replaces `python-for-beginners`. Python basics through NumPy and Pandas. |
| 2 | `prompt-engineering` | Prompt & Context Engineering | **Free** (sign-in) | Keep id. |
| 3 | `ai-engineer` | AI Engineer | Paid | Keep id. Restructured (Step 3). |
| 4 | `agentic-ai-engineer` | Agentic AI Engineer | Paid | Keep id. Absorbs MCP, Google ADK and agent system design as modules. |
| 5 | `rag-engineering` | RAG Engineer | Paid | Keep id. Advanced / production RAG only; RAG basics live in AI Engineer. |
| 6 | `forward-deployed-engineer` | Forward Deployed Engineer | Paid | Keep id. Reuses modules from AI Engineer and Agentic (shared), plus its own delivery modules. |
| 7 | `ai-product-management` | AI Product Management | Paid | Keep id. |

1. **Archive** `genai-under-the-hood`, `genai-essentials`, `llm-engineer`, `llm-evaluation`, `mcp`, `google-adk-agents`,
   `agentic-system-design` and `python-for-beginners`: move their folders to `content/_archive/courses/` (not loaded).
   - Add permanent redirects for their old URLs (`/item/<id>` and `#/item/<id>`) to the course that now covers the topic
     (mcp, google-adk-agents, agentic-system-design -> agentic-ai-engineer; llm-evaluation, genai-* , llm-engineer -> ai-engineer;
     python-for-beginners -> python-for-ai). Remove them from the sitemap.
   - Query the database for entitlements, orders, progress, notes or ratings that reference archived ids. Do not delete
     or change them; list the counts in `docs/DECISIONS_ROUND3.md`.
2. **Free courses.** Add course-level `"free": true` support in `course.json` (price 0, no buy button, every lesson
   readable by any signed-in user, outline public). Apply it to `python-for-ai` and `prompt-engineering`. Update the
   cards, course page, pricing page and `quote()` so a free course can never be added to a cart.
3. **Shared modules.** Add support for a module that reuses another course's module:
   `{ "id": "fde-rag-basics", "sharedFrom": { "course": "ai-engineer", "module": "rag-basics" } }`.
   The loader resolves it to the same lesson files (so a fix updates both). Lesson ids stay unique per course
   (prefix them, e.g. `fde-`), progress is tracked per course, and the module shows a label "Also in AI Engineer".
   Startup validation must reject a missing source, a chain of shared modules, or a cycle.
4. **Lesson levels and deep dives.** Add optional lesson fields `"level": "beginner" | "intermediate" | "advanced"`
   and `"optional": true` (a deep dive that is not needed to finish the course). Show them as small badges in the
   outline and reader; optional lessons do not count towards course completion or the certificate. Validate the values at startup.
5. **Level check.** Support `"placement": true` on a quiz lesson: each question has a `"module"` field, and after
   submitting the learner sees "Start from module X" (the first module where they got a question wrong) with a link.
   It never marks other lessons complete. Use it as the first lesson of `ai-engineer`, `agentic-ai-engineer` and `rag-engineering`.
6. Update `server/catalog.js` section texts so they no longer mention the archived courses, keep `bundlePrice` and Pro
   prices unchanged, and make the "Courses" bundle cover the five paid courses.
7. Update tests and fixtures for the new features (free course, shared module, levels/optional, placement quiz,
   redirects). Existing tests must still pass.

## Step 2: Navigation and pages
Brand stays **DailyAI**. Keep every existing feature (cheat sheets, projects, practice flashcards, DSA, 1:1 calls,
dashboard, profile, admin); only reorganise how they are reached. No app sidebar.

**Top bar (`NAV` in `public/lib.js`, `public/ui.js`)**
- Logged out: `Logo | Courses ▾ | Roadmaps | Practice ▾ | Pricing | [Search] [Log in] [Start free]`
- Logged in: `Logo | Home | My Learning | Courses ▾ | Roadmaps | Practice ▾ | [Search] [Profile ▾]`
  - Courses ▾: Free courses, Paid courses, AI Projects, Cheat Sheets, "Not sure where to start?" -> Roadmaps
  - Practice ▾: DSA, Interview flashcards, 1:1 mock interviews & mentorship (existing calls section)
  - Profile ▾: Bookmarks, Profile & account, Admin (admins only), Log out
- Mobile: a bottom bar `Home · Courses · My Learning · Practice · Profile`; the existing menu button keeps working.
- Keep the existing `#/explore`, `#/programs` routes working as redirects to the new pages.

**Landing page (`#/` logged out), in this order**
1. Hero: one-line promise ("Become an AI engineer: from Python basics to production"), one primary button "Start free".
2. Two entry points: "I'm new to coding" -> Python for AI; "I'm a developer" -> AI Engineer (placement quiz).
3. Course cards for the 7 courses: level range, real lesson/quiz/project counts computed from the content, Free/Paid badge, price.
4. "Try a free lesson": links to a public preview lesson (no sign-in).
5. Projects showcase (existing projects section).
6. Pricing summary -> Pricing page.
7. FAQ (use existing wording where it exists; no invented claims).
8. Footer (existing).

**Home when logged in (`#/`)**: "Continue learning" card (last lesson + Resume, from the existing continue-reading
data) at the top, progress per enrolled course, recommended next step from the learner's roadmap, flashcards due
today, DSA summary. Reuse the dashboard code; `#/dashboard` stays as "My Learning".

**Roadmaps (`#/roadmaps`, `#/roadmaps/<id>`)** - new.
- Data in `content/roadmaps.json`, validated at startup. Each roadmap: id, title, audience, description, ordered steps;
  each step points to a course, a module (`course/module`), a project id or the DSA section, with a one-line note.
- Roadmaps to create: "Beginner to AI Engineer" (Python for AI -> Prompt Engineering -> AI Engineer -> one project),
  "Developer to AI Engineer" (AI Engineer placement -> AI Engineer -> RAG Engineer -> project),
  "Agentic AI path" (AI Engineer -> Agentic AI Engineer -> project),
  "Forward Deployed Engineer path" (AI Engineer -> Agentic AI Engineer -> RAG Engineer -> Forward Deployed Engineer -> DSA),
  "AI Product Manager path" (Prompt Engineering -> AI Product Management).
- Render as a vertical visual path; when signed in, show progress per step from existing progress data.
- Add the routes to `seo.js` and the sitemap.

**Bookmarks (`#/bookmarks`)**: list the learner's bookmarked lessons grouped by course (data already exists in
`chapter_state`); add it if no such page exists.

**Course page**: show the placement quiz link, prerequisites line ("Recommended: Python for AI" etc.), level badges,
optional/deep-dive badges, "Also in AI Engineer" labels for shared modules, and honest counts.

**Pricing page**: show Free (Python for AI, Prompt Engineering, cheat sheets) vs single course vs Courses bundle vs Pro,
using prices from `server/catalog.js` only.

## Step 3: Course outlines (all 7 courses)
Write every course's full outline in its `course.json` before writing lesson content.

**Originality rules**
- Generic technical terms are fine ("List comprehensions", "Hybrid search", "LoRA").
- Do not reuse the titles, ordering or project/challenge/quiz names of other course providers. The owner has a list of
  a competitor's titles at `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json`
  (fields: handbooks[].courses[].title, .sections[].title, .sections[].lessons[].title). Use it **only** as a coverage
  checklist (topics we should not miss) and as a blocklist. Do not copy it into this repo.
- Write `scripts/check-originality.js` (no dependencies): takes that file path as an argument, normalises titles
  (lowercase, strip "Quiz:/Task:/Mini Project:/Challenge:" prefixes and punctuation) and reports every module,
  chapter and lesson title in `content/courses` that matches exactly. Allowed matches: titles of 3 words or fewer that
  are plain technical terms. Everything else must be renamed. Every project, task, challenge and quiz title must be ours.
- Existing content to fix: in `ai-engineer`, all 19 module titles and 137 of 205 lesson titles currently match the
  competitor's list, including the Pandas and Python mini projects and challenges (for example `pd-task-reconciliation`,
  `pd-task-sensor-cleanup`, `pd-challenge-salary`, `py-task-details-notebook`). Rename them, and **replace those
  projects/challenges with new ones of our own design** (new scenario, new dataset, new steps), not reworded versions.
  The module titles of the other courses also mirror the competitor and must be rewritten.

**Structure**: Course -> Module -> Chapter -> Lesson. Each module goes from basics to advanced, ends with a quiz, an
"Interview Questions" lesson (the existing feature turns these into flashcards) and a hands-on task. Each course ends
with a capstone project.

**Course plans (adapt the chapters freely, keep the module boundaries)**
- `python-for-ai` (free): setup & first program; variables, types, strings; conditions & loops; data structures;
  functions & modules; files, JSON & errors; OOP essentials; NumPy; Pandas (selection, cleaning, grouping, dates,
  combining, plotting); working with APIs & environments (venv, pip, .env). Move the existing Python Essentials Part 1/2,
  NumPy and Pandas lessons from `ai-engineer` here (renamed, projects replaced).
- `prompt-engineering` (free): prompt anatomy; few-shot & examples; structured output; reasoning techniques; context
  engineering & grounding; multimodal prompting; prompt testing & iteration; prompt security basics. Move the existing
  `prompt-engineering-essentials` lessons here.
- `ai-engineer`: 0 placement quiz; 1 How LLMs work (tokens, embeddings, transformers, context windows; optional deep
  dives using the existing ML/DL lessons); 2 Working with LLM APIs (OpenAI, Anthropic, open models; streaming, cost,
  rate limits, retries); 3 Prompting in code (structured output, function/tool calling, templates); 4 Embeddings &
  vector search; 5 RAG basics; 6 Building AI apps with FastAPI (incl. a chatbot); 7 Fine-tuning (when vs RAG/prompting,
  LoRA/QLoRA); 8 Evaluating LLM apps (golden sets, LLM-as-judge, regression tests, responsible AI); 9 Deploy & operate
  (LLMOps: monitoring, cost, caching, CI tests for prompts); 10 Capstone. Fold existing lessons into the matching
  modules; the "Mastering Cursor" lessons become an optional deep dive in module 9; the "Projects: GenAI Development with
  Pure Python" lessons are replaced with our own module tasks. Advanced RAG lessons move to `rag-engineering`.
- `agentic-ai-engineer`: 0 placement quiz; agent fundamentals (loop, tools, memory, planning); tool calling from
  scratch; LangChain essentials; LangGraph (state, edges, checkpoints, human-in-the-loop); multi-agent systems (CrewAI
  and patterns); MCP (concepts, building a server and client, security); Google ADK (agents, tools, workflows,
  evaluation, deployment concepts); agent memory & workflows; agent evaluation, safety & guardrails; agentic system
  design (case studies, trade-offs, cost and reliability); capstone. No Python basics here (link to Python for AI).
- `rag-engineering` (advanced): placement quiz; retrieval fundamentals (keyword vs semantic, BM25); document
  ingestion & chunking strategies; embedding model choice; vector databases (indexes, filtering); hybrid search &
  re-ranking; query transformation; advanced architectures (parent-child, graph RAG, multi-hop); agentic & corrective
  RAG; evaluation (RAGAS-style metrics, golden sets); security (prompt injection, access control, PII); production
  (latency, cost, caching, monitoring); capstone.
- `forward-deployed-engineer`: shared modules from `ai-engineer` (LLM APIs, RAG basics, FastAPI, deploy & operate)
  and from `agentic-ai-engineer` (agent fundamentals, MCP); own modules: the FDE role; client discovery & scoping;
  enterprise data access & integration; enterprise architecture decisions (build vs buy, cloud, on-prem); security,
  compliance & the human loop; stakeholder communication & handover; FDE interview preparation (behavioural, customer
  scenarios, technical deep dives); capstone (end-to-end client engagement). Replace the current 17 modules.
- `ai-product-management`: keep the scope (foundations, model lifecycle for PMs, ML/DL for PMs, commercialisation,
  AI-native products and teams, metrics, vertical customisation, adoption in non-AI organisations, trends, evolving
  existing products) but rewrite the module titles in our own words and add a case-study task per module.

Run `node scripts/check-originality.js "<path to curriculum.json>"` and fix every reported title before Step 4.

## Step 4: Write the lessons
Track progress in `content/CONTENT_PROGRESS.md` (one line per module: outlined / written / validated, lesson count,
notes). Work course by course in this order: `ai-engineer`, `python-for-ai`, `prompt-engineering`,
`agentic-ai-engineer`, `rag-engineering`, `forward-deployed-engineer`, `ai-product-management`. Inside a course, one
chapter at a time. Start with `ai-engineer` module 1 as the pilot: write it, review it against the checklist below,
adjust the template in `docs/CONTENT_GUIDE.md`, then continue. If you run out of time, stop at a chapter boundary
with the progress file up to date, so the next run can say "continue round 3".

**Lesson template** (markdown, 600-1200 words, no `#` title):
`## Why this matters` -> `## The idea` (plain explanation, one diagram where it helps, using the existing
`<figure class="diagram">` style) -> `## Example` (complete, runnable code) -> `## Common mistakes` ->
`## Try it` (a short exercise with the expected result) -> `## Recap` (3-5 bullets).
- Quizzes: 5-8 questions, one correct answer each, an explanation for every question, no trick questions.
- Interview Questions lessons: 8-12 `**Q1. Question?**` blocks with model answers.
- Tasks/projects: goal, starter code, step-by-step instructions, expected output, self-check list.

**Quality rules**
- Accurate and current. Pin library versions in setup steps (e.g. `pip install "langchain==0.3.*"`). Use only APIs you
  are sure exist; when unsure, teach the concept with plain Python instead.
- Code reads keys from environment variables (`os.environ["OPENAI_API_KEY"]`); never include real or fake-looking keys.
- Check every Python code block parses (`python -c "import ast,sys; ast.parse(open(sys.argv[1]).read())"` on an
  extracted copy in `.tmp/`) and run the blocks that need only the standard library. Record blocks that could not be
  executed in `CONTENT_PROGRESS.md`. Do not install packages to run them.
- Beginner lessons define every new term; advanced lessons state their prerequisites at the top.
- No invented statistics, quotes, company claims or testimonials.
- Lesson ids: keep existing ids for lessons that keep their meaning (progress is stored per id); new ids for new lessons.
- Restart the server and open a few lessons per module in the browser to confirm they render (headings, code, diagrams, quiz).

## Step 5: Finish
1. `npm test` passes three runs in a row; `npm run test:e2e` passes with the installed browser (add e2e coverage for
   the new nav, roadmaps page, a free course, a shared module and the placement quiz).
2. `node scripts/check-originality.js "<path>"` reports nothing.
3. Update `README.md`, `docs/CONTENT_GUIDE.md` (free courses, shared modules, levels, optional lessons, placement quiz,
   roadmaps.json, lesson template), `docs/ARCHITECTURE.md` and `CHANGELOG.md` (version 1.3.0).
4. Stop any server you started. Final git commit.
5. Write `docs/ROUND3_REPORT.md`: what changed, catalogue before/after, lesson counts per course and module (written vs
   planned), originality check result, test results, code blocks not executed, decisions taken, and anything left
   for the owner (prices for free/paid changes, discount for AI Engineer owners buying FDE, items needing review).
