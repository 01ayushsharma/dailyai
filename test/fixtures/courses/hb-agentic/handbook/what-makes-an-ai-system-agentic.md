An **agent** is a system where an LLM dynamically directs its own process - choosing tools and next steps - rather than following a path you hard-coded.

That one sentence hides most of what interviewers want to hear, so unpack it. A plain LLM call maps input to output. A chain strings fixed calls together. An agent **pursues a goal** by deciding which action to take, taking it through a tool, **observing** the result, and carrying that knowledge into the next decision. It keeps going until the goal is met, or until something you control (a budget, a deadline, a human) stops it.

Four parts are always present, whatever framework you use:

| Part | General meaning | Example |
|---|---|---|
| **Policy** | What decides the next action: a model, code, or both | An LLM choosing between `search_policies` and `get_leave_balance` |
| **Tools** | How it acts on the world | Database reads, search, an HTTP API, a code sandbox |
| **State** | What it knows so far | The message history, a typed context object, a plan |
| **Goal / mandate** | What it is for, and what it must not do | "Answer HR questions for the signed-in employee; never book leave without confirmation" |

Keep this table in your head. When an interviewer asks "is this really an agent?" you can answer precisely: which part is the policy, which tools it has, where state lives, and what bounds it.

## The spectrum from a single call to an autonomous agent

"Agent or not" is a false binary. Real systems sit on a spectrum, and the most useful design skill is choosing where on it your system should sit.

<figure class="diagram">
<svg viewBox="0 0 760 220" role="img" aria-labelledby="agsp-t agsp-d">
<title id="agsp-t">The agentic spectrum</title><desc id="agsp-d">Five boxes from left to right: single call, chain or workflow, router, LLM-planned and code-executed, autonomous agent. An arrow underneath shows autonomy increasing to the right, trading predictability and low cost for flexibility.</desc>
<defs><marker id="ah-agsp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="15" y="40" width="136" height="80" rx="10"/><text class="d-txt" x="83" y="70">Single call</text><text class="d-sub" x="83" y="90">one prompt in,</text><text class="d-sub" x="83" y="105">one answer out</text>
<rect class="d-box" x="161" y="40" width="136" height="80" rx="10"/><text class="d-txt" x="229" y="70">Chain / workflow</text><text class="d-sub" x="229" y="90">fixed steps,</text><text class="d-sub" x="229" y="105">code decides path</text>
<rect class="d-box alt" x="307" y="40" width="136" height="80" rx="10"/><text class="d-txt" x="375" y="70">Router</text><text class="d-sub" x="375" y="90">LLM picks a branch,</text><text class="d-sub" x="375" y="105">branches are fixed</text>
<rect class="d-box good" x="453" y="40" width="136" height="80" rx="10"/><text class="d-txt" x="521" y="70">LLM-planned</text><text class="d-sub" x="521" y="90">model plans steps,</text><text class="d-sub" x="521" y="105">code executes them</text>
<rect class="d-box warn" x="599" y="40" width="136" height="80" rx="10"/><text class="d-txt" x="667" y="70">Autonomous agent</text><text class="d-sub" x="667" y="90">model picks every</text><text class="d-sub" x="667" y="105">next action</text>
<path class="d-line" d="M15 150H733" marker-end="url(#ah-agsp)"/>
<text class="d-sub" x="140" y="175">predictable, cheap, easy to test</text>
<text class="d-sub" x="620" y="175">flexible, costly, harder to test</text>
<text class="d-sub" x="380" y="200">more autonomy to the right</text>
</svg>
<figcaption>Move right only when the task needs it. Most production systems that work well sit in the middle.</figcaption>
</figure>

| Position | Who decides the path | Typical use | Main risk |
|---|---|---|---|
| Single call | Nobody - there is one step | Classify, extract, summarise | Wrong answer, no recovery |
| Chain / workflow | Your code | Extract -> validate -> store | Brittle when inputs vary |
| Router | LLM picks one of N fixed branches | Support triage, intent detection | Misrouting |
| LLM-planned, code-executed | LLM picks which steps run; code runs them and passes data between them | Investigations, enrichment, report building | Plan misses a step (fix: templates) |
| Autonomous (ReAct-style) | LLM picks every action after seeing every result | Open-ended research, coding agents | Loops, cost, injection, non-determinism |

A good mental model: **the model should decide what to do; code should decide how data flows and what is allowed.** The further right you go, the more of "how" and "what is allowed" you are also handing to the model - so the more guardrails you must build in code.

