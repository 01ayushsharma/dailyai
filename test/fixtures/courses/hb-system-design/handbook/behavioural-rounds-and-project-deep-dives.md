Many GenAI interview loops spend as much time on "tell me about something you built" as on whiteboard design. The project deep-dive is where interviewers check that you did the work you claim, made real decisions, and learned from real failures. This chapter shows how to structure those answers, gives STAR examples built from real project events, and uses the two projects from the previous chapter as model deep-dives you can copy the shape of.

## Structuring project answers
Use **STAR+**: Situation, Task, Action, Result - **plus** what you would do differently.

For each project be ready to explain:
- **Problem & users**: why it mattered.
- **Architecture**: a diagram you can draw in 2 minutes.
- **Key decisions & trade-offs**: why this model/vector DB/chunking, alternatives rejected.
- **Failures**: what broke and how you debugged it.
- **Evaluation**: numbers - recall@k, success rate, latency, cost.
- **Impact**: time saved, tickets deflected, accuracy improved.

### STAR+ in practice

- **Situation** (2 sentences): the context and why it mattered.
- **Task** (1 sentence): what *you* were responsible for.
- **Action** (most of the time): what you did, in first person, with the reasoning. "We" hides your contribution; use "I" for your work and "we" only for genuinely shared work.
- **Result:** the outcome, with numbers where you have them, and honest about what you do not have.
- **Plus:** what you learned or would do differently. This is where seniority shows.

Aim for about two minutes, then stop and let them dig. A five-minute monologue loses the room.

## STAR examples from real project events

These are built from the author's own projects. Use them as models for the *shape*; your answers must come from your own work.

### "Tell me about a time an LLM output was wrong in a way that mattered."

- **Situation:** In a production-style HR assistant project, the assistant answered leave-policy questions from documents that include several versions of the same policy.
- **Task:** I owned retrieval and the live testing before the demo.
- **Action:** During a live run, the model confidently gave an outdated carry-forward deadline, with a real citation. I replayed the request and inspected the retrieved chunks: the old and new versions of the section were over 80% identical, and my de-duplication step kept whichever ranked higher, which happened to be the superseded version. The model had done exactly what it was told with the evidence it was given. I changed de-duplication to keep the higher-precedence copy regardless of rank, kept both copies when they tie so a conflict can be reported, and added a test for this exact case.
- **Result:** The bug class is covered by a test, and the fix generalised: I added a rule that pulls in the same-named section from any higher-precedence document, which fixed a second miss on regional overrides found in the same run.
- **Plus:** I would build a small labelled evaluation set and a live smoke test on day one. Several real bugs appeared only when real model output met real documents.

Why it works: it blames the system, not the model; it shows debugging by evidence; it ends with a structural fix and a test.

### "Tell me about a time you were wrong."

- **Situation:** In an incident-triage copilot project, I parallelised specialist agents into concurrent waves.
- **Task:** Document the performance impact.
- **Action:** My early documentation estimated a sizeable end-to-end latency improvement. When I measured properly, real connector calls did speed up a lot (five calls went from about 0.22 s serial to 0.015 s concurrent), but end to end against the in-process simulators there was no measurable gain, because their work is CPU-bound, and for trivial tools concurrency was slower. I corrected the documentation and changed the test to assert that steps overlap in time rather than asserting a wall-clock threshold.
- **Result:** The claims in the project match the measurements, and the test checks the property that is actually true.
- **Plus:** Measure before writing performance claims, and say which environment a number comes from.

### "Tell me about the hardest bug you fixed."

- **Situation:** The same copilot uses a retrieval confidence floor so that it can say "I don't know".
- **Action:** Tests showed nonsense queries clearing the floor. The cause: keyword scores were normalised to the best hit in each query, so the top result always scored 1.0, even for garbage. I replaced that with an absolute saturating scale (raw / (raw + k)), so scores are comparable across queries, then re-measured the floor on real and off-topic queries.
- **Result:** Off-topic questions now fall below the floor and get an honest "I don't know".
- **Plus:** Any threshold needs scores on an absolute scale and a recorded measurement next to the constant, so the next person knows to re-measure.

### "Tell me about a disagreement with a stakeholder about AI accuracy."

This one you must fill from your own experience. A good shape: the stakeholder wanted to launch on demo quality (or wanted 100% accuracy); you proposed a measurable bar (a golden set, an agreed threshold, a human-review path for low-confidence cases); you ran the evaluation together; the decision followed the data. Avoid stories where you were simply right and they were wrong.

## How to present your own project

### The 60-second pitch

Use five beats:

1. **Problem, in one sentence, from the user's side.**
2. **What it does**, in one or two sentences.
3. **Three defining properties**, the design decisions that make it interesting.
4. **One proof point**: a number, a test result or a demo moment.
5. **One honest limitation or next step**, which invites the follow-up you want.

Model pitch for the policy assistant:

> "It's an HR assistant that answers policy questions with citations and can book leave. The hard part is that the documents contradict each other: three policy versions with different effective dates, regional addenda, an outdated FAQ, restricted salary documents and even a planted prompt injection. Three properties define it: code decides which document applies to this person on this date, using an eligibility filter before ranking and a precedence key; the model can propose a leave booking but only code can execute it after a confirmed yes; and restricted documents never reach the model at all. It has 161 deterministic tests using a scripted fake LLM. The main remaining risk is that judging whether two passages state the same rule still depends on the model."

Model pitch for the incident copilot:

> "It's a multi-agent copilot for control-room operators. A supervisor plans each request and dispatches five least-privilege specialists over an MCP server I built: they resolve the asset, correlate alarms, find precedent tickets, retrieve the governing procedure and draft a ticket, and a critic checks grounding. Three properties: every agent sees only the tools its role needs, with a call budget; every answer is grounded in retrieved documents with checkable citations and an 'I don't know' below a measured confidence floor; and no agent can create a ticket, because a human approves through three independent gates. It runs on two LLM calls per request. The critic checks grounding, not correctness, and that's the limit I'd tackle next."

### What to put on the whiteboard

In two minutes, draw only the request path and the trust boundaries:

- The user, the API, the orchestrator or supervisor, the data stores and tools, and the model.
- **Where identity comes from** and **where permissions are enforced** (mark them).
- **Where the model is and is not trusted**: which boxes are deterministic code.
- The write path, if there is one, drawn separately.

Then stop drawing and talk. Add detail only where the interviewer points.

### Numbers to know cold

Specific numbers separate someone who built it from someone who read about it. Have five to ten per project, and know where each came from.

| Policy assistant | | Incident copilot | |
|---|---|---|---|
| Documents / chunks | 30 / 145 | Agents | 7 (supervisor, 5 specialists, critic) |
| Chunk cap | 350 tokens | Write tools held by agents | 0 |
| Fusion | BM25 + dense, RRF k = 60 | MCP tools | 20 |
| Corpus budget per LLM call | 3,000 tokens | LLM calls per request | 2, or 3 with a retry |
| Searches / LLM calls per message | 2 / 6 | Confidence floor | 0.32, measured |
| Live latency | 1-9 s | Tests | 325, 88% branch coverage |
| Tests | 161 | Write gates | 3 |

### Honest limitations

Raise two or three before you are asked. Naming a limitation first reads as judgement; having it dug out of you reads as concealment. Frame each one as *what it is, why you accepted it, and what you would do next*:

- "Live testing was on one provider; the other provider paths are tested against mocks of their APIs."
- "Docker wasn't available on the build machine, so CI runs the compose stack, not my laptop."
- "There's no labelled recall@k set yet; that's the first thing I'd add for a customer."
- "The data is synthetic, which I'd say before anyone asks."

### Likely follow-ups and where to steer

| Follow-up | Strong direction |
|---|---|
| "What does the LLM decide versus code?" | List both; anything with one correct answer is code |
| "Why not LangChain / LangGraph?" | You needed exact control of filtering, budgets and attribution; name when you would adopt a framework |
| "Why multi-agent?" or "Why single agent?" | Tie it to least privilege, attribution and budgets, or to latency and determinism; name rejected patterns |
| "How do you stop hallucination?" | Grounding, citation validation in code, a measured floor, fixed "I don't know" wording, and what it still cannot catch |
| "What happens at 10,000 documents or 1,000 users?" | Name what breaks first and the fix, in order |
| "What would you do differently?" | Evaluation set and live smoke tests from day one |
| "Could a smaller model work?" | Yes, because rules live in code; measure on an eval set and route |

### Demo tips

Rehearse with a fixed "today" date and a freshly reset database so results are reproducible. Keep a written fallback (screenshots or a sample-query table) for rate limits. The demo moment that lands best is often a refusal: ask a question the documents do not cover and show the system saying it does not know. Everything else argues for capability; that moment argues for trust.

## The deep-dive drill: questions by layer

Interviewers probing a project usually walk down the stack until they find the edge of your knowledge. Prepare one or two sentences for each layer of your own project; here is the drill, with the kind of answer that holds up, drawn from the two model projects.

**Data and ingestion.** "How did you parse tables and scanned pages?" Tables were rendered with their header row so values keep their column names; a scanned page went through OCR with a spacing-repair step, which you should admit is heuristic. "What happens when a document changes?" Name the re-ingestion path and what is not handled yet (for example, ingestion at startup rather than incremental).

**Chunking and retrieval.** "Why that chunk size?" Tie it to the embedding model's input limit and the token budget, not to a blog post. "Why hybrid?" Keyword search catches exact codes, names and standards; embeddings catch paraphrase. "Why reciprocal rank fusion here and weighted fusion there?" RRF needs no score calibration; weighted fusion keeps the margin between hits, which a confidence threshold needs. Being able to defend *different* choices in two projects is a strong signal: it shows you chose, rather than copied.

