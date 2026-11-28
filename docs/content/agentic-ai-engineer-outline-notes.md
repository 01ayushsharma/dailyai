# Agentic AI Engineer: outline decisions and coverage check

Stage 1 (outline) of the pipeline in `AGENTIC_COURSE_PIPELINE.md`. The outline was auto-approved by the
orchestrator; this file records every decision so the owner can review it after the fact.

## 1. Decisions

- **Fixed by the brief, not chosen here:** the 20 module ids and titles, their order, the running project
  (Tallypath Rail's Delay Desk), the unit types and the size rules. Everything else - chapters, unit titles, ids,
  one-line plans, Build scenarios, Case File incidents - is ours.
- **Course header.** `level` raised from `Intermediate` to `Advanced`. New `tagline`, a five-tag list, six
  `outcomes` and a `prerequisites` line that points at the AI Engineer course or the module 0 placement check.
  `order: 2` and the title are unchanged.
- **Level per unit.** Every unit is `advanced` except the placement check, which is `intermediate` because a
  learner takes it before they know whether the course is for them.
- **Size.** 168 units over 20 modules (target was 150-170). Modules 1-18 carry 8-11 units each: 3-5 Lessons, one
  Case File, one Build, one Check and one Interview Questions lesson. Module 0 is the placement quiz alone;
  module 19 is two Builds, three write-up lessons and a readiness Check, with no Case File.
- **Module 1 is deliberately the largest** (11 units). It carries the three jobs the brief gives it: defining what
  an agent is, the mechanics of a model call, and standing up the project, `delaydesk.models` and the shared data.
- **Only three optional Deep Dives** (`react-pattern-honestly`, `sandbox-escapes-and-limits`,
  `otel-concepts-for-agents`). Deep dives do not count towards the certificate, so anything a later Build depends
  on had to stay required - which rules most candidates out.
- **Chapter count.** Two or three chapters per module, the last always "Apply it" holding the Case File, Build,
  Check and Interview lesson. Modules 1 and 4 use three content chapters.
- **Lesson ids** are descriptive and prefix-free (`loop-stop-conditions`, `exactly-once-side-effects`), unique
  across the whole course; the generator asserts uniqueness. Two ids were kept from the skeleton as required:
  the module ids `agent-placement` and `agent-capstone`.
- **Coherence of the Delay Desk.** Each Build names the files it adds and only uses earlier modules:
  models and data (1) -> prompts (2) -> tools (3) -> runner (4) -> planning/verify (5) -> context (6) ->
  state/memory (7) -> lookup (8) -> MCP server and client (9) -> graph (10) -> CrewAI/ADK slice (11) ->
  effects gate (12) -> triage/settlement split (13) -> guard (14) -> evals (15) -> trace/replay (16) ->
  worker and runbook (17) -> design doc (18) -> capstone assembly and eval run (19).
- **No reteaching.** Link-outs noted in the plan column: Python itself and tracebacks to `python-for-ai`
  (`plain-engineering-under-agents`), the first model call and tokens to `ai-engineer` (`model-call-anatomy`),
  prompt basics and injection basics to `prompt-engineering` (`prompt-injection-direct-indirect`), one-shot RAG,
  chunking and retrieval metrics to `rag-engineering` (`multi-step-lookup`).
- **Not-installed packages.** The Builds for modules 9 and 11 (`mcp`, `crewai`, `google-adk`) are flagged in the
  outline as parse-checked only and "verify with the package installed". Nothing is installed by this stage.
- **Framework currency.** Modules 10 and 11 must state the framework version they were written for; this is noted
  in their plans and is a Stage 2 obligation.

### Deviations

- None from `AGENTIC_COURSE_PIPELINE.md`. Where `CONTENT_OUTLINE_PROMPT.md` and the agentic brief differ (unit
  types, the Case File unit, 150-170 units, advanced level), the agentic brief was followed, as instructed.
- `CONTENT_OUTLINE_PROMPT.md` asks for a `source (new/adapt/replace)` column. Every unit here is new - there is no
  existing agentic text in the repo to adapt - so the column is omitted from the review sheet and recorded here.

### Titles renamed for originality

The first fuzzy run flagged nine titles. All were renamed; none were kept:

| original draft | renamed to | flagged against |
|---|---|---|
| How tool calling works (chapter) | From a model's reply to your function | "tools and tool calling" |
| Build: a checked plan for every Delay Desk request | Build: plans the desk must prove it finished | Reference B |
| Tools, resources and prompts | What a server offers: three primitives | "mcp architecture tools resources and prompts" |
| Interview Questions: the Model Context Protocol | Interview Questions: connecting tools over MCP | "model context protocol mcp" / "mcp architecture servers and clients" |
| State, nodes and edges | The graph: typed state, nodes, reducers | "3 3 nodes edges and state" |
| Letting an agent run code behind walls | Giving the agent an isolated process | Reference B |
| Audit trails and a kill switch that works | The record afterwards, and the stop button | Reference B |
| Build: the desk as a budgeted background worker | Build: the desk on a queue, with budgets and a flag | Reference B |

## 2. Case Files (modules 1-18)

One incident per module. Every one is publicly documented; none is a hypothetical. The incident/topic pairing was
chosen to differ from the references wherever they pair a canonical case with the same subject (noted below).

| # | module | unit id | incident | source type | real / hypothetical |
|---|---|---|---|---|---|
| 1 | `agents-defined` | `case-chatbot-bound-airline` | Moffatt v. Air Canada, 2024: an airline was held to the refund advice its website assistant gave | tribunal ruling (BC Civil Resolution Tribunal) | REAL |
| 2 | `model-as-component` | `case-telescope-demo-claim` | A fluent but wrong astronomy claim in a 2023 AI launch demo | the company's own promotional material and the public correction | REAL |
| 3 | `designing-tools` | `case-reused-flag-trading-loss` | Knight Capital, 1 Aug 2012: a reused configuration flag plus a partial deployment activated dormant order code | SEC administrative proceeding order | REAL |
| 4 | `agent-loop` | `case-feedback-loop-market-crash` | The 6 May 2010 equity market flash crash: automated participants with no stop condition | joint CFTC-SEC staff report | REAL |
| 5 | `plans-and-checks` | `case-single-sensor-no-crosscheck` | 737 MAX MCAS acting on a single angle-of-attack input with no cross-check | Indonesian KNKT final accident report; US House Committee investigation | REAL |
| 6 | `context-window` | `case-cache-crossed-sessions` | 20 Mar 2023: a caching bug briefly exposed one user's session data to another | the provider's public incident postmortem | REAL |
| 7 | `state-and-memory` | `case-backups-that-were-not` | GitLab.com, 31 Jan 2017: production data lost and several recovery paths found not to work | the company's public postmortem | REAL |
| 8 | `agentic-retrieval` | `case-satire-as-advice` | 2024: automated search summaries repeated a satirical forum post as advice | the company's own public explanation | REAL |
| 9 | `mcp-in-practice` | `case-package-handover-payload` | event-stream, 2018: a maintainer handover led to malicious code in a widely used package | npm's public incident report and the project's issue thread | REAL |
| 10 | `langchain-langgraph` | `case-logging-feature-became-rce` | Log4Shell, 2021: a convenience lookup feature inside a dependency became remote code execution | Apache Software Foundation advisory; CISA alert | REAL |
| 11 | `crewai-and-adk` | `case-platform-shutdown-migration` | Parse, 2016: a managed backend platform announced shutdown and everyone migrated | the company's own public announcement and migration guide | REAL |
| 12 | `acting-in-the-world` | `case-one-command-too-many-servers` | 28 Feb 2017 S3 disruption: a maintenance command with a mistyped parameter removed too much capacity | the provider's public service summary | REAL |
| 13 | `teams-of-agents` | `case-cascade-across-operators` | August 2003 North American blackout: a local fault plus a silent alarm cascaded between systems and operators | US-Canada Power System Outage Task Force final report | REAL |
| 14 | `guardrails-oversight` | `case-chatbot-taught-by-strangers` | Tay, 2016: a public chat account withdrawn within a day after coordinated adversarial input | the company's own public blog post | REAL |
| 15 | `testing-agents` | `case-graded-on-the-wrong-cases` | Clinical treatment-recommendation software evaluated on constructed rather than real cases | investigative reporting from internal documents (STAT News); a university system audit report | REAL |
| 16 | `tracing-debugging` | `case-reused-code-wrong-rocket` | Ariane 5 Flight 501, 4 Jun 1996: reused software, an unhandled conversion, diagnostic data read as flight data | ESA/CNES Inquiry Board report | REAL |
| 17 | `agents-in-production` | `case-one-rule-every-region` | Cloudflare, 2 Jul 2019: one rule deployed globally exhausted CPU; a global kill switch recovered it | the company's public postmortem | REAL |
| 18 | `agent-design-studio` | `case-model-error-met-real-money` | 2021: a major iBuying programme closed after a pricing model drove irreversible purchases | the company's own shareholder letter and regulatory filings | REAL |

**Avoided pairings.** Reference B pairs a lost spacecraft with the prerequisites module, long-session degradation
with context, fabricated legal citations with retrieval, runaway pricing bots with multi-agent, and a global
configuration failure with deployment. We use none of those incidents for those topics. The one deliberate
overlap of *subject* is module 17 (a configuration change deployed everywhere), where we use a different,
earlier incident and tell it as a rollback-and-kill-switch story.

**Stage 2 obligation.** The reviewer must challenge every factual claim in every Case File. No numbers, quotes,
names or dates may be written that the source does not support; if any one cannot be verified at writing time, it
must be replaced with a clearly labelled HYPOTHETICAL scenario rather than softened.

## 3. Coverage check

Both references were read only as a topic checklist and a blocklist. Neither file, nor its titles, ordering,
project names, lab names or phrasing, is reproduced anywhere in this repo.

### Reference B (agent-loop / runtime oriented)

| Reference B section | Covered by |
|---|---|
| Introduction (setup, provider, the running project, shared data) | module 1: `provider-and-fake-model`, `delay-desk-brief`, `build-models-package` |
| Prerequisites (plain engineering, calls, tokens, schemas, first slice) | module 1: `plain-engineering-under-agents`, `model-call-anatomy`, `structured-output-schemas` |
| Model Behaviour for Agents | module 2, all four lessons |
| Tool Design | module 3, all five lessons |
| Model Context Protocol | module 9, all five lessons |
| The Agent Loop | module 4: loop, stop conditions, pause/resume/cancel, patterns |
| Planning and Decomposition | module 5, all five lessons |
| Context Engineering | module 6, all five lessons |
| Memory and State | module 7, all five lessons |
| Retrieval for Agents | module 8, all four lessons |
| Environments and Execution (code sandbox, browser, real systems, dry runs) | module 12, all four lessons |
| Multi-Agent Systems | module 13, all four lessons |
| Safety, Permissions and Oversight | module 14, all five lessons |
| Evaluation | module 15, all five lessons |
| Observability and Debugging | module 16, all five lessons |
| Runtime and Infrastructure | module 17: `queues-and-workers`, `concurrency-and-backpressure`, `latency-cost-budgets-routing` |
| Deployment and Operations | module 17: `deploy-with-rollback`, `runbooks-and-incident-response` |
| Professional Practice (claims, write-ups, READMEs, a repository to show) | module 19: `honest-writeup`, `readme-and-demo`, `talking-about-the-project` |

Nothing from Reference B is left out.

### Reference A (AIdemy "Agentic AI Engineer" handbook)

| Reference A course | Covered by, or why not |
|---|---|
| Python Essentials for GenAI, parts 1 and 2 | **Out of scope on purpose.** Python belongs to `python-for-ai`; this course links to it instead of reteaching it. |
| Gen AI with Python (LLM APIs, chatbots, Streamlit, speech/image APIs) | **Mostly out of scope on purpose.** First model calls and provider SDKs belong to `ai-engineer`; module 1 covers only what an agent needs (call anatomy, structured output, provider adapters). Streamlit UIs, TTS, Whisper and image generation are not agent engineering and are left out. |
| Projects: GenAI Development with Pure Python | Replaced by our own running project; four worked designs live in module 18 and the capstone in module 19. |
| Agentic AI Design Patterns (chaining, routing, search tools, multi-agent) | module 4 `workflow-patterns-catalogue` and `orchestrator-and-critic-patterns`; search tools in module 8; multi-agent in module 13. A named third-party search service is left out: our lookup tools are provider-neutral. |
| Prompt Engineering Essentials | **Out of scope on purpose** - owned by `prompt-engineering`. Only the agent-specific parts are here: system prompts as versioned code (module 2) and injection as a trust-boundary problem (module 14). |
| RAG with Plain Python / RAG with LangChain / Vector Embeddings / Advanced RAG | **Out of scope on purpose** - owned by `rag-engineering` and `ai-engineer`. Module 8 covers only agent-driven multi-step lookup and citation enforcement, and links out for chunking, embeddings and ranking. |
| LLM Evaluations (traces, judges, golden sets, agentic workflow evaluation) | module 15 (outcome and trajectory, scenario sets, judges, simulation, gates) and module 16 (traces, replay). The general LLM-evaluation material stays in `ai-engineer`. |
| LangChain (runnables, prompts, chains, tools, agents) | module 10 chapter 1 - deliberately compressed to the parts worth using, because chains and prompt templates are not agent-specific. |
| LangGraph (state, nodes, edges, execution, workflows, persistence, reducers, HITL) | module 10 chapter 2, all four lessons |
| CrewAI (agents, tasks, crews, tools, memory, processes, flows, testing, deployment) | module 11 chapter 1. CrewAI's own memory, knowledge sources and deployment are covered generically in modules 7 and 17 rather than per framework. |
| Building AI Agents with Google ADK (agents, tools, multi-agent, evaluation, workflows, deployment) | module 11 chapter 2 |
| Model Context Protocol (architecture, server, client, transports, prompts, resources, elicitation, security) | module 9. **Left out:** connecting a server to one specific desktop product, and that vendor's inspector tool - too product-specific and not verifiable offline. Elicitation is folded into `mcp-primitives` rather than given its own lesson. |

### What this course has that neither reference has

- A **framework comparison** in one place: the same sub-task written four ways (hand-written loop, LangGraph,
  CrewAI, ADK) with a trade-off table (`framework-comparison-table`, `handwritten-vs-graph`). Reference A teaches
  each framework separately and never compares them; Reference B teaches no framework.
- **Interview preparation throughout**: an Interview Questions lesson in all 18 content modules, a system design
  module (18) and a lesson on presenting the project (19). Neither reference has this.
- **A quiz in every module** plus a placement check that routes a learner into modules 1-6.
- **Model-as-a-component depth**: named failure modes, reasoning versus standard models, and a prompt test harness
  that runs the same prompt against two providers (module 2). Reference A has none of this; Reference B has less.
- **Offline-first**: a scripted fake model so every exercise and test runs with no API key and no spend.
- **Exactly-once side effects and a side-effect ledger** as a first-class topic (module 7), not just checkpoints.
- **A design studio** with four worked designs and trade-off tables (module 18).
- **Case Files with named sources** in every content module, each one challenged by a reviewer before publication.

## 4. Roadmap repointing

`content/roadmap-topics.json` and `content/roadmaps.json` referenced the ten old skeleton module ids. Full mapping:

| old module id | new module id | where |
|---|---|---|
| `how-agents-work` | `agents-defined` | topic `ag-what` |
| `tool-calling-scratch` | `designing-tools` | topic `ag-tools` |
| `tool-calling-scratch` | `agent-loop` | roadmap `agentic-ai-engineer`, stage "Agent Fundamentals" milestone (the milestone is "write a plain-Python agent loop", which is module 4, not module 3) |
| `langchain-essentials` | `langchain-langgraph` | topic `fw-langchain` |
| `langgraph-workflows` | `langchain-langgraph` | topic `fw-langgraph`; roadmap stage "Frameworks and Orchestration" milestone |
| `multi-agent-systems` | `teams-of-agents` | topic `ma-supervisor` |
| `mcp` | `mcp-in-practice` | topic `mcp-concepts` |
| `google-adk` | `crewai-and-adk` | topic `fw-sdks` |
| `agent-memory-workflows` | `state-and-memory` | topic `mem-short`; roadmap stage "Memory, State and Humans" milestone |
| `agent-memory-workflows` | `agent-loop` | topic `wf-chain` (prompt chaining is a workflow pattern, module 4) |
| `agent-eval-security` | `guardrails-oversight` | topic `as-inject`; roadmap stage "Safety and Security" milestone |
| `agent-eval-security` | `testing-agents` | topic `ae-task` |
| `agent-design-cases` | `agent-design-studio` | topic `ac-support` |
| `agent-capstone` | `agent-capstone` | topic `ac-capstone` - unchanged, the id survives |

No topic text, summary, level, estimate or ordering was changed, and no topic was deleted.

**New links added** (37 topics that had no link into this course now carry a `module` link):

- `agents-defined`: `ag-when`
- `designing-tools`: `td-docs`, `td-errors`, `td-idem`, `td-perm`
- `agent-loop`: `ag-loop`, `wf-route`, `wf-parallel`, `wf-orch`, `wf-eval-opt`
- `plans-and-checks`: `ag-plan`
- `state-and-memory`: `mem-long`, `mem-checkpoint`
- `mcp-in-practice`: `mcp-server`, `mcp-transport`, `mcp-auth`
- `langchain-langgraph`: `fw-state`
- `crewai-and-adk`: `fw-choose`
- `acting-in-the-world`: `ap-sandbox`
- `teams-of-agents`: `ma-handoff`, `ma-shared`, `ma-parallel`
- `guardrails-oversight`: `mem-human`, `as-least`, `as-confirm`, `as-budget`, `ap-support`
- `testing-agents`: `ae-traj`, `ae-tool`, `ae-sim`, `ae-regress`
- `tracing-debugging`: `as-trace`
- `agents-in-production`: `ap-async`, `ap-cost`, `ap-version`
- `agent-design-studio`: `ac-research`, `ac-ops`

A `module` link to a module with no written lessons is a valid target and shows as coming soon; planned lessons are
ignored for topic completion, so this adds no false progress.

## 5. Checks run

- `node scripts/check-originality.js --fuzzy <ref A> <ref B> agentic-ai-engineer` - **No matching titles.**
- `node scripts/check-originality.js <ref A> <ref B>` (all courses, exact): 4 matches, all **pre-existing and not
  ours to fix in this stage** - two module titles in `ai-product-management` ("Building AI-native products and
  teams", "Evolving existing products with AI") and two in `forward-deployed-engineer` ("Building APIs with
  FastAPI", "Enterprise data access and integration"). Flagged to the orchestrator.
- `npm test` - the single pre-existing failure in `test/courses.test.js` (old `ai-engineer` free-module titles)
  remains and is not ours; everything else passes, including the assertion that every course has modules, a
  tagline and a level.
- `node scripts/content-status.js` - `content/CONTENT_PROGRESS.md` regenerated.
- Server started locally, the course page opened and checked, then stopped.

## 6. For the orchestrator

- The reference-overlap hits in `ai-product-management` and `forward-deployed-engineer` are real and still open.
- Modules 9 and 11 contain code for packages that are not installed (`mcp`, `crewai`, `google-adk`). Stage 2 must
  parse-check them and mark them "verify on a machine with the package installed".
- Modules 10 and 11 need a framework version stated at writing time and a re-check before release.
- `docs/content/agentic-ai-engineer-style.md` is still to be written after module 1; it must fix the Delay Desk
  class, function and field names so modules 2-19 match.