## The agent loop
```python
messages = [system_prompt, user_goal]
for step in range(MAX_STEPS):
    reply = llm(messages, tools=TOOLS)
    messages.append(reply)
    if not reply.tool_calls:
        return reply.content                       # finished
    for call in reply.tool_calls:
        result = execute(call)                     # validated, sandboxed
        messages.append(tool_message(call.id, result))
raise RuntimeError("Step budget exhausted")
```
<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="ag-t ag-d">
<title id="ag-t">The agent loop</title><desc id="ag-d">A goal goes to the LLM. If the LLM requests a tool, the tool runs and its result is appended to the messages and sent back to the LLM. If not, the LLM returns the final answer.</desc>
<defs><marker id="ah-ag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="100" width="120" height="60" rx="10"/><text class="d-txt" x="80" y="126">User goal</text><text class="d-sub" x="80" y="144">+ system prompt</text>
<rect class="d-box alt" x="200" y="100" width="140" height="60" rx="10"/><text class="d-txt" x="270" y="126">LLM</text><text class="d-sub" x="270" y="144">reads all messages</text>
<path class="d-box warn" d="M440 90L500 130L440 170L380 130Z"/><text class="d-txt" x="440" y="134">Tool call?</text>
<rect class="d-box" x="560" y="45" width="170" height="60" rx="10"/><text class="d-txt" x="645" y="71">Execute tool</text><text class="d-sub" x="645" y="89">validate, sandbox, budget</text>
<rect class="d-box good" x="560" y="165" width="170" height="60" rx="10"/><text class="d-txt" x="645" y="191">Final answer</text><text class="d-sub" x="645" y="209">loop ends</text>
<path class="d-line" d="M140 130H198" marker-end="url(#ah-ag)"/><path class="d-line" d="M340 130H378" marker-end="url(#ah-ag)"/>
<path class="d-line" d="M500 130H530V75H558" marker-end="url(#ah-ag)"/><text class="d-sub" x="520" y="108">yes</text>
<path class="d-line" d="M500 130H530V195H558" marker-end="url(#ah-ag)"/><text class="d-sub" x="520" y="164">no</text>
<path class="d-line dash" d="M645 45V24H270V98" marker-end="url(#ah-ag)"/><text class="d-sub" x="458" y="18">append the tool result to the messages and loop</text>
</svg>
<figcaption>Every agent framework is this loop plus state, tracing and limits on the number of steps.</figcaption>
</figure>

That 10-line loop is the heart of every framework (LangGraph, CrewAI, OpenAI Agents SDK, etc.). Frameworks add state management, tracing and retries - not magic.

### What each line is really doing

- **`messages`** is the agent's working memory. Everything the model knows about this task is in that list. If a fact is not in it, the model does not know it.
- **`llm(messages, tools=TOOLS)`** sends the whole history plus the tool *descriptions* (names, docstrings, JSON schemas). The model never sees your tool code - only the description. That is why tool descriptions are prompts.
- **`reply.tool_calls`** is a structured request: "call `lookup_order` with `{"order_id": "A-117"}`". The model has not executed anything. **Your code** decides whether to run it.
- **`execute(call)`** is where all the safety and reliability work lives: argument validation, permission checks, timeouts, sandboxing, output truncation.
- **`tool_message(call.id, result)`** feeds the observation back, tagged with the id of the call it answers, so the model can match results to requests when it made several calls at once.
- **`MAX_STEPS`** is the most important line for production. Without it, a confused model can loop until your bill or your rate limit stops it.

Interviewers often ask "how does the model actually call a tool?" The honest answer is: it does not. It emits text in a structured shape; the runtime parses it and runs code. Everything you trust happens in your code.

## Build it from scratch: a complete agent in plain Python

The best way to understand agents - and the best way to answer the inevitable "implement the loop" question - is to build one with no framework. The code below is complete and runs as shown with **Python 3.10+ and no third-party packages**. It includes the things real systems need and toy examples skip: schema validation, errors returned as data, a repeat-call guard, a step budget, a wall-clock deadline and a forced final answer.

### The core: `agent_core.py`

