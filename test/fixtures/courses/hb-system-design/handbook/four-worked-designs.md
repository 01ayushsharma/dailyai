The four classic questions come first, each worked through the framework from the previous chapter. Then come two more designs built from the author's own projects, an enterprise policy assistant and an incident-triage copilot, which show what a design looks like when it has been built and tested rather than only drawn. Read the summary bullets of each design first; they are what you must say. The detail underneath is what you say when the interviewer digs.

## 1. Enterprise document Q&A (RAG)
- **Ingest**: connectors -> parse -> chunk -> embed -> vector DB with ACL metadata; incremental updates.
- **Query**: rewrite -> hybrid retrieval with **ACL filters** -> rerank -> grounded answer with citations.
- **Hard parts**: permissions, freshness, tables/PDF parsing, evaluating answer quality.
- **Scale/cost**: cache frequent queries, small model for rewrite, larger one for answer.

### Clarify and estimate

Assume 10,000 internal documents (PDFs, Word, Confluence pages), 5,000 employees, 20,000 questions a day, answers in under 5 seconds with citations, and per-team document permissions.

```text
Corpus:  10,000 docs x ~20 pages x ~500 tokens  = ~100M tokens
Chunks:  100M / ~400 tokens per chunk           = ~250,000 chunks
Vectors: 250,000 x 1,024 dims x 4 bytes         = ~1 GB  (fits any vector store)
Queries: 20,000/day                             = ~0.25 req/s average, ~3 req/s peak
Tokens:  ~4,000 in (5 chunks + instructions) + 400 out per question
```

The corpus is small for a vector database; the hard parts are parsing, permissions and quality, not scale.

### Ingestion path

1. **Connectors** pull documents and their permissions from the source (SharePoint, Confluence, a file store). Permissions must be captured at ingestion and refreshed, since a document's audience can change without its text changing.
2. **Parsing** is where quality is won or lost: headings, tables and scanned pages. Keep tables whole with their header row, so a value never loses its column name. Use OCR for scanned pages and flag low-confidence pages for review.
3. **Chunking** by document structure (sections), with a token cap and the title and heading path prepended to the indexed text. Section-aligned chunks give precise citations.
4. **Embedding and indexing** with metadata: document ID, version, effective date, ACL groups, source URL.
5. **Incremental updates** keyed by a content hash: re-embed only changed documents, and handle **deletions**, which teams often forget. A deleted document that still answers questions is a compliance incident.

### Query path

1. Resolve the user's identity and groups from the SSO token.
2. Optionally rewrite the query with a small model (resolve "it" from conversation history, expand acronyms).
3. **Hybrid retrieval** (keyword plus vector) with the **ACL filter inside the search**, so documents the user cannot see are never candidates.
4. **Rerank** the top 30 to 50 with a cross-encoder; keep the top 5 to 8 within a token budget.
5. **Generate** with instructions to answer only from the provided sources, cite them, and say "I don't know" when they do not cover the question.
6. **Validate citations in code**: every cited source must be one that was retrieved for this user. Drop or flag anything else.

### Deep dive: permissions

Filter before ranking, inside the index. Post-filtering (retrieve the top 10, then drop the ones the user cannot see) is both a leak risk and a quality bug: if eight of the ten are forbidden, the user gets an answer from two weak chunks. Never rely on the prompt to hide content; if restricted text is in the context window, assume it can come out.

### Deep dive: evaluation

Build a golden set of a few hundred real questions per department with expected answers and source documents, including questions that should be refused or answered "not covered". Track retrieval recall@k (was the right chunk retrieved?), groundedness, citation precision and answer correctness. Separate retrieval failures from generation failures: they have different fixes.

### Failure modes and trade-offs

Stale answers after a policy update (re-index on change; show document dates), conflicting versions (prefer the newest effective version; see design 5), poor table parsing, and vague questions (ask a clarifying question rather than guess). The main trade-off is chunk count versus prompt quality: more chunks raise recall but add noise, cost and latency.

## 2. Customer support copilot / agent
- Intent classification -> routes to FAQ-RAG, order-lookup tool, or human.
- Tools: order status, refund (needs approval), ticket creation.
- **Guardrails**: PII redaction, policy checks, confidence threshold -> escalate.
- **Metrics**: resolution rate, escalation rate, CSAT, cost per ticket.

### Clarify and estimate

Assume 100,000 conversations a day, an average of 6 turns, and that refunds above a threshold need human approval.