**Prompting and the model.** "What does the model decide?" Understanding, tool choice, wording and judging which passages state the same rule. "How do you get consistent output?" Deterministic settings where supported, a schema for structured output, and fixed wording from code for refusals and confirmations. "Could a smaller model work?" Yes if the rules live in code; measure and route.

**Tools and actions.** "How do you stop the model passing a wrong ID?" Build arguments in code from typed state that tools produced, or remove the argument entirely. "What if the user says yes but changes the dates?" A strict confirmation rule treats that as a new request.

**Security.** "Walk me through a prompt-injection attack on your system." Show the layers: content treated as data, instruction patterns neutralised, and above all capability control, so a fooled model has nothing to leak and no write it can complete.

**Testing and evaluation.** "How do you test an LLM application deterministically?" A scripted fake model drives the real code paths in CI; SDK paths are tested against local mocks; a live smoke test runs real queries. "What isn't tested well enough?" Answer honestly: live behaviour of other providers, answer quality at scale without a labelled set, load.

**Operations and scale.** "What breaks first at 100 times the load?" Name it specifically (startup ingestion, in-memory sessions, the provider rate limit), then the fix.

A typical chain, to show how fast it goes deep:

- *"How do you stop hallucination?"* Answers only from retrieved passages, citations validated in code, a relevance gate so search can return nothing, and fixed "not covered" wording.
- *"What can't that catch?"* A model that cites the right passage but misreads a number.
- *"So how would you catch that?"* An evaluation set with expected values, a groundedness judge on sampled traffic, and extracting key values as structured facts at ingestion so they come from data rather than reading.
- *"Have you built that?"* "Not yet; it's the first item on my production list." Honest, specific and forward-looking.

If you hit the edge of your knowledge, say so and reason out loud: "I didn't measure that; here is how I would, and what I'd expect." That scores far better than a confident guess.

## Behavioural questions specific to GenAI roles

Beyond the classic leadership questions, GenAI loops ask about judgement under uncertainty. Outline your answers in advance.

- **"How do you explain an AI system's limitations to non-technical stakeholders?"** Use concrete failure examples rather than percentages alone, show what the system does when unsure, and agree on a measurable bar and a human fallback before launch.
- **"Tell me about a time you decided not to use an LLM, or not to fine-tune."** A strong story weighs cost, freshness, access control and maintenance, and ends with what you built instead and when you would revisit. For example, keeping policy facts in retrieval with precedence rules in code, because a tuned model would silently go stale when a new policy version took effect.
- **"How do you prioritise when everything about quality seems urgent?"** Categorise failures from real traffic, size each category, fix the largest bucket with the cheapest change, and protect the fix with an evaluation case.
- **"Tell me about a time you pushed back on a risky feature."** Focus on the risk (an unattended write, a data leak path), the alternative you proposed (a proposal-and-approve flow, filter-before-rank), and how you kept the project moving.
- **"How do you keep up with a field that changes monthly?"** Name a concrete habit (reading release notes for the libraries you depend on, re-running your evaluation set when a new model ships), not "I follow people online".
- **"Describe working with ambiguous requirements."** Show that you wrote assumptions down, built the smallest version that tested the riskiest assumption, and revised with evidence.

For each, the same rules apply as for STAR answers: first person, specific, honest about results, and ending with what you learned.

## Questions to expect
- "Tell me about a time an LLM output failed in production."
- "How did you decide the model was good enough?"
- "What would you change if usage grew 100×?"
- "How did you handle disagreement with a stakeholder about AI accuracy?"

More that come up often:

- "Walk me through what happens when I send a message." (Narrate the request path, naming each check.)
- "What was the hardest trade-off?"
- "What isn't tested well enough?"
- "How did you measure retrieval quality?"
- "What did you deliberately not build?"

## Red flags to avoid
- Buzzwords without trade-offs.
- No metrics, only demos.
- Blaming the model instead of the system design.
- Claiming work you cannot explain line-by-line.

Also: inflated or unverifiable numbers (interviewers ask how you measured them), describing a tutorial as a production system, and having no failure stories. Every real project has failures; not having any suggests you did not look.

## Your 30-day plan
Week 1: fundamentals + Python. Week 2: RAG project. Week 3: agent + MCP project. Week 4: evals, system design practice, two mock interviews.

Make each project interview-ready, not just working:

- **Week 2 (RAG):** add access-control filtering before ranking, citation validation in code, a fixed "I don't know" path, and a 50-question labelled evaluation set with recall@k.
- **Week 3 (agent + MCP):** scope tools per role, add a call budget, make any write a proposal that code confirms, and trace every tool call.
- **Week 4:** write a one-page design doc for each project with a diagram, a numbers table, three limitations and a 60-second pitch, then practise two designs from the previous chapter out loud against a timer.
