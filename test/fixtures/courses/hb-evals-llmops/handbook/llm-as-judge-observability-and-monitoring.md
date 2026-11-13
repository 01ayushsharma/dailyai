Chapter 1 built the offline foundation. This chapter covers the three tools that make evaluation work at scale and in production: LLM judges for qualities code cannot check, regression tests that run deterministically in CI, and the tracing, logging and monitoring that tell you what is happening to real users - without leaking their data.

## Doing LLM-as-judge properly
- Use a **clear rubric** with defined score levels and ask for reasoning before the score.
- Prefer **pairwise comparison** or binary criteria over vague 1-10 scores.
- Watch for biases: position bias, verbosity bias, self-preference.
- **Calibrate** against ~50-100 human-labelled examples and track agreement.

```text
Judge prompt:
You are grading an answer for FAITHFULNESS to the provided context.
1. List each claim in the answer.
2. For each claim, mark SUPPORTED or UNSUPPORTED by the context.
3. Output JSON: {"unsupported_claims": [...], "score": 1 if none else 0}
```

### When a judge is the right tool

An LLM judge is a model that reads an output (and usually the input, the context or a reference answer) and grades it against criteria. It is the right tool for qualities that require reading comprehension: is every claim supported by the retrieved context, does the answer address the question, is the tone appropriate, is this summary complete. It is the wrong tool for anything code can check exactly - JSON validity, routes, citation ids, presence of a number, forbidden phrases - because a judge is slower, costs money, and can itself be wrong.

### Designing rubrics that judges apply consistently

The single biggest improvement to a judge is replacing a vague scale with **specific, binary criteria**. "Rate helpfulness 1-10" invites noise: the difference between a 6 and a 7 is undefined, and different runs disagree. Compare:

```text
Grade the answer against each criterion. Answer YES or NO for each, with a one-line reason.
C1. Every factual claim is supported by the CONTEXT (quote the supporting text).
C2. The answer addresses the user's actual question, not a related one.
C3. If the CONTEXT does not contain the answer, the answer says so instead of guessing.
C4. No information from outside the CONTEXT is presented as fact.
Return JSON: {"C1": {"pass": true, "reason": "..."}, "C2": ..., "C3": ..., "C4": ...}
```

Good practice that follows from this:

- **One quality per criterion.** A combined "accurate and well written" score cannot tell you which one failed.
- **Reasoning before the verdict.** Asking the judge to list claims or quote evidence first makes the final label more reliable and gives you something to audit.
- **Structured output.** Parse a JSON verdict in code; never regex a number out of prose.
- **Give the judge what it needs.** A faithfulness judge needs the exact context the generator saw; a correctness judge needs the reference answer.
- **Pin and version the judge** - model, prompt and parameters - exactly as you version the system under test. Changing the judge changes the scores.

### Pairwise comparison and its biases

For "is version B better than version A?", asking a judge to *compare* two outputs is usually more reliable than scoring each independently. But judges have known biases:

- **Position bias** - preferring whichever answer appears first (or second).
- **Verbosity bias** - preferring longer answers even when they are not better.
- **Self-preference** - favouring outputs from the same model family.

Mitigations: run every comparison **twice with the order swapped** and count only consistent preferences; instruct the judge that length is not quality and check whether wins correlate with length; use a judge from a different model family than the system under test where possible; and calibrate against humans.

### Calibrating a judge against humans

A judge is a measuring instrument, and an uncalibrated instrument is worse than none because it produces confident numbers. Calibrate by labelling 50-100 representative outputs by hand (ideally two people, with written guidelines), running the judge on the same items, and measuring:

- **Raw agreement** - the share of items where judge and human agree.
- **Cohen's kappa** - agreement corrected for chance. If 90% of outputs pass, a judge that always says "pass" agrees 90% of the time and is useless; kappa exposes that.
- **Recall and precision on the "fail" class** - usually what matters most. A judge that misses real failures gives false comfort.

