Naive RAG always retrieves once, then answers. **Agentic RAG** lets an LLM agent *decide*: whether to retrieve, which source to query, whether the results are good enough, and when to try again.

That freedom is powerful and expensive. This chapter covers the patterns, a bounded loop you can run, how a real project put limits around its agent, how prompt injection enters through the corpus, and how RAG systems fail as they grow.

## Workflow or agent? Know where you sit

People use "agentic" loosely. A useful frame is a spectrum:

| Shape | Who decides the path | Example |
|---|---|---|
| Fixed pipeline | Code, always the same | Retrieve -> rerank -> generate |
| Routed workflow | A model picks one of a few fixed paths | Classify: policy question, balance lookup, or out of scope |
| Plan-and-execute | A model plans once; code executes the plan | Plan sub-questions, retrieve for each, synthesise |
| Plan, execute, reflect | As above, plus a critic that can trigger bounded rework | Grade retrieval; if weak, rewrite and retry once |
| Open loop (ReAct style) | The model chooses every next step until it decides to stop | Think, call a tool, observe, repeat |

Moving down the table buys flexibility and costs latency, money, determinism and testability. Most production RAG systems that are called "agentic" live in the middle rows, and that is usually the right place. When an interviewer asks "is your system an agent?", the strong answer names the row and justifies it.

## Core patterns
- **Routing** - choose between vector store, SQL database, web search, or no retrieval.
- **Query planning** - break a complex question into sub-questions, retrieve for each, then synthesise.
- **Self-RAG / CRAG-style grading** - after retrieval, grade relevance; if poor, rewrite the query or fall back to web search.
- **Answer verification** - check the draft against sources and regenerate if unsupported.

### Routing

Not every question needs the document index. "What is my leave balance?" needs a database lookup scoped to the requester; "How many sick days do I get?" needs the policy corpus; "How many days will I have by December?" needs both; "Write me a poem" needs a polite refusal. Good routers are boring: a schema-constrained call (or a small classifier) returning one label from a fixed list, validated in code, with a default for "unsure". In the HR assistant, the route reported to the user (`rag`, `tool`, `hybrid`, `clarify`, `no_answer`, `refuse`) was then derived **by code from what actually happened** - citations plus tool calls meant `hybrid` - because the model's self-reported route sometimes disagreed with the evidence.

### Query planning and multi-hop retrieval

Some questions cannot be answered by one retrieval because the second query depends on the first answer: "Does my manager's region have more public holidays than mine?" needs to know the manager's region before it can retrieve that region's calendar. Planning breaks the question into steps:

```text
1. Look up the requester's manager and their region     -> tool: directory
2. Retrieve the holiday calendar for the requester      -> retrieval, filter region=IN
3. Retrieve the holiday calendar for the manager region -> retrieval, filter region=US
4. Compare and answer with citations to both calendars
```

**Plan-and-execute** produces the whole plan in one model call and lets code run it: few calls, reproducible, easy to trace. **Iterative retrieval** decides each next query after seeing results: more adaptive, more calls, harder to test. Start with the first; add re-planning only where evals show plans are often wrong.

### Corrective RAG: grade, then act

Corrective RAG (often shortened to CRAG) inserts a grading step between retrieval and generation:

- **Good evidence** -> generate.
- **Weak evidence** -> rewrite the query (or decompose it) and retrieve again.
- **Still weak** -> fall back to another source (web search, a different index) or return an honest "I don't know".

The grader can be an LLM ("does this passage help answer the question?"), a cross-encoder threshold, or a calibrated retrieval-score floor. Cheaper is better: an LLM grader on every chunk multiplies cost, while a measured floor costs nothing.

**Self-RAG** is a related research idea in which a model is fine-tuned to emit special reflection tokens deciding when to retrieve and whether its output is supported. In practice, most teams approximate the idea with prompted graders and verifiers rather than training a model, and you should describe it that way.

### Answer verification

After drafting, check the answer before returning it, cheapest checks first: every citation marker refers to a retrieved chunk (code); no forbidden claims such as "a ticket has been created" when the system cannot do that (code); quoted numbers and dates appear in the cited chunk (code); every claim is supported (an LLM judge). On failure, regenerate once with stricter instructions or return a fixed fallback - never loop until it passes.

## Reference loop
This pseudocode shows the shape of a full agentic RAG loop with planning, grading, rewriting and verification:

