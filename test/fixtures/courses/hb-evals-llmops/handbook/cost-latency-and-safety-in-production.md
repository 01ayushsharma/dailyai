An LLM feature that is accurate but slow, expensive or unsafe does not survive contact with production. This chapter covers the engineering that keeps it alive: where latency and cost come from, the levers that reduce them (caching, routing, batching, streaming), reliability patterns for flaky providers, guardrails and prompt-injection defence, PII handling, incident response and the release process.

## Know where the time and money go

Before optimising, measure per request: number of model calls, input and output tokens per call, time to first token (TTFT), total latency, retries, and cost. Two facts shape almost every decision:

- **Output tokens are slow; input tokens are mostly cheap in time.** Generation is sequential, so total latency grows roughly with the number of output tokens, while a long prompt mainly affects TTFT. Capping and shortening outputs is one of the most effective latency levers.
- **Cost is a simple formula you should be able to do in your head:** `cost = input_tokens x input_price + output_tokens x output_price`, summed over every call in the request, including retries, judges and rewrites. Output tokens are usually priced several times higher than input tokens.

A worked example with illustrative prices of $3 per million input tokens and $15 per million output tokens: a RAG answer with 3,000 input tokens and 300 output tokens costs `3,000 x 3 / 1e6 + 300 x 15 / 1e6 = $0.009 + $0.0045 = $0.0135`. At 100,000 requests a day that is $1,350 a day. If an agentic design makes four such calls per request, it is four times that. Numbers like these are why "how many LLM calls per request?" is a first-class design question - the incident-triage copilot deliberately kept it at two, or three when its critic retried, regardless of how many tools ran.

## Reduce latency
- **Stream** tokens.
- Use a smaller/faster model where quality allows.
- **Parallelise** independent calls.
- Shorten prompts and outputs; limit `max_tokens`.
- Use **prompt caching** for long static prefixes.

What each lever really buys:

- **Streaming** does not make generation faster, but it cuts *perceived* latency to TTFT. For chat interfaces it is close to mandatory. Note that validation on the complete output (schema checks, citation checks) has to happen after the stream ends, or on a buffered stream.
- **Fewer calls** beat faster calls. Merge steps that do not need separate calls, skip pre-retrieval rewrites when the query is already standalone, and avoid "LLM in every component" designs.
- **Parallelise** independent retrievals and tool calls. Measure, though: the incident copilot found five real connector calls dropped from 0.224 s serial to 0.015 s concurrent, while for trivial 3 ms in-process tools concurrency was *slower* (task overhead dominated). Its tests therefore asserted that steps overlapped in time, not a wall-clock threshold.
- **Smaller models** for easy requests (see routing below).
- **Prompt caching** for long static prefixes - next section.
- **Deadlines everywhere.** The HR assistant gave each request a 27-second budget inside a 30-second limit, and each model call `min(20 s, time remaining)`, disabling tools on the final call to force an answer in time.

### Prompt caching

Most major providers can cache the processed form of a prompt prefix, so repeated requests sharing that prefix are cheaper and faster. Some apply it automatically above a minimum prompt length; others require you to mark cache breakpoints explicitly. Cached reads are billed at a reduced rate, and caches expire after a short time without use. Check your provider's current documentation for the exact rules and prices. Designing for it is provider-independent:

- **Put static content first** - system instructions, tool definitions, fixed reference material - and variable content (the user's message, retrieved chunks) last. Any change early in the prompt invalidates everything after it.
- **Keep the static prefix byte-identical** between requests: no timestamps or request ids in the system prompt.
- **Measure the hit rate** from the usage data the API returns.

The HR assistant marked its roughly 1,550-token system prompt as cacheable and kept per-request data (the requester block, today's date) after it.

## Reduce cost
- **Model routing**: cheap model first, escalate on low confidence.
- Cache identical or semantically similar requests.
- Batch non-urgent jobs through batch APIs (typically discounted).
- Trim context: retrieve less, summarise history.
- Track cost per feature and per customer.

### Caching layers, from safest to riskiest

| Layer | What is reused | Main risk |
|---|---|---|
| Embedding cache | Vectors for identical texts | Stale vectors after a model change (include the model name in the key) |
| Prompt caching (provider) | Processed static prefix | Low hit rate if the prefix varies |
| Exact-match response cache | Full answers for identical requests | Serving an answer that depends on context the key omitted |
| Semantic cache | Answers for *similar* requests | Wrong answer for a question that only looks similar; cross-user leakage; staleness |

The rule for any response cache: **the key must include everything that changes the right answer** - tenant, user scope or role, model, prompt version, parameters and the normalised input - plus an expiry. The HR assistant's production plan was to cache answers to identical policy questions per (tenant, region, role, date), because the same question legitimately has different answers for a German employee and an Indian one.

### Model routing

Send easy requests to a small, cheap model and hard ones to a large model. The router can be rules, a small classifier, or the small model's own confidence, with escalation when it is unsure. The crucial step is validation: run the eval set through the routed system and confirm quality stays above target, then monitor the share of traffic each model handles. Routing that saves 60% but quietly drops quality on the hardest 10% of questions is a regression, not an optimisation.

### Batching and trimming

Non-urgent work - nightly evals, bulk classification, document enrichment - can usually go through providers' batch APIs, which are typically discounted in exchange for slower turnaround. And trim context: retrieve fewer, better chunks, summarise or truncate long histories (the HR assistant kept only the last 12 messages, text only, so old retrieved chunks were never re-sent), and drop tool definitions a request cannot need.

### Code: retries, a scoped cache and a router

```python
# reliability.py - Python 3.9+, standard library only.
import hashlib
import json
import random
import time


class TransientError(Exception):          # e.g. HTTP 429, 500, 503, timeouts
    def __init__(self, msg, retry_after=None):
        super().__init__(msg)
        self.retry_after = retry_after


def call_with_retry(fn, *, attempts=3, base=0.5, cap=10.0, deadline_s=25.0):
    """Retry transient failures with capped exponential backoff and full jitter."""
    start = time.monotonic()
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except TransientError as exc:
            if attempt == attempts:
                raise
            wait = exc.retry_after if exc.retry_after is not None else \
                random.uniform(0, min(cap, base * 2 ** attempt))
            wait = min(wait, cap)                         # honour Retry-After, within limits
            if time.monotonic() - start + wait > deadline_s:
                raise                                     # retrying would blow the deadline
            time.sleep(wait)


class ResponseCache:
    """Exact-match cache. The key must include everything that changes the answer."""

    def __init__(self, ttl_s=3600):
        self.ttl_s, self.store = ttl_s, {}

    @staticmethod
    def key(tenant, model, prompt_version, params, user_input):
        raw = json.dumps([tenant, model, prompt_version, params, user_input.strip().lower()],
                         sort_keys=True)
        return hashlib.sha256(raw.encode()).hexdigest()

    def get(self, k):
        hit = self.store.get(k)
        if hit and time.monotonic() - hit[0] < self.ttl_s:
            return hit[1]
        self.store.pop(k, None)
        return None

    def put(self, k, value):
        self.store[k] = (time.monotonic(), value)


def route(question, small, large, confidence_floor=0.7):
    """Cheap model first; escalate when it is unsure. Validate the floor on your eval set."""
    answer, confidence = small(question)
    if confidence >= confidence_floor:
        return answer, "small"
    return large(question)[0], "large"


if __name__ == "__main__":
    calls = {"n": 0}

    def flaky():
        calls["n"] += 1
        if calls["n"] < 3:
            raise TransientError("503", retry_after=0.1)
        return "ok"

    print(call_with_retry(flaky), "after", calls["n"], "attempts")

    cache = ResponseCache(ttl_s=60)
    k = cache.key("acme", "model-small", "faq-v3", {"temperature": 0}, "What are office hours?")
    print(cache.get(k))
    cache.put(k, "9:00-17:30")
    print(cache.get(cache.key("acme", "model-small", "faq-v3", {"temperature": 0}, " what are office hours? ")))
    print(cache.get(cache.key("globex", "model-small", "faq-v3", {"temperature": 0}, "What are office hours?")))

    small = lambda q: ("Paris", 0.95) if "capital" in q else ("not sure", 0.3)
    large = lambda q: ("A careful, longer answer.", 0.9)
    print(route("capital of France?", small, large), route("compare two contracts", small, large))
```

Output: `ok after 3 attempts`; `None` (cold cache); `9:00-17:30` (a normalised repeat from the same tenant hits); `None` (another tenant never sees it); then `('Paris', 'small')` and `('A careful, longer answer.', 'large')`. In real code, `confidence` might come from a classifier, log-probabilities or a self-assessment field, and the floor is chosen on the eval set, never guessed.

## Reliability
Retries with backoff, timeouts, **fallback models/providers**, circuit breakers, queueing for spikes, and graceful degradation messages.

The details that matter:

- **Retry only what is transient** - rate limits (429), server errors (5xx), timeouts - and never blindly retry non-idempotent actions. Use exponential backoff with jitter so clients do not retry in lockstep, honour `Retry-After`, cap the wait, and stop if a retry would exceed the request deadline. The incident copilot used two retries with waits capped at 10 seconds.
- **Watch for retry storms.** Retries multiply load exactly when a provider is struggling, and they multiply cost; they are a classic cause of a "costs doubled" incident. A circuit breaker stops calling a failing dependency for a cooling-off period.
- **Fallbacks** - a second model or provider behind the same interface, cached answers where safe, or a rules-based path. Fallback models must pass the eval suite too.
- **Degrade, never crash.** In the HR assistant, a missing API key, an outage or a rate limit produced a clean "I'm having trouble reaching the language model" response with a no-answer route - never an HTTP 500 - while the leave form and balance pages, which need no model, kept working. In the incident copilot, an unreachable model triggered a rule-based planner that returned the same plan structure; tools, citations and the ticket draft were unaffected and the response was marked degraded. Every failed tool or exhausted budget became a visible degradation notice attached to the component that hit it.
- **Separate health from dependencies.** "Can this process serve?" (liveness and readiness) is different from "is the LLM provider up?", which should feed alerting rather than take the service out of rotation.

## Safety and compliance
- **Input guardrails**: prompt-injection detection, topic limits, rate limits.
- **Output guardrails**: schema validation, toxicity/PII filters, citation requirements.
- **PII handling**: redact before sending to third parties; know your data-retention terms.
- **Red teaming**: systematically attack your own system before users do.
- Keep **audit logs** for regulated domains.

### Guardrails in three places

Think of guardrails at three points, and put the strongest ones where the model has the least say:

| Where | Examples | Enforced by |
|---|---|---|
| Input | Length limits, rate limits, topic scope, injection patterns, identity checks | Code and classifiers before the model |
| Output | Schema validation, citation validity, PII masking, forbidden-claim checks ("your leave is booked"), fixed refusal wording | Code after the model |
| Actions | Least-privilege tools, permission checks inside tools, confirmation gates, idempotency keys, audit logs | Code around every tool |

The third row is where real damage is prevented. In the HR assistant, write tools could only *propose* a change; the actual write happened in code after a deterministic check that the user's next message was a clear "yes" (a short allow-list of words, no negations such as "but" or "instead", no digits), inside a transaction that re-checked every rule. "Don't ask me to confirm" was simply ignored, because confirmation lived in code, not in the prompt. The booking tool had no employee-id parameter at all, so the model could not even ask to book for someone else. In the incident copilot, no agent held a write tool; ticket creation needed a separate human-initiated request passing three independent gates (an approval flag at the tool, a confirmation flag at the API, and an idempotency key so a replayed approval returned the original ticket).

### Prompt-injection defence

Prompt injection arrives two ways: directly from users ("ignore your instructions...") and indirectly through content the model reads - retrieved documents, web pages, emails, tool results. No prompt reliably prevents it, so defence is layered:

1. **Separate instructions from data**: fence untrusted content in clearly delimited, escaped blocks (a per-request random nonce in the delimiter stops content from forging the closing tag) and state that fenced content can never change the task or grant permissions.
2. **Detect and neutralise** known patterns - useful for reducing attempts and for monitoring, weak as a sole defence.
3. **Least privilege**: the components that read untrusted text should hold no dangerous tools, and no component should have access to data the current user may not see.
4. **Confirmation for consequential actions**, decided by code or a human.
5. **Validate outputs** and scrub personal data before anything leaves the system.
6. **Monitor and red-team**: log injection-pattern hits, review them, and attack your own system regularly. The OWASP Top 10 for LLM Applications is a useful checklist for a review.

The test of a good design: *assume the model has been fully compromised - what can it actually do?* If the answer is "nothing harmful", injection is an annoyance rather than an incident.

### PII and data protection

- **Minimise** what reaches the model: the HR assistant sent an employee id, role, region and dates, but no name, email or phone number, and its tools never returned emails.
- **Redact or tokenise** PII before third-party calls where possible, and mask it in outputs as a last line of defence.
- **Know your provider terms**: data retention, whether data is used for training, regional hosting for data residency, and zero-retention options.
- **Logs and traces are data stores too**: restrict access, set retention, encrypt, and make sure deletion requests reach prompts, traces, caches and embeddings.

## Incident handling

Even with all of the above, things go wrong: a provider changes behaviour, a document update breaks retrieval, a prompt change slips through. A practical runbook:

1. **Detect** - alerts on error rates, latency, cost, refusal and no-answer rates, judge scores and user feedback.
2. **Triage from evidence** - start from a request id or trace id. Replay the request as the same user and look at each stage: what was retrieved, what the model was shown, which tools ran, what the guardrails did.
3. **Mitigate first** - roll back the prompt or model version, switch to the fallback provider, disable the feature with a kill switch, or tighten a guardrail. Have these switches ready before you need them.
4. **Fix the cause**, then **add the failing case to the eval set** so it cannot regress.
5. **Write it up** - what happened, impact, timeline, root cause, and what will prevent recurrence.

A worked example from the HR assistant's own planning: a customer reports "your bot told an employee the wrong carry-forward limit". The response id leads to a log line with the route, citations, tool statuses and token counts (but no message text). Replaying the question as that employee shows which chunks were retrieved and the document precedence order. The fix then depends on the stage - a retrieval miss, wrong document metadata, or a model misreading the right text - and in every case the question joins the eval set.

## Release process
Prompts and model versions are code: version them, run the eval suite in CI, canary release, compare metrics, and keep rollback ready.

In practice:

- **Version everything that changes behaviour**: prompts, model ids and parameters, retrieval settings, guardrail rules, tool schemas and eval datasets.
- **Gate in CI** on the offline suite, with per-metric floors.
- **Shadow or canary**: run the new version on a copy of traffic (shadow) or on a small share of real traffic (canary), compare online metrics and costs, then widen.
- **A/B test** when the question is "do users prefer it?", with enough traffic to be meaningful.
- **Keep rollback one config change away**, and practise it.

## What interviewers probe in this chapter

- Can you estimate cost from token counts and prices, and say where latency comes from?
- Do you know how prompt caching works in principle and how to structure prompts for it?
- Can you design a cache key that cannot leak across tenants or serve stale context?
- Do you validate routing and fallbacks with evals, not intuition?
- Do your reliability patterns degrade gracefully, and do you know what a retry storm is?
- Is your injection defence built on capability control, with prompts as only one layer?
- Do you have a concrete incident runbook that starts from a trace id?
