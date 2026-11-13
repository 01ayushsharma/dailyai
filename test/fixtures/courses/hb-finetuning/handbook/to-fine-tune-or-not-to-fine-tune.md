Fine-tuning is the most over-used and misunderstood technique in GenAI. Interviewers love asking *when you would not do it*.

This chapter gives you the judgement that separates an engineer who has shipped a fine-tune from one who has only read about it. By the end you should be able to look at any product requirement and say, with numbers, whether prompting, retrieval, fine-tuning or distillation is the right tool, and defend that choice under follow-up questions.

## What fine-tuning actually changes

A pretrained language model is a function with billions of parameters that predicts the next token. Fine-tuning continues training that function on your own examples, so the parameters move towards producing outputs like yours. That is all it is: more gradient descent, on a much smaller, much more targeted dataset.

The useful mental model is **behaviour versus knowledge**:

- **Behaviour** is *how* the model responds: the format it uses, the tone, how long it writes, which labels it picks, how it reasons through a narrow task, when it refuses. Fine-tuning is very good at shaping behaviour, because behaviour is a pattern repeated across every example.
- **Knowledge** is *what* the model knows: facts, policies, prices, product details. Fine-tuning is a poor way to add knowledge. A fact that appears a handful of times in a training set is learned weakly, mixed up with similar facts, and recalled with the same confidence whether it is right or wrong. You also cannot cite it, cannot update it without retraining, and cannot restrict who sees it.

When someone says "we want the model to know our documents", they are asking for knowledge, and the answer is almost always retrieval (RAG). When someone says "we want every answer to come back as valid JSON in our schema, in our house style, in under 50 tokens", they are asking for behaviour, and fine-tuning may well be the answer.

> **Say it in the interview:** "Fine-tuning changes how the model behaves; retrieval changes what the model can see. I fine-tune for behaviour and use RAG for facts."

### Why facts in weights go wrong

It is worth being able to explain *why* fine-tuning facts is unreliable, not just assert it:

1. **No provenance:** the model cannot say which example a claim came from, so you cannot cite or audit it.
2. **No freshness:** every policy change means retraining, re-evaluating and redeploying; RAG needs a re-index.
3. **No access control:** once a salary table is in the weights, any user can potentially extract it. RAG filters per user before the model sees anything.
4. **Interference:** if policy v1 says 10 days and v2 says 12, a model trained on both may confidently answer either.
5. **More fluent hallucination:** domain training makes wrong answers sound expert and harder to spot.

## Decision ladder
1. **Better prompts** (instructions, few-shot examples, structured output).
2. **RAG** for missing or changing knowledge.
3. **Tool use** for actions and live data.
4. **Fine-tune** for behaviour the above cannot reliably deliver.

Climb the ladder in order and stop at the first rung that meets your quality bar. Each rung is cheaper, faster to iterate and easier to undo than the one above it.

<figure class="diagram">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="ftlad-t ftlad-d">
<title id="ftlad-t">The fine-tuning decision ladder</title><desc id="ftlad-d">Four rungs from cheapest to most expensive: better prompts, then retrieval for missing knowledge, then tools for actions and live data, then fine-tuning for behaviour. At each rung you evaluate against a quality bar and stop if it is met.</desc>
<defs><marker id="ah-ftlad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="250" width="300" height="56" rx="10"/><text class="d-txt" x="170" y="274">1. Better prompts</text><text class="d-sub" x="170" y="292">instructions, few-shot, schemas</text>
<rect class="d-box alt" x="90" y="175" width="300" height="56" rx="10"/><text class="d-txt" x="240" y="199">2. RAG</text><text class="d-sub" x="240" y="217">missing or changing knowledge</text>
<rect class="d-box alt" x="160" y="100" width="300" height="56" rx="10"/><text class="d-txt" x="310" y="124">3. Tool use</text><text class="d-sub" x="310" y="142">actions and live data</text>
<rect class="d-box warn" x="230" y="25" width="300" height="56" rx="10"/><text class="d-txt" x="380" y="49">4. Fine-tune</text><text class="d-sub" x="380" y="67">behaviour the rest cannot deliver</text>
<path class="d-line" d="M50 250V203H88" marker-end="url(#ah-ftlad)"/>
<path class="d-line" d="M120 175V128H158" marker-end="url(#ah-ftlad)"/>
<path class="d-line" d="M190 100V53H228" marker-end="url(#ah-ftlad)"/>
<rect class="d-box good" x="560" y="140" width="180" height="70" rx="10"/><text class="d-txt" x="650" y="168">Meets the bar?</text><text class="d-sub" x="650" y="188">stop climbing, ship it</text>
<path class="d-line dash" d="M320 278H650V212" marker-end="url(#ah-ftlad)"/>
<text class="d-label" x="560" y="126">EVALUATE AT EVERY RUNG</text>
<text class="d-label" x="560" y="57">COST RISES UPWARD</text>
</svg>
<figcaption>Climb only when the rung below has been measured and found wanting. Most products stop at rung 2 or 3.</figcaption>
</figure>