```text
Turns:   100,000 x 6              = 600,000 LLM-backed turns/day (~7/s avg, ~30/s peak)
Tokens:  ~2,500 in + 200 out per turn (history + retrieved help articles)
Daily:   1.5B input tokens + 120M output tokens
```

At this volume, prompt caching of the stable system prompt and tool definitions, trimming conversation history (summarise older turns) and routing simple FAQ turns to a small model are all worth real money. Do the cost arithmetic with placeholder prices to show which lever matters most.

### Design

- **Channel adapters** (web chat, email, messaging) feed one conversation API.
- **Orchestrator** with a lightweight intent router: FAQ (RAG over help centre and policies), account actions (tools), or complaint/escalation (human).
- **Tools** with strict schemas, scoped to the authenticated customer: `get_order(order_id)` checks the order belongs to the caller in code; `create_refund` returns a *proposal* below the threshold and requires an agent's approval above it.
- **Human handoff** with a generated summary, so the customer never repeats themselves. Handoff triggers: low confidence, repeated failure, explicit request, angry sentiment, policy-sensitive topics.
- **Guardrails:** redact card numbers and other PII before logging; block promises the policy does not allow ("I'll refund you twice"); validate tool arguments.

### Deep dive: when is the bot unsure?

Model confidence is not well calibrated by default. Combine signals: retrieval score below a measured threshold, the model choosing a "need more info" or "escalate" route, tool errors, and repeated user rephrasing. Calibrate thresholds on labelled conversations so that the escalation rate and the wrong-answer rate are both acceptable.

### Metrics

Resolution rate without human help, escalation rate, re-contact rate within 7 days (the honest measure of resolution), CSAT, average handle time for escalated cases, and cost per resolved conversation. Watch for a bot that "resolves" by frustrating users into leaving.

## 3. Text-to-SQL analytics assistant
- Schema/metric catalog retrieval -> SQL generation -> **read-only validation** (parse, allow-list tables, limit rows) -> execute -> summarise + chart.
- Self-correct on SQL errors (max 2 retries).
- **Hard parts**: ambiguous questions, business definitions, security, wrong-but-plausible answers - show the SQL to the user.

### Design details

- **Semantic layer first.** Most wrong answers come from business definitions, not syntax: "active customer", "revenue" (gross or net? with refunds?). Retrieve curated metric definitions and example queries alongside table schemas, and prefer generating queries against a semantic layer or approved views rather than raw tables.
- **Schema retrieval.** A warehouse with 2,000 tables does not fit in a prompt. Index table and column descriptions and retrieve the relevant 5 to 15 tables per question.
- **Validation in code:** parse the SQL with a real parser, reject anything that is not a single SELECT, allow-list schemas and tables, apply the user's row-level security, add a LIMIT, and set a statement timeout. Execute with a **read-only database role**, so even a validation bug cannot write.
- **Self-correction:** on an execution error, return the error message to the model for at most two retries. On an empty result, say so rather than inventing an explanation.
- **Show the SQL** and the assumptions ("I interpreted 'last quarter' as Q3 calendar year"). A wrong-but-plausible number is the worst failure; transparency lets analysts catch it.

### Evaluation

Execution accuracy on a golden set: run both the generated and the reference SQL and compare result sets, not SQL strings, since many queries are equivalent. Include ambiguous questions where the right behaviour is a clarifying question.

## 4. Code review / coding assistant
- Context building: repo index, diff, related files via embeddings + static analysis.
- Pipeline: summarise change -> find issues -> verify with tests/linters -> comment.
- **Hard parts**: large repos, false-positive noise, latency, trust and feedback loops.

### Design details

- **Context:** the diff, the full changed files, callers and callees from static analysis (symbol graph), related tests, and repository conventions. Embedding search finds similar code; static analysis finds *connected* code, which matters more for review.
- **Pipeline:** summarise the intent of the change; generate candidate issues by category (correctness, security, performance, style); **verify** each with deterministic tools where possible (run the tests, linters, type checkers, try to construct a failing input); then post only comments above a confidence bar.
- **Noise is the product risk.** Developers stop reading a reviewer that posts ten low-value comments. Rank by severity and confidence, cap the number of comments, deduplicate, and never repeat a comment the author dismissed.
- **Latency:** reviews can run asynchronously on pull-request events through a queue; interactive coding assistance needs streaming and a smaller, faster model for completions.
- **Metrics:** comment acceptance rate (resolved with a code change), dismissal rate, bugs caught before merge, and time to review.

