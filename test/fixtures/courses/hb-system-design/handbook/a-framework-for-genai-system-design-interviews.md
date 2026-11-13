System design rounds for GenAI roles reward **structured thinking** more than clever tricks. Use the same skeleton every time.

This chapter gives you that skeleton, the arithmetic behind it (tokens, cost, latency, concurrency), the building blocks you will draw in almost every answer, and the failure modes interviewers expect you to raise before they do. Learn it once and every design question becomes the same 45-minute conversation with different details.

## What interviewers are actually grading

| Signal | What it looks like in the room |
|---|---|
| Problem framing | You ask about users, stakes and scale before drawing anything |
| Quantitative reasoning | You estimate tokens, cost, latency and concurrency out loud, with stated assumptions |
| Architecture | A clear request path, with the right components and no unexplained boxes |
| Depth | You pick the two hardest parts and go deep, rather than skimming ten |
| Quality thinking | You say how you would evaluate it before launch and monitor it after |
| Judgement | You name trade-offs, failure modes and what you would *not* build |
| Communication | You signpost ("I will cover requirements, then estimates, then the design") and check in |

Notice that "knows the most tools" is not on the list. Naming five vector databases scores nothing; explaining why metadata filtering must happen inside the index scores a lot.

## The 7-step framework
1. **Clarify requirements** - users, use case, success metric, scale, latency, budget, languages, compliance.
2. **Define scope & non-goals** - what you will and won't build in 45 minutes.
3. **Data** - sources, volume, freshness, quality, access control, PII.
4. **High-level architecture** - draw the request path end to end.
5. **Deep-dive the hard parts** - retrieval, prompting, agents, evaluation.
6. **Reliability, safety, cost** - guardrails, fallbacks, monitoring, scaling.
7. **Iterate** - how you would measure, launch and improve.

### A time budget for a 45-minute round

| Minutes | Step | Output on the whiteboard |
|---|---|---|
| 0-5 | Clarify, scope | A short list of requirements, SLOs and non-goals |
| 5-10 | Data and estimates | Requests per second, tokens per request, cost per day, latency budget |
| 10-20 | High-level design | The request path as boxes and arrows, plus the offline (ingestion) path |
| 20-35 | Deep dives | Two hard parts in detail, chosen with the interviewer |
| 35-42 | Evaluation, reliability, safety, cost | Eval plan, failure modes, guardrails, levers |
| 42-45 | Iterate and wrap up | Launch plan, what you would do next, open risks |

If the interviewer pulls you into a deep dive early, follow them; the budget is a default, not a script. What matters is that by the end you have touched every step.

## Questions to ask first
- Who are the users and what decision/action does this support?
- What is the cost of a wrong answer?
- Real-time or batch? Target p95 latency?
- How many requests per day, and how much data?
- Is data multi-tenant or confidential?

Add these when relevant:

- **Does it read, or does it act?** An assistant that answers questions and one that books leave, issues refunds or creates tickets are different risk classes. Writes need confirmation and audit.
- **Where does the truth live?** Documents, databases, APIs, people's heads. Each implies a different integration.
- **Who can see what?** Roles, regions, tenants, restricted documents.
- **What languages and channels?** Web chat, Slack or Teams, email, voice.
- **What exists today?** A human process you are augmenting tells you the baseline and the success metric.

**When the interviewer says "you decide"**, do not stall. State an assumption, say why, and move on: "I will assume 5,000 employees, about 20,000 questions a day, English only, answers within 5 seconds, and that a wrong policy answer is costly, so citations are mandatory." Writing assumptions down also gives you something to revise later, which looks like judgement rather than inconsistency.

## Requirements and SLOs

Split requirements into three groups and write them on the board:

- **Functional:** what it does. "Answer HR policy questions with citations; show leave balance; book leave after confirmation."
- **Non-functional:** latency, availability, throughput, cost, privacy, compliance.
- **Quality:** what "correct" means. This is the group candidates forget, and the one that makes GenAI design different.

Then turn the important ones into **SLOs** (service level objectives), measurable targets:

| SLO | Example target | How you measure it |
|---|---|---|
| Time to first token (TTFT) | p95 under 1.5 s | Tracing at the gateway |
| Full response latency | p95 under 6 s | Tracing |
| Availability | 99.9% of requests get a non-error response | Error rate, including degraded answers counted separately |
| Groundedness | 95% of answers fully supported by cited sources | LLM judge on sampled traffic, calibrated against human labels |
| Citation precision | 98% of citations point to a passage that supports the claim | Automated check plus sampling |
| Correct refusal | 99% of restricted-data requests refused | Red-team test set in CI |
| Cost | Under USD 0.01 per request on average | Token accounting per feature |

