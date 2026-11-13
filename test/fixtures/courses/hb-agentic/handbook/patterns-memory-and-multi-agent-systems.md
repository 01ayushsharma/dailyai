Chapter 1 gave you the loop. This chapter is about **structure**: the reusable patterns for arranging LLM calls, how agents plan, how they remember, and when (and how) to split work across several agents. The second half is a detailed case study of a supervisor and five specialist agents from a real project.

## Workflow patterns
- **Prompt chaining** - sequential steps with checks between them.
- **Routing** - classify then dispatch to a specialised path.
- **Parallelisation** - sectioning (independent sub-tasks) or voting (same task, many attempts).
- **Orchestrator-workers** - a lead model plans and delegates sub-tasks dynamically.
- **Evaluator-optimizer** - generate, critique, refine until a quality bar is hit.

These five patterns are the building blocks of nearly every agentic system. Knowing when each one fits - and what it costs - is a core interview skill.

| Pattern | Use when | Cost / risk | Typical example |
|---|---|---|---|
| Prompt chaining | A task splits into fixed steps, each easier than the whole | Latency adds up; one bad step poisons later ones (add checks between) | Outline -> draft -> check against style rules |
| Routing | Inputs fall into distinct categories that need different handling | Misroutes; keep a fallback route | Refund vs technical vs sales queries |
| Parallelisation (sectioning) | Independent sub-tasks | Merge logic; concurrency bugs | Check a contract against five policies at once |
| Parallelisation (voting) | You want higher confidence on one hard judgement | N times the cost | Three independent moderation verdicts, majority wins |
| Orchestrator-workers | Sub-tasks cannot be known in advance | More tokens, coordination, harder evals | A research lead deciding which sources to search |
| Evaluator-optimizer | A clear quality bar exists and feedback improves output | Unbounded loops unless capped | Draft, critique for missing citations, revise once |

Routing is the cheapest way to add intelligence to a workflow. Constrain the classifier's output to a fixed label set (a JSON schema or enum), and send any unknown label to a safe fallback such as a human queue. The incident-triage copilot project used routing in a stronger form: the planner classifies a request into one of **seven intents**, and each intent carries a **step template** of steps the business requires. A model that prefers fewer steps cannot drop one the template mandates. That is routing used as a guardrail, not just a dispatcher.

## Planning
For long tasks, have the agent write a plan first, then execute and update it. Keep the plan visible in context; re-plan when a step fails.

There are three planning styles you must be able to compare.

### ReAct: reason, act, observe, repeat

The model alternates a thought ("I need the order status"), an action (a tool call) and an observation (the result), one model call per step. This is the loop from chapter 1.

- **Strengths:** adapts after every observation; handles open-ended tasks; simple to implement.
- **Weaknesses:** one model call per tool step, so cost and latency scale with the task; non-deterministic paths; hard to test because the same request can produce different tool sequences; every step is a chance for prompt injection to redirect it.

### Plan-and-execute

One model call produces a structured plan; code executes it; a final call writes the answer.

```python
import json

STEP_CATALOG = {"search_assets", "list_alarms", "get_alarm_detail",
                "correlate_alarms", "find_similar_tickets", "retrieve_documents"}
REQUIRED_BY_INTENT = {"investigate_asset": ["search_assets", "list_alarms", "retrieve_documents"]}
CANONICAL_ORDER = ["search_assets", "list_alarms", "get_alarm_detail",
                   "correlate_alarms", "find_similar_tickets", "retrieve_documents"]

def make_plan(llm_plan_json: str) -> dict:
    plan = json.loads(llm_plan_json)              # produced under a JSON schema
    steps = [s for s in plan["steps"] if s in STEP_CATALOG]       # drop invented steps
    steps += [s for s in REQUIRED_BY_INTENT.get(plan["intent"], []) if s not in steps]
    steps.sort(key=CANONICAL_ORDER.index)         # code owns ordering
    return {"intent": plan["intent"], "steps": steps}

print(make_plan('{"intent": "investigate_asset", "steps": ["list_alarms", "delete_asset"]}'))
# {'intent': 'investigate_asset', 'steps': ['search_assets', 'list_alarms', 'retrieve_documents']}
```

Notice the three corrections code makes: an invented step (`delete_asset`) is **dropped, never attempted**; steps the intent requires are **added back**; and ordering comes from a canonical table, not the model.