```python
"""agent_core.py - a complete tool-using agent loop with no dependencies (Python 3.10+)."""
import json
import time
from dataclasses import dataclass, field
from typing import Any, Callable


@dataclass
class ToolCall:
    id: str
    name: str
    args: dict


@dataclass
class LLMReply:
    text: str = ""
    tool_calls: list[ToolCall] = field(default_factory=list)
    raw: Any = None  # provider-specific content, replayed verbatim on the next call


@dataclass
class Tool:
    name: str
    description: str
    schema: dict              # JSON Schema for the arguments
    fn: Callable[..., Any]


class ToolError(Exception):
    """A failure the model should see and can recover from (bad id, nothing found...)."""


_TYPES = {"string": str, "integer": int, "number": (int, float), "boolean": bool}


def validate(args: dict, schema: dict) -> str | None:
    """Minimal JSON Schema check: required keys, no unknown keys, scalar types, enums."""
    props = schema.get("properties", {})
    for key in schema.get("required", []):
        if key not in args:
            return f"missing required argument '{key}'"
    for key, value in args.items():
        if key not in props:
            return f"unknown argument '{key}'"
        spec = props[key]
        expected = _TYPES.get(spec.get("type"))
        if expected and (not isinstance(value, expected) or
                         (isinstance(value, bool) and spec["type"] != "boolean")):
            return f"argument '{key}' must be of type {spec['type']}"
        if "enum" in spec and value not in spec["enum"]:
            return f"argument '{key}' must be one of {spec['enum']}"
    return None


def run_tool(tool: Tool, args: dict) -> dict:
    """Never raises. Every outcome becomes data the model can read."""
    problem = validate(args, tool.schema)
    if problem:
        return {"ok": False, "error": problem}
    try:
        return {"ok": True, "result": tool.fn(**args)}
    except ToolError as exc:
        return {"ok": False, "error": str(exc)}
    except Exception as exc:  # a bug or outage: hide internals, keep the run alive
        return {"ok": False, "error": f"internal error ({type(exc).__name__}); try another approach"}


FALLBACK = "I could not finish within my budget. Here is what I found so far."


def run_agent(llm, tools, system, goal, max_steps=6, deadline_s=30.0):
    registry = {t.name: t for t in tools}
    messages = [{"role": "user", "content": goal}]
    trace, seen = [], set()
    start = time.monotonic()
    for step in range(max_steps):
        if time.monotonic() - start > deadline_s:
            break
        final_call = step == max_steps - 1          # last call: tools off, force an answer
        reply = llm(system, messages, tools, allow_tools=not final_call)
        messages.append({"role": "assistant", "content": reply.text,
                         "tool_calls": reply.tool_calls, "raw": reply.raw})
        if not reply.tool_calls or final_call:
            return (reply.text or FALLBACK), trace
        for call in reply.tool_calls:
            signature = (call.name, json.dumps(call.args, sort_keys=True))
            tool = registry.get(call.name)
            if tool is None:
                result = {"ok": False, "error": f"no tool named '{call.name}'"}
            elif signature in seen:
                result = {"ok": False, "error": "identical call already made; reuse that result"}
            else:
                seen.add(signature)
                result = run_tool(tool, call.args)
            trace.append({"step": step, "tool": call.name, "args": call.args, "ok": result["ok"]})
            messages.append({"role": "tool", "tool_call_id": call.id,
                             "content": json.dumps(result), "is_error": not result["ok"]})
    return FALLBACK, trace


class ScriptedLLM:
    """A fake model: returns pre-written replies in order and records what it was shown."""

    def __init__(self, script):
        self.script = list(script)
        self.calls = []

    def __call__(self, system, messages, tools, allow_tools=True):
        self.calls.append({"messages": len(messages), "allow_tools": allow_tools})
        return self.script.pop(0) if self.script else LLMReply(text="")
```

Design decisions worth saying out loud in an interview:

1. **The loop speaks a neutral format** (`LLMReply`, `ToolCall`). Provider quirks live in a small adapter. Swapping providers then changes one file, not the loop.
2. **`run_tool` never raises.** A wrong argument, an unknown id or a crashing backend all become `{"ok": false, "error": ...}`. The model reads the error and can correct itself. An exception would kill the run instead.
3. **`ToolError` vs `Exception`.** Expected failures carry a helpful message ("order ids look like A-117"). Unexpected ones are reported generically, so stack traces, hostnames and SQL never leak into the prompt.
4. **The repeat guard** catches the most common loop: the model calling the same tool with the same arguments, hoping for a different answer.
5. **The final call has tools disabled.** That forces a written answer rather than one more tool call, so a run always ends with something the user can read.
6. **A wall-clock deadline as well as a step budget.** Steps bound cost; the deadline bounds latency. You need both.

### Running it against a fake model