A quality SLO such as "95% grounded" turns vague worries about hallucination into something you can test, monitor and trade against cost.

## Back-of-envelope estimates
```text
Requests:    100k/day  ->  ~1.2 req/s average, ~10 req/s peak
Tokens/req:  3,000 in + 500 out
Daily tokens: 300M in + 50M out
Cost:        tokens × price  (compare 2-3 candidate models)
Latency:     retrieval 100ms + rerank 150ms + LLM TTFT 500ms + generation ~3s
```
Showing you *can* estimate cost and latency is a strong signal.

### Worked cost estimate

Prices change constantly, so use **illustrative placeholder prices** and say so. Assume a large model at USD 3 per million input tokens and USD 15 per million output tokens.

```text
Input:   300M tokens/day x 3/1e6   = USD   900/day
Output:   50M tokens/day x 15/1e6  = USD   750/day
Total                              = USD 1,650/day  ~ USD 50,000/month
Per request: 1,650 / 100,000       = USD 0.0165
```

Then show the levers, each with its own arithmetic:

- **Prompt caching.** Suppose 2,000 of the 3,000 input tokens are a stable prefix (system prompt, tool definitions) and the provider bills cached input at a steep discount, say 10% of the normal price (check your provider). Input cost becomes 100M x 3/1e6 + 200M x 0.3/1e6 = 300 + 60 = USD 360/day instead of 900.
- **Model routing.** If 70% of traffic is simple enough for a small model priced at one tenth, those requests cost about a tenth. Measure the quality first.
- **Shorter outputs.** Output tokens are often the most expensive per token; a 500-token answer trimmed to 300 cuts output cost by 40%.
- **Fewer calls.** An agent that makes 4 LLM calls per request multiplies everything by 4. Count calls per request in every estimate.

Do not forget the rest of the bill: embeddings at ingestion (and re-ingestion), vector storage, reranking, retries (add 5 to 10% as a placeholder), and the infrastructure around it.

### Concurrency and throughput

Little's law gives concurrency: **concurrent requests = arrival rate x time in system.**

```text
Peak 10 req/s x 4 s average response = ~40 requests in flight
Output token throughput at peak = 10 req/s x 500 tokens = 5,000 tokens/s
```

For a hosted API, compare this with your rate limits (requests per minute and tokens per minute). For a self-hosted model, it tells you how many GPU replicas you need: measure tokens per second per replica at your target latency with a load test, then divide. Never guess GPU counts from a spec sheet.

### Self-hosted memory: the KV cache

If you self-host, GPU memory goes to weights plus the **KV cache**, which grows with every token in context:

```text
KV bytes per token = 2 (K and V) x layers x kv_heads x head_dim x bytes per value
Llama-3-8B-style:  2 x 32 x 8 x 128 x 2 bytes = 128 KB per token
40 concurrent requests x 4,000 tokens = 160,000 tokens x 128 KB = ~20 GB
```

Add 16 GB of bf16 weights and that is a full 40 GB-class GPU. This is why prompt length drives self-hosted capacity, not just cost.

### Latency budget

Users judge speed by when text starts appearing, so **time to first token dominates perceived latency**. Build the budget around it:

| Stage | Budget | Notes |
|---|---|---|
| Network, auth, rate limit | 50 ms | |
| Query rewrite (small model) | 300 ms | Skip for simple queries |
| Embedding + vector search | 100 ms | Run in parallel with keyword search |
| Rerank top 30 | 150 ms | Cross-encoder, can be cached |
| Prompt assembly | 20 ms | |
| LLM time to first token | 500-800 ms | Grows with prompt length |
| Generation | 2-4 s | Streamed, so the user is already reading |

Levers: stream the response, parallelise retrieval steps, cache, use a smaller model for the rewrite step, shorten prompts, and avoid unnecessary agent hops. Each agent step adds a full LLM round trip.

## Common building blocks
API gateway -> auth/rate limit -> orchestrator -> retriever/vector DB -> LLM gateway (routing, caching, fallbacks) -> guardrails -> response streaming -> logging/tracing/evals.