### Rung 1: prompts are cheaper than you think

Before anything else, give the strongest available model a serious prompt: clear instructions, the output schema, five to twenty well-chosen examples covering the hard cases, and structured-output enforcement if the API supports it. Many "we need to fine-tune" projects die here, in a good way, because the prompted baseline is already good enough. Even when it is not, you have built the evaluation set and the baseline you will need anyway.

### Rungs 2 and 3: retrieval and tools

If failures are about missing or outdated facts, add retrieval: it gives freshness, citations and per-user filtering, and its failures are inspectable. If the model needs today's order status or must create a ticket, that is a tool call; no fine-tune knows what happened in your database five minutes ago.

### Rung 4: fine-tune for behaviour

You reach this rung when a measured baseline still fails on something behavioural: format consistency at volume, a narrow skill the base model does poorly, a latency or cost target only a small model can hit, or a prompt so long that it dominates cost.

Fine-tuning composes with the lower rungs. A fine-tuned model can still use RAG and tools; a common pattern is fine-tuning a small model to *use retrieved context well* and to *call your tools in your format*, while the knowledge stays in the retrieval layer.

## Good reasons to fine-tune
- Consistent **style, tone or format** across thousands of calls.
- A **narrow task at scale** where a small tuned model beats a big prompted one on cost and latency (distillation).
- Teaching a **domain-specific skill** (e.g. classifying your taxonomy, writing in your DSL).
- Reducing prompt length by baking instructions into weights.

Three more from practice: **data residency or offline operation** (you must use a smaller open-weight model, and tuning closes part of the gap on your task); **tool-calling reliability** for small models, which improves markedly with a few thousand correct calls in your schema; and **latency**, since a small model on your own GPU can answer far faster than a frontier model over the network.

## Bad reasons
- "We want the model to know our documents" -> use RAG.
- "We have 30 examples" -> use few-shot.
- "Because it sounds advanced."

And the subtler ones:

- **"The model makes mistakes."** Which ones? If you cannot categorise failures, you cannot build data that fixes them or measure the fix.
- **"Our prompt is long."** Prompt caching, offered by most major providers, is often a cheaper fix.
- **"We want to stop prompt injection."** Training is not a security boundary; permissions, filtering and approval steps in code are.
- **"We will fine-tune once."** Base-model upgrades and product changes pull you back to retraining.

## Prompting vs RAG vs fine-tuning vs distillation

| | Prompting | RAG | Fine-tuning (SFT/LoRA) | Distillation |
|---|---|---|---|---|
| What changes | The input | The input (retrieved context) | Model weights | A small model's weights, trained on a big model's outputs |
| Best for | Most tasks, first attempt | Facts, freshness, citations, access control | Format, style, narrow skills, tool use | Cutting cost and latency on a high-volume narrow task |
| Data needed | 0 to 20 examples | Your documents | Hundreds to thousands of curated examples | Thousands of inputs; labels come from the teacher |
| Time to first result | Hours | Days | Days to weeks | Weeks |
| Update cycle | Edit the prompt | Re-index | Retrain and re-evaluate | Regenerate data and retrain |
| Typical failure | Inconsistent at volume | Retrieval misses | Overfitting, forgetting | Student copies teacher errors; ceiling is the teacher |
| Cost profile | Pay per token, forever | Per token plus index and storage | Upfront data and training; cheaper inference possible | Upfront teacher calls and training; cheapest inference |