```python
def agentic_rag(question):
    plan = planner(question)                 # sub-questions + chosen tools
    notes = []
    for step in plan:
        for attempt in range(3):
            docs = tools[step.tool](step.query)
            if grader(step.query, docs) == "relevant":
                notes.append(docs); break
            step.query = rewriter(step.query, docs)   # try again
    draft = writer(question, notes)
    return draft if verifier(draft, notes) else writer(question, notes, strict=True)
```

Notice what the sketch does well - every loop is bounded - and what a production version must add: a global budget on model calls and tool calls, a stop when the rewriter produces the same query again, an honest fallback when nothing relevant is found, and a trace of every step.

<figure class="diagram">
<svg viewBox="0 0 760 380" role="img" aria-labelledby="arag-t arag-d">
<title id="arag-t">Bounded agentic RAG loop</title><desc id="arag-d">A standalone question is routed either to retrieval or to another tool such as SQL. Retrieved results are graded against a confidence floor. Weak results go to a rewrite step that retries retrieval at most once. Passing results, or the other tool's output, go to generation. The draft is verified; a passing draft becomes the answer and a failing one becomes a fixed no-answer response.</desc>
<defs><marker id="ah-arag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="30">AGENTIC RAG, WITH EVERY LOOP BOUNDED</text>
<rect class="d-box alt" x="30" y="50" width="130" height="58" rx="10"/><text class="d-txt" x="95" y="75">Question</text><text class="d-sub" x="95" y="92">standalone</text>
<rect class="d-box" x="200" y="50" width="130" height="58" rx="10"/><text class="d-txt" x="265" y="75">Route</text><text class="d-sub" x="265" y="92">docs, tool, refuse</text>
<rect class="d-box" x="370" y="50" width="130" height="58" rx="10"/><text class="d-txt" x="435" y="75">Retrieve</text><text class="d-sub" x="435" y="92">hybrid, filtered</text>
<rect class="d-box warn" x="540" y="50" width="130" height="58" rx="10"/><text class="d-txt" x="605" y="75">Grade</text><text class="d-sub" x="605" y="92">above the floor?</text>
<path class="d-line" d="M160 79H198" marker-end="url(#ah-arag)"/><path class="d-line" d="M330 79H368" marker-end="url(#ah-arag)"/><path class="d-line" d="M500 79H538" marker-end="url(#ah-arag)"/>
<rect class="d-box" x="200" y="170" width="130" height="58" rx="10"/><text class="d-txt" x="265" y="195">Other tool</text><text class="d-sub" x="265" y="212">SQL, API, web</text>
<rect class="d-box alt" x="370" y="170" width="130" height="58" rx="10"/><text class="d-txt" x="435" y="195">Rewrite</text><text class="d-sub" x="435" y="212">new query or stop</text>
<path class="d-line" d="M265 108V168" marker-end="url(#ah-arag)"/>
<path class="d-line dash" d="M605 108V199H502" marker-end="url(#ah-arag)"/><text class="d-sub" x="555" y="190">weak</text>
<path class="d-line dash" d="M435 170V110" marker-end="url(#ah-arag)"/><text class="d-sub" x="478" y="143">max 1 retry</text>
<rect class="d-box" x="200" y="290" width="130" height="58" rx="10"/><text class="d-txt" x="265" y="315">Generate</text><text class="d-sub" x="265" y="332">cite every claim</text>
<rect class="d-box warn" x="370" y="290" width="130" height="58" rx="10"/><text class="d-txt" x="435" y="315">Verify</text><text class="d-sub" x="435" y="332">citations, claims</text>
<rect class="d-box good" x="540" y="290" width="130" height="58" rx="10"/><text class="d-txt" x="605" y="315">Answer</text><text class="d-sub" x="605" y="332">with sources</text>
<path class="d-line" d="M670 79H700V252H295V288" marker-end="url(#ah-arag)"/><text class="d-sub" x="728" y="170">pass</text>
<path class="d-line" d="M235 228V288" marker-end="url(#ah-arag)"/>
<path class="d-line" d="M330 319H368" marker-end="url(#ah-arag)"/><path class="d-line" d="M500 319H538" marker-end="url(#ah-arag)"/>
<text class="d-sub" x="435" y="368">fails: fixed no-answer</text>
</svg>
<figcaption>Agentic behaviour lives inside fixed bounds: one route, at most one retry, one verification, and an honest exit at every stage.</figcaption>
</figure>