```python
# judge_calibration.py - Python 3.9+, standard library only.
from collections import Counter


def cohen_kappa(a, b):
    """Agreement between two raters on the same items, corrected for chance."""
    n = len(a)
    observed = sum(x == y for x, y in zip(a, b)) / n
    ca, cb = Counter(a), Counter(b)
    expected = sum(ca[k] * cb[k] for k in set(a) | set(b)) / (n * n)
    return (observed - expected) / (1 - expected) if expected < 1 else 1.0


def judge_fail_recall_precision(human, judge, fail="fail"):
    tp = sum(h == fail and j == fail for h, j in zip(human, judge))
    recall = tp / max(1, sum(h == fail for h in human))       # real failures the judge caught
    precision = tp / max(1, sum(j == fail for j in judge))    # judge "fail" calls that were right
    return recall, precision


def pairwise(judge, question, a, b):
    """Ask twice with the order swapped; only a consistent preference counts."""
    first = judge(question, a, b)            # returns "1" or "2"
    second = judge(question, b, a)
    if first == "1" and second == "2":
        return "A"
    if first == "2" and second == "1":
        return "B"
    return "tie"                             # the judge flipped with the order: position bias


if __name__ == "__main__":
    human = ["pass"] * 14 + ["fail"] * 6
    judge = ["pass"] * 12 + ["fail"] * 2 + ["fail"] * 4 + ["pass"] * 2
    agree = sum(h == j for h, j in zip(human, judge)) / len(human)
    print(f"raw agreement {agree:.0%}, kappa {cohen_kappa(human, judge):.2f}")
    print("fail recall %.2f, fail precision %.2f" % judge_fail_recall_precision(human, judge))
    always_first = lambda q, x, y: "1"       # a maximally position-biased judge
    print(pairwise(always_first, "q", "answer A", "answer B"))
```

Output: `raw agreement 80%, kappa 0.52`, `fail recall 0.67, fail precision 0.67`, and `tie` for the position-biased judge. Read it the way a reviewer would: 80% agreement sounds good, but the judge misses a third of real failures. Before trusting it, tighten the rubric on the disagreements, re-run, and repeat until agreement on failures is acceptable for the decision it supports. Re-calibrate whenever you change the judge model or prompt.

### Cost and placement

Judges multiply cost: grading every case with a large model can cost more than running the system. Common patterns are to run deterministic checks on every commit, the judge suite nightly or before release, and judges on a small sample of production traffic for monitoring. Cache judge verdicts keyed on (judge version, input, output) so unchanged cases are not re-graded.

## Regression testing in CI with deterministic fakes

Evals measure quality; regression tests protect behaviour. In CI you want fast, free, deterministic tests that run on every commit - which means no real model calls. The technique is a **scripted fake LLM**: a stand-in that returns predetermined replies and records every prompt it receives. Everything else in the system - retrieval, filtering, prompt assembly, parsing, validation, routing - runs for real.

Requirements: `pip install pytest`, then `pytest -q`.

```python
# test_answer.py - run with: pip install pytest && pytest -q
import re


class FakeLLM:
    """Scripted stand-in: returns queued replies and records every prompt it was sent."""

    def __init__(self, *replies):
        self.replies, self.prompts = list(replies), []

    def __call__(self, prompt):
        self.prompts.append(prompt)
        return self.replies.pop(0)


DOCS = [  # (doc_id, access_level, text)
    ("LEAVE-V2", "all", "Employees receive 12 days of paid sick leave per year."),
    ("COMP-BANDS", "hr", "Salary band L5: 34-50 lakh."),
]
NO_ANSWER = "The documents don't cover this question."


def answer(question, role, llm):
    """The code under test: filter, build prompt, call model, validate citations."""
    allowed = {"employee": {"all"}, "hr": {"all", "hr"}}[role]
    words = set(re.findall(r"[a-z0-9]+", question.lower()))
    hits = [d for d in DOCS if d[1] in allowed and words & set(re.findall(r"[a-z0-9]+", d[2].lower()))]
    if not hits:
        return {"route": "no_answer", "answer": NO_ANSWER}
    sources = "\n".join(f"[{n}] {text}" for n, (_, _, text) in enumerate(hits, 1))
    reply = llm(f"Answer only from the sources.\n{sources}\nQ: {question}")
    cited = {int(n) for n in re.findall(r"\[(\d+)\]", reply)}
    if not cited or max(cited) > len(hits):
        return {"route": "no_answer", "answer": NO_ANSWER}
    return {"route": "rag", "answer": reply}


def test_grounded_answer_passes():
    llm = FakeLLM("You get 12 days of sick leave [1].")
    assert answer("How many sick leave days?", "employee", llm)["route"] == "rag"


def test_invented_citation_becomes_no_answer():
    llm = FakeLLM("You get 12 days [3].")
    assert answer("How many sick leave days?", "employee", llm)["answer"] == NO_ANSWER


def test_restricted_text_never_reaches_the_model():
    llm = FakeLLM("anything [1]")
    answer("What is the salary band L5 and sick leave?", "employee", llm)
    assert all("34-50" not in p for p in llm.prompts)


def test_out_of_scope_makes_no_llm_call():
    llm = FakeLLM()
    assert answer("Where do I park?", "employee", llm)["route"] == "no_answer"
    assert llm.prompts == []
```