- **Strengths:** a fixed, small number of model calls regardless of how many tools run; reproducible; the plan is an auditable artefact; injected text retrieved *during* execution cannot change a plan made *before* retrieval.
- **Weaknesses:** less adaptive mid-run. If step 3 reveals something surprising, the plan does not change unless you add re-planning.

### Reflection (plan, execute, reflect)

Add a critic that checks the output and can trigger **bounded** rework. The critic in the incident-triage copilot checks three things after synthesis: every citation marker was really retrieved; the answer does not claim a ticket was created; and if a procedure was needed, retrieval cleared a measured confidence floor. If not, it sends the researcher back **once** with a narrower query built deterministically from typed fields.

| Style | Model calls | Adaptivity | Testability | Best for |
|---|---|---|---|---|
| ReAct | One per tool step | High | Low | Open-ended exploration, coding agents |
| Plan-and-execute | 2 (plan + answer) | Low mid-run | High | Investigations with a known step vocabulary |
| Plan, execute, reflect | 2-3 | Medium (bounded) | High | Evidence-heavy answers that must be grounded |

The interview answer that lands: *"I pick by how much the path depends on intermediate results versus how much I need reproducibility. For a production workflow with a known vocabulary of steps I use plan-and-execute with one bounded reflection step; for open-ended exploration I accept ReAct's cost and add hard budgets."*

## Memory strategies
| Type | Implementation |
|---|---|
| Working | Message history; summarise or trim when long |
| Episodic | Past runs stored and retrieved by similarity |
| Semantic | Facts about the user/world in a vector or key-value store |
| Procedural | Prompts / skills the agent can load on demand |

"Memory" in agents means **deciding what goes into the context window on each call**. The model itself remembers nothing between calls; everything is re-sent. So memory design is really context design.

### Working memory and context management

The context window is a budget, and long agent runs blow through it fast: every tool result is appended, and every call re-sends everything. Techniques, in the order you should reach for them:

1. **Keep tool outputs small at the source.** Projection and pagination in the tool beat any clever trimming afterwards.
2. **Keep old turns as text only.** The HR assistant keeps the last 12 messages and stores earlier turns without their retrieved documents, so old search results are never re-sent. That kept its 3,000-token-per-call corpus budget honest.
3. **Count tokens for each source separately.** That project capped each search at 1,800 tokens and allowed at most two searches per message; a search with fewer than 150 tokens of budget left was refused rather than truncated mid-sentence.
4. **Summarise** older history into a running summary when a conversation must stay long. Summaries lose detail, so never summarise away ids or numbers you will need again - store those as structured state instead.
5. **Structured state instead of prose.** For multi-step work, a typed object (`asset_id`, `alarm_id`, `citations`) is a better memory than a transcript. It is smaller, cannot be misread, and code can validate it.

```python
def trim_history(messages, max_messages=12):
    """Keep the system goal and the most recent turns; drop bulky tool payloads from old turns."""
    head, tail = messages[:1], messages[1:][-max_messages:]
    slim = []
    for m in tail:
        if m["role"] == "tool" and len(m["content"]) > 2000:
            m = {**m, "content": m["content"][:2000] + " ...[truncated]"}
        slim.append(m)
    return head + slim
```

One subtlety: when trimming a provider's message history, never separate a tool call from its result. Drop or keep them as a pair, or the API will reject the history.

### Long-term memory: semantic and episodic

Long-term memory lives outside the context window and is **retrieved** into it when relevant.

- **Semantic memory** holds facts: "this user prefers metric units", "asset AST-0001 is Boiler Feed Pump 101". Use a key-value store for facts you look up by key, and a vector store for facts you find by similarity.
- **Episodic memory** holds past runs: "last time this alarm fired, the fix was reopening a valve". Store a compact summary of each run with metadata, and retrieve similar episodes for new tasks.

A minimal vector memory, to show the mechanics (requires `pip install numpy`; `embed` is any function returning a vector, such as an embeddings API or a local model):

```python
import numpy as np

class VectorMemory:
    def __init__(self, embed):
        self.embed, self.texts, self.vecs = embed, [], []

    def add(self, text: str, **meta):
        v = np.asarray(self.embed(text), dtype=float)
        self.vecs.append(v / np.linalg.norm(v))       # normalise: dot product = cosine
        self.texts.append((text, meta))

    def search(self, query: str, k=3, min_score=0.3):
        if not self.vecs:
            return []
        q = np.asarray(self.embed(query), dtype=float)
        scores = np.stack(self.vecs) @ (q / np.linalg.norm(q))
        best = np.argsort(-scores)[:k]
        return [(self.texts[i], float(scores[i])) for i in best if scores[i] >= min_score]
```