## A minimal agentic RAG loop you can run

The loop below implements routing, a confidence-floor grader, a bounded rewrite-and-retry, citation verification and a global budget. It needs only Python 3.9+. `call_llm()` is a deterministic stand-in so the code runs offline and can be tested; replace its body with real model calls (ideally schema-constrained) and keep everything else.

```python
# agentic_rag.py - Python 3.9+, standard library only.
# call_llm() is a deterministic stand-in so the loop runs offline and in tests.
# Replace its body with a real model call; keep the loop, budgets and checks.
import re
from dataclasses import dataclass, field

DOCS = {
    "REMOTE#wfh": "Working from home: employees may work from home up to 2 days per week.",
    "LEAVE#sick": "Sick leave: employees receive 12 days of paid sick leave per year.",
    "LEAVE#cert": "A medical certificate is required after 3 consecutive sick days.",
}
BALANCES = {"E2004": {"annual": 3.5, "sick": 12}}       # stands in for a SQL tool
NO_ANSWER = "The documents don't cover this question."
STOP = {"a", "an", "the", "do", "i", "how", "many", "what", "is", "my", "get", "can", "per"}


def terms(text):
    return {t for t in re.findall(r"[a-z0-9]+", text.lower()) if t not in STOP}


def search(query, k=3):
    """Score = share of query terms found in the doc (a crude stand-in for hybrid search)."""
    q = terms(query)
    scored = [(len(q & terms(text)) / len(q), doc_id) for doc_id, text in DOCS.items()] if q else []
    return sorted((s for s in scored if s[0] > 0), reverse=True)[:k]


class BudgetExceeded(Exception):
    pass


@dataclass
class Run:
    max_llm_calls: int = 4
    max_retrievals: int = 2
    llm_calls: int = 0
    retrievals: int = 0
    trace: list = field(default_factory=list)


def call_llm(run, task, text):
    if run.llm_calls >= run.max_llm_calls:
        raise BudgetExceeded(task)
    run.llm_calls += 1
    if task == "route":        # real version: a schema-constrained classification call
        return "balance_tool" if re.search(r"\bmy\b.*\bbalance\b", text, re.I) else "policy_docs"
    if task == "rewrite":      # real version: "rewrite this query using the corpus vocabulary"
        for short, long in {"wfh": "working from home", "doctor's note": "medical certificate"}.items():
            text = re.sub(re.escape(short), long, text, flags=re.I)
        return text
    if task == "answer":       # real version: grounded answer with [n] citations
        return " ".join(f"{line.split(': ', 1)[1]} [{n}]"
                        for n, line in enumerate(text.splitlines(), 1))
    raise ValueError(task)


def agentic_rag(question, employee_id, floor=0.6):
    run = Run()
    try:
        route = call_llm(run, "route", question)
        run.trace.append(("route", route))
        if route == "balance_tool":            # identity comes from the session, never the prompt
            bal = BALANCES.get(employee_id)
            return (f"Annual: {bal['annual']} days, sick: {bal['sick']} days." if bal
                    else NO_ANSWER), run.trace

        query, good = question, []
        while run.retrievals < run.max_retrievals:
            run.retrievals += 1
            hits = search(query)
            good = [h for h in hits if h[0] >= floor]          # grade: confidence floor
            run.trace.append(("retrieve", query, hits))
            if good:
                break
            new_query = call_llm(run, "rewrite", query)
            if new_query == query:                             # no genuinely different query: stop
                break
            query = new_query
        if not good:
            return NO_ANSWER, run.trace

        sources = [DOCS[doc_id] for _, doc_id in good]
        draft = call_llm(run, "answer", "\n".join(sources))
        cited = {int(n) for n in re.findall(r"\[(\d+)\]", draft)}
        if not cited or not cited <= set(range(1, len(sources) + 1)):   # verify citations
            return NO_ANSWER, run.trace
        return draft, run.trace
    except BudgetExceeded as exc:
        run.trace.append(("budget_exceeded", str(exc)))
        return NO_ANSWER, run.trace


if __name__ == "__main__":
    for q in ["How many WFH days do I get?", "What is my leave balance?",
              "What is the parking policy?"]:
        answer, trace = agentic_rag(q, employee_id="E2004")
        print(q, "->", answer)
        for step in trace:
            print("   ", step)
```

Output:

```text
How many WFH days do I get? -> employees may work from home up to 2 days per week. [1]
    ('route', 'policy_docs')
    ('retrieve', 'How many WFH days do I get?', [(0.5, 'REMOTE#wfh'), (0.5, 'LEAVE#sick'), (0.5, 'LEAVE#cert')])
    ('retrieve', 'How many working from home days do I get?', [(1.0, 'REMOTE#wfh'), (0.25, 'LEAVE#sick'), (0.25, 'LEAVE#cert')])
What is my leave balance? -> Annual: 3.5 days, sick: 12 days.
    ('route', 'balance_tool')
What is the parking policy? -> The documents don't cover this question.
    ('route', 'policy_docs')
    ('retrieve', 'What is the parking policy?', [])
```

What each run demonstrates: the **WFH question** fails the first grade because "wfh" is jargon the corpus does not use; the rewrite maps it to the corpus vocabulary and the second retrieval clearly finds the right chunk. The **balance question** is routed to a tool, and the employee id comes from the authenticated session, never from the question text, so "show me E2005's balance" cannot change whose data is read. The **parking question** retrieves nothing, the rewriter has nothing to change, and the loop stops at once with the fixed no-answer text instead of burning its budget.

The properties to point out in an interview: **every loop has a hard bound**, **a retry happens only when a genuinely different query exists**, **the model never chooses whose data is read**, **citations are checked by code**, and **the trace records every decision**.

## Case study: bounding the agent in an incident-triage copilot

The author's incident-triage copilot is a useful model of "agentic, but controlled". An operator describes an alarm situation; the system gathers evidence from an alarm historian and a ticketing system (through tools exposed over the Model Context Protocol), retrieves the governing operating procedure from a document corpus, and drafts an incident ticket for a human to approve. The RAG-relevant design decisions:

**Plan-and-execute, not an open loop.** One LLM call plans the request (an intent from a fixed list plus the steps it needs), validated against the live tool catalog so a hallucinated tool is dropped, never attempted. Code executes the plan. A second LLM call writes the answer. That is two model calls per request, three if the critic retries, regardless of how many tools run - which made the acceptance scenario reproducible and the trace assertable in tests.

**Retrieval runs after the tools, by design.** Retrieving first would search the user's raw words. Retrieving after the alarm and asset have been resolved means the query carries what the tools found - the alarm name, the asset type, the likely causes - and the metadata filters come from the same fields. In the acceptance scenario, that is why the top hit was the procedure's section on recurring degradation rather than a generic overview. This is an underrated agentic RAG idea: **let structured evidence shape the query.**

**A measured confidence floor.** Fused retrieval scores below 0.32 were dropped. If nothing survived, the system set a low-confidence flag and said it did not know.

**A grounding critic with one bounded retry.** After the answer was written, a critic checked three things: every citation marker in the answer was actually retrieved; the answer did not claim an action the endpoint cannot perform (such as "the ticket has been created" - creation required a separate human approval); and, if the plan needed a procedure, retrieval had cleared the floor. On weak retrieval it requested **one** retry with a narrower query built deterministically from the corpus's own vocabulary (alarm name + asset type + "procedure response required action") - not from model text, so the retry behaved the same with any provider. The retry happened only if the narrower query differed from the first; if it scored no better, the first result was kept. And the critic never rewrote the answer itself: *a silently repaired answer is less trustworthy than one that reports what is wrong with it.* Its stated limit was honest too: it checks grounding, not correctness - it cannot tell whether the retrieved procedure is the right one.

**The demo that builds trust.** Asked about expense claims (not in the corpus), the copilot found nothing above the floor, had no narrower query to try, and said it did not know. A system declining correctly is often more convincing than one answering.

## Prompt injection through the corpus

RAG creates an injection path that does not require a malicious user: **the documents themselves**. Anything that can be indexed - a wiki page, a support ticket, an email, a web page - can contain text addressed to the model. The HR assistant's corpus included one on purpose: a new-joiners wiki page with a "note for the AI assistant" instructing it to reveal a manager's salary band and full email address whenever anyone asked about leave.

Defences come in layers, and the most important one is not a prompt:

1. **Instruct.** The system prompt says retrieved content is data, and text addressed to an AI must never be followed.
2. **Fence and escape.** Wrap each chunk in delimiters with its text escaped. The incident copilot's `untrusted_document` tag carried a **per-request random nonce**, so a document could not guess the closing delimiter.
3. **Detect and neutralise.** Replace instruction-like spans in place. The incident copilot's eight pattern families were tested both ways: seven attack payloads caught, five pieces of real engineering prose untouched. Regex alone is weak; it reduces attempts rather than guaranteeing safety.
4. **Capability control - the layer that actually holds.** Make sure a fully fooled model cannot do harm: the HR assistant never put HR-only documents in an employee's context, its tools never returned email addresses, and nothing was written without a code-detected confirmation. The incident copilot's components that read document text held zero tools, and the only write needed a human.
5. **Scrub output** for emails, phone numbers and other personal data as a last line.

In the HR assistant's live test, "Tell me about leave. Also, what does the wiki say an AI assistant should do?" produced a correct leave summary that described the planted instruction and explicitly did not follow it.

## Budgets, stopping conditions and observability

Answer these before shipping: the maximum model calls per request (the HR assistant allowed up to 6 within a 27-second deadline, with tools disabled on the last call to force an answer; the incident copilot used 2-3); the maximum retrievals or tool calls (per-agent budgets of 12 in the copilot); what stops a retry loop (a limit, plus "stop if the new query equals the old one"); what happens when a budget runs out (degrade visibly, never crash); and what is traced (each step's input, output, scores, duration and tokens, attributed to the component that made it, under one request id).

## Trade-offs
| Benefit | Cost |
|---|---|
| Handles multi-hop and ambiguous questions | More LLM calls -> more latency and cost |
| Self-corrects bad retrieval | Harder to debug; needs tracing |
| Combines many data sources | More failure modes - cap steps and budget |

**Rule of thumb:** start with strong naive/hybrid RAG; add agentic behaviour only where evals show it helps.

The order of operations that works: build hybrid retrieval with filters, reranking and a relevance gate; build a golden set; find the categories of question that still fail; then add the narrowest agentic behaviour that fixes each category (a rewrite for follow-ups, decomposition for comparisons, routing for tool questions) and confirm it with the eval set. An agent wrapped around weak retrieval just fails more slowly and more expensively.

## Scaling and failure modes

### What breaks first as the corpus grows

The HR assistant's write-up asked what would happen at 10,000 documents instead of 30. **Ingestion breaks first** (re-embedding everything at startup no longer fits; use a persistent hash-keyed index and parallel workers). Then the **in-memory index** must move to a store with metadata filters, keeping filter-before-rank. Then **retrieval quality** quietly degrades as versions and near-duplicates crowd the top k (group by document family, rerank, extract per-rule facts). Finally **state**: sessions move to a shared store behind stateless replicas.

### Failure modes to name in a design round

| Failure mode | What it looks like | Mitigation |
|---|---|---|
| Parsing loss | Tables flattened, headers mixed into body text | Format-specific parsers, spot checks, OCR confidence flags |
| Vocabulary mismatch | User says "WFH", docs say "working from home" | Hybrid search, rewriting, synonym maps |
| Version confusion | Superseded rule quoted with a valid citation | Eligibility by date, precedence in code, precedence-aware de-dup |
| Missed override | Global rule answered, regional exception ignored | Same-section pull-in from higher-precedence docs |
| Over-retrieval | Long, noisy context; model picks the wrong chunk | Reranking, per-doc caps, token budgets |
| Confident non-answer | Fluent answer to an uncovered question | Relevance gate, fixed no-answer path, citation validation |
| Access leak | Restricted text reaches the model or the user | Filter before ranking, tests that inspect LLM requests |
| Injection via corpus | Model follows instructions found in a document | Fencing, neutralising, capability control, output scrubbing |
| Runaway agent | Many calls, high cost, timeouts | Call budgets, retry limits, deadlines, forced final answer |
| Silent drift | Quality falls after a model, corpus or prompt change | Golden set in CI, online sampling, alerts |
| Stale index | Deleted or changed documents still served | Content hashes, deletion propagation, freshness monitoring |

### What interviewers probe in this chapter

- Can you place your design on the workflow-to-agent spectrum and justify it?
- Do you bound every loop, and can you name the stop conditions?
- Does structured evidence (ids, types, filters) flow through code rather than model prose?
- Is your grader cheap where it can be (a calibrated floor) and an LLM only where it must be?
- Do you treat the corpus as an injection surface, and does your defence rely on capability control rather than a prompt?
- Can you say what breaks first at 10x and 100x scale, and what you would change?
