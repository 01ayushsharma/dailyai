# Agentic AI Engineer: outline for review

Stage 1 of the course pipeline: structure only, no lesson text. Generated together with
`content/courses/agentic-ai-engineer/course.json`. The design is fixed by `AGENTIC_COURSE_PIPELINE.md`;
chapter and unit titles, ids and plans are ours. Decisions and the coverage check are in
`docs/content/agentic-ai-engineer-outline-notes.md`.

## Course totals

- Modules: **20** (module 0 is the placement check, module 19 the capstone)
- Units: **168** (165 required, 3 optional deep dives)
- Per module: 3-5 Lessons + 1 Case File + 1 Build + 1 Check + 1 Interview Questions lesson
- Builds: 20 (including the two capstone builds), Checks: 19, Interview lessons: 18, Case Files: 18
- Estimated time: about **34.9 h** (lesson and Case File 9 min, Check 6, Interview 10, Build 30,
  design doc 45, capstone builds 180 and 60)

All code runs offline against the scripted fake model in `delaydesk.models`. Every Build extends the
same `delaydesk/` package and may only use what earlier modules taught.

## 0. Where Should You Start? (`agent-placement`)

A short check that tells you which module to open first.

**Chapter: Find your starting point** (`placement-check`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `agent-placement-check` | Placement check: agent engineering | quiz (placement) | intermediate |  | 12 questions, each tagged with one of modules 1-6, so the result names the module to start from. |

**Totals:** 1 units, about 0.2 h.

## 1. What Makes Software an Agent (`agents-defined`)

Tell an agent apart from a workflow and a chatbot, set up the project, and meet the Delay Desk.

**Chapter: Agent, workflow or chatbot?** (`what-counts-as-an-agent`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `agent-or-workflow` | Agent, workflow, chatbot: where the line actually falls | lesson | advanced |  | Who chooses the next step - your code or the model; three systems compared on the same request. |
| 2 | `autonomy-levels` | Five levels of autonomy, and where to stop climbing | lesson | advanced |  | From suggestion to unattended action; what each level costs you in review, testing and blast radius. |
| 3 | `plain-engineering-under-agents` | The ordinary engineering underneath | lesson | advanced |  | Functions, JSON, HTTP calls, timeouts, errors and logs; link-out to python-for-ai for the Python itself. |

**Chapter: Talking to a model from code** (`talking-to-a-model-from-code`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `model-call-anatomy` | What one model call is made of | lesson | advanced |  | Messages, roles, tokens, temperature, cost and latency; link-out to ai-engineer for the first-call basics. |
| 5 | `structured-output-schemas` | Answers your code can trust: schemas and structured output | lesson | advanced |  | JSON schema, strict modes, validation with pydantic, and what to do when the model returns prose. |
| 6 | `provider-and-fake-model` | Choosing a provider, and the fake model we test against | lesson | advanced |  | Local setup, Colab, keys in environment variables, and why every exercise runs on a scripted model. |

**Chapter: The Delay Desk project** (`the-delay-desk-project`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 7 | `delay-desk-brief` | Meet Tallypath Rail's Delay Desk | lesson | advanced |  | The queue of passenger requests, the policy, the money limits, and what the finished agent must do. |
| 8 | `case-chatbot-bound-airline` | Case File: The airline that had to honour its chatbot | lesson (Case File) | advanced |  | A tribunal held an airline to the refund advice its website assistant gave; what that means for an agent that acts on your behalf. |
| 9 | `build-models-package` | Build: the delaydesk package and its model adapters | task | advanced |  | Create delaydesk/models.py, delaydesk/data.py and the fictional data files, with tests that run offline. |
| 10 | `check-agents-defined` | Check: what makes software an agent | quiz | advanced |  | Eight questions on autonomy, structured output, provider adapters and the project data. |
| 11 | `interview-agent-basics` | Interview Questions: agents, workflows and autonomy | lesson (Interview) | advanced |  | Ten Q&A blocks: define an agent, when not to build one, structured output, provider abstraction. |

**Build scenario (ours):** Create the `delaydesk/` package: `delaydesk.models` with a `ChatModel` protocol, a deterministic `ScriptedModel` for tests, and thin OpenAI, Anthropic and Gemini adapters that read their key from an environment variable. Add `delaydesk.data` with the fictional bookings, trains, disruptions and the compensation policy, loaded from JSON. Tests prove the scripted model replays its script and that the data loads and validates offline.

**Case File incident:** Moffatt v. Air Canada (British Columbia Civil Resolution Tribunal, 2024) - REAL, a tribunal ruling.

**Totals:** 11 units, about 2.0 h.

## 2. The Model as a Component (`model-as-component`)

What the model is good at, where it slips, and how to pin its behaviour down in code.

**Chapter: What you are actually calling** (`what-you-are-calling`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `model-failure-modes` | Where models slip: invention, drift, flattery, false confidence | lesson | advanced |  | Four named failure modes with a reproducible Delay Desk example of each and the engineering answer to it. |
| 2 | `reasoning-vs-standard-models` | Reasoning models, standard models, and picking between them | lesson | advanced |  | What extra thinking buys and costs; a scorecard for choosing per step rather than per product. |

**Chapter: Pinning behaviour down** (`pinning-behaviour-down`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `system-prompt-as-code` | The system prompt is source code | lesson | advanced |  | Versioning, reviewing and diffing prompts; the prompt file a run records next to its trace. |
| 4 | `prompt-tests-two-models` | Testing one prompt against two providers | lesson | advanced |  | A fixture set, assertions on parsed fields, and what to do when providers disagree. |

**Chapter: Apply it** (`model-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 5 | `case-telescope-demo-claim` | Case File: A confident wrong answer in a launch demo | lesson (Case File) | advanced |  | A fluent, specific, wrong sentence shipped in a demo; why confidence is not a signal and what to verify instead. |
| 6 | `build-policy-prompt-harness` | Build: a versioned Delay Desk prompt and a two-model harness | task | advanced |  | Add prompts/, a prompt loader and a replay test that runs twelve requests through two backends. |
| 7 | `check-model-component` | Check: the model as a component | quiz | advanced |  | Seven questions on failure modes, prompt versioning and model selection. |
| 8 | `interview-model-behaviour` | Interview Questions: model behaviour and model choice | lesson (Interview) | advanced |  | Ten Q&A blocks: hallucination vs drift, reasoning models, prompt regression testing. |

**Build scenario (ours):** Add `delaydesk/prompts/` with versioned system prompts (`policy_v1.md`, `policy_v2.md`) and a loader that records which version a run used. Add a prompt test harness that replays twelve fixed Delay Desk requests through two model backends and asserts on the parsed decision, not the wording.

**Case File incident:** The Webb telescope claim in a public AI launch demo (2023) - REAL, the company's own promotional material and the correction that followed.

**Totals:** 8 units, about 1.5 h.

## 3. Designing Tools an Agent Can Use (`designing-tools`)

Tool calling across the major APIs, and a tool surface that survives bad arguments and retries.

**Chapter: From a model's reply to your function** (`how-tool-calling-works`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `tool-calling-across-apis` | Tool calling in the OpenAI, Anthropic and Gemini APIs | lesson | advanced |  | The same tool declared three ways; what is identical, what differs, and how our adapter hides the difference. |
| 2 | `schemas-and-descriptions` | Schemas and descriptions a model can follow | lesson | advanced |  | Naming, enums, required fields, units, examples and the when-not-to-use note. |

**Chapter: A tool surface you can defend** (`a-tool-surface-you-can-defend`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `small-safe-tool-surface` | Fewer tools, narrower powers | lesson | advanced |  | Why seven good tools beat thirty; splitting read from write; the test that counts what a tool can touch. |
| 4 | `idempotency-and-validation` | Idempotency keys and argument validation | lesson | advanced |  | Validating before acting, making a repeat call harmless, and returning the first result again. |
| 5 | `tool-failure-handling` | Timeouts, retries, rate limits and handing over | lesson | advanced |  | Backoff with a cap, budgets per run, distinguishing retryable from final, and escalating to a person. |

**Chapter: Apply it** (`tools-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-reused-flag-trading-loss` | Case File: One flag, two meanings, forty-five minutes | lesson (Case File) | advanced |  | A reused configuration flag plus a partial deployment turned dormant code into live orders; what it says about parameter design. |
| 7 | `build-delaydesk-tools` | Build: the seven Delay Desk tools, validated and tested | task | advanced |  | Add tools.py with pydantic schemas, idempotency keys, retry wrapper and model-readable errors. |
| 8 | `check-tool-design` | Check: designing tools | quiz | advanced |  | Eight questions on schemas, idempotency, retries and tool-surface size. |
| 9 | `interview-tool-design` | Interview Questions: tool design and failure handling | lesson (Interview) | advanced |  | Ten Q&A blocks: good tool descriptions, idempotency, retry policy, error messages for models. |

**Build scenario (ours):** Add `delaydesk/tools.py`: seven tools (look up a booking, find the disruption, read the policy, price a claim, rebook a seat, issue a voucher, escalate) with pydantic argument models, idempotency keys on the two writing tools, a timeout and retry wrapper, and errors written for a model to recover from. Tests cover a bad argument, a duplicate call and a timed-out call.

**Case File incident:** Knight Capital, 1 August 2012 - REAL, the SEC administrative proceeding order.

**Totals:** 9 units, about 1.7 h.

## 4. Writing the Agent Loop Yourself (`agent-loop`)

Write the loop by hand, give it budgets and stop conditions, and learn the patterns that often beat it.

**Chapter: The loop itself** (`the-loop-itself`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `loop-from-scratch` | The agent loop in forty lines | lesson | advanced |  | Request, model call, tool dispatch, result append, repeat; the whole thing with no framework. |
| 2 | `loop-stop-conditions` | Stop conditions, step budgets and token budgets | lesson | advanced |  | Every way a run should end, why a loop needs several, and what to return when a budget bites. |
| 3 | `pause-resume-cancel` | Pausing, resuming and cancelling a run | lesson | advanced |  | A cancellation flag checked between steps, a pause that persists, and the half-finished tool call problem. |

**Chapter: Patterns around the loop** (`patterns-around-the-loop`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `workflow-patterns-catalogue` | Chaining, routing and parallelisation | lesson | advanced |  | Three fixed-shape workflows that need no agent, each shown on a Delay Desk sub-task. |
| 5 | `orchestrator-and-critic-patterns` | Orchestrator-workers and evaluator-optimiser | lesson | advanced |  | Two dynamic patterns, what each costs, and the signal that tells you to reach for them. |
| 6 | `react-pattern-honestly` | ReAct, read honestly | lesson | advanced | yes | What the reason-then-act pattern actually prescribes, what modern tool-calling APIs already give you, and where the paper's claims stop. |

**Chapter: Apply it** (`loop-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 7 | `case-feedback-loop-market-crash` | Case File: A feedback loop with no brakes | lesson (Case File) | advanced |  | Automated participants passing the same volume back and forth; stop conditions as the engineering lesson. |
| 8 | `build-agent-runner` | Build: the Delay Desk runner with budgets and cancellation | task | advanced |  | Add runner.py with the loop, budgets, a cancel flag and a RunResult; three tests. |
| 9 | `check-agent-loop` | Check: the agent loop | quiz | advanced |  | Eight questions on stop conditions, budgets, cancellation and pattern choice. |
| 10 | `interview-agent-loop` | Interview Questions: loops, budgets and patterns | lesson (Interview) | advanced |  | Ten Q&A blocks: loop structure, runaway prevention, workflow vs agent, ReAct. |

**Build scenario (ours):** Add `delaydesk/runner.py`: a loop that takes a request, calls the model, dispatches tool calls, appends results and stops on a final answer, a step budget, a token budget or a cancellation flag. A run returns a `RunResult` with the stop reason. Tests cover a normal finish, a budget stop and a cancellation.

**Case File incident:** The 6 May 2010 equity market flash crash - REAL, the joint CFTC-SEC staff report.

**Totals:** 10 units, about 1.8 h.

## 5. Plans and Self-Checks (`plans-and-checks`)

Make a plan the agent can revise, then check the outcome in code instead of believing the model.

**Chapter: Making a plan** (`making-a-plan`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `plan-then-execute` | Plan first, then act | lesson | advanced |  | Why a written plan beats step-by-step improvisation for money-moving work; a typed plan the code can reject. |
| 2 | `decomposition-that-helps` | Decomposition that actually helps | lesson | advanced |  | Splitting on verifiable outcomes rather than on sentences; the test for a sub-task worth having. |
| 3 | `replanning-triggers` | When to tear up the plan | lesson | advanced |  | Named triggers for replanning, a replan budget, and the loop that replans forever. |

**Chapter: Checking the work** (`checking-the-work`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `verify-with-code-not-claims` | Verify the outcome, not the sentence | lesson | advanced |  | Reading the booking back, recomputing the amount, and treating "done" as an unverified claim. |
| 5 | `reflection-and-its-limits` | Self-critique, and why it often fails | lesson | advanced |  | What a second model pass can and cannot catch; the independent check that works instead. |

**Chapter: Apply it** (`plans-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-single-sensor-no-crosscheck` | Case File: One input, no second opinion | lesson (Case File) | advanced |  | An automatic system that trusted a single sensor with no cross-check, and the cost of missing disagreement detection. |
| 7 | `build-plan-and-verify` | Build: plans the desk must prove it finished | task | advanced |  | Add planning.py and verify.py, with replan-once-then-escalate and tests for each path. |
| 8 | `check-plans` | Check: plans and self-checks | quiz | advanced |  | Seven questions on planning, replanning triggers and outcome verification. |
| 9 | `interview-planning` | Interview Questions: planning and verification | lesson (Interview) | advanced |  | Ten Q&A blocks: plan-then-execute, decomposition, verification, reflection limits. |

**Build scenario (ours):** Add `delaydesk/planning.py`: the model proposes a typed `Plan` of allowed steps, the runner executes it step by step, and `verify.py` checks each claimed outcome against the data (was the seat really booked, does the voucher total match the policy). A failed check triggers one replan; a second failure escalates.

**Case File incident:** The 737 MAX MCAS design and its single angle-of-attack input - REAL, the Indonesian KNKT final report and the US House Committee investigation.

**Totals:** 9 units, about 1.7 h.

## 6. Managing the Context Window (`context-window`)

Why long runs degrade, and the budgets, summaries and trimming that keep them short.

**Chapter: Why long runs degrade** (`why-long-runs-degrade`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `context-rot` | Why a long run gets worse, not better | lesson | advanced |  | Dilution, lost-in-the-middle, stale instructions and accumulated tool noise, demonstrated on the desk. |
| 2 | `token-budget-accounting` | Counting the budget before you spend it | lesson | advanced |  | A budget split across system prompt, tools, history and results; measuring instead of guessing. |

**Chapter: Keeping context small** (`keeping-context-small`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `summarise-and-compact` | Summarising and compacting a long run | lesson | advanced |  | What a compaction must keep (decisions, ids, money) and what it may drop; testing a compactor. |
| 4 | `notes-and-trimmed-results` | Notes outside the window, and trimmed tool results | lesson | advanced |  | Scratchpad files, pointers instead of payloads, and fetching detail only when a step needs it. |
| 5 | `prompt-caching` | Prompt caching: what it saves and what it pins | lesson | advanced |  | Cache prefixes across providers, the ordering it forces on you, and the savings you can actually measure. |

**Chapter: Apply it** (`context-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-cache-crossed-sessions` | Case File: The cache that crossed two sessions | lesson (Case File) | advanced |  | A caching bug that showed one user's data to another; cache keys and isolation as an agent concern. |
| 7 | `build-context-manager` | Build: a token budget and a compactor for the desk | task | advanced |  | Add context.py with an accountant, a compactor, a trimmer and a notes file; a forty-step test. |
| 8 | `check-context` | Check: managing the context window | quiz | advanced |  | Seven questions on budgets, compaction, trimming and caching. |
| 9 | `interview-context` | Interview Questions: context budgets and compaction | lesson (Interview) | advanced |  | Ten Q&A blocks: context degradation, compaction design, caching, just-in-time retrieval. |

**Build scenario (ours):** Add `delaydesk/context.py`: a token accountant that measures every message before it is sent, a compactor that replaces old steps with a structured summary when a threshold is crossed, a tool-result trimmer, and a notes file the agent writes to instead of keeping everything in the window. Tests assert the window never exceeds the budget over a forty-step run.

**Case File incident:** The 20 March 2023 ChatGPT session mix-up - REAL, the provider's public incident postmortem.

**Totals:** 9 units, about 1.7 h.

## 7. State, Checkpoints and Long-Term Memory (`state-and-memory`)

Keep a run recoverable, pay a refund exactly once, and remember only what you should.

**Chapter: Run state that survives** (`run-state-that-survives`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `checkpoints-and-recovery` | What a checkpoint holds, and when to write one | lesson | advanced |  | The state a run needs to continue, writing it after each step, and restarting from a crash. |
| 2 | `exactly-once-side-effects` | Paying a refund exactly once | lesson | advanced |  | A ledger keyed by idempotency key, the write-then-record ordering, and replaying a run safely. |

**Chapter: Memory between runs** (`memory-between-runs`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `short-vs-long-memory` | Two different problems called memory | lesson | advanced |  | A run's working set versus facts that outlive it; the mistakes that come from conflating them. |
| 4 | `memory-stores` | Where long-term memories live and how they come back | lesson | advanced |  | Writing a memory, scoping it to a subject, retrieving it on demand, and ageing it out. |
| 5 | `what-not-to-remember` | What not to remember | lesson | advanced |  | Personal data, payment details and instructions smuggled into a memory store; a write filter. |

**Chapter: Apply it** (`state-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-backups-that-were-not` | Case File: Five ways to restore, none of them working | lesson (Case File) | advanced |  | An outage where every recovery path failed untested; the lesson about restoring, not backing up. |
| 7 | `build-checkpoint-store` | Build: checkpoints, resume and a side-effect ledger | task | advanced |  | Add state.py and memory.py; kill a run mid-step in a test and resume without a double payout. |
| 8 | `check-state-memory` | Check: state, checkpoints and memory | quiz | advanced |  | Eight questions on checkpointing, exactly-once effects and memory hygiene. |
| 9 | `interview-state-memory` | Interview Questions: state, checkpoints and memory | lesson (Interview) | advanced |  | Ten Q&A blocks: checkpoint contents, idempotency, memory stores, privacy and poisoning. |

**Build scenario (ours):** Add `delaydesk/state.py`: a SQLite checkpoint store that writes the run state after every step, a resume path that continues an interrupted run, and a side-effect ledger keyed by idempotency key so a replayed run never issues a second voucher. Add `memory.py` with a per-passenger store and a redaction rule. Tests kill a run mid-step and resume it.

**Case File incident:** The GitLab.com database incident of 31 January 2017 - REAL, the company's public postmortem.

**Totals:** 9 units, about 1.7 h.

## 8. Agents That Look Things Up (`agentic-retrieval`)

Multi-step lookup the agent drives itself, with citations and a reason to stop.

**Chapter: Lookup in several steps** (`lookup-in-several-steps`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `multi-step-lookup` | When one retrieval is not enough | lesson | advanced |  | One-shot RAG versus an agent that searches, reads, narrows and searches again; link-out to rag-engineering. |
| 2 | `lookup-tools-beyond-vectors` | Keyword, SQL, file and log lookups as tools | lesson | advanced |  | Four non-vector lookup tools, their schemas, and why exact match often beats embedding for an agent. |

**Chapter: Knowing when to stop** (`knowing-when-to-stop`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `citing-only-what-was-read` | Citing only what the agent opened | lesson | advanced |  | Carrying a citation token through the run and refusing claims without one. |
| 4 | `when-to-stop-searching` | Enough evidence to act | lesson | advanced |  | Stop rules for search loops, the diminishing-returns signal, and saying "not found" well. |

**Chapter: Apply it** (`retrieval-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 5 | `case-satire-as-advice` | Case File: A joke repeated as advice | lesson (Case File) | advanced |  | An automated summary that retrieved a satirical source and presented it as fact; source judgement as an engineering step. |
| 6 | `build-lookup-tools` | Build: policy and disruption lookup with enforced citations | task | advanced |  | Add lookup.py with four tools and a Citation type; a two-hop question in the tests. |
| 7 | `check-agentic-retrieval` | Check: agent-driven lookup | quiz | advanced |  | Seven questions on multi-step retrieval, citations and stop rules. |
| 8 | `interview-agentic-retrieval` | Interview Questions: agent-driven retrieval | lesson (Interview) | advanced |  | Ten Q&A blocks: agentic vs one-shot RAG, tool choice, citation enforcement, stopping. |

**Build scenario (ours):** Add `delaydesk/lookup.py`: a keyword search over the policy documents, a SQL tool over the booking tables, a log reader for past runs, and a `Citation` type. The runner refuses to state a policy clause it has no citation for. Tests include a question answerable only by two lookups in sequence.

**Case File incident:** Search summaries that repeated a joke post as advice (2024) - REAL, the company's own public explanation.

**Totals:** 8 units, about 1.5 h.

## 9. Connecting Tools with MCP (`mcp-in-practice`)

Serve the Delay Desk tools over the Model Context Protocol, and consume someone else's server safely.

**Chapter: The protocol** (`the-protocol`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `mcp-roles` | Hosts, clients and servers, and who trusts whom | lesson | advanced |  | The three roles, the session, and where your agent sits in the picture. |
| 2 | `mcp-primitives` | What a server offers: three primitives | lesson | advanced |  | What each primitive is for, how a server advertises them, and when a resource beats a tool. |
| 3 | `mcp-transports` | stdio, HTTP and where each belongs | lesson | advanced |  | Local subprocess versus a networked server, and what each implies for auth and isolation. |

**Chapter: Running one safely** (`running-one-safely`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `mcp-auth-and-scopes` | Authorising a server per user | lesson | advanced |  | Carrying the end user's identity, scoping tools to it, and never handing a server an admin token. |
| 5 | `untrusted-mcp-servers` | A server you did not write is untrusted code | lesson | advanced |  | Over-privileged and malicious servers, tool descriptions as an injection channel, and a review checklist. |

**Chapter: Apply it** (`mcp-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-package-handover-payload` | Case File: The maintainer handover that shipped a payload | lesson (Case File) | advanced |  | A widely used package changed hands and gained hidden code; dependency trust applied to tool servers. |
| 7 | `build-mcp-server-client` | Build: the Delay Desk read tools over MCP, with a client | task | advanced |  | Add mcp_server.py and mcp_client.py (parse-checked; verify with the package installed). |
| 8 | `check-mcp` | Check: MCP in practice | quiz | advanced |  | Eight questions on roles, primitives, transports and server trust. |
| 9 | `interview-mcp` | Interview Questions: connecting tools over MCP | lesson (Interview) | advanced |  | Ten Q&A blocks: why MCP exists, primitives, transports, auth, malicious servers. |

**Build scenario (ours):** Add `delaydesk/mcp_server.py` exposing the read-only Delay Desk tools plus the policy as a resource, and `mcp_client.py` that lists and calls them. Writing tools stay behind the local permission layer. Because `mcp` is not installed here, the code is parse-checked and checked against the official specification, and marked "verify with the package installed".

**Case File incident:** The 2018 event-stream npm package handover and its injected payload - REAL, npm's public incident report and the project's issue thread.

**Totals:** 9 units, about 1.7 h.

## 10. Building with LangChain and LangGraph (`langchain-langgraph`)

Rebuild the Delay Desk as a graph with checkpoints and approval interrupts, then compare it with your own loop.

**Chapter: LangChain pieces worth using** (`langchain-pieces-worth-using`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `runnables-and-binding` | Runnables, composition and binding tools | lesson | advanced |  | The few LangChain abstractions that pay their way, what to skip, and the version this was written for. |

**Chapter: LangGraph** (`langgraph`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 2 | `graph-state-nodes-edges` | The graph: typed state, nodes, reducers | lesson | advanced |  | A typed state object, reducers, node functions and the execution model. |
| 3 | `conditional-routing-graphs` | Conditional edges, branches and loops | lesson | advanced |  | Routing on state, cycling safely and keeping a recursion limit. |
| 4 | `checkpointers-and-interrupts` | Checkpointers and interrupts for human approval | lesson | advanced |  | Persisting a thread, interrupting before a risky node, and resuming with a reviewer's decision. |
| 5 | `handwritten-vs-graph` | The hand-written loop and the graph, side by side | lesson | advanced |  | The same behaviour in both, line counts, what the framework gives you and what it takes away. |

**Chapter: Apply it** (`graph-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-logging-feature-became-rce` | Case File: A convenience in a library nobody asked for | lesson (Case File) | advanced |  | A helpful lookup feature deep in a dependency that turned log lines into remote code; auditing what a framework does on your behalf. |
| 7 | `build-delaydesk-graph` | Build: the Delay Desk as a LangGraph graph | task | advanced |  | Add graph.py with five nodes, a checkpointer and an approval interrupt; interrupt-and-resume test. |
| 8 | `check-langgraph` | Check: LangChain and LangGraph | quiz | advanced |  | Eight questions on runnables, state, conditional edges, checkpointers and interrupts. |
| 9 | `interview-langgraph` | Interview Questions: LangChain and LangGraph | lesson (Interview) | advanced |  | Ten Q&A blocks: graph state, reducers, checkpointers, interrupts, framework trade-offs. |

**Build scenario (ours):** Add `delaydesk/graph.py`: the same desk as a LangGraph `StateGraph` with nodes for triage, lookup, plan, act and approve, conditional edges, a SQLite checkpointer and an interrupt before any payout. Tests run the graph on the scripted model, interrupt it, approve, and resume. Written for a stated LangGraph version.

**Case File incident:** The 2021 Log4j JNDI lookup vulnerability - REAL, the Apache Software Foundation advisory and the CISA alert.

**Totals:** 9 units, about 1.7 h.

## 11. Building with CrewAI and Google ADK (`crewai-and-adk`)

The same Delay Desk sub-task in two more frameworks, and a table for choosing between all four.

**Chapter: CrewAI** (`crewai`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `crewai-agents-tasks-crews` | Agents, tasks and crews | lesson | advanced |  | Role-and-goal agents, task definitions, sequential and hierarchical processes, structured output. |
| 2 | `crewai-flows-and-control` | Flows: routing and state when a crew is not enough | lesson | advanced |  | Flows, routers and explicit state, and the point where a crew stops being the right shape. |

**Chapter: Google ADK** (`google-adk`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `adk-agent-anatomy` | Inside an ADK agent: instructions, tools and sessions | lesson | advanced |  | The agent object, tool registration, sessions and the runner. |
| 4 | `adk-workflow-and-eval` | Sequential, parallel and loop agents, and ADK evaluation | lesson | advanced |  | ADK's workflow agents and its built-in evaluation files, shown on the voucher step. |

**Chapter: Choosing** (`choosing-a-framework`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 5 | `framework-comparison-table` | Four ways to build the same step, compared | lesson | advanced |  | Hand-written loop, LangGraph, CrewAI and ADK on control, state, testing, debugging and lock-in. |
| 6 | `case-platform-shutdown-migration` | Case File: The platform that gave a year's notice | lesson (Case File) | advanced |  | A popular managed backend shut down and everyone migrated; what it costs to build on something you do not control. |
| 7 | `build-same-subtask-two-frameworks` | Build: the voucher step in CrewAI and in ADK | task | advanced |  | Two implementations of one sub-task over the existing tools; parse-checked, version-pinned. |
| 8 | `check-crewai-adk` | Check: CrewAI and Google ADK | quiz | advanced |  | Seven questions on crews, flows, ADK agents, workflow agents and framework choice. |
| 9 | `interview-frameworks` | Interview Questions: choosing an agent framework | lesson (Interview) | advanced |  | Ten Q&A blocks: crew vs graph, when to use none, lock-in, testing across frameworks. |

**Build scenario (ours):** Take one sub-task - deciding and issuing a travel voucher - and implement it twice: a CrewAI crew with a pricing agent and a checking agent, and a Google ADK sequential agent with the same two steps. Both call the existing `delaydesk` tools. Neither package is installed here, so both files are parse-checked against the official docs and marked "verify with the package installed".

**Case File incident:** The 2016 shutdown of the Parse backend platform - REAL, the company's own public announcement and migration guide.

**Totals:** 9 units, about 1.7 h.

## 12. Code, Browsers and Real Systems (`acting-in-the-world`)

Let an agent run code and touch real systems without letting it do anything it cannot undo.

**Chapter: Running code** (`running-code`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `sandboxed-code-execution` | Giving the agent an isolated process | lesson | advanced |  | Process isolation, no network, a read-only mount, time and memory caps, and what to return. |
| 2 | `sandbox-escapes-and-limits` | What a sandbox does not stop | lesson | advanced | yes | Data exfiltration through allowed channels, resource abuse and supply chain, with a threat-model table. |

**Chapter: Touching real systems** (`touching-real-systems`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `browser-and-computer-use` | Browsers and computer use: slow, brittle, sometimes the only way | lesson | advanced |  | When screen-driving beats an API, the failure modes, and the cost of each click. |
| 4 | `dry-runs-and-allow-lists` | Dry runs, allow-lists and reversible actions | lesson | advanced |  | Planning effects before applying them, restricting destinations, and recording how to undo. |

**Chapter: Apply it** (`acting-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 5 | `case-one-command-too-many-servers` | Case File: A maintenance command that took too much | lesson (Case File) | advanced |  | A routine operation with a mistyped parameter removed far more capacity than intended; blast radius and dry runs. |
| 6 | `build-dry-run-mode` | Build: one effect gate, dry-run mode and undo | task | advanced |  | Add effects.py; route every write through it, with an allow-list, reversal handles and tests. |
| 7 | `check-acting` | Check: acting on real systems | quiz | advanced |  | Seven questions on sandboxes, dry runs, allow-lists and reversibility. |
| 8 | `interview-acting` | Interview Questions: sandboxes and real-world actions | lesson (Interview) | advanced |  | Ten Q&A blocks: sandbox design, computer use, dry runs, reversibility, blast radius. |

**Build scenario (ours):** Add `delaydesk/effects.py`: every writing tool goes through one `apply_effect()` gate with a global dry-run switch, an allow-list of destinations, a reversal handle recorded for each effect, and an `undo_last()` helper. A dry run produces the full plan of effects with no writes. Tests prove dry-run mode writes nothing and that a voucher can be reversed.

**Case File incident:** The 28 February 2017 S3 service disruption in the US-EAST-1 region - REAL, the provider's public service summary.

**Totals:** 8 units, about 1.5 h.

## 13. Teams of Agents (`teams-of-agents`)

When splitting one agent into several helps, how they share state, and how to prove it was worth it.

**Chapter: Should you split at all?** (`should-you-split`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `one-agent-is-usually-enough` | One agent first | lesson | advanced |  | The default answer, the three signals that justify a second one, and the cost of each extra hop. |
| 2 | `splitting-patterns` | Orchestrator-workers, handoffs, fan-out and debate | lesson | advanced |  | Four shapes, what each is good for, and the Delay Desk sub-task that suits each. |

**Chapter: What goes wrong** (`what-goes-wrong`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `shared-state-between-agents` | Shared state and who owns a field | lesson | advanced |  | A typed record instead of pasted transcripts; single-writer rules and conflict handling. |
| 4 | `failure-amplification` | How two agents multiply one mistake | lesson | advanced |  | Error compounding across hops, confident summaries of wrong work, and the measurements that reveal it. |

**Chapter: Apply it** (`teams-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 5 | `case-cascade-across-operators` | Case File: A local fault that crossed a continent | lesson (Case File) | advanced |  | One unnoticed failure plus a silent alarm cascaded through systems and operators; shared state and visibility. |
| 6 | `build-triage-worker-split` | Build: a triage agent and a settlement worker, measured | task | advanced |  | Split the desk, share a typed Case record, and compare both versions on the scenario set. |
| 7 | `check-teams` | Check: teams of agents | quiz | advanced |  | Seven questions on splitting, handoffs, shared state and failure amplification. |
| 8 | `interview-multi-agent` | Interview Questions: multi-agent design | lesson (Interview) | advanced |  | Ten Q&A blocks: when to split, orchestrator-worker, handoff contracts, proving the benefit. |

**Build scenario (ours):** Split the desk in two: a triage agent that classifies a request and gathers evidence, and a settlement worker that prices and pays. They share a typed `Case` record, not a chat transcript. Run the eval scenarios against both the single-agent and the split version and record which one wins on resolution rate, cost and steps.

**Case File incident:** The August 2003 North American blackout - REAL, the US-Canada Power System Outage Task Force final report.

**Totals:** 8 units, about 1.5 h.

## 14. Guardrails, Permissions and Human Approval (`guardrails-oversight`)

Controls in code that the model cannot talk its way past, and a person in the loop where it matters.

**Chapter: The trust boundary** (`the-trust-boundary`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `prompt-injection-direct-indirect` | Prompt injection, direct and indirect | lesson | advanced |  | Instructions arriving in a passenger message, a web page or a tool result; link-out to prompt-engineering for the basics. |
| 2 | `trust-boundaries-in-an-agent` | Drawing the boundary in your own system | lesson | advanced |  | Marking every input as untrusted, keeping instructions and data apart, and where the boundary sits in the desk. |

**Chapter: Controls in code** (`controls-in-code`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `permission-checks-in-code` | Permissions and limits the model cannot argue with | lesson | advanced |  | Checks on the caller's identity, per-run and per-day spending caps, and failing closed. |
| 4 | `approval-queues` | Approval queues and what a reviewer needs to see | lesson | advanced |  | What to show a human in ten seconds, timeouts on pending approvals, and the default when nobody answers. |
| 5 | `audit-trail-and-kill-switch` | The record afterwards, and the stop button | lesson | advanced |  | An append-only record of decisions and evidence, and a switch that stops runs already in flight. |

**Chapter: Apply it** (`guardrails-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-chatbot-taught-by-strangers` | Case File: The assistant strangers retrained in a day | lesson (Case File) | advanced |  | A public chat account that learned from coordinated adversarial input and was pulled within 24 hours. |
| 7 | `build-guardrails-approvals` | Build: permission checks, caps, approvals and an audit log | task | advanced |  | Add guard.py with the gate, caps, approval queue, audit log and kill switch; an injection test. |
| 8 | `check-guardrails` | Check: guardrails and oversight | quiz | advanced |  | Eight questions on injection, trust boundaries, caps, approvals and audit trails. |
| 9 | `interview-guardrails` | Interview Questions: injection, permissions and approval | lesson (Interview) | advanced |  | Ten Q&A blocks: indirect injection, least privilege, approval design, audit requirements. |

**Build scenario (ours):** Add `delaydesk/guard.py`: a permission check that runs on the caller's identity before any tool executes, a per-run and per-day spending cap, an approval queue table with a reviewer view of the evidence, and an append-only audit log of every decision. Add a kill switch that halts every running desk. Tests include an injected instruction inside a passenger message that must change nothing.

**Case File incident:** The 2016 Tay chat account withdrawn within a day - REAL, the company's own public blog post about the incident.

**Totals:** 9 units, about 1.7 h.

## 15. Testing and Evaluating Agents (`testing-agents`)

Scenario sets, outcome and trajectory checks, honest model graders, and a gate that blocks bad changes.

**Chapter: What to measure** (`what-to-measure`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `outcome-vs-trajectory` | Outcome and trajectory are two different questions | lesson | advanced |  | Did it end right, and did it get there sensibly; the metrics for each and when they disagree. |
| 2 | `scenario-test-sets` | Building a scenario set from real requests | lesson | advanced |  | Sampling, labelling the expected outcome, edge cases, and keeping the set honest as the agent changes. |

**Chapter: Automated judgement** (`automated-judgement`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `llm-judges-and-their-faults` | Model graders and how they mislead you | lesson | advanced |  | Position and length bias, grading the answer instead of the work, and calibrating against human labels. |
| 4 | `simulated-users` | Simulating the other side of the conversation | lesson | advanced |  | A scripted awkward passenger, seeded variation, and keeping simulations reproducible. |
| 5 | `regression-gates` | A gate that blocks a bad change | lesson | advanced |  | Thresholds, flaky-test handling for a stochastic system, and what to do when the gate goes red. |

**Chapter: Apply it** (`testing-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-graded-on-the-wrong-cases` | Case File: Graded on cases that were never real | lesson (Case File) | advanced |  | A high-profile system evaluated against constructed examples rather than real outcomes, and what the audit found. |
| 7 | `build-eval-suite` | Build: thirty scenarios, a scorer and a pass gate | task | advanced |  | Add evals/ with scenarios, an outcome and trajectory scorer, a calibrated grader and a CI gate. |
| 8 | `check-testing` | Check: testing and evaluating agents | quiz | advanced |  | Eight questions on outcome vs trajectory, graders, simulation and gates. |
| 9 | `interview-testing` | Interview Questions: evaluating agents | lesson (Interview) | advanced |  | Ten Q&A blocks: eval design, trajectory metrics, judge calibration, regression gates. |

**Build scenario (ours):** Add `evals/`: thirty Delay Desk scenarios as JSON (expected outcome, allowed tools, cost ceiling), a runner that scores outcome and trajectory, a model grader for the passenger-facing wording with a human-labelled calibration set, and a simulated awkward passenger. `make eval` prints a table and exits non-zero below the threshold.

**Case File incident:** Clinical treatment-recommendation software evaluated on constructed rather than real cases - REAL, an internal-document investigation by STAT News and a university system audit report.

**Totals:** 9 units, about 1.7 h.

## 16. Tracing and Debugging Runs (`tracing-debugging`)

Record every run as spans, replay it, name the step that broke, and know what it cost.

**Chapter: Seeing a run** (`seeing-a-run`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `structured-traces-and-spans` | Traces and spans for an agent run | lesson | advanced |  | The span fields an agent needs, nesting, and why log lines are not enough. |
| 2 | `otel-concepts-for-agents` | OpenTelemetry ideas without buying anything | lesson | advanced | yes | Traces, spans, attributes and context propagation, and how the vendor-neutral model maps onto an agent run. |
| 3 | `cost-per-run` | Attributing cost and latency to a run | lesson | advanced |  | Token counts per step, cost per run, the slow step, and alerting on a run that costs too much. |

**Chapter: Finding the fault** (`finding-the-fault`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `replaying-a-run` | Replaying a run from its trace | lesson | advanced |  | Recording enough to replay, deterministic replay with the scripted model, and replay as a regression test. |
| 5 | `root-causing-a-bad-step` | Naming the step that went wrong | lesson | advanced |  | A worked debug of a bad Delay Desk run: bad tool result, bad prompt or bad plan. |

**Chapter: Apply it** (`tracing-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-reused-code-wrong-rocket` | Case File: Reused code on a new flight path | lesson (Case File) | advanced |  | Software carried over to a new vehicle hit an unhandled conversion and diagnostic data was read as real data. |
| 7 | `build-tracing` | Build: spans, replay and a cost report | task | advanced |  | Add trace.py and replay.py plus a cost command; replay a recorded run in a test. |
| 8 | `check-tracing` | Check: tracing and debugging | quiz | advanced |  | Seven questions on spans, replay, root cause and cost attribution. |
| 9 | `interview-tracing` | Interview Questions: tracing and debugging runs | lesson (Interview) | advanced |  | Ten Q&A blocks: span design, replay, root-causing, cost tracking, alerting. |

**Build scenario (ours):** Add `delaydesk/trace.py`: every model call, tool call and decision emits a span with a run id, parent id, timing, token counts and cost. Traces go to a JSONL file. Add `replay.py` to re-run a recorded trace against the scripted model and a `delaydesk cost` command that reports cost per run and per step type.

**Case File incident:** The 4 June 1996 Ariane 5 Flight 501 failure - REAL, the ESA/CNES Inquiry Board report.

**Totals:** 9 units, about 1.7 h.

## 17. Running Agents in Production (`agents-in-production`)

Queues, concurrency, budgets, safe releases and the runbook you will be glad to have at 3 a.m.

**Chapter: Running it** (`running-it`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `queues-and-workers` | Background workers, queues and retries | lesson | advanced |  | Claiming work, visibility timeouts, dead-letter handling and why an agent belongs off the request path. |
| 2 | `concurrency-and-backpressure` | Concurrency, backpressure and the provider's rate limit | lesson | advanced |  | Worker pools, token-bucket limits, queue depth as the signal, and shedding load politely. |
| 3 | `latency-cost-budgets-routing` | Latency budgets, cost budgets and model routing | lesson | advanced |  | Budgets per request class, cheap models for easy steps, and measuring whether routing paid off. |

**Chapter: Shipping it** (`shipping-it`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 4 | `deploy-with-rollback` | Deploying so you can undo it | lesson | advanced |  | Shipping prompts, tools and policies as versioned artefacts, canaries, and flags that flip without a deploy. |
| 5 | `runbooks-and-incident-response` | Runbooks and the first ten minutes | lesson | advanced |  | What to check, what to turn off, who to tell, and writing the postmortem you will read next time. |

**Chapter: Apply it** (`production-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-one-rule-every-region` | Case File: One rule pushed everywhere at once | lesson (Case File) | advanced |  | A single configuration change deployed globally consumed the service, and the global kill switch that recovered it. |
| 7 | `build-worker-deployment` | Build: the desk on a queue, with budgets and a flag | task | advanced |  | Add worker.py, a flag file and RUNBOOK.md; tests for a poisoned item and a flag flip. |
| 8 | `check-production` | Check: running agents in production | quiz | advanced |  | Eight questions on queues, backpressure, budgets, routing, flags and rollback. |
| 9 | `interview-production` | Interview Questions: agents in production | lesson (Interview) | advanced |  | Ten Q&A blocks: queue design, concurrency, cost control, safe release, incident response. |

**Build scenario (ours):** Add `delaydesk/worker.py`: a queue-backed worker that claims a request, runs the desk under a latency and cost budget, retries with backoff, and routes easy steps to a cheaper model. Add a feature flag file that switches prompt version, tool set and model per cohort, and `RUNBOOK.md` with the first ten minutes of an incident. Tests cover a poisoned queue item and a flag flip.

**Case File incident:** The 2 July 2019 Cloudflare global outage - REAL, the company's public postmortem.

**Totals:** 9 units, about 1.7 h.

## 18. Agent System Design Studio (`agent-design-studio`)

A design method, four worked designs and the trade-off tables an interviewer wants to see.

**Chapter: A design method** (`a-design-method`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `design-framework-for-agents` | Six questions and a trade-off table | lesson | advanced |  | Who acts, on what, with what evidence, under what limits, judged how, and what stays manual. |

**Chapter: Four worked designs** (`four-worked-designs`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 2 | `design-support-desk` | Design: a support desk that can spend money | lesson | advanced |  | Tools, caps, approval thresholds, escalation and the metrics that decide whether it ships. |
| 3 | `design-coding-assistant` | Design: a coding assistant inside a repository | lesson | advanced |  | Sandboxing, test-gated edits, review, and the trajectory metrics that matter here. |
| 4 | `design-research-agent` | Design: a research agent that must cite | lesson | advanced |  | Search budgets, citation enforcement, parallel readers and the write-up step. |
| 5 | `design-back-office-automation` | Design: back-office work nobody watches | lesson | advanced |  | Idempotency, reconciliation, exception queues and what the morning report must contain. |

**Chapter: Apply it** (`studio-apply`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 6 | `case-model-error-met-real-money` | Case File: When a forecast started buying houses | lesson (Case File) | advanced |  | A pricing model wired to irreversible purchases; error bars, limits and the cost of closing the programme. |
| 7 | `build-design-doc` | Build: a design document for the Night Rescheduler | task | advanced |  | Six answers, a trade-off table, the tool and permission list, an eval plan and the manual boundary. |
| 8 | `check-design-studio` | Check: agent system design | quiz | advanced |  | Seven questions on the framework, trade-offs and the four worked designs. |
| 9 | `interview-system-design` | Interview Questions: agent system design | lesson (Interview) | advanced |  | Twelve Q&A blocks in interview shape: design a support agent, a research agent, size the budgets, defend the split. |

**Build scenario (ours):** Write a design document for a second Tallypath agent - the Night Rescheduler, which rebuilds tomorrow's crew and seat plan after an overnight closure. The document must answer the six design questions, include a trade-off table, name the tools and their permissions, state the eval plan and list what stays manual. Code is optional; the artefact is the design.

**Case File incident:** The 2021 closure of a major iBuying programme - REAL, the company's own shareholder letter and regulatory filings.

**Totals:** 9 units, about 1.9 h.

## 19. Capstone and Portfolio (`agent-capstone`)

Finish the Delay Desk, measure it honestly, and be able to talk about it.

**Chapter: Finish the desk** (`finish-the-desk`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 1 | `build-capstone-end-to-end` | Build: the Delay Desk, end to end | task | advanced |  | Assemble every module into one runnable service with a single entry point and a full test run. |
| 2 | `build-capstone-eval-run` | Build: run the evaluation suite and record what happened | task | advanced |  | Run the thirty scenarios, record outcome, trajectory, cost and the failures, and publish the table. |

**Chapter: Show the work** (`show-the-work`)

| # | lesson id | title | type | level | optional | one-line plan |
|---|---|---|---|---|---|---|
| 3 | `honest-writeup` | Writing up what it does and what it cannot do | lesson | advanced |  | Stating scope, limits, measured numbers and known failure modes without overclaiming. |
| 4 | `readme-and-demo` | A README and a two-minute demo | lesson | advanced |  | Setup in five commands, an architecture diagram, and a recorded run that shows an approval. |
| 5 | `talking-about-the-project` | Talking about this project in an interview | lesson | advanced |  | The ninety-second version, the trade-off you can defend, and the failure you can describe. |
| 6 | `check-capstone-readiness` | Check: is the capstone finished? | quiz | advanced |  | Six questions against the submission checklist: tests, evals, guardrails, traces, write-up. |

**Build scenario (ours):** Capstone: assemble every module's work into one runnable Delay Desk - tools, runner or graph, checkpoints, guardrails, approvals, traces and the worker - then run the thirty-scenario eval suite and record the real numbers, including the failures.

**Totals:** 6 units, about 4.5 h.