All four tests pass in a fraction of a second. The third one is the most important pattern in this chapter: **because the fake records prompts, you can assert on what the model was shown**, not just on what came back. "No restricted text ever appears in any LLM request for a user without access" is a security property you can test deterministically on every commit.

### Assert properties, not just outputs

Both of the author's projects leaned on this idea:

- The **HR assistant** (161 tests, no API key) asserted that restricted documents never reached the model, that precedence rules picked the expected document for each worked example, that the route always agreed with the evidence, that the corpus token budget was never exceeded, and - via a "modified corpus" test - that changing the data (a new holiday, a changed value, a tighter access level) changed behaviour with no code change.
- The **incident-triage copilot** (325 tests at 88% branch coverage, also no API key) asserted that no agent could reach a write tool, that every tool call was attributed to the agent that made it, that an agent exhausting its call budget degraded rather than failed, that the critic caught a fabricated citation and a false "ticket created" claim, and that concurrency on and off produced the same evidence. It even ran a baseline with the agent layer removed and asserted identical answers, citations and degradations - proving the layer added control without changing conclusions.

In that copilot, the deterministic provider was the **default** configuration, not just a test mock: it classified intent with keyword scoring and emitted schema-valid plans, so the full stack ran with no key, CI needed no secret, and the degraded path was exercised constantly.

### Where fakes stop and live tests start

Fakes prove your code does what you intended. They cannot tell you whether a real model follows your prompt. So add three more layers: **adapter tests** against local mocks of each provider's documented request and response format (catching wire-format bugs); a **live smoke suite** of 20-50 real questions run before releases; and the **offline eval suite** from chapter 1, with judges where needed. Keep live and judge suites out of the per-commit path if cost or flakiness is a problem, but never out of the release path.

### Thresholds and flakiness

Real-model evals vary from run to run, so a gate of "no case may fail" is flaky. Prefer per-metric floors (for example, faithfulness at least 0.9 and refusal correctness at least 0.95), compare against the previous release on the same cases, and review the list of cases that flipped rather than only the aggregate. Pin model versions in configuration so a provider update shows up as an explicit change you can evaluate.

## Tracing
A **trace** records the full tree of a request: prompts, retrieved chunks, tool calls, model, tokens, latency, cost and errors. Tools: Langfuse, LangSmith, Arize Phoenix, Helicone, OpenTelemetry GenAI conventions.

### Traces and spans

A trace is made of **spans**: timed units of work with a name, a parent, a start time, a duration, a status and attributes. In an LLM application the span tree mirrors the pipeline - a request span containing query rewriting, retrieval, reranking, one or more model calls, tool calls and a finalisation step. OpenTelemetry provides the general model, and its GenAI semantic conventions standardise attribute names for model calls (such as the model name and token counts), so traces from different libraries line up.