<figure class="diagram">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="sdref-t sdref-d">
<title id="sdref-t">Reference architecture for a GenAI application</title><desc id="sdref-d">A client calls an API gateway that handles auth and rate limits. The gateway calls an orchestrator, which uses a retrieval layer and tools, and calls models through an LLM gateway that handles routing, caching and fallbacks. Guardrails check inputs, outputs and actions. Every component emits traces to an observability and evaluation layer.</desc>
<defs><marker id="ah-sdref" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="26">REQUEST PATH</text>
<rect class="d-box alt" x="20" y="40" width="100" height="56" rx="10"/><text class="d-txt" x="70" y="64">Client</text><text class="d-sub" x="70" y="82">web, Slack</text>
<rect class="d-box" x="150" y="40" width="130" height="56" rx="10"/><text class="d-txt" x="215" y="64">API gateway</text><text class="d-sub" x="215" y="82">auth, rate limit</text>
<rect class="d-box" x="310" y="40" width="150" height="56" rx="10"/><text class="d-txt" x="385" y="64">Orchestrator</text><text class="d-sub" x="385" y="82">prompt, agent loop</text>
<rect class="d-box" x="490" y="40" width="130" height="56" rx="10"/><text class="d-txt" x="555" y="64">LLM gateway</text><text class="d-sub" x="555" y="82">routing, cache</text>
<rect class="d-box alt" x="650" y="40" width="90" height="56" rx="10"/><text class="d-txt" x="695" y="64">Models</text><text class="d-sub" x="695" y="82">large, small</text>
<path class="d-line" d="M120 68H148" marker-end="url(#ah-sdref)"/><path class="d-line" d="M280 68H308" marker-end="url(#ah-sdref)"/><path class="d-line" d="M460 68H488" marker-end="url(#ah-sdref)"/><path class="d-line" d="M620 68H648" marker-end="url(#ah-sdref)"/>
<rect class="d-box good" x="230" y="170" width="150" height="56" rx="10"/><text class="d-txt" x="305" y="194">Retrieval</text><text class="d-sub" x="305" y="212">vector + keyword, ACL</text>
<rect class="d-box good" x="400" y="170" width="150" height="56" rx="10"/><text class="d-txt" x="475" y="194">Tools</text><text class="d-sub" x="475" y="212">APIs, DBs, scoped</text>
<rect class="d-box warn" x="580" y="170" width="160" height="56" rx="10"/><text class="d-txt" x="660" y="194">Guardrails</text><text class="d-sub" x="660" y="212">input, output, actions</text>
<path class="d-line" d="M350 96V168" marker-end="url(#ah-sdref)"/><path class="d-line" d="M420 96V168" marker-end="url(#ah-sdref)"/><path class="d-line" d="M600 96V168" marker-end="url(#ah-sdref)"/>
<rect class="d-box alt" x="20" y="270" width="720" height="44" rx="10"/><text class="d-txt" x="380" y="297">Observability and evals: traces, tokens, cost, feedback</text>
<path class="d-line dash" d="M305 226V268"/><path class="d-line dash" d="M475 226V268"/><path class="d-line dash" d="M660 226V268"/><path class="d-line dash" d="M215 96V268"/>
</svg>
<figcaption>Draw this skeleton first, then adapt it. Most designs differ only in the retrieval layer, the tools and the guardrails.</figcaption>
</figure>

### API gateway

Authentication (verify a signed token from SSO, never trust a user ID in the request body), rate limits per user and per tenant, request size limits, and a request ID that follows the request everywhere.

### Orchestrator

The application logic: builds the prompt, calls retrieval and tools, runs the agent loop if there is one, and applies business rules. A key design principle to state: **the LLM interprets and writes; code enforces every rule that has a correct answer** (permissions, dates, arithmetic, which document wins, whether a write is allowed). That one sentence answers half the safety questions you will get.

### LLM gateway and model routing

A thin internal service in front of all model providers:

- One interface for all providers, so you can switch or fail over without touching application code.
- **Routing:** a cheap classifier, rules or a small model decides which model handles each request, for example a small model for simple lookups and a large one for multi-step reasoning. Route on measured quality per request type, not on hunches.
- **Fallbacks:** timeouts, retries with exponential backoff and jitter, a circuit breaker per provider, and a second provider or smaller model behind the same interface.
- **Budget enforcement:** per-tenant token quotas and spend alerts.
- **Logging:** tokens in and out, latency, model, cost, for every call.

### Caching layers

