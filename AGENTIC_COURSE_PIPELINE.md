# Course pipeline: Agentic AI Engineer

> Start with: *"Run AGENTIC_COURSE_PIPELINE.md."*
> Resume with: *"Continue the course pipeline for agentic-ai-engineer."*

This brief adds a **course design** to the generic pipeline in `COURSE_PIPELINE_PROMPT.md`. Follow that file for the
mechanics (orchestrator, fresh subagent per unit of work, writer + independent reviewer per module, max 2 fix attempts,
state file `docs/content/agentic-ai-engineer-pipeline.json`, a commit after every stage, resume from the state file,
final report) and its safety rules. Where this file is more specific, this file wins.
`COURSE = agentic-ai-engineer`.

## 1. What we are building
An **advanced, hands-on course** that takes someone who can already call an LLM from Python to someone who can build,
test, secure and run an agent that works unattended. It must be **better than the two reference courses**: deeper
explanations, every concept tied to runnable code, a running project, real-world case files, a quiz and interview
practice in every module, and comparisons of the main frameworks, which neither reference covers in one place.

### Reference material (coverage checklist and blocklist only)
- Reference A (AIdemy): `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json`, handbook
  "Agentic AI Engineer" (LangChain, LangGraph, CrewAI, Google ADK, MCP, agentic design patterns).
- Reference B: `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\reference-b-agentic.json` (agent loop,
  tool design, context, memory, execution sandboxes, safety, evaluation, observability, runtime, operations).

Use them **only** to make sure no important topic is missing. We only have their titles, never their text; do not try
to reconstruct or imitate their lessons. **Never reuse** their titles (or close paraphrases), module order, project
names (BrightCart, returns desk), lab names or the specific incident each one pairs with a module. Never copy either
reference into the repo.

## 2. Our course design (fixed; do not rename)

**Running project, our own:** *Tallypath Rail's Delay Desk.* Tallypath Rail is a fictional train operator. Its Delay Desk
agent works a queue of passenger requests after disruptions: it reads each request, looks up the booking and the
disruption, applies the compensation and rebooking policy, rebooks seats, issues travel vouchers or refunds within
limits enforced in code, and asks a human to approve anything costly or irreversible. The agent grows module by module
in one Python package, `delaydesk/`. Module 1 defines the shared data (bookings, trains, disruptions, policy) inline in
the lessons. All data is invented and clearly labelled fictional.

**Runs without keys:** every Build must run offline. Module 1 introduces `delaydesk.models`: a small provider interface
with a **scripted fake model** (deterministic responses for tests and exercises) plus adapters for OpenAI, Anthropic and
Gemini that read keys from environment variables. Learners can swap in a real model; our checks use the fake one.

**Unit types in every module** (use these labels):
- **Lesson** - concepts with small runnable examples (`type: lesson`).
- **Case File** - a real, publicly documented incident or failure, what went wrong, and the engineering lesson
  (`type: lesson`, title starts with `Case File:`). See the accuracy rules in section 4.
- **Build** - extend the Delay Desk in `delaydesk/` (`type: task`, title starts with `Build:`), with tests.
- **Check** - module quiz, 6-8 questions (`type: quiz`, title starts with `Check:`).
- **Interview Questions: <topic>** - 8-12 Q&A blocks (flashcards).
- Optional **Deep Dive** lessons (`optional: true`) for advanced extras.

**Modules (ids and titles fixed; chapters and lesson titles are designed by the outline subagent):**