## 5. Enterprise policy assistant (from a real project)

This design comes from a production-style HR assistant project, the author's own work. The question you might be asked: *"Design an assistant that answers employee policy questions and can book leave."* What makes it a strong interview design is that it has a crisp core problem: **documents disagree, and the right one depends on who is asking and when.**

### Clarify

- **Users:** employees, managers and HR staff across several regions.
- **Data:** about 30 HR documents in four formats (PDF, Word, HTML, Markdown), including a scanned memo with no text layer, three versions of the leave policy with different effective dates, regional addenda, an out-of-date FAQ, restricted salary and manager documents, and a wiki page with a planted prompt-injection instruction. Leave balances and requests live in a database.
- **Actions:** check balances; apply for and cancel leave.
- **Cost of a wrong answer:** high. Quoting the old FAQ, giving a German employee the global rule, or leaking a salary band are all real harms.

### Requirements

- Answer with citations to the exact document and section, choosing the document that applies to the requester's role, region and date.
- Handle past-date questions ("What was sick leave in 2025?") using the policy in effect then.
- Never expose restricted documents, not even by hinting that they exist.
- Never write without explicit confirmation; never book for someone else.
- Refuse out-of-scope questions, identity spoofing and injected instructions.

### The core design principle

**The LLM interprets and writes; code enforces every rule that has a correct answer.** Identity, document access, precedence, the token budget, permissions, working-day arithmetic, write confirmation and personal-data masking are all deterministic code. The model's job is narrowed to understanding the question, choosing tools, judging which retrieved statements describe the same rule, and writing the answer.