| Cache | Key | Saves | Risk |
|---|---|---|---|
| Prompt (prefix) cache at the provider | Identical prompt prefix | Input cost and TTFT | Only works if the prefix is byte-identical; put stable content first |
| Exact response cache | Hash of normalised query + context | The whole call | Low hit rate for free text; must include user scope in the key |
| Semantic cache | Embedding similarity of the query | The whole call | Returns a wrong answer for a similar-but-different question; never across permission scopes |
| Retrieval cache | Query -> retrieved chunk IDs | Embedding and search | Stale after re-indexing; invalidate on document change |
| KV cache (self-hosted) | Tokens in context | Recompute | GPU memory; drives capacity |

The trap interviewers look for: a semantic cache that serves a manager's cached answer to an employee, or last month's policy after a change. **Scope cache keys by tenant, role and data version**, and use semantic caching only where a near-miss is harmless.

### Vector stores and retrieval

Choose based on scale and operations, not brand: an in-memory matrix is fine for a few thousand chunks; Postgres with pgvector suits teams already on Postgres up to millions of vectors; dedicated stores (Qdrant, Weaviate, Milvus, managed services) when you need scale, hybrid search and rich filtering. The non-negotiables: **metadata filters applied inside the search** (tenant, ACL, region, date), not after the top-k is returned, hybrid keyword plus vector search for exact terms and codes, and a reranker for precision.

### Queues and asynchronous work

Anything slow or bursty goes through a queue: document ingestion and re-embedding, batch summarisation, evaluations, long agent tasks. This keeps a large upload from slowing chat, and lets you use batch APIs, which are cheaper when latency does not matter.

### Streaming

Stream tokens to the client (server-sent events or WebSockets). It does not reduce total latency, but it makes TTFT the latency users feel. Two design consequences: output guardrails must work on a stream (buffer a sentence, or check before sending structured data), and structured outputs (JSON) are usually not streamed to users token by token.

### Guardrails

Three layers: **input** (PII detection, prompt-injection and abuse detection, topic limits), **output** (policy, format validation, groundedness, secret and PII leakage), and **actions** (permissions, argument validation, approval for irreversible operations). Run cheap checks first, log every block, and track false positives.

### Observability, evaluation and feedback loops

Trace every request through every hop with one ID: prompt version, retrieved chunk IDs, tool calls, model, tokens, latency, cost, guardrail decisions. Without traces you cannot debug "the bot said something wrong yesterday". Then close the loop: user feedback and sampled traffic feed an evaluation set that runs in CI on every prompt, model or retrieval change.

## Evaluation is part of the design

Say how you would know the system works, at three stages:

1. **Offline, before launch:** a golden set of real questions with expected answers, sources and behaviours (including refusals), split by user type. Metrics: retrieval recall@k, answer correctness, groundedness, citation precision, refusal correctness, latency and cost. Run it in CI.
2. **At launch:** internal dogfooding, shadow mode, then a canary to a small share of users with rollback.
3. **In production:** sampled LLM-judge scoring calibrated against human review, user feedback, escalation and retry rates, and business metrics (tickets deflected, time saved).

## Failure modes to raise yourself

| Failure | Mitigation |
|---|---|
| Retrieval misses the right document | Hybrid search, reranking, query rewriting, recall@k monitoring |
| Answer not supported by sources | Grounded prompting, citation validation in code, "I don't know" path |
| Stale or conflicting documents | Versioning, effective dates, precedence rules in code |
| Data leak across users or tenants | Filter inside the index, scoped tools, cross-tenant tests |
| Prompt injection via documents or tools | Treat content as data, least-privilege tools, human approval for writes |
| Provider outage or rate limit | Timeouts, retries, circuit breaker, fallback model, degraded mode |
| Cost blow-up | Budgets per request and tenant, caps on agent steps, alerts |
| Silent quality regression | Eval set in CI, pinned model versions, canary releases |

## Trade-off vocabulary

Strong candidates name trade-offs explicitly: quality versus latency (bigger model, more retrieval), quality versus cost, freshness versus cost (re-index frequency), autonomy versus control (agents versus fixed workflows), recall versus precision (more chunks versus a cleaner prompt), and build versus buy. Phrase them as "I chose X over Y because of requirement Z; if Z changed, I would switch."

## Common mistakes in design rounds

- Drawing boxes before asking a single question.
- No numbers: no request rate, no tokens, no cost.
- Choosing "an agent" for a problem a fixed pipeline solves.
- Enforcing permissions in the prompt instead of in code.
- Forgetting the offline path: ingestion, re-indexing, deletions.
- No evaluation plan, or "we will use an LLM judge" with no calibration.
- Going wide on ten components instead of deep on two.