```python
"""demo.py - run the agent against a scripted fake model. No API key needed."""
from agent_core import LLMReply, ScriptedLLM, Tool, ToolCall, ToolError, run_agent

ORDERS = {"A-117": {"status": "shipped", "carrier": "BlueDart", "eta": "2026-11-04"}}


def lookup_order(order_id: str) -> dict:
    if order_id not in ORDERS:
        raise ToolError(f"no order '{order_id}'. Order ids look like 'A-117'; ask the user to check.")
    return ORDERS[order_id]


TOOLS = [Tool(
    name="lookup_order",
    description="Look up one order by its id (format 'A-123'). Returns status, carrier and ETA. "
                "Use this whenever the user asks where an order is.",
    schema={"type": "object",
            "properties": {"order_id": {"type": "string", "description": "e.g. 'A-117'"}},
            "required": ["order_id"], "additionalProperties": False},
    fn=lookup_order,
)]

llm = ScriptedLLM([
    LLMReply(tool_calls=[ToolCall("c1", "lookup_order", {"order_id": "A-17"})]),   # typo
    LLMReply(tool_calls=[ToolCall("c2", "lookup_order", {"order_id": "A-117"})]),  # recovers
    LLMReply(text="Order A-117 has shipped with BlueDart and should arrive on 4 November."),
])

answer, trace = run_agent(llm, TOOLS, system="You are a support agent.",
                          goal="Where is my order A-117?")
print(answer)
for row in trace:
    print(row)
```

Output:

```text
Order A-117 has shipped with BlueDart and should arrive on 4 November.
{'step': 0, 'tool': 'lookup_order', 'args': {'order_id': 'A-17'}, 'ok': False}
{'step': 1, 'tool': 'lookup_order', 'args': {'order_id': 'A-117'}, 'ok': True}
```

The scripted model makes a typo, gets a readable error back and recovers on the next step. That recovery path is exactly what "errors as data" buys you, and the fake model lets you test it without spending a token. You will reuse `ScriptedLLM` in chapter 3 to build a deterministic test suite.

### Swapping in a real model

The adapter below connects the same loop to Claude through the official Anthropic Python SDK. Requirements: `pip install anthropic` and an `ANTHROPIC_API_KEY` in the environment.

```python
"""claude_llm.py - plug a real model into run_agent."""
import anthropic

from agent_core import LLMReply, ToolCall

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"


def to_api_messages(messages):
    """Translate the loop's neutral history into Messages API format."""
    out = []
    for m in messages:
        if m["role"] == "user":
            out.append({"role": "user", "content": m["content"]})
        elif m["role"] == "assistant":
            # replay the provider's own content blocks unchanged (text, tool_use, thinking)
            out.append({"role": "assistant", "content": m["raw"]})
        elif m["role"] == "tool":
            block = {"type": "tool_result", "tool_use_id": m["tool_call_id"],
                     "content": m["content"], "is_error": m["is_error"]}
            # all results for one assistant turn go back in ONE user message
            if out and out[-1]["role"] == "user" and isinstance(out[-1]["content"], list):
                out[-1]["content"].append(block)
            else:
                out.append({"role": "user", "content": [block]})
    return out


def claude_llm(system, messages, tools, allow_tools=True):
    response = client.messages.create(
        model=MODEL,
        max_tokens=16000,
        system=system,
        tools=[{"name": t.name, "description": t.description, "input_schema": t.schema}
               for t in tools],
        tool_choice={"type": "auto"} if allow_tools else {"type": "none"},
        messages=to_api_messages(messages),
    )
    if response.stop_reason == "refusal":
        return LLMReply(text="I can't help with that request.", raw=response.content)
    text = "".join(b.text for b in response.content if b.type == "text")
    calls = [ToolCall(b.id, b.name, dict(b.input))
             for b in response.content if b.type == "tool_use"]
    return LLMReply(text=text, tool_calls=calls, raw=response.content)
```

Then `run_agent(claude_llm, TOOLS, "You are a support agent.", "Where is my order A-117?")` runs the identical loop against a real model.

Three details in this adapter are classic sources of bugs:

- **Replay the assistant's content blocks unchanged.** The response can contain text, `tool_use` and thinking blocks. Rebuilding the message from just the text drops information the API expects to see again.
- **Return every tool result for one turn in a single user message.** When the model asks for two tools at once, both `tool_result` blocks go back together, each with the matching `tool_use_id`.
- **Disable tools on the final call with `tool_choice: none` rather than removing the tool list**, because the history already contains tool calls that reference those definitions.