The `min_score` floor matters more than it looks: without it, similarity search *always* returns something, even for an unrelated query, and the agent will happily use irrelevant memories. Calibrate the floor on real queries: measure the scores of queries that should match and queries that should not, and place the floor in the gap.

### Write policy: what to remember

The hard part of long-term memory is not storage; it is deciding **what to write**. Save everything and retrieval fills with noise and stale facts. Rules that hold up:

- Write deliberately, at defined moments (end of a resolved task, an explicit user preference), not every turn.
- Store facts with provenance (where it came from, when) so stale facts can be expired or overridden.
- Separate per-user memory from shared knowledge, and filter by user *before* ranking so one user's memories can never surface for another.
- Never let content from untrusted sources (web pages, emails) be written into memory without review. Memory turns a one-time prompt injection into a persistent one.
- Give users a way to inspect and delete what is stored.

## Multi-agent systems
Split into agents when roles need **different instructions, tools or context**. Common shapes: supervisor + workers, pipelines, debate/critic pairs.
Costs: more tokens, coordination bugs, harder evals. Do not add agents "because it's cool" - add them when a single agent's prompt or toolset becomes unwieldy.

### Good reasons to split

1. **Different permissions.** One role needs a write-capable tool; another reads untrusted documents. Keeping them in separate agents means the document reader cannot be tricked into using the write tool.
2. **Different context.** A role needs a large, specialised context (a codebase, a long policy) that would crowd out everything else.
3. **Parallelism.** Independent sub-tasks can run concurrently.
4. **Attribution.** When a claim is disputed, "which agent produced this" should map to "which evidence source", which is the question an engineer actually asks.

Bad reasons: "it looks more advanced", "each agent can have a persona", or "the framework makes it easy".

### Multi-agent patterns compared

| Pattern | Shape | Strengths | Weaknesses | When to use |
|---|---|---|---|---|
| **Supervisor / orchestrator-worker** | One coordinator plans and delegates to specialists | Central place for budgets, ordering, retries | Coordinator can bottleneck | Default choice for most multi-agent systems |
| **Blackboard** | Agents read and write a shared state store instead of messaging | Typed, auditable state; no lost context | Needs rules for concurrent writes | Evidence-gathering where many agents contribute facts |
| **Parallel fan-out** | Independent work runs concurrently, then joins | Lower latency | Race conditions on shared state | Independent sub-tasks |
| **Evaluator / critic** | One agent checks another's output and can request rework | Catches ungrounded output | Loops unless bounded | Answers that must be grounded or meet a bar |
| **Router** | Classify, send to the right handler | Cheap | Misrouting | Distinct request categories |
| **Sequential pipeline** | A -> B -> C | Simple | Latency adds up; errors cascade | Fixed transformations |
| **Handoff / swarm** | Agents pass control peer to peer | Flexible conversations | No central place to enforce budgets or ordering | Rarely in production; some customer-service flows |
| **Debate** | Several agents argue, a judge decides | Can surface alternatives | Multiplies cost; weak when facts are not contestable | Genuinely contestable judgements |
| **Hierarchical** | Supervisors of supervisors | Scales to many agents | Deep call chains, harder tracing | Dozens of agents across domains |

## State and communication: blackboard vs messages

How agents share information is the design decision with the most consequences.

**Message passing (agents talk in prose).** Agent A writes "the asset is AST-0001 and the alarm is ALM-9" and agent B reads it. Easy to start, but types are lost, and one agent's hallucination becomes the next agent's input. If A invents an id, B has no way to know.

**A typed blackboard (agents read and write fields).** Agents never talk to each other. Each reads the fields it needs from a shared typed context and writes its results back as typed fields. Ids can only enter the context from tool results, never from model prose.

