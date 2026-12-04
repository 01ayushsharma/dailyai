# Gap round: find and fill what the written modules are missing

> **Settings (edit before the run):** `COURSES = all` · `MODE = audit+fill` · `FILL = must+should` · `MAX_NEW_UNITS_PER_MODULE = 15`
> Start with: *"Run GAP_FILL_PIPELINE.md."* · Audit only: *"Run GAP_FILL_PIPELINE.md with MODE = audit-only."*
> Resume with: *"Continue the gap-fill pipeline."* (add *"with MODE = audit+fill"* to go on after an audit-only run)

## 1. Goal
Every module that is already **written** must be at least as complete as the matching material in reference A
(AIdemy), and better than it in depth, hands-on practice, interview preparation and accuracy. Find the shortcomings,
decide which matter, fill the important ones, and report to the owner. This round changes content only: no new
courses, no renamed, merged or reordered modules, no work on outlined modules, no app code.

- `COURSES = all`: every course in `content/courses/` with at least one written module (today `python-for-ai`,
  `prompt-engineering`, `ai-engineer`, `forward-deployed-engineer`, `ai-product-management`), or a comma-separated list.
- `MODE = audit-only` stops after the plan (Stage 2) so the owner can review it; `audit+fill` runs to the end.
- `FILL = must`, `must+should` or `all`: which priorities (section 6) are written in this run.
- `MAX_NEW_UNITS_PER_MODULE`: caps the should and nice work per module; each new unit (lesson, task, quiz, interview
  lesson, deep dive) and each extended lesson counts as one. Fixes of errors and outdated code do not count. Must gaps
  are always planned; a module whose must work alone goes over the cap is marked `over-cap` in the plan.

**Done means:** in every in-scope module, every reference A topic is covered, taught in another course of ours that we
link to, planned in an outlined module, or excluded with a reason; every must gap is filled or its module is marked
`needs-owner-review`; every written module meets the product standard (section 5, lens 3); no new test failures; no
new originality hits; the report is written.

## 2. Precondition and mechanics
Run this only after the handbook merge (`EXECUTE_HANDBOOK_MERGE.md`) is finished; Stage 0 checks it.

Follow `COURSE_PIPELINE_PROMPT.md` for the mechanics: you are the **orchestrator** and keep your own context small;
every unit of work goes to a **fresh subagent**; writer + independent reviewer per module; at most **2 fix attempts**,
then `needs-owner-review`; a commit after every stage; resume from the state file, never from chat history. Where this
file is more specific, it wins. Work autonomously: record decisions in `docs/content/gaps/DECISIONS.md` and continue.
Stop early only if a safety rule would be broken or the baseline server does not start.

State file `docs/content/gaps/gap-round-pipeline.json`, updated after every stage:
```json
{ "mode": "audit+fill", "fill": "must+should", "stage": "baseline|audit|plan|fill|review|report|complete",
  "baseline": { "commit": "", "failingTests": [], "pythonPackages": [], "writtenModules": 0 },
  "audits": [ { "course": "ai-engineer", "group": 1, "modules": ["numpy"], "status": "pending|done" } ],
  "modules": [ { "course": "ai-engineer", "id": "numpy", "status": "pending|writing|reviewing|done|no-gaps|needs-owner-review",
                 "gaps": { "must": 0, "should": 0, "nice": 0 }, "newUnits": 0, "attempts": 0, "notes": "" } ],
  "started": "<ISO time>", "updated": "<ISO time>" }
```
A module left in `writing` or `reviewing` is restarted from its writer step.

## 3. Safety rules (employer-managed laptop) - for the orchestrator and every subagent
- Local only: no deploying, pushing, remotes or cloud resources. No installs of any kind (npm, pip, browsers, CLIs)
  and no model downloads. No system changes. Stop every server you start.