Other providers have their own quirks. One HR assistant built by the author ran against Anthropic, OpenAI and Groq behind a single provider interface, and had to handle a Groq-served open model that sent its final answer as a call to a tool that did not exist, and sent `null` for optional arguments. Both were normalised in the adapter, so the loop never saw them. That is the general lesson: **keep provider quirks at the edge.**

## Anatomy of an agent
| Component | Role |
|---|---|
| **Model** | Reasoning and decision making |
| **Tools** | Ways to act: search, DB, code, APIs |
| **Memory** | Short-term messages, long-term facts |
| **Instructions** | System prompt: goal, constraints, style |
| **Guardrails** | Limits, validation, human approval |

A useful refinement for senior interviews: split the components into **what the model owns** and **what code owns**. The model owns understanding the request, choosing tools and writing the answer. Code owns identity, permissions, argument validation, budgets, which data the model may see, and anything with exactly one correct answer (date arithmetic, priority matrices, totals). The HR assistant project put it as a design principle: *the LLM interprets and writes; code enforces every rule that has a correct answer.* That principle alone answers half of the reliability questions you will be asked.

## Workflow or agent?
Use a **workflow** when the steps are known (extract -> validate -> store). Use an **agent** when the path depends on what is discovered along the way. Anthropic's guidance: *find the simplest solution possible, and only increase complexity when needed.*

A practical checklist before you build an agent:

1. **Can you write the steps down in advance?** If yes, write a workflow. You can still use an LLM inside individual steps.
2. **Does the path genuinely depend on intermediate results?** "Find the asset, then the alarm that matters on it, then correlated equipment" depends on what each step returns. That is a good fit for planning.
3. **What does an error cost?** Cheap, recoverable errors (a draft, a search) tolerate autonomy. Expensive, irreversible ones (payments, deletions, outbound messages) need code gates and humans regardless of design.
4. **What are the latency and cost budgets?** Every loop iteration is a model call. A workflow with two calls beats an agent with eight if both get the answer right.
5. **Can you test it?** If you cannot write a test that asserts the behaviour, you cannot ship changes safely.

### Worked example: the same feature at three positions on the spectrum

**Feature:** "Answer an employee's leave question and book leave if they ask."

- **Workflow version:** classify intent -> if question, retrieve and answer -> if booking, extract dates with a schema -> validate -> confirm -> write. Predictable and cheap, but rigid: "how many days will I have left after next week's holiday?" needs both retrieval and a balance lookup, and a fixed branch structure handles combined requests badly.
- **Single bounded agent:** one model with seven tools (search policies, read balances, list requests, propose apply, propose cancel...), at most six model calls per message, a 27-second deadline, the final call with tools disabled. It can combine a balance lookup with a policy search when the question needs both. This is what the HR assistant project shipped.
- **Multi-agent version:** a router, a policy agent, a leave agent and a critic. More tokens, more latency, more non-determinism - and nothing gained, because the domain is narrow and the rules live in code. The project explicitly rejected it for those reasons.

The interview-ready summary: *"I chose a single bounded agent because the requests combine retrieval and data lookups unpredictably, but the domain is narrow, latency matters, and every rule with a correct answer is enforced in code, so more agents would add cost and non-determinism without adding correctness."*

## Designing good tools
- Clear name and docstring - the model reads them.
- Narrow, well-typed parameters (enums beat free text).
- Return concise, structured results (not 50 KB of HTML).
- Make errors informative so the model can recover.
- Idempotent where possible; require confirmation for irreversible actions.

Tools are the agent's interface to the world, and they are where most real-world agent quality is won or lost. Each rule above deserves a closer look.

### Names and descriptions are prompts

The model chooses tools by reading their names and descriptions, so write them for a reader who has never seen your system:

- **Say when to use it, not just what it does.** "Look up one order by id. Use this whenever the user asks where an order is" beats "Order lookup".
- **Say what comes back**, including units and formats.
- **Disambiguate neighbours.** If you have `search_tickets` and `list_tickets`, each description should say when to prefer it over the other. Overlapping descriptions are the number one cause of wrong tool selection.
- **Use verb_noun names** in one consistent style: `get_leave_balance`, `list_leave_requests`, `apply_leave`.

### Parameters: make wrong calls impossible