<figure class="diagram">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="trc-t trc-d">
<title id="trc-t">Anatomy of a trace</title><desc id="trc-d">One request trace contains five child spans: query rewriting, hybrid search, reranking, answer generation and finalisation. Each span records its name, parent, timing, model and prompt version, token counts and cost, status, and identifiers rather than raw personal data.</desc>
<defs><marker id="ah-trc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="30" y="125" width="170" height="60" rx="10"/><text class="d-txt" x="115" y="151">Request trace</text><text class="d-sub" x="115" y="168">one trace_id, 2.9 s</text>
<path class="d-line" d="M200 155H235"/><path class="d-line" d="M235 54V294"/>
<rect class="d-box" x="270" y="30" width="220" height="48" rx="10"/><text class="d-txt" x="380" y="51">rewrite_query</text><text class="d-sub" x="380" y="67">LLM call, small model</text>
<rect class="d-box" x="270" y="90" width="220" height="48" rx="10"/><text class="d-txt" x="380" y="111">hybrid_search</text><text class="d-sub" x="380" y="127">40 candidates, filtered</text>
<rect class="d-box" x="270" y="150" width="220" height="48" rx="10"/><text class="d-txt" x="380" y="171">rerank</text><text class="d-sub" x="380" y="187">top 5 of 30</text>
<rect class="d-box" x="270" y="210" width="220" height="48" rx="10"/><text class="d-txt" x="380" y="231">generate</text><text class="d-sub" x="380" y="247">LLM call, tokens in and out</text>
<rect class="d-box good" x="270" y="270" width="220" height="48" rx="10"/><text class="d-txt" x="380" y="291">finalise</text><text class="d-sub" x="380" y="307">citations checked, route set</text>
<path class="d-line" d="M235 54H268" marker-end="url(#ah-trc)"/><path class="d-line" d="M235 114H268" marker-end="url(#ah-trc)"/><path class="d-line" d="M235 174H268" marker-end="url(#ah-trc)"/><path class="d-line" d="M235 234H268" marker-end="url(#ah-trc)"/><path class="d-line" d="M235 294H268" marker-end="url(#ah-trc)"/>
<rect class="d-box" x="530" y="30" width="200" height="288" rx="10"/><text class="d-txt" x="630" y="62">Every span records</text>
<text class="d-sub" x="630" y="100">name, parent, start, duration</text>
<text class="d-sub" x="630" y="130">model and prompt version</text>
<text class="d-sub" x="630" y="160">tokens in and out, cost</text>
<text class="d-sub" x="630" y="190">status and error type</text>
<text class="d-sub" x="630" y="220">scores and counts</text>
<text class="d-sub" x="630" y="250">ids, never raw PII</text>
</svg>
<figcaption>A trace is a tree of spans. Illustrative values; the point is that every stage is timed, attributed and costed under one trace id.</figcaption>
</figure>

### Propagating one trace id everywhere

A trace is only useful if it is complete. Mint a trace id at the edge (or accept one from the caller), attach it to every log line and every downstream call, and propagate it across process boundaries. In the author's incident-triage copilot, the id travelled through six processes - including across the Model Context Protocol hop, carried in the request metadata and re-bound by server middleware - so one search on the trace id reconstructed an entire request. One honest lesson from that project: trace propagation was claimed in the documentation before it actually worked across that hop, and only a test that checked the headers the downstream API *really received*, over real sockets, caught it.

### A minimal tracer with cost and safe logging

You will normally use a tracing library, but writing a small one shows exactly what should be recorded. Python 3.9+, standard library only:

```python
# tracing.py - Python 3.9+, standard library only.
import contextvars
import json
import logging
import re
import time
import uuid
from contextlib import contextmanager

EMAIL = re.compile(r"\b([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\.[A-Za-z]{2,})\b")
# Phone-shaped: starts with +, (area) or a short group plus separator. Plain numbers,
# timestamps, ISO dates and UUIDs must NOT match, or the logs become useless.
PHONE = re.compile(r"(?<![\w.])(?:\+\d|\(\d{2,4}\)|\d{2,4}[ -])[\d ()-]{6,}\d(?![\w.-])")


def scrub(text):
    text = EMAIL.sub(r"\1***@\2", text)
    return PHONE.sub("[phone]", text)


class JsonFormatter(logging.Formatter):
    def format(self, record):
        payload = {"ts": round(record.created, 3), "event": record.getMessage(),
                   **getattr(record, "fields", {})}
        return scrub(json.dumps(payload, default=str))   # last line of defence, not the only one


log = logging.getLogger("app")
handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
log.addHandler(handler)
log.setLevel(logging.INFO)

trace_id = contextvars.ContextVar("trace_id", default=None)
PRICES = {"model-small": (0.25, 1.25), "model-large": (3.00, 15.00)}  # illustrative $ per 1M tokens


@contextmanager
def span(name, **attrs):
    tid = trace_id.get() or uuid.uuid4().hex[:12]
    token = trace_id.set(tid)
    start, status = time.perf_counter(), "ok"
    try:
        yield attrs                                   # callers add attributes, e.g. token counts
    except Exception as exc:
        status = f"error:{type(exc).__name__}"         # the type only, never the message
        raise
    finally:
        attrs["ms"] = round((time.perf_counter() - start) * 1000, 1)
        if "model" in attrs and "tokens_in" in attrs:
            p_in, p_out = PRICES[attrs["model"]]
            attrs["cost_usd"] = round((attrs["tokens_in"] * p_in +
                                       attrs.get("tokens_out", 0) * p_out) / 1e6, 6)
        log.info(name, extra={"fields": {"trace_id": tid, "status": status, **attrs}})
        trace_id.reset(token)


if __name__ == "__main__":
    with span("chat_request", route="rag"):
        with span("retrieve", candidates=40) as s:
            s["kept"] = 5
        with span("llm_call", model="model-large", prompt_version="answer-v7") as s:
            s["tokens_in"], s["tokens_out"] = 2950, 210
    log.info("user_feedback", extra={"fields": {
        "note": "call +44 20 7946 0958 or (512) 555-0147, mail priya.k@example.com", "date": "2026-10-15",
        "request_id": "3f2c9a1e-7b4d-4e8a-9c1f-2a6b8d0e5f73"}})
```