**Distillation** is the most common *good* reason to fine-tune in industry: run a large "teacher" over many real inputs, keep the outputs that pass your checks, and fine-tune a small "student" on them. On a narrow task the student can get close to the teacher at a fraction of the cost. Check the teacher's terms of use, and filter its outputs, because the student learns its mistakes faithfully.

## Cost maths: when does a fine-tune pay for itself?

Interviewers love candidates who can do this arithmetic out loud. The prices below are **illustrative placeholders**, not any provider's real price list; plug in the current numbers when you do this for real.

### Scenario: a ticket classifier at volume

You classify support tickets into 40 categories with an urgency level.

- **Volume:** 2,000,000 tickets per month.
- **Option A, prompted large model:** 1,500 input tokens (instructions, category definitions and 20 few-shot examples) + 50 output tokens. Assume USD 3 per million input tokens and USD 15 per million output tokens.
- **Option B, fine-tuned small model:** the instructions and examples are baked in, so 200 input tokens + 50 output tokens. Assume USD 0.20 per million input and USD 0.80 per million output.

```text
Option A per request = 1,500 x 3/1e6 + 50 x 15/1e6
                     = 0.0045 + 0.00075        = USD 0.00525
Option A per month   = 2,000,000 x 0.00525     = USD 10,500

Option B per request = 200 x 0.20/1e6 + 50 x 0.80/1e6
                     = 0.00004 + 0.00004       = USD 0.00008
Option B per month   = 2,000,000 x 0.00008     = USD 160

Monthly saving       ~ USD 10,340
```

Now the one-off and ongoing costs of option B:

```text
Labelling 3,000 examples at ~2 min each   = ~100 expert hours
Engineering: data pipeline, training,
  evaluation, deployment                  = ~2-4 engineer-weeks
Training compute (LoRA on one GPU)        = usually a small line item
Ongoing: re-tune on base upgrades and
  taxonomy changes, monitoring            = a few days per quarter
```

Even if the people cost is tens of thousands of dollars, a saving of about USD 10,000 a month pays it back within a few months. **At this volume the fine-tune is justified, provided it matches quality.**

### The same task at low volume

At 20,000 tickets per month, option A costs 20,000 x 0.00525 = **USD 105 per month**. The fine-tune can never repay weeks of engineering. Use the prompt.

### Do not forget the counter-moves

A sharp interviewer will push back, and you should raise these yourself:

- **Prompt caching.** If the 1,500-token prefix is identical on every call, cached input is billed at a large discount by providers that support it. That can shrink option A's input cost substantially and move the break-even point.
- **A mid-tier prompted model or a batch API** is often the real competitor, not the most expensive model at real-time prices.
- **Self-hosting maths.** If option B runs on your own GPU, the cost is per hour, not per token. One GPU running all month is about 730 hours. At an assumed USD 2 per hour that is about USD 1,460 per month whether you send one request or ten million, so self-hosting wins only when utilisation is high.

> **The pattern to say out loud:** requests per month x tokens per request x price per token, for each option; then the one-off cost of data, training and evaluation; then the ongoing cost of maintenance; then the break-even month. State your assumptions before your conclusion.

## The fine-tuning landscape
| Method | Updates | Memory | Typical use |
|---|---|---|---|
| Full fine-tune | All weights | Very high | Big budgets, large datasets |
| **LoRA** | Small adapter matrices | Low | Default for most teams |
| **QLoRA** | LoRA on 4-bit base | Very low | Single-GPU / free Colab |
| SFT | Supervised on (prompt, answer) | - | Teach tasks and formats |
| **DPO / ORPO** | Preferences (chosen vs rejected) | - | Tone, safety, quality |
| RL (GRPO etc.) | Reward signals | High | Reasoning with verifiable rewards |

Two axes are mixed in this table, and untangling them is a good interview move:

- **What signal you train on** (the *objective*): supervised examples (SFT), preference pairs (DPO, ORPO, KTO), or rewards (RLHF with PPO, GRPO).
- **Which parameters you update** (the *method*): all of them (full fine-tuning), or a small set of added ones (parameter-efficient fine-tuning, PEFT, of which LoRA and QLoRA are the most popular).

Any objective can be combined with any method. "DPO with LoRA on a 4-bit base" is a perfectly normal sentence.

The typical pipeline: **pretraining** (the provider's job), optional **continued pretraining** on a large raw domain corpus (rare for application teams, data-hungry and easy to get wrong), **SFT** on (input, ideal output) pairs (where most teams start and often finish), **preference tuning** such as DPO when "better" is easier to judge than to write, and **RL with rewards** such as GRPO for tasks with checkable answers like maths or code that must pass tests.

### Hosted fine-tuning vs open weights

A **hosted fine-tuning API** is the fastest route: upload JSONL, start a job, and the provider serves the result, with limited control over hyperparameters, data leaving your boundary, and a model tied to that provider. **Training an open-weight model yourself** gives full control (method, rank, targets, objective), keeps data in your environment and makes the weights portable, at the cost of owning the training and serving stack. Small teams proving value often start hosted; volume, privacy, latency or customisation needs push towards open weights.

## A real "why we did not fine-tune" decision

In a production-style HR assistant project (the author's own work), the assistant answers policy questions from about 30 HR documents and books leave in a database. The documents contradict each other on purpose: three versions of the leave policy with different effective dates, regional addenda that override the global policy, an outdated FAQ, and restricted salary documents.

Fine-tuning was a poor fit on every axis:

- **The facts change on a schedule.** Policy version 3 takes effect on a future date. A tuned model would have baked in version 2 and silently become wrong on that date. With retrieval plus effective-date filtering in code, the switch happens automatically.
- **Which document wins depends on who is asking.** A German employee gets the German addendum, an Indian employee gets the Indian one. That is a per-request decision, so it lives in code (an eligibility filter and a precedence key), not in weights.
- **Restricted documents must never reach unauthorised users.** Weights cannot enforce access control. Filtering documents before ranking can.
- **Answers need citations.** Weights cannot cite.

The project instead used hybrid retrieval, deterministic precedence rules and a strong general model, with a note that a smaller model could probably handle most traffic because the hard rules live in code. That last point matters: when the rules are in code, the model's job narrows to understanding, choosing tools and writing, which is exactly the situation where a smaller model, or later a distilled one, becomes viable. **The right time to consider fine-tuning there is after the system has a labelled evaluation set and real traffic, to route simple questions to a cheaper model, not at the start.**

That is the shape of a strong interview answer: not "fine-tuning is bad", but "here is what it would have cost us, here is what we did instead, and here is when I would revisit it".

## Common mistakes at this stage

Skipping the measured baseline; building training data before the test set; fine-tuning to fix what is really a retrieval miss; forgetting that a fine-tune is a model you now maintain; and treating training as a security control.

## What interviewers probe here

- "Fine-tune or RAG for X?" Behaviour versus knowledge; freshness, citations and access control.
- "How would you know it was worth it?" Baseline, held-out test set, quality plus cost plus latency, maintenance.
- "Do the cost maths." Explicit assumptions, per-request and monthly cost, one-off cost, break-even.
- "When did you decide *not* to fine-tune?" Have one real example ready, like the HR assistant above.

## One-page checklist before you fine-tune

- [ ] I can name the specific behaviour that fails, with examples.
- [ ] I have a held-out test set of at least a few hundred realistic cases, labelled to a written guideline.
- [ ] I have measured the strongest prompted baseline (with few-shot and structured output) on it.
- [ ] The failures are behavioural, not missing knowledge or missing tools.
- [ ] I have done the cost maths at real volume, including caching and batch options.
- [ ] I have a source of training data that matches production inputs.
- [ ] I know who will own retraining when the base model or the task changes.

If you cannot tick every box, you are not ready to fine-tune yet, and that is a perfectly good answer in an interview.