| # | id | Title | Must cover |
|---|---|---|---|
| 0 | `agent-placement` | Where Should You Start? | Placement quiz (`placement: true`) mapping to modules 1-6 |
| 1 | `agents-defined` | What Makes Software an Agent | Agent vs workflow vs chatbot; autonomy levels; the plain engineering under agents (functions, JSON, HTTP, errors, logging); calling models, tokens, structured output, schemas; setup (local, Colab, provider choice, fake model); the Delay Desk project and data |
| 2 | `model-as-component` | The Model as a Component | Strengths and failure modes (hallucination, instruction drift, sycophancy, overconfidence); system prompts as versioned code; prompt tests across two models; reasoning models vs standard models; choosing a model |
| 3 | `designing-tools` | Designing Tools an Agent Can Use | How tool calling works in each major API; schemas and descriptions; a small, safe tool surface; idempotency; validation; retries, timeouts, rate limits, escalation |
| 4 | `agent-loop` | Writing the Agent Loop Yourself | The loop from scratch; stop conditions and step budgets; patterns: chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser, ReAct; pause, resume, cancel |
| 5 | `plans-and-checks` | Plans and Self-Checks | Plan-then-execute; replanning; decomposition; verifying outcomes with code and tools rather than trusting the model's claim; reflection and its limits |
| 6 | `context-window` | Managing the Context Window | Why long runs degrade; token budgets; summarising and compaction; scratchpads and notes; tool-result trimming; just-in-time retrieval; prompt caching |
| 7 | `state-and-memory` | State, Checkpoints and Long-Term Memory | Run state; checkpoints and crash recovery; exactly-once side effects; short- vs long-term memory; memory stores; what not to remember (privacy, poisoning) |
| 8 | `agentic-retrieval` | Agents That Look Things Up | Agent-driven multi-step retrieval vs one-shot RAG; search, SQL, file and log tools; citing only what was read; when to stop searching |
| 9 | `mcp-in-practice` | Connecting Tools with MCP | Hosts, clients, servers; tools, resources, prompts; transports; building a server and a client for the Delay Desk; auth; malicious or over-privileged servers |
| 10 | `langchain-langgraph` | Building with LangChain and LangGraph | Runnables and tool binding; LangGraph state, nodes, edges, conditional routing, checkpointers, interrupts for human approval; rebuild the Delay Desk loop in LangGraph and compare with the hand-written loop |
| 11 | `crewai-and-adk` | Building with CrewAI and Google ADK | CrewAI agents, tasks, crews and flows; Google ADK agents, tools, workflow agents, evaluation; the same Delay Desk sub-task in both; a framework comparison table (when to use which, or none) |
| 12 | `acting-in-the-world` | Code, Browsers and Real Systems | Sandboxed code execution; browser and computer-use agents; side effects on real systems; dry runs; allow-lists; reversible actions |
| 13 | `teams-of-agents` | Teams of Agents | When one agent is enough; orchestrator-worker, handoffs, fan-out, debate; shared state; failure amplification; proving a split helps with evals |
| 14 | `guardrails-oversight` | Guardrails, Permissions and Human Approval | Prompt injection (direct and indirect); trust boundaries; permission checks in code; spending limits; approval queues; audit trails; kill switch |
| 15 | `testing-agents` | Testing and Evaluating Agents | Outcome vs trajectory evaluation; test sets of scenarios; LLM judges and their failure modes; simulation with fake users; regression gates in CI |
| 16 | `tracing-debugging` | Tracing and Debugging Runs | Structured traces and spans; OpenTelemetry concepts; replaying runs; root-causing a bad step; alerts; cost tracking per run |
| 17 | `agents-in-production` | Running Agents in Production | Background workers and queues; concurrency; latency and cost budgets; model routing; deployment with rollback; feature flags; runbooks; incident response |
| 18 | `agent-design-studio` | Agent System Design Studio | A design framework; 4 worked designs (customer support, coding assistant, research agent, back-office automation); trade-off tables; system design interview practice |
| 19 | `agent-capstone` | Capstone and Portfolio | Finish the Delay Desk end to end; an honest write-up with eval results; a README and demo; how to talk about it in interviews |

Replace the current skeleton modules in `content/courses/agentic-ai-engineer/course.json` with these. Update `title`
(keep "Agentic AI Engineer"), `level: "Advanced"`, `tagline`, `tags`, `outcomes` (5-6) and prerequisites (AI Engineer,
or the placement quiz). Do not reteach Python, basic prompting or basic RAG: link to `python-for-ai`,
`prompt-engineering` and `ai-engineer` instead.