- Payments stay in mock mode; add no keys; never call a paid API (use the course's fake model or a mock, or parse-check).
- Never delete `data/dailyai.db`, `.env` or user data. Run `npm run backup` before the first content change.
- Do not change app code, tests, prices, cheat sheets, projects, DSA, archived courses (`content/_archive/`) or
  outlined modules. Allowed: the content and outline entries of written modules, `content/roadmap-topics.json` (add
  links only), `content/CONTENT_PROGRESS.md` (generated), `CHANGELOG.md`, course style files, existing coverage files
  in `docs/content/` and `docs/content/gaps/`.
- Do not open AIdemy or any other course or tutorial website. Official documentation (Python, NumPy, pandas, FastAPI,
  provider SDKs, LangChain/LangGraph, Hugging Face, OWASP, NIST, EU) may be consulted for accuracy; everything is
  written in our own words. No invented statistics, quotes, testimonials or claims about companies.

## 4. Reference material (coverage checklist and originality blocklist only)
Folder `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\`:
- **A (AIdemy)** `curriculum.json`: 15 handbooks -> courses -> sections -> lesson titles (`type` lesson, quiz or
  project). Titles only, no lesson text. Some courses were fetched incompletely (`report.md` lists them), so a title
  missing from the file proves nothing.
- **B** `reference-b-agentic.json` and **C** `reference-c-fde.json`: titles for agent and forward-deployed topics.

In commands below, `<A>`, `<B>` and `<C>` are the full quoted paths of these files.

Use them only to find topics we are missing. Never imitate or reconstruct their lessons; never reuse their titles or
close paraphrases, their order, project or lab names, or the incident they pair with a topic. **Do not copy reference
lesson or section titles into the repo** (handbook and course names, as used in this brief, are fine as identifiers):
identify a reference item by a pointer (`A > <handbook> > <course> > s<section>#<position>`) plus a short topic label
in our own words. Working extracts go in `.tmp/gaps/` (git-ignored) and are deleted at the
end. **Counts are not the goal:** one strong lesson may cover several reference titles, and quiz, project and recap
items fold into the topics they practise. We win on depth, practice and accuracy, not on matching numbers.

Which reference material to compare with (module ids as of 4 Dec 2026; if the merge changed an id, match by topic).
Also sweep all 15 handbooks by keyword, because topics recur across them (FastAPI, RAG and prompting each appear in
several).

| Our module(s) | Compare with |
|---|---|
| `python-for-ai`: all | A "Learn Python 3" (all); A "AI Engineer": Python Essentials for GenAI Part 1 and 2, NumPy, Pandas |
| `prompt-engineering`: all | A "Prompt Engineering" (all); A "AI Engineer": Prompt Engineering Essentials; A "Become an LLM Engineer": Prompt Engineering; A "Forward Deployed Engineer Handbook": Prompt Design Fundamentals, Advanced Prompting and Reasoning Patterns, Structured Outputs and Advanced Model Integration |
| `ai-engineer/python-genai-basics` | A "AI Engineer": Python Essentials for GenAI Part 1 and 2; A FDE Handbook: Python Foundations, Intermediate Python and Data Handling, Project Structure and Engineering Practices, Asynchronous Python |
| `ai-engineer/pandas`, `numpy` | A "AI Engineer": Pandas, NumPy |
| `ai-engineer/gen-ai-with-python`, `projects-genai-development-with-pure-python` | A "AI Engineer": Gen AI with Python, Projects: GenAI Development with Pure Python; A "Become an LLM Engineer": Build with the OpenAI API; A FDE Handbook: HTTP, REST and API Integration, LLM SDK Integration and Optimization |
| `ai-engineer/prompt-engineering-essentials` | A "AI Engineer": Prompt Engineering Essentials. Depth beyond the module's promise is `elsewhere` in our free `prompt-engineering` course (add the link) |
| `ai-engineer/rag-with-plain-python`, `vector-embeddings`, `advanced-rag` | A "AI Engineer": RAG with Plain Python, Vector Embeddings, Advanced RAG; A "RAG Engineering" (all); A "Become an LLM Engineer": Vector Databases, Retrieval-Augmented Generation; A FDE Handbook: the retrieval courses. Topics of the outlined RAG modules in `ai-engineer` are `planned` |
| `ai-engineer/llm-evaluations` | A "AI Engineer": LLM Evaluations; A "LLM Evaluation: Building Reliable AI Systems at Scale" (all); A "RAG Engineering": Measuring RAG Quality |
| `ai-engineer/ml-dl-foundations` | A "AI Engineer": Machine Learning, Deep Learning; A "Generative AI Under the Hood"; A "Generative AI Essentials"; A "Become an LLM Engineer": Start Here; A FDE Handbook: Introduction to LLM Engineering, Transformer Architecture and Model Internals, Reasoning Models and Model Selection |
| `ai-engineer/fine-tuning-with-lora-qlora` | A "AI Engineer": Fine-Tuning with LoRA & QLoRA; A "Become an LLM Engineer": Fine-Tuning LLMs; A FDE Handbook: Fine-Tuning Fundamentals, Parameter-Efficient Fine-Tuning, Training Infrastructure and Model Alignment, Local Inference and Open-Weight Models |
| `ai-engineer/fastapi-mastery` | A "AI Engineer": FastAPI Mastery; A FDE Handbook: Building APIs with FastAPI, Deploying AI APIs with FastAPI |
| `ai-engineer/building-ai-chatbots` | A "Applied AI Engineer": Building AI Chatbots; A "Become an LLM Engineer": Build with the OpenAI API |
| `ai-engineer/responsible-ai` | A "AI Engineer": Responsible AI; A "RAG Engineering": Securing RAG; A FDE Handbook: Agent Evaluation, Safety and Guardrails; Compliance, Security and the Human Loop |
| `ai-engineer/llmops` | A "AI Engineer": LLMOps; A FDE Handbook: Preparing AI Applications for Deployment, Containerization with Docker, CI-CD with GitHub Actions, Deploying on AWS, Observability and LLMOps; A "RAG Engineering": Production RAG, Ship It |
| `ai-engineer/mastering-cursor` | A "AI Engineer": Mastering Cursor |
| `ai-engineer/agents-defined`, `model-as-component` | A "Agentic AI Engineer": Agentic AI Design Patterns; A "Agentic System Design": Agent Foundations and Orchestration; A FDE Handbook: AI Agent Fundamentals, Reasoning Models and Model Selection; B |
| `forward-deployed-engineer`: written modules | A FDE Handbook: the consulting courses (client discovery and scoping, enterprise data access, stakeholder consulting and handover); C. Technical FDE Handbook topics taught in the shared `ai-engineer` modules are `elsewhere`; topics of outlined FDE modules are `planned` |
| `ai-product-management`: all | A "Mastering AI Product Management" (all); re-verify `docs/content/ai-product-management-coverage.md` instead of redoing it |

Shared modules (FDE shares `gen-ai-with-python`, `rag-with-plain-python`, `fastapi-mastery` and `llmops`) are audited
and fixed once, at the source, and the result must suit both audiences (FDE learners are intermediate).

## 5. What counts as a shortcoming (four lenses per module)
1. **Reference coverage.** Each reference topic is `covered` (our lesson id), `partial` (lesson id + what is missing),
   `elsewhere` (taught in another course of ours that is free or a stated prerequisite; needs a link), `planned` (in an
   outlined module; not a gap this round), `missing`, or `excluded` (dated tool, duplicate recap, wrong level for this
   audience, or outside the course's promise; give the reason). Also flag a module whose lesson sequence follows one
   reference course item by item (`mirrored-order`): record it for the owner; do not restructure in this round.
2. **Best-in-class bar.** Topics a strong course on the subject must have now, even where reference A lacks them,
   checked against official documentation. Start from the seed list in section 8 and add what the subject needs.
3. **Product standard** (DailyAI is an interview-prep platform). Every written module except placement quizzes and
   capstones has: at least one hands-on unit (task, Build or mini project with starter code, steps, expected output
   and a self-check list); one Check quiz of 5-8 questions covering the whole module; one Interview Questions lesson
   of 8-12 questions from basic to senior (they feed the Practice flashcards); an exercise with its expected result in
   every lesson, in the form the course's style uses; a `level` on every new lesson.
4. **Quality and accuracy.** Template and length (the course's style file, otherwise `docs/CONTENT_GUIDE.md`); a lesson
   is `thin` when it is under 600 words **and** leaves its core topic half-taught (a short lesson that fully teaches
   one small idea is fine); every code block runs (or is parse-checked and listed) and prints what
   the lesson says it prints; outdated APIs (section 8); facts likely to change (model names, prices, context sizes,
   rankings, laws) carry a date and tell the learner how to check; install lines pin versions; keys come only from
   environment variables; internal links resolve; existing originality hits from Stage 0.

## 6. Priority rubric
- **must**: core to the module's promise, or commonly asked in interviews and needed on the job, and `missing` or
  `partial`; any factual error, broken or outdated code; a missing hands-on unit, quiz or Interview Questions lesson.
- **should**: valuable depth or current practice, including reference topics that are secondary for our audience;
  `thin` lessons; a flow or architecture explained only in words where a diagram would help; a Case File where a
  failure is well documented (follow the accuracy rules in `AGENTIC_COURSE_PIPELINE.md` section 4).
- **nice**: niche, tool trivia or fast-dating material: an optional deep dive (`optional: true`) or the backlog.

## 7. Stages

### Stage 0 - Baseline (orchestrator)
1. `git status`. If anything is uncommitted, commit it as `Snapshot before gap round` (never discard, stash or reset).
2. `npm run backup`. Run `npm test` and record the failing tests: they are not ours to fix, but none may be added.
3. Start the server once. If course validation fails, the merge is not finished: write the error to
   `docs/content/gaps/GAP_ROUND_REPORT.md` and stop. Otherwise stop the server.
4. `node scripts/content-status.js --print`: the in-scope modules are those with status `written` in `COURSES`
   (shared copies are audited at their source). Record them in the state file.
5. Record which Python packages import (numpy, pandas, matplotlib, sklearn, pydantic, httpx, fastapi, openai,
   anthropic, langchain, langgraph, rank_bm25, chromadb, pypdf, bs4, sentence_transformers, torch, transformers, peft,
   streamlit). Never install a missing one.
6. For each in-scope course run `node scripts/check-originality.js --fuzzy <A> <B> <C> <course>` and keep the output
   in `.tmp/gaps/` for the audit.
7. Commit `Gap round: baseline`.

### Stage 1 - Audit (read-only; one subagent per group of at most 6 modules of one course)
Groups of the same course run one after another and append to that course's two audit files. For each module:
1. Read its outline entries and every unit; the course's pipeline and style files if they exist
   (`*_COURSE_PIPELINE.md`, `docs/content/<course>-style.md`; the agent modules in `ai-engineer` use
   `docs/content/agentic-ai-engineer-style.md`); earlier notes and coverage files. The "Must cover" tables in
   `FDE_COURSE_PIPELINE.md`, `AIPM_COURSE_PIPELINE.md` and `AGENTIC_COURSE_PIPELINE.md` are part of lens 2 for their modules.
2. Build the reference checklist (section 4) and classify every topic (lens 1).
3. Apply lenses 2-4. Run every code block as in `CONTENT_MODULE_PROMPT.md` (Checks, step 1).
4. Write `docs/content/gaps/<course>-gap-audit.md` (per module: a one-line verdict, the coverage table with pointers
   and our lesson ids, the gaps by priority, and the strengths to keep) and `docs/content/gaps/<course>-gaps.json`:
   ```json
   [{ "id": "ai-engineer/numpy/G03", "module": "numpy", "lens": "reference|best-in-class|standard|quality",
      "kind": "missing|partial|thin|no-task|no-quiz|no-interview|error|outdated|originality|link|mirrored-order",
      "topic": "Broadcasting rules and shape errors", "refs": ["A > AI Engineer > NumPy > s4#2"],
      "priority": "must|should|nice", "why": "one line",
      "fix": "extend|new-lesson|new-task|quiz|interview|deep-dive|fix|link|backlog|excluded",
      "target": "existing lesson id or planned new lesson id", "status": "open|planned|done|backlog|excluded",
      "resolvedBy": "lesson id and section heading (filled in Stage 3)" }]
   ```
No content changes in this stage. Commit `Gap round: audit <course>` after each course.

### Stage 2 - Plan (one cross-course subagent, then one subagent per course)
1. **Cross-course subagent**: read every `*-gaps.json` and the verdict lines of the audits. Write the top of
   `docs/content/gaps/gap-plan.md`: the **systemic findings** (patterns across modules, such as modules without
   Interview Questions or hands-on units) with one shared way to fix each pattern, and the cross-course decisions (a
   topic missing in two courses is taught where it belongs and linked from the other).
2. **Per-course subagent** (in the Stage 3 order): follow those decisions and plan the course's modules below.
3. For each gap within `FILL`, choose the fix and its placement: `extend` an existing lesson (only if the topic belongs
   there and the lesson stays within its length limit + 20%), `new-lesson`, `new-task`, `quiz`, `interview`,
   `deep-dive`, `fix` or `link`. Each new unit gets an id, a title in our own voice, `type`, `level`, its position
   (chapter, and the lesson it follows) and a one-line plan. Must gaps first, then should gaps by importance up to
   `MAX_NEW_UNITS_PER_MODULE`; everything else goes to the backlog.
4. Check the proposed titles without touching `content/`: copy each course's `course.json` to
   `.tmp/gaps/courses/<course>/course.json`, add the planned entries, set the environment variable `COURSES_DIR` to
   `.tmp/gaps/courses` and run the `--fuzzy` originality check. Rename every flagged new title.
5. Add the course's section to `docs/content/gaps/gap-plan.md` (per module: gaps addressed, new units, extensions,
   fixes, links, backlog, estimated words), set gap statuses to `planned`, `backlog` or `excluded`, and update the
   state file. Commit `Gap round: plan` when every course is planned.
6. If `MODE = audit-only`: write a short `docs/content/gaps/GAP_ROUND_REPORT.md` (findings and plan summary), commit
   and stop.

### Stage 3 - Fill (per module; writer + independent reviewer)
Order: `ai-engineer`, `prompt-engineering`, `python-for-ai`, `forward-deployed-engineer`, `ai-product-management`
(thinnest material first); modules in course order; modules with no planned work are set to `no-gaps`.
1. **Writer subagent**: the quality bar and checks of `CONTENT_MODULE_PROMPT.md` plus the course's pipeline and style
   files, with these changes: write only this module's planned units and edits; add the planned entries to
   `course.json`; read two existing lessons of the module first so voice, level and running examples match (hands-on
   units extend the course's running project where it has one, such as the Delay Desk in the agent modules; otherwise
   keep them self-contained with small inline data); never contradict an existing lesson (if the existing lesson is
   wrong, fix it as a `fix` gap); do not stop for the owner; return a short result (files, gaps closed, checks, open issues).
2. **Reviewer subagent** (fresh context, did not write the module): for every gap marked done, confirm the topic is
   really taught (plain explanation, worked example, and an exercise, quiz question or interview question); re-run the
   code; verify every quiz answer independently; check level, accuracy, overlap with other modules and originality;
   check the rules in section 9. Fix small problems directly or return a list of specific problems.
3. Problems left after 2 fix attempts: mark the module `needs-owner-review` with the open problems in `notes`; continue.
4. Then: every outline entry of the module must have its file; remove planned entries that were not written (they
   were never live) and move their gaps to the backlog. Set gap statuses and `resolvedBy`; update the module `description` (and course `outcomes` if they changed) so
   it describes what the module now teaches; add `lesson`/`module` links in `content/roadmap-topics.json` (add only);
   `npm test` (no new failures); `node scripts/content-status.js`; update the state file; commit
   `Gap round: <course>/<module>`.
5. After the first filled module of a course with no style file (the original `ai-engineer` modules,
   `prompt-engineering`), run the style-check subagent from `COURSE_PIPELINE_PROMPT.md` and write
   `docs/content/<course>-style.md`; every later writer and reviewer of that course reads it.

### Stage 4 - Whole-round review (one subagent)
- Inside each course: no duplicated explanations or contradictions; terms introduced before they are used; difficulty
  rises smoothly; new tasks use only what has been taught by then. Across courses: overlap only where deliberate and linked.
- `--fuzzy` originality check against A, B and C for every touched course: no new hits.
- `npm test`: no new failures. Start the server: every new unit opens (desktop, plus one per module at 360 px),
  quizzes submit, new interview questions appear in Practice; stop the server.
- Recompute reference coverage per module (after) for the report. Fix small issues; list bigger ones.

### Stage 5 - Report
Write `docs/content/gaps/GAP_ROUND_REPORT.md` for the owner:
- Baseline vs end: content totals and failing tests.
- Per course and module: reference A coverage before -> after (`covered + elsewhere + planned` out of in-scope
  topics), practice before -> after (lessons, hands-on units, quizzes, interview lessons), new units, extended
  lessons, fixes and status.
- The systemic shortcomings found and how they were fixed.
- What we now teach that reference A's titles do not show (facts from our own content only, no marketing claims).
- **Review first**: `needs-owner-review` and `over-cap` modules, the 10 units most worth a careful read, facts and
  library versions to re-check, code blocks that were only parse-checked, `mirrored-order` modules.
- The backlog by priority with estimated units; decisions taken; the originality output.

Add a line under `## Unreleased` > `### Content` in `CHANGELOG.md`. Delete `.tmp/gaps/` and `.tmp/check/`. Set the stage to
`complete`, commit `Gap round: complete`, make sure no server is running, and stop.

## 8. Seed lists

### Best-in-class topics (lens 2)
Candidates, not orders: the audit sets the priority for the module's audience and checks each item in official docs.
- **Python** (`python-for-ai`, `ai-engineer/python-genai-basics`): reading tracebacks and debugging (`breakpoint()`);
  type hints; `pathlib`; dates and times; regular expressions basics; comprehensions, generators and iterators; context
  managers; dataclasses; logging; `pytest` basics; virtual environments and pinned dependencies; environment variables
  and secrets; HTTP calls with timeouts and retries; `async`/`await` for concurrent API calls.
- **NumPy**: dtypes and shapes; views vs copies; boolean and fancy indexing; broadcasting rules and shape errors;
  vectorisation vs loops (timed); aggregations along an axis; `np.random.default_rng`; `@`, `matmul` and norms; cosine
  similarity and top-k over an embedding matrix; saving and loading arrays.
- **pandas**: method chaining; `groupby` with named aggregations; merges and their validation; pivot and melt; time
  series; missing data; categoricals; `apply` vs vectorised code; reading large files in chunks; behaviour changes in
  the pandas version you pin (check copy-on-write and dtypes in its docs).
- **Calling LLMs** (and the projects module): messages and roles; sampling parameters; tokens, context limits and cost
  estimates; streaming; structured output validated with pydantic; tool/function calling; retries with backoff,
  timeouts and rate limits; async batching; one interface over several providers (OpenAI, Anthropic, Gemini); image
  input; prompt caching; reasoning models; open-weight models run locally (concept, optional code); embeddings endpoints.
- **Prompting** (both courses): instruction, context, examples and output format; delimiters and templates; few-shot
  selection; chain-of-thought and why reasoning models need less of it; decomposition and prompt chaining; tool-use
  prompts; system prompts as versioned code; long-context placement; context engineering (what goes into the window,
  compaction, tool results, memory); portability across models; automatic prompt optimisation (concept); prompt
  injection and jailbreak defences; testing prompt changes against a test set.
- **RAG** (written modules only; much is `planned`): chunking basics; choosing an embedding model; similarity metrics;
  metadata filtering; hybrid search; re-ranking; query rewriting; citations and saying "I don't know"; recall@k and
  MRR; faithfulness checks; long context vs RAG.
- **Evaluation**: error analysis from traces; building a golden test set; code-based checks; LLM-as-judge with rubrics,
  calibrated against human labels; pairwise comparison; run-to-run variance; RAG and conversation evaluation;
  regression gates in CI; online feedback; what tools such as RAGAS, DeepEval or promptfoo do (concept, with our own
  minimal code).
- **ML and deep learning**: train/validation/test splits and leakage; overfitting and regularisation; classification
  and regression metrics; cross-validation; scikit-learn pipelines; trees and gradient boosting; clustering; gradient
  descent and backpropagation intuition; a minimal PyTorch training loop; tokenisation; embeddings; attention and the
  transformer; pretraining, instruction tuning and preference tuning (RLHF, DPO); sampling; multimodal, diffusion and
  mixture-of-experts models (concept).
- **Fine-tuning**: fine-tune vs prompt vs retrieve; dataset formats and chat templates; LoRA and QLoRA mechanics and
  hyperparameters; quantisation; evaluating before and after; catastrophic forgetting; merging and serving adapters;
  hosted fine-tuning APIs; preference tuning and distillation (concept); how to estimate hardware and cost (no quoted prices).
- **FastAPI**: pydantic v2 models and validation errors; dependencies; async vs sync endpoints; streaming LLM tokens
  (SSE); background tasks; auth (API keys, OAuth2 with JWT); CORS and middleware; rate limiting; settings from the
  environment; routers for larger apps; `TestClient` tests; lifespan events; uvicorn workers; health checks; file
  uploads; containerising the service.
- **Chatbots**: conversation state and memory strategies (window, summary); streaming UI; per-user sessions; persona
  and guardrails; answers grounded in documents with citations; handoff to a human; feedback capture; evaluating conversations.
- **Safe and trustworthy AI**: the OWASP Top 10 for LLM Applications; direct and indirect prompt injection; insecure
  output handling; PII detection and redaction; excessive agency; bias and fairness testing; moderation; red-teaming;
  transparency and model cards; EU AI Act risk tiers and the NIST AI RMF (dated, with how to check the current
  status); licences of models and data.
- **LLMOps**: tracing and logging (OpenTelemetry concepts; Langfuse, LangSmith or Phoenix as examples); latency
  percentiles, token and cost tracking; exact and semantic caching; fallbacks and model routing; prompt and model
  versioning; CI/CD with eval gates; containers and deployment options; secrets management; canary releases and
  rollback; drift and quality monitoring; incident runbooks; GPU serving (vLLM, concept).
- **AI-assisted coding**: rules or instructions files; giving the tool the right context; agent mode and its risks; MCP
  servers in the editor; test-first workflows; reviewing generated code for security and licensing; habits that carry
  over to other assistants (GitHub Copilot, Claude Code and similar).
- **Agents, FDE and AI PM** written modules: the "Must cover" tables of their pipeline files, plus current practice
  where the module's promise calls for it.

### Outdated patterns to search for (lens 4)
`openai.ChatCompletion`, `openai.Completion`, `openai.Embedding`, `text-davinci`; Anthropic's legacy Text Completions
(`HUMAN_PROMPT`); the old `google.generativeai` SDK (now `google-genai`); `from langchain.llms`,
`from langchain.chat_models`, `from langchain.vectorstores`, `LLMChain`, `initialize_agent`, `ConversationBufferMemory`;
`DataFrame.append`; `np.float`, `np.int`; pydantic v1 `.dict()`, `@validator`, `class Config`; FastAPI
`@app.on_event`; `datetime.utcnow()`; `st.experimental_rerun`, `st.cache(`; `prepare_model_for_int8_training`;
"latest model" claims. Confirm each against the official docs before changing it.

## 9. Rules for changing written content (learner data must survive)
- Never change or remove a module, chapter or lesson **id**, never delete an existing lesson, never change a lesson's
  `type`, and never reorder existing lessons. Insert new lessons where they teach best, but never before the first lesson of a
  paid course (it is the public preview).
- Ids are generated from titles when missing: before renaming any title, pin its current id (`"id": "<current id>"`).
- Interview Questions: a flashcard id hashes the question text, so never reword an existing `**Qn.**` question (wrong
  answers may be fixed freely); append new questions (renumbering is fine). Beyond 12 questions, add a second
  Interview Questions lesson. Its title must start with "Interview Questions".
- Quizzes: attempts store only the score and total. Append questions up to 8 and fix wrong questions or explanations;
  do not rewrite correct ones. Beyond 8, add a second quiz.
- Extending a lesson keeps its title and template; stay within its length limit + 20%, otherwise write a new lesson.
- Shared modules are edited only at the source, and the change must suit both courses.
- Keep `free` flags as they are; a new lesson in a free module is free.
- Every new or changed title passes the `--fuzzy` originality check against A, B and C.

## 10. Signals seen while writing this brief (4 Dec 2026; re-measure, do not trust)
- `ai-engineer`: 17 of 19 written modules have no Interview Questions lesson (only the two agent modules do). The 15
  modules other than Python, pandas and the two agent modules have no `task` unit (the projects module's builds are
  typed as lessons), and most have 2-4 lessons of about 500-800 words, while their reference A counterparts have
  several sections each with projects and quizzes (NumPy, FastAPI, LLMOps, and ML and deep learning stand out).
- `ai-engineer/python-genai-basics` and `pandas` have exactly as many units as reference A's matching courses (75 and
  60): check them for `mirrored-order`.
- `prompt-engineering`: four lessons per module and no Interview Questions lessons.
- `python-for-ai`, `forward-deployed-engineer` and `ai-product-management`: written modules have the full unit set;
  AI PM already has a reference A coverage file.
- The handbook merge moved the agent lessons into `ai-engineer`; FDE's "Agents in Client Systems" now shares an
  outlined module and shows Coming soon (record it in the report; outlined modules are out of scope).
- The last recorded `npm test` run (`test-output.txt`) had 10 failures.