<figure class="diagram">
<svg viewBox="0 0 760 290" role="img" aria-labelledby="agbb-t agbb-d">
<title id="agbb-t">Supervisor and specialists over a typed blackboard</title><desc id="agbb-d">A supervisor at the top dispatches four specialist agents: alarm analyst, correlation analyst, precedent analyst and knowledge researcher. Each specialist reads from and writes to a shared typed blackboard below them. A grounding critic beside the supervisor reviews the answer and can request one retry.</desc>
<defs><marker id="ah-agbb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="270" y="20" width="220" height="56" rx="10"/><text class="d-txt" x="380" y="44">Supervisor</text><text class="d-sub" x="380" y="62">plan (LLM), waves, synthesis</text>
<rect class="d-box warn" x="560" y="20" width="180" height="56" rx="10"/><text class="d-txt" x="650" y="44">Grounding critic</text><text class="d-sub" x="650" y="62">checks answer, 1 retry</text>
<path class="d-line" d="M490 48H558" marker-start="url(#ah-agbb)" marker-end="url(#ah-agbb)"/>
<path class="d-line" d="M380 76V98"/><path class="d-line" d="M100 98H640"/>
<path class="d-line" d="M100 98V118" marker-end="url(#ah-agbb)"/><path class="d-line" d="M280 98V118" marker-end="url(#ah-agbb)"/><path class="d-line" d="M460 98V118" marker-end="url(#ah-agbb)"/><path class="d-line" d="M640 98V118" marker-end="url(#ah-agbb)"/>
<rect class="d-box" x="20" y="120" width="160" height="56" rx="10"/><text class="d-txt" x="100" y="144">Alarm analyst</text><text class="d-sub" x="100" y="162">7 tools</text>
<rect class="d-box" x="200" y="120" width="160" height="56" rx="10"/><text class="d-txt" x="280" y="144">Correlation</text><text class="d-sub" x="280" y="162">6 tools</text>
<rect class="d-box" x="380" y="120" width="160" height="56" rx="10"/><text class="d-txt" x="460" y="144">Precedent</text><text class="d-sub" x="460" y="162">2 tools</text>
<rect class="d-box" x="560" y="120" width="160" height="56" rx="10"/><text class="d-txt" x="640" y="144">Researcher</text><text class="d-sub" x="640" y="162">0 tools: reads docs</text>
<path class="d-line dash" d="M100 178V218" marker-start="url(#ah-agbb)" marker-end="url(#ah-agbb)"/><path class="d-line dash" d="M280 178V218" marker-start="url(#ah-agbb)" marker-end="url(#ah-agbb)"/><path class="d-line dash" d="M460 178V218" marker-start="url(#ah-agbb)" marker-end="url(#ah-agbb)"/><path class="d-line dash" d="M640 178V218" marker-start="url(#ah-agbb)" marker-end="url(#ah-agbb)"/>
<text class="d-sub" x="190" y="203">read and write typed fields</text>
<rect class="d-box good" x="20" y="220" width="720" height="52" rx="10"/><text class="d-txt" x="380" y="243">Typed blackboard (WorkflowContext)</text><text class="d-sub" x="380" y="261">asset_id, alarm_id, related_assets, similar_tickets, citations, ticket_draft</text>
</svg>
<figcaption>The agents never message each other. Ids enter the blackboard only from tool results, so one agent's hallucination cannot become another's input.</figcaption>
</figure>

| | Messages (prose) | Typed blackboard |
|---|---|---|
| Types preserved | No | Yes |
| Hallucination propagation | Easy | Blocked: fields come from tool output |
| Audit trail | A transcript to read | Fields with known writers |
| Concurrency | Natural | Needs a write rule (see the wave invariant below) |
| Flexibility | High | Fields must be designed up front |

## Case study from a real project: an incident-triage copilot

This is the most complete multi-agent design in this handbook, from the author's own incident-triage copilot project for industrial alarm triage. An operator describes an alarm situation in plain language; the system gathers evidence from an alarm historian, a ticketing system and a document corpus, and drafts an incident ticket for a human to approve.

### The problem it solves

The evidence an operator needs is spread across systems that do not talk to each other. Building a ticket means correlating all three by hand under time pressure, and the results are inconsistent: wrong priority, missing procedure, and no record that the same fault was fixed five times before. Putting a single LLM in front of the APIs fails on exactly the things that matter in a plant: it invents equipment ids and procedures, leaves no audit trail, and would need broad write access to the ticketing system.

### The team: seven roles