<figure class="diagram">
<svg viewBox="0 0 760 365" role="img" aria-labelledby="sdhr-t sdhr-d">
<title id="sdhr-t">Policy assistant request path</title><desc id="sdhr-d">A request with identity goes through an eligibility filter on role, region and date, then hybrid ranking, then precedence-aware packing into a token budget, then the LLM agent. The agent's answer goes through a finaliser that validates citations and scrubs personal data before the response. Writes go a separate way: the agent can only create a proposal, the user's yes is detected by code, and the write happens in an atomic transaction.</desc>
<defs><marker id="ah-sdhr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="20" y="40" width="120" height="56" rx="10"/><text class="d-txt" x="80" y="64">Request</text><text class="d-sub" x="80" y="82">identity from SSO</text>
<rect class="d-box warn" x="165" y="40" width="160" height="56" rx="10"/><text class="d-txt" x="245" y="64">Eligibility filter</text><text class="d-sub" x="245" y="82">role, region, date</text>
<rect class="d-box" x="350" y="40" width="150" height="56" rx="10"/><text class="d-txt" x="425" y="64">Hybrid ranking</text><text class="d-sub" x="425" y="82">BM25 + dense, RRF</text>
<rect class="d-box" x="525" y="40" width="215" height="56" rx="10"/><text class="d-txt" x="632" y="64">Precedence + pack</text><text class="d-sub" x="632" y="82">authority, scope, date</text>
<path class="d-line" d="M140 68H163" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M325 68H348" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M500 68H523" marker-end="url(#ah-sdhr)"/>
<text class="d-label" x="20" y="134">FILTER BEFORE RANK: RESTRICTED TEXT NEVER REACHES THE MODEL</text>
<rect class="d-box" x="525" y="170" width="215" height="56" rx="10"/><text class="d-txt" x="632" y="194">LLM agent</text><text class="d-sub" x="632" y="212">search, read tools, propose</text>
<rect class="d-box good" x="300" y="170" width="200" height="56" rx="10"/><text class="d-txt" x="400" y="194">Finaliser</text><text class="d-sub" x="400" y="212">valid citations, PII scrub</text>
<rect class="d-box alt" x="20" y="170" width="150" height="56" rx="10"/><text class="d-txt" x="95" y="194">Response</text><text class="d-sub" x="95" y="212">answer + citations</text>
<path class="d-line" d="M632 96V168" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M525 198H502" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M300 198H172" marker-end="url(#ah-sdhr)"/>
<rect class="d-box warn" x="525" y="270" width="215" height="56" rx="10"/><text class="d-txt" x="632" y="294">Write proposal</text><text class="d-sub" x="632" y="312">dry run only, no write</text>
<rect class="d-box" x="300" y="270" width="200" height="56" rx="10"/><text class="d-txt" x="400" y="294">User says yes</text><text class="d-sub" x="400" y="312">detected by code</text>
<rect class="d-box good" x="20" y="270" width="150" height="56" rx="10"/><text class="d-txt" x="95" y="294">Atomic write</text><text class="d-sub" x="95" y="312">re-check, then write</text>
<path class="d-line dash" d="M632 226V268" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M525 298H502" marker-end="url(#ah-sdhr)"/><path class="d-line" d="M300 298H172" marker-end="url(#ah-sdhr)"/>
<text class="d-label" x="20" y="352">WRITES: PROPOSE, CONFIRM IN CODE, COMMIT</text>
</svg>
<figcaption>Every box except the LLM agent is deterministic code. The model can propose a write but cannot perform one.</figcaption>
</figure>

### Deep dive 1: which document wins

Two steps, both in code:

1. **Eligibility.** A document is a candidate only if the requester's role can read its access level, it covers the requester's region (or is global), and its effective date is on or before the reference date. This happens *before* ranking, so restricted or other-region chunks are never scored.
2. **Precedence.** Each eligible document gets a key compared left to right: **(authority, scope, effective date)**. Official policies, addenda and memos outrank FAQs and wikis; regional documents outrank global ones; then newer beats older.

Worked examples to say out loud: an Indian employee asking about sick days gets the current global policy (12 days), not the newer FAQ (10 days), because the FAQ loses on authority. A German employee gets 30 days from the German addendum, which is older than the global policy but wins on scope. The same Indian employee asking about 2025 gets the policy in effect that year, because the newer one is not yet eligible for that reference date.

Two retrieval refinements came directly from bugs found in live testing: near-duplicate chunks (the same section in v1 and v2 differing by one value) keep the **higher-precedence** copy regardless of rank, and when a section is selected, the **same-named section from any higher-precedence document is pulled in**, so a regional override is never missed.

### Deep dive 2: safe writes

- Write tools are **proposal-only**: `apply_leave` validates every rule (dates, working days excluding weekends and regional holidays, overlaps, balance) and stores a proposal, then ends the turn. It has no employee-ID argument, so the model cannot even ask to book for someone else.
- The user's "yes" is detected **by code** with a strict rule (short, from an allow-list, no negations such as "but" or "instead"). "Yes but make it Friday" is not a confirmation.
- Execution re-checks every rule inside a transaction that takes the write lock first, because balances may have changed since the proposal (for example, through the web form).

### Deep dive 3: security in layers

Identity comes only from the authenticated header and the database, never from the message ("I'm in HR now" changes nothing). Access-denied and not-found return the same message, so IDs cannot be probed. The injected wiki instruction is handled by treating retrieved text as escaped data, but the real defence is **capability control**: even a fooled model has no restricted documents in context, no tool that returns emails, and no way to write without a code-detected confirmation. An output scrubber masks personal data as the last line.

### Estimates and budgets

The design enforced explicit budgets: at most 2 searches and 6 LLM calls per message, a cap of 3,000 corpus tokens per LLM call (1,800 per search), the last 12 messages of history, and a 27-second deadline inside a 30-second limit. Live latency was 1 to 9 seconds per message, almost all in LLM calls; retrieval took milliseconds.

### Model choice

A strong model was the default because tool use and instruction following are central. But because the rules live in code, the model's job is narrow, and a smaller model would likely handle most traffic. The production answer: measure that on an evaluation set and **route simple questions to a smaller model**. Embeddings ran locally (a small open embedding model on CPU) for privacy, cost and determinism, with the trade-off that it is English-only.

### Failure modes found, limitations and scale

Real failures from live testing: de-duplication kept the superseded section, so the model confidently gave an old deadline with a real citation; a broad question missed a regional override; "documents I can access" wording hinted that restricted documents exist; the model said "please confirm" instead of calling the tool. Each was fixed in code and covered by a test.

Honest limitations: deciding which statements describe the "same rule" still depends on the LLM; OCR spacing repair is heuristic; there was no labelled recall@k set yet; and the index and sessions were in memory in a single process.

At 10,000 documents, **startup ingestion breaks first**: move to a persistent index keyed by file hash, parallel parsing workers and a vector store with metadata filters on access, region and date (keeping filter-before-rank). Next, retrieval quality: group results by document family, add a cross-encoder reranker, and extract per-rule facts at ingestion so precedence is fully in code. Sessions move to Redis behind stateless replicas.

## 6. Incident-triage copilot (from a real project)

This design comes from an incident-triage copilot project, also the author's own work. The question: *"Design a copilot that helps control-room operators triage industrial alarms and draft incident tickets."*

### Clarify

- **Problem:** the evidence an operator needs is spread across systems that do not talk to each other: an alarm historian, a ticketing system, and a shelf of procedures, standards and resolution notes. Correlating them by hand under time pressure produces tickets with the wrong priority, no procedure and no memory that the same fault was fixed before.
- **Why not one LLM in front of the APIs:** it invents equipment IDs and procedures, leaves no audit trail, and broad write access to ticketing is unacceptable in a plant.
- **Requirements:** natural-language input, evidence from several systems, least privilege, no invented facts, auditability, safe writes, and never failing hard.

### High-level design

A **supervisor** plans each request with one LLM call (a JSON plan validated against the live tool catalog, so a hallucinated tool is dropped). It dispatches **five specialist agents**, each owning one evidence source: an alarm analyst (resolves the asset and picks the alarm that matters), a correlation analyst (widens to surrounding equipment and recommends actions), a precedent analyst (finds how similar incidents were resolved), a knowledge researcher (retrieves the governing procedure) and a ticket drafter. A **grounding critic** checks the answer and can send the researcher back once. All data access goes through an **MCP server** the author built, which holds the source-system credentials; the backend holds none.

<figure class="diagram">
<svg viewBox="0 0 760 415" role="img" aria-labelledby="sdinc-t sdinc-d">
<title id="sdinc-t">Incident-triage copilot agent architecture</title><desc id="sdinc-d">A supervisor that plans and synthesises with an LLM dispatches five specialist agents: alarm analyst with 7 tools, correlation analyst with 6, precedent analyst with 2, knowledge researcher with no MCP tools, and ticket drafter with no tools. A grounding critic reviews the answer. The first three agents reach data through scoped MCP clients with allowlists and budgets, which call one MCP server holding the credentials. The researcher uses hybrid retrieval. The drafter's output goes to a human approval step with three gates.</desc>
<defs><marker id="ah-sdinc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="260" y="30" width="240" height="56" rx="10"/><text class="d-txt" x="380" y="54">Supervisor (LLM)</text><text class="d-sub" x="380" y="72">plan, dispatch, synthesise</text>
<rect class="d-box warn" x="560" y="30" width="180" height="56" rx="10"/><text class="d-txt" x="650" y="54">Grounding critic</text><text class="d-sub" x="650" y="72">one bounded retry</text>
<path class="d-line dash" d="M500 58H558" marker-end="url(#ah-sdinc)"/>
<path class="d-line" d="M380 86V108"/><path class="d-line" d="M85 108H653"/>
<path class="d-line" d="M85 108V128" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M227 108V128" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M369 108V128" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M511 108V128" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M653 108V128" marker-end="url(#ah-sdinc)"/>
<rect class="d-box" x="20" y="130" width="130" height="56" rx="10"/><text class="d-txt" x="85" y="154">Alarm analyst</text><text class="d-sub" x="85" y="172">7 tools</text>
<rect class="d-box" x="162" y="130" width="130" height="56" rx="10"/><text class="d-txt" x="227" y="154">Correlation</text><text class="d-sub" x="227" y="172">6 tools</text>
<rect class="d-box" x="304" y="130" width="130" height="56" rx="10"/><text class="d-txt" x="369" y="154">Precedent</text><text class="d-sub" x="369" y="172">2 tools</text>
<rect class="d-box good" x="446" y="130" width="130" height="56" rx="10"/><text class="d-txt" x="511" y="154">Researcher</text><text class="d-sub" x="511" y="172">0 MCP tools, RAG</text>
<rect class="d-box good" x="588" y="130" width="130" height="56" rx="10"/><text class="d-txt" x="653" y="154">Drafter</text><text class="d-sub" x="653" y="172">0 tools</text>
<rect class="d-box alt" x="20" y="230" width="420" height="56" rx="10"/><text class="d-txt" x="230" y="254">Scoped MCP clients</text><text class="d-sub" x="230" y="272">allowlist + 12-call budget per agent, every call attributed</text>
<rect class="d-box alt" x="460" y="230" width="170" height="56" rx="10"/><text class="d-txt" x="545" y="254">Hybrid retrieval</text><text class="d-sub" x="545" y="272">dense + BM25, floor</text>
<path class="d-line" d="M85 186V228" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M227 186V228" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M369 186V228" marker-end="url(#ah-sdinc)"/><path class="d-line" d="M511 186V228" marker-end="url(#ah-sdinc)"/>
<rect class="d-box" x="20" y="320" width="420" height="56" rx="10"/><text class="d-txt" x="230" y="344">MCP server: 20 tools</text><text class="d-sub" x="230" y="362">holds both source credentials; alarm API and ticketing API</text>
<path class="d-line" d="M230 286V318" marker-end="url(#ah-sdinc)"/>
<rect class="d-box warn" x="460" y="320" width="280" height="56" rx="10"/><text class="d-txt" x="600" y="344">Human approval</text><text class="d-sub" x="600" y="362">approved, confirmed, idempotency key</text>
<path class="d-line dash" d="M680 186V318" marker-end="url(#ah-sdinc)"/>
<text class="d-label" x="20" y="402">NO AGENT HOLDS A WRITE TOOL</text>
</svg>
<figcaption>Agents in the same dispatch wave run concurrently. The two agents that handle untrusted document text hold no source-system tools.</figcaption>
</figure>

### Deep dive 1: why multi-agent, and which pattern

The pattern is **supervisor-worker over a typed blackboard, with wave-based parallel fan-out and a bounded evaluator**. Agents do not message each other in prose; they read and write typed fields on a shared context (asset ID, alarm ID, correlated assets, likely causes, similar tickets, citations, draft). IDs can only enter that context from tool results, which prevents one agent's hallucinated ID becoming another's input.

What the agent structure buys, which a single orchestrator calling all tools would not:

- **Least privilege:** each agent gets a scoped client with its own tool allowlist and a 12-call budget. An out-of-scope call is refused and recorded in the trace, not raised.
- **Attribution:** every tool call names the agent that made it, so a disputed claim maps to an evidence source.
- **Budgets:** a runaway loop cannot become an outage.
- **Reflection:** the critic can request one narrower retrieval.

Honest nuance worth volunteering: the specialists make **no LLM calls**; their policy is code. The supervisor makes two calls per request (plan and synthesise), three if the critic retries. Putting a model in each specialist would add at least five calls, break reproducibility and add no safety. Rejected alternatives: peer-to-peer handoffs (nowhere to enforce budgets), debate (multiplies cost on factual evidence), and a model choosing the next agent each turn (non-deterministic).

### Deep dive 2: dispatch, concurrency and determinism

Work runs in **seven dependency waves**; agents within a wave run concurrently. The precedent analyst starts its similarity search in wave 5 alongside correlation and comes back in wave 6 for open tickets that depend on correlated assets, so the two slowest calls are not serialised. A static test enforces that no two steps in one wave write the same context field, because a violation would otherwise show up as a rare lost update rather than a failing test.

A measured, honest result: five real connector calls went from 0.224 s serial to 0.015 s concurrent, but against in-process simulators end to end there was no measurable gain (their work is CPU-bound), and for trivial tools concurrency was slower. An earlier estimate of a large latency improvement was wrong; measuring found it and the documentation was corrected. Saying this in an interview is a strength.

### Deep dive 3: grounding and safe writes

Retrieval fuses dense and BM25 scores (0.6 / 0.4, with BM25 put on an absolute saturating scale), applies hard and soft metadata filters, and drops anything below a **measured confidence floor of 0.32**, chosen from the gap between real and off-topic queries. Below the floor, the copilot says it does not know. Retrieved text is fenced as untrusted data with a per-request nonce and instruction patterns are neutralised.

No agent can create a ticket. The drafter builds a ticket draft in code; a human edits and approves it through a separate endpoint with **three independent gates**: an approval flag at the MCP tool, a confirmation flag at the ticketing API, and an idempotency key so a replayed approval returns the original ticket.

### Failure modes, trade-offs and next steps

Every failure (a failed tool, an exhausted budget, an unreachable model, empty retrieval) becomes a visible degradation notice attached to the agent that hit it, and the run continues. Trade-offs to raise yourself: the critic checks grounding, not correctness; plans come from seven intent templates, which limits truly novel requests; no replanning mid-run; state is in memory; the data is synthetic. Next steps: give the correlation analyst its own model for the causal-versus-coincidental judgement only, replan after the alarm is identified, and persist resolved entities so "that pump" binds to the earlier asset.

## Pattern to copy
For every design say: *how it retrieves, how it acts, how it is kept safe, how it is evaluated, and what it costs.*

Add two habits from the real-project designs: **put every rule with a correct answer in code**, and **give the model the least capability it needs**, so that when it is wrong or manipulated, the damage is bounded by design rather than by the prompt.