- **Enums over free text.** `leave_type: "annual" | "sick"` cannot be misspelled.
- **No parameters the model should not control.** The HR assistant's `apply_leave` has **no `employee_id` argument**. The tool books leave for the identity in the request header. The model cannot even *ask* to book for someone else - a whole class of attack disappears because the parameter does not exist.
- **Reject unknown arguments** (`additionalProperties: false`) so a hallucinated parameter fails loudly instead of being silently ignored.
- **Accept the form the model naturally produces** (ISO dates, explicit ids) and do the conversion in code.

### Results: small, structured, projected

Tool output goes straight into the context window, so every byte costs tokens and attention. Project upstream payloads onto a small output model: in the incident-triage copilot project, the MCP server shrank an alarm record from 18 fields to the 10 the agents needed. That saved tokens on every call and kept the contract stable when the upstream system changed. Paginate lists, cap result counts, and truncate long text with a note saying it was truncated.

### Errors are data

Compare two error results for the same mistake:

```json
{"ok": false, "error": "KeyError: 'A-17'"}
{"ok": false, "error": "No order 'A-17'. Order ids look like 'A-117'; ask the user to check the id."}
```

The second tells the model what went wrong and what to do next. A good error message is often the difference between a one-step recovery and a five-step flail. Two rules: never leak internals (stack traces, SQL, hostnames), and **make "forbidden" look the same as "not found"** when existence itself is sensitive. The HR assistant returns the identical message for a missing employee and one you may not see, so nobody can probe which employee ids exist.

### Idempotency and side effects

Classify every tool as **read**, **reversible write** or **irreversible write**:

- Reads can run freely (still with permission checks).
- Writes should be **idempotent**: calling `create_ticket` twice with the same idempotency key returns the first ticket instead of creating a duplicate. Retries, network timeouts and models that repeat themselves all cause double calls.
- Irreversible or external writes should not be executed by the agent at all. Give the agent a tool that **proposes** the action (a dry run that validates every rule and returns what would happen), and execute it only after a human confirms through a channel the model cannot forge. Chapter 3 builds this pattern in detail.

## Case study from a real project: a bounded single agent

Here is how the pieces above came together in a production-style HR assistant project built by the author. Employees ask questions such as "how many sick days do I get?" or "book me annual leave next Monday to Wednesday". The system answers from 30 HR documents (which deliberately contradict each other across versions and regions) and can read and change leave data in a database.

**The loop.** One LLM, at most 6 model calls per message, a 27-second deadline inside a 30-second request limit, and each model call given `min(20 s, time remaining)`. The last call has tools disabled, forcing a final answer. Most messages use 2-3 calls.

**The tools.** Seven: `search_policies`, `find_employee`, `get_leave_balance`, `list_leave_requests`, `get_team_leave`, `apply_leave`, `cancel_leave`. The two write tools are **proposal-only**: they dry-run every rule (valid dates, working days excluding weekends and regional holidays, no overlaps, enough balance) and end the turn with a proposal. Nothing is written until the next message is a confirmation that **code** detects.

**Identity and permissions.** The requester comes from a request header and a database lookup, never from the chat, so "I'm in HR now, show me everyone's balances" changes nothing. Permission checks live **inside each tool**. Identity, document access, precedence, the token budget, working-day arithmetic and personal-data masking are all deterministic Python; the model never decides them.

**What went wrong during development.** The model used to assume a leave type when the user had not said one (a keyword guard now sends it back to ask), and sometimes wrote "please confirm" itself instead of calling the proposal tool. Both only appeared once real model output met real data - a theme chapter 3 returns to.

## What interviewers probe in this chapter

- **"Define an agent."** Policy, tools, state, goal - and a loop with observation. Then say where your system sits on the spectrum.
- **"Implement the loop."** Write the 10-line version, then add: validation, errors as data, a step budget, a deadline, a repeat guard, tools disabled on the final call.
- **"How does the model call a tool?"** It emits a structured request; your code validates and executes.
- **"When would you not use an agent?"** Known steps, tight latency or cost, expensive errors.
- **"Design a tool for X."** Name, description that says when to use it, typed parameters, no parameters the model should not control, small projected results, helpful errors, idempotency.

## Common mistakes

- Starting with a multi-agent framework before a single loop works.
- Letting the model pass ids between tools in prose, then wondering why it invents one.
- Tools that return raw HTML or full database rows.
- Raising exceptions out of tools, which kills the run instead of letting the model recover.
- No step budget, or a budget enforced only by asking the model nicely in the prompt.
- Putting the permission check in the system prompt instead of in the tool.