**Size:** 3-5 Lessons per module + 1 Case File + 1 Build + Check + Interview Questions (module 0: the placement quiz
only; module 19: Builds and write-up lessons, no Case File required). Roughly 150-170 units in total.

## 3. Originality checks (run in the outline stage and after every module)
1. Extend `scripts/check-originality.js` (no dependencies) to accept **several reference files** and a `--fuzzy` flag:
   besides exact matches after normalising, flag titles whose word sets (lowercase, stop words and `Lesson/Lab/Quiz/
   Check/Build/Case File/Task/Challenge` prefixes removed, simple plural stemming) have Jaccard similarity >= 0.6 with
   any reference title, or that share the same 4 consecutive significant words. Keep the old behaviour as the default.
2. Run: `node scripts/check-originality.js --fuzzy "<reference A>" "<reference B>" agentic-ai-engineer`.
   Every flagged title must be renamed (generic 1-3 word technical terms such as "Prompt injection" are allowed).
3. The reviewer also checks by reading: titles must be written in our own voice, not word swaps of a reference title.

## 4. Quality rules (on top of `CONTENT_MODULE_PROMPT.md`)
- **Explain simply, then go deep.** Every Lesson opens with the problem in plain words and an everyday analogy, then
  builds up to the precise version. Define every term the first time it appears. Prefer short paragraphs, diagrams in
  the existing `<figure class="diagram">` style for loops, flows and architectures, and a worked example before the
  general rule. Aim for 900-1500 words per Lesson and 1200-2000 per Build.
- **Code:** Python 3.11; type hints; small functions; tests with `pytest` style asserts that also run as plain
  scripts. Every Build lists the files it adds or changes in `delaydesk/` and ends with the full code of those files
  and the command to run its tests.
- **Running the checks:** run every code block that uses the standard library, `pydantic`, `httpx`, `fastapi`,
  `langchain` or `langgraph` (installed) with the fake model. Code for `mcp`, `crewai` and `google-adk` (not installed;
  **do not install them**) and code that calls real providers is parse-checked with `ast.parse`, and its API usage is
  checked against the official documentation; list these blocks in the module notes and the final report as
  "verify on a machine with the package installed". Pin versions in install lines.
- **Case Files must be true.** Use only incidents that were publicly reported and that you are confident about. State
  what happened factually and briefly, name the source (organisation and type, e.g. "NASA mishap investigation
  report", "the company's public postmortem", "court ruling"), and do not invent numbers, quotes, names or dates. If
  you are not sure of the facts, use a clearly labelled **hypothetical scenario** instead. Prefer cases that the
  references do not use for the same topic; where a canonical case overlaps, explain it in our own way and record it.
  The reviewer must challenge every factual claim in a Case File.
- **Currency:** agent frameworks change quickly. State the version each framework lesson was written for, avoid
  deprecated APIs you know of, and list framework-specific lessons in the final report for re-checking.
- **Consistency:** the style file `docs/content/agentic-ai-engineer-style.md` is created after module 1 (as in the
  generic pipeline) and must also fix the Delay Desk names (classes, functions, data fields) so later modules match.
- No invented statistics, testimonials or claims about companies.

## 5. Other files to update
- `content/roadmap-topics.json`: add `lesson`/`module` links for topics these modules cover; replace links to the old
  skeleton module ids with the new ones. Check `content/roadmaps.json` still validates.
- Check any `sharedFrom` that points at old `agentic-ai-engineer` modules (for example in
  `forward-deployed-engineer`) and point it at the matching new module; record the change.
- Database: rows referencing old agentic module ids (e.g. `waitlist` topics) are mapped to the new ids, never deleted.

## 6. Final report additions
In `docs/content/agentic-ai-engineer-REPORT.md` also include: the coverage checklist (every topic from both
references -> where we cover it, or why we left it out), what our course has that the references lack, the
originality check output, the list of Case Files with their sources, and the code blocks that need checking on a
machine with `mcp`, `crewai` and `google-adk` installed.