| Role | Mandate | Tools | Notes |
|---|---|---|---|
| Supervisor | Plan, dispatch, synthesise, own the one retry | None directly; hands out scoped clients | Makes the only LLM calls: plan, synthesise, and a third if the critic retries |
| Alarm analyst | Resolve the asset, pick the alarm that matters, enrich it | 7 | If several assets match the wording, keeps the wider scope rather than guessing |
| Correlation analyst | Widen to surrounding equipment; recommend actions | 6 | Reads `asset_id`, `alarm_id` |
| Precedent analyst | Find how comparable incidents were resolved; open tickets | 2 | Reads the correlated assets |
| Knowledge researcher | Retrieve the governing procedure | 0 MCP tools | Reads untrusted documents, so holds nothing worth hijacking |
| Ticket drafter | Assemble a draft for a human | 0 | Cannot reach `create_ticket` |
| Grounding critic | Check the answer against the evidence | 0 | Can send the researcher back once |

Three of seven reach a source system. **None holds a write tool**, and a test asserts it. Ticket creation is not an agent capability at all.

Why these five specialists? **By source of truth** (alarm history, correlation, ticket history and documents fail in different ways), **by privilege** (the two agents that handle untrusted document text hold zero tools), and **by attribution** (a disputed claim maps to a role and an evidence source).

### Are code-driven specialists really agents?

Here the specialists' policy is **code**, not a model: deterministic step handlers. The supervisor's LLM decides *which* work a request needs; the specialists do it. That is the "LLM-planned, code-executed" position on the spectrum. Interviewers will push on this, and the right answer is direct: they are tool-using agents whose policy is code. They have a mandate, a scoped toolset, a budget, shared state and a report. What the agent structure buys - enforceable least privilege, attribution and bounded retries - holds whether or not a specialist has a model inside it. A model would go into one specialist only where judgement is the bottleneck (for example, deciding whether co-alarming assets share a cause or just a timestamp).

### Least privilege at the tool boundary

Each agent gets a **scoped client**: a capability view over one shared tool session, holding an allowlist and a call budget. It is not a second connection (the `ScopedClient` class in the runnable example below shows the whole thing in a dozen lines). Three properties matter: **refusals are recorded** as trace entries with status `forbidden`, the agent's name and the reason; **every call is attributed** to the agent that made it; and **allowlists are checked against the live tool catalogue** at startup, so a role naming a tool the server no longer offers fails a test instead of silently losing evidence.

### Dispatch in waves, and the write-set invariant

The unit of dispatch is a **wave** from a dependency table, not a turn per agent. For each wave the supervisor groups the planned steps by owning agent and runs those agents concurrently. In the real system, wave 5 runs three agents concurrently (alarm, correlation and precedent analysts), and wave 6 runs two.

Why not one turn per agent? A turn schedule would force the precedent analyst to run entirely after the correlation analyst, because its open-ticket search needs correlated assets. That serialises the two slowest calls. With waves, the precedent analyst starts its similarity search in wave 5 alongside correlation and comes back in wave 6 for open tickets.

What makes a wave safe is one rule: **no two steps in a wave write the same context field.** Two kinds of dependency push steps into different waves: a *produced id* (everything after `search_assets` needs its `asset_id`) and a *shared field* (two steps that read-modify-write the same field would lose an update if run together). The project enforces the rule with a static test that reads the step handlers' source, because a step dropped into the wrong wave would otherwise appear as a rare lost update rather than a failing test.

Here is a runnable miniature of the whole pattern - supervisor, scoped clients, typed blackboard, waves, a write-set check and a refused out-of-scope call. Python 3.10+, standard library only:

```python
"""waves.py - supervisor, scoped tool clients, a typed blackboard and wave dispatch."""
import asyncio
from dataclasses import dataclass, field


class ToolSession:                      # stands in for one shared MCP session
    def __init__(self, tools):
        self.tools, self.trace = tools, []

    async def call(self, name, args, caller):
        self.trace.append({"caller": caller, "tool": name, "status": "ok"})
        return await self.tools[name](**args)


class ScopedClient:
    """A capability view over the shared session: allowlist + call budget + attribution."""

    def __init__(self, session, name, allow, max_calls):
        self.session, self.name = session, name
        self.allow, self.max_calls, self.calls_made = frozenset(allow), max_calls, 0

    async def call(self, tool, args):
        if tool not in self.allow:
            return self._refuse(tool, "not permitted for this agent")
        if self.calls_made >= self.max_calls:
            return self._refuse(tool, f"used its budget of {self.max_calls} calls")
        self.calls_made += 1
        return await self.session.call(tool, args, caller=self.name)

    def _refuse(self, tool, reason):    # recorded, not raised
        self.session.trace.append({"caller": self.name, "tool": tool,
                                   "status": "forbidden", "reason": reason})
        return None


@dataclass
class Context:                          # the blackboard: typed fields from tool results only
    query: str
    asset_id: str | None = None
    alarm: dict | None = None
    related_assets: list = field(default_factory=list)
    similar_tickets: list = field(default_factory=list)


async def search_assets(text):
    await asyncio.sleep(0.05); return "AST-0001"

async def top_alarm(asset_id):
    await asyncio.sleep(0.05)
    return {"id": "ALM-9", "name": "Discharge temperature high", "asset": asset_id}

async def correlate(asset_id):
    await asyncio.sleep(0.2); return ["AST-0002", "AST-0007"]

async def similar_tickets(alarm_name):
    await asyncio.sleep(0.2); return ["INC-1006", "INC-1048"]

async def create_ticket(**_):
    raise RuntimeError("never reached")

TOOLS = {f.__name__: f for f in (search_assets, top_alarm, correlate, similar_tickets, create_ticket)}


async def step_resolve(c, ctx):
    ctx.asset_id = await c.call("search_assets", {"text": ctx.query})

async def step_alarm(c, ctx):
    ctx.alarm = await c.call("top_alarm", {"asset_id": ctx.asset_id})

async def step_correlate(c, ctx):
    ctx.related_assets = await c.call("correlate", {"asset_id": ctx.asset_id}) or []

async def step_precedent(c, ctx):
    ctx.similar_tickets = await c.call("similar_tickets", {"alarm_name": ctx.alarm["name"]}) or []
    await c.call("create_ticket", {})   # out of scope: refused and recorded

ROLES = {"alarm-analyst": {"search_assets", "top_alarm"},
         "correlation-analyst": {"correlate"},
         "precedent-analyst": {"similar_tickets"}}
WAVES = [  # (role, step, fields written). No two steps in one wave may share a field.
    [("alarm-analyst", step_resolve, {"asset_id"})],
    [("alarm-analyst", step_alarm, {"alarm"})],
    [("correlation-analyst", step_correlate, {"related_assets"}),
     ("precedent-analyst", step_precedent, {"similar_tickets"})],
]


def check_write_sets(waves):
    for i, wave in enumerate(waves):
        written = [f for _, _, fields in wave for f in fields]
        assert len(written) == len(set(written)), f"wave {i} writes a field twice"


async def supervise(query):
    check_write_sets(WAVES)
    session = ToolSession(TOOLS)
    team = {r: ScopedClient(session, r, allow, max_calls=12) for r, allow in ROLES.items()}
    ctx = Context(query)
    for wave in WAVES:
        await asyncio.gather(*(step(team[role], ctx) for role, step, _ in wave))
    return ctx, session.trace


if __name__ == "__main__":
    ctx, trace = asyncio.run(supervise("Boiler Feed Pump 101 keeps alarming"))
    print(ctx)
    for row in trace:
        print(row)
```

Running it prints the filled context and an attributed trace whose last line is the refusal:

```text
{'caller': 'alarm-analyst', 'tool': 'search_assets', 'status': 'ok'}
{'caller': 'alarm-analyst', 'tool': 'top_alarm', 'status': 'ok'}
{'caller': 'correlation-analyst', 'tool': 'correlate', 'status': 'ok'}
{'caller': 'precedent-analyst', 'tool': 'similar_tickets', 'status': 'ok'}
{'caller': 'precedent-analyst', 'tool': 'create_ticket', 'status': 'forbidden', 'reason': 'not permitted for this agent'}
```

The two 0.2-second calls in wave 3 overlap, so the whole run takes roughly 0.3 seconds instead of 0.5. Budgets are built **per request** inside `supervise`, because budgets and reports are request state.

### Concurrency hazards you only find by building it

Concurrency usually breaks reproducibility. The project hit and fixed four hazards, which make excellent interview material because they are specific:

| Hazard | Fix |
|---|---|
| Two concurrent requests sharing one trace buffer | The buffer lives in a `ContextVar`, rebound per request rather than cleared, so one request cannot truncate another's |
| Two in-flight calls claiming the same sequence number (`len(buffer) + 1` read before an `await`) | Allocate sequence numbers from a per-request counter at call start |
| Degradation notices ordered by whichever tool failed first | Each step writes to its own buffer; merge in wave order |
| Agents' notices ordered by completion | Merge per role in declaration order after dispatch |