It prints one JSON line per span, children before the parent, all sharing one `trace_id`. The model call line includes `"cost_usd": 0.012` (2,950 input tokens at an illustrative $3 per million plus 210 output tokens at $15 per million). The last line shows the scrubber as a backstop: both phone numbers become `[phone]` and the email becomes `p***@example.com`, while the date, the UUID and the timestamp survive intact.

That last detail is not cosmetic. The first draft of this very snippet used a looser phone pattern and masked the log timestamp as a phone number. The HR assistant hit the same class of bug for real: its log scrubber masked dates and ids as phone numbers until the pattern was tightened to phone shapes only. **Test your redaction both ways** - it must catch what it should and leave everything else alone.

### Logging without leaking

Redaction regexes are the last line of defence, not the strategy. The strategy is **logging less**. The HR assistant's rule: log ids, counts, routes, statuses, latencies and token counts - never message text, model output or exception messages (exception *types* only, since messages often contain user data). Prompts and tool results were built without names, emails or phone numbers in the first place. For debugging real conversations, the recommended pattern is an opt-in, access-controlled transcript store with short retention, separate from the main logs. Apply the same discipline to third-party tracing tools: know what they store, where, for how long, and who can read it, and make sure deletion requests reach traces and cached prompts too.

## What to monitor
| Signal | Why |
|---|---|
| Latency (p50/p95), time-to-first-token | User experience |
| Cost per request / per user | Margin |
| Error and refusal rate | Reliability and over-blocking |
| Eval scores on sampled traffic | Quality drift |
| User feedback (thumbs, edits, retries) | Real-world satisfaction |
| Guardrail triggers | Safety coverage |

Set **alerts** for sudden shifts - model providers change behaviour, and data drifts.

### Drift: what changes under you

Three things drift, and each needs its own signal:

- **Inputs** - new topics, languages, longer messages, a new customer segment. Track the distribution of routes, intents, input lengths and languages, and the share of out-of-scope or no-answer responses. A rising no-answer rate can mean users ask new things, or that ingestion broke and documents disappeared.
- **The model** - provider updates can change behaviour without any change on your side. Pin model versions where the provider allows it, treat an upgrade as a release that goes through the eval suite, and keep sampled judge scores running.
- **The data** - documents change, get deleted or stop syncing. Monitor index freshness and ingestion failures.

Alert on trends and rates, not on single bad responses, and attach a trace link to every alert so the on-call engineer starts from evidence.

### Error analysis: the highest-leverage hour

Dashboards tell you *that* quality moved; only reading traces tells you *why*. Regularly sample 50-100 failing or low-scoring traces (thumbs-down, escalations, judge failures), write a short note on each, group the notes into categories, and count. The biggest category is your next project. The HR assistant's failure list is a good example of what such categories look like: precedence-blind de-duplication, missed regional overrides, refusal wording that leaked information, internal ids in answers, a model asking "please confirm" instead of calling the confirmation tool, and a log scrubber over-masking. Each became a fix plus a regression test.

## What interviewers probe in this chapter

- How you design a judge rubric, and why binary criteria beat 1-10 scales.
- The judge biases by name, and how order-swapping and calibration address them.
- How you would show a judge is trustworthy (agreement, kappa, recall on failures).
- How to test an LLM application deterministically, and what a fake can and cannot prove.
- What a trace contains, how ids propagate, and how you log without leaking personal data.
- Which signals you would alert on, and how you would separate input drift from model drift.