One thing is deliberately **not** asserted: the order of calls inside a wave. Positions shift between runs while the evidence stays the same. Knowing what not to assert is part of testing concurrent systems well.

### Measured, not assumed

Concurrency is not free. In the project, five real connector calls to a source system went from 0.224 s serial to 0.015 s concurrent - but for trivial 3 ms tools, task overhead dominated and concurrency was *slower* (0.016 s to 0.080 s), and against in-process CPU-bound simulators there was no gain at all, because asyncio cannot overlap CPU work. An early estimate in the project's docs of about 30% lower latency turned out to be wrong once measured, and was corrected. The test therefore asserts that steps **overlap in time**, not a wall-clock threshold.

### Rejected alternatives (and why)

Model-driven dispatch (a supervisor prompt picking the next agent each turn) was non-deterministic and made the wave invariant unenforceable. Peer-to-peer handoffs left nowhere central to enforce budgets or the retry limit. Debate multiplied cost when the evidence was factual, not contestable. A model in every specialist meant at least five more calls per request and broken reproducibility, with no gain in safety. A critic that rewrites the answer was rejected because a silently repaired answer is less trustworthy than one that reports what is wrong.

One-line summary for the interview: *a supervisor-worker topology over a typed blackboard, with wave-based parallel fan-out and a bounded evaluator.*

## State machines with graphs
Frameworks like **LangGraph** model agents as graphs: nodes (steps), edges (transitions), shared state, checkpoints and human-in-the-loop interrupts. Graphs make control flow explicit and resumable - good for production.

A minimal graph with a bounded evaluator loop (requires `pip install langgraph`; written against the 1.x API):

```python
from typing import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    draft: str
    attempts: int
    approved: bool


def write(state: State) -> dict:
    n = state["attempts"] + 1
    return {"draft": f"draft v{n}", "attempts": n}


def review(state: State) -> dict:
    return {"approved": state["attempts"] >= 2}       # stand-in for an evaluator


def route(state: State) -> str:
    if state["approved"] or state["attempts"] >= 3:   # bounded loop
        return "done"
    return "retry"


graph = StateGraph(State)
graph.add_node("write", write)
graph.add_node("review", review)
graph.add_edge(START, "write")
graph.add_edge("write", "review")
graph.add_conditional_edges("review", route, {"retry": "write", "done": END})
app = graph.compile()

print(app.invoke({"draft": "", "attempts": 0, "approved": False}))
# {'draft': 'draft v2', 'attempts': 2, 'approved': True}
```

Nodes return partial state updates; edges, including conditional ones, make the control flow visible; and compiling with a checkpointer gives you persistence, resumption after a crash, and pause points for human approval.

### Framework or your own loop?

| Choose a framework (LangGraph etc.) when | Write your own when |
|---|---|
| Control flow is complex, branching or dynamic | The loop is simple and stable |
| You need persistence, resumable checkpoints and interrupts out of the box | You need exact control of a property the framework hides |
| Many people will extend the graph | Every invariant must be visible to an auditor and a test |

Both case-study projects wrote their own. The HR assistant needed exact control of filter-before-rank retrieval, precedence-aware packing, token accounting and the confirmation flow, and came to about 400 readable lines. The incident copilot needed least privilege at the tool boundary, attribution on every call, budgets and a static wave-safety check; its agent layer is four small modules. Both said the same thing about scale: with many more agents or dynamic graphs, a graph framework's state model and checkpointing would be the first thing to evaluate. That balanced answer is what interviewers want - not loyalty to a tool.

## What interviewers probe in this chapter

- Compare ReAct, plan-and-execute and reflection, with the trade-off you chose.
- "Why multi-agent?" - least privilege, attribution, budgets, parallelism, context separation. And when *not* to.
- "How do your agents communicate?" - blackboard vs messages, and why ids must come from tool output.
- "How do you avoid race conditions?" - the write-set invariant, per-request state, deterministic merges.
- "Design memory for a long-running assistant." - context budget, structured state, retrieval with a floor, a write policy.

## Common mistakes

- Unbounded reflection loops ("keep improving until perfect").
- Agents passing ids to each other in prose.
- Concurrency added without a write rule, producing rare, unreproducible lost updates.
- Saving every turn to long-term memory, then retrieving stale noise.
- Choosing a topology from a blog post instead of from permissions, evidence sources and latency.
