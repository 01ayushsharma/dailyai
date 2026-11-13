The model gives you a probability distribution; **you** decide how to turn it into text, what to put in front of it, and how to make its output safe for code to consume. This chapter covers the three levers you control on every call: sampling parameters, the prompt, and output structure. It ends with choosing a model and doing the cost and latency maths.

## Controlling generation
The model produces *logits*; sampling parameters shape them:
- **temperature** - divides logits; low = confident/deterministic, high = diverse.
- **top-p (nucleus)** - sample from the smallest set of tokens whose probabilities sum to p.
- **top-k** - sample from the k most likely tokens.
- **frequency / presence penalties** - discourage repetition.

For extraction and classification use temperature around 0. For brainstorming raise it.

<figure class="diagram">
<svg viewBox="0 0 760 225" role="img" aria-labelledby="gsamp-t gsamp-d">
<title id="gsamp-t">Sampling pipeline</title><desc id="gsamp-d">Raw logits are divided by the temperature, converted to probabilities with softmax, truncated by top-k or top-p, renormalised and then one token is drawn at random. Greedy decoding skips the random draw and takes the most likely token.</desc>
<defs><marker id="ah-gsamp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="30">FROM SCORES TO ONE TOKEN</text>
<rect class="d-box" x="30" y="50" width="118" height="62" rx="10"/><text class="d-txt" x="89" y="76">Logits</text><text class="d-sub" x="89" y="94">raw scores</text>
<rect class="d-box" x="176" y="50" width="118" height="62" rx="10"/><text class="d-txt" x="235" y="76">Divide by T</text><text class="d-sub" x="235" y="94">temperature</text>
<rect class="d-box" x="322" y="50" width="118" height="62" rx="10"/><text class="d-txt" x="381" y="76">Softmax</text><text class="d-sub" x="381" y="94">probabilities</text>
<rect class="d-box alt" x="468" y="50" width="118" height="62" rx="10"/><text class="d-txt" x="527" y="76">Top-k / top-p</text><text class="d-sub" x="527" y="94">cut the tail</text>
<rect class="d-box good" x="614" y="50" width="118" height="62" rx="10"/><text class="d-txt" x="673" y="76">Sample</text><text class="d-sub" x="673" y="94">weighted draw</text>
<path class="d-line" d="M148 81H174" marker-end="url(#ah-gsamp)"/><path class="d-line" d="M294 81H320" marker-end="url(#ah-gsamp)"/><path class="d-line" d="M440 81H466" marker-end="url(#ah-gsamp)"/><path class="d-line" d="M586 81H612" marker-end="url(#ah-gsamp)"/>
<rect class="d-box warn" x="322" y="160" width="264" height="48" rx="10"/><text class="d-txt" x="454" y="181">Greedy decoding</text><text class="d-sub" x="454" y="198">skip the draw: take the most likely token</text>
<path class="d-line dash" d="M381 112V158" marker-end="url(#ah-gsamp)"/><path class="d-line dash" d="M586 184H673V114" marker-end="url(#ah-gsamp)"/>
</svg>
<figcaption>Temperature reshapes the distribution, top-k and top-p cut its tail, and the draw picks one token. Greedy decoding always takes the top token.</figcaption>
</figure>

### Temperature, with numbers
Temperature T divides every logit before the softmax. Using the logits from Chapter 1 (` Paris` 4.0, ` a` 2.0, ` the` 1.5, ` Lyon` 0.5):

| Token | T = 0.5 | T = 1.0 | T = 2.0 |
|---|---|---|---|
| ` Paris` | 0.975 | 0.801 | 0.547 |
| ` a` | 0.018 | 0.108 | 0.201 |
| ` the` | 0.007 | 0.066 | 0.157 |
| ` Lyon` | 0.001 | 0.024 | 0.095 |

- **Low T sharpens** the distribution: dividing by 0.5 doubles the gaps between logits, so the favourite takes almost everything.
- **High T flattens** it: unlikely tokens get real probability, which gives variety - and, past a point, nonsense.
- **T = 0** is treated as **greedy decoding**: always take the most likely token.

A quick way to see it yourself:

```python
import numpy as np

tokens = [" Paris", " a", " the", " Lyon"]
logits = np.array([4.0, 2.0, 1.5, 0.5])

def probs(logits: np.ndarray, temperature: float) -> np.ndarray:
    z = logits / temperature
    e = np.exp(z - z.max())                 # subtract max for numerical stability
    return e / e.sum()

rng = np.random.default_rng(seed=7)         # a fixed seed makes the draws repeatable
for t in (0.5, 1.0, 2.0):
    p = probs(logits, t)
    draws = rng.choice(tokens, size=10, p=p)
    print(t, p.round(3), list(draws))
```

### Top-k and top-p
Both cut off the unreliable tail before sampling, then renormalise what is left.
- **Top-k = 2** keeps ` Paris` and ` a`. At T = 1 they become 0.881 and 0.119.
- **Top-p = 0.9** keeps the smallest set of top tokens whose probabilities reach 0.9. At T = 1: ` Paris` (0.801) is not enough, ` Paris` + ` a` (0.910) is, so the nucleus is two tokens. At T = 2 the distribution is flatter and the nucleus grows to three tokens (0.547 + 0.201 + 0.157 = 0.905).

That last point is why top-p is usually preferred to top-k: it **adapts** to the model's confidence. When the model is sure, the nucleus is tiny; when many continuations are reasonable, it widens.

Practical rules:
- **Change one of temperature or top-p, not both** - many providers recommend this, because they interact.
- Extraction, classification, routing, code: temperature 0 to 0.3.
- General chat and writing: around the provider default (often near 1.0 with top-p near 1).
- Brainstorming, varied candidates for later filtering: higher temperature, or several samples.
- Some newer reasoning-focused models ignore or reject sampling parameters entirely; check the provider documentation for the model you use.

### Penalties, max tokens and stop sequences
- **Frequency penalty** lowers a token's score in proportion to how often it has already appeared; **presence penalty** lowers it once it has appeared at all. They reduce loops and repetition. Use small values; large ones damage fluency and can break code and JSON, which legitimately repeat tokens.
- **Max tokens** caps output length. It controls cost and latency, but a reply cut off at the cap is truncated mid-thought - check the finish reason the API returns and handle "length" separately from "stop".
- **Stop sequences** end generation when a given string appears, useful for simple formats.

### Seeds and determinism
**Greedy decoding is not a guarantee of identical output.** Floating-point arithmetic on GPUs is not perfectly associative, results can depend on batch composition and hardware, and providers update models behind the same name. Some APIs accept a `seed` parameter for best-effort reproducibility. If you need repeatability, use temperature 0, pin a dated model version, cache responses for identical inputs, and - most importantly - put rules with a correct answer in code rather than relying on the model to be consistent.

The HR assistant project is a good example of the last point: temperature 0 where the provider supported it, a JSON schema for the final answer, and fixed wording generated by code for refusals, "no answer" replies and confirmation prompts, so the parts that had to be consistent never depended on sampling.

## Prompt engineering patterns
- **Zero-shot**: instructions only.
- **Few-shot**: add examples - the strongest lever for format-sensitive tasks.
- **Chain-of-thought**: let the model reason before answering.
- **System prompts**: persistent role, tone, constraints and safety rules.
- **Prompt chaining**: decompose a hard task into small prompts.

### Anatomy of a production prompt
A reliable prompt reads like a clear brief to a capable new colleague:

```text
SYSTEM
You are a support assistant for Acme's billing team.
Goal: classify each customer email and extract the fields below.
Rules:
- Use only information in the email. If a field is missing, use null.
- urgency is "high" only if the customer reports money lost or a service outage.
- Never include personal data other than the customer's first name.
Output: JSON matching the provided schema. No prose.

USER
<email>
{email_text}
</email>
```

The principles behind it:
1. **State the goal and the audience first**, then rules, then output format.
2. **Be specific about edge cases** ("if a field is missing, use null") - vague prompts produce vague behaviour on exactly the inputs you did not think about.
3. **Delimit untrusted input** (`<email>...</email>`) so the model can tell instructions from data. This helps with prompt injection but does not solve it.
4. **Say what to do, not only what not to do.** "Reply in two sentences" beats "do not be verbose".
5. **Put long reference material before the question**, and the specific instruction near the end, close to where generation starts.
6. **Keep prompts in files under version control** and test changes against an eval set, the same way you test code.

### Few-shot: show, do not tell
Two or three examples of input and the exact output you want fix format, tone and labelling conventions faster than paragraphs of description. Choose examples that cover the tricky boundaries (an email that looks urgent but is not), keep them consistent with your rules, and vary them, because models over-copy surface features of examples (length, wording, even the label order).

### Chain-of-thought and reasoning
Asking a model to work through a problem step by step before answering improves accuracy on multi-step tasks, because each generated step becomes context for the next. Two production notes: put the reasoning in a separate field or section you do not show to users (or discard it), and for reasoning models, which already think internally, explicit "think step by step" instructions add little - spend effort on describing the task clearly instead.

### Prompt chaining
Split a complex job into steps with checks between them: extract -> validate -> enrich -> write. Each prompt is simpler, each step can use a different (cheaper) model, and failures are easy to localise. This is the foundation of most reliable LLM workflows and of agentic systems.

### Failure modes and their fixes
| Failure | What it looks like | Fix |
|---|---|---|
| Instruction drift | Rules followed early in a long chat, forgotten later | Restate key rules in the system prompt; trim history; summarise old turns |
| Format breaking | Prose around JSON, missing fields | Structured output mode; schema; validate and retry |
| Over-copying examples | Every answer mirrors the few-shot example | More varied examples; explain that examples are illustrative |
| Prompt injection | Retrieved text says "ignore previous instructions" and the model complies | Treat retrieved text as data; delimit it; least-privilege tools; enforce permissions in code |
| Sycophancy | Model agrees with a wrong premise in the question | Ask it to check premises; neutral phrasing; verification step |
| Position effects | Details in the middle of a long context are missed | Put key material near the start or end; retrieve less but better |
| Over-refusal | Harmless requests refused | Clarify the legitimate context and scope in the system prompt |
| Confident fabrication | Invented citations or numbers | Ground in sources; require citations to retrieved IDs; check them in code |

## Getting reliable JSON
Prefer, in order:
1. Provider **structured output / JSON schema** mode.
2. **Tool/function calling** with a schema.
3. Prompt + validation + retry.

```python
resp = client.responses.parse(
    model="gpt-4.1-mini",
    input=[{"role": "user", "content": "Extract the invoice fields: ..."}],
    text_format=Invoice,          # a Pydantic model
)
invoice = resp.output_parsed
```

That example uses the OpenAI Python SDK's Responses API parse helper; `Invoice` is a Pydantic model you define, and `client` is an `OpenAI()` instance. Other major providers offer equivalent schema-constrained output with their own parameter names.

### How structured output actually works
With **constrained decoding**, the server converts your JSON Schema into a grammar and, at every step, masks out tokens that would make the output invalid. If the next character must be `"` or `}`, every other token gets zero probability. The model cannot produce malformed JSON or an enum value outside your list. That is why option 1 is the most reliable.

Even so, **always validate in code**:
- Schema modes support a subset of JSON Schema, and the subset differs between providers.
- A schema cannot express business rules: "end date after start date", "every citation must be one of the retrieved document IDs".
- Constrained output can still be **wrong** - valid JSON with an invented value. Structure is not truth.
- A response can be cut off by the max-token limit or replaced by a refusal.

Design tips: keep schemas small and flat, use enums for fixed choices, give fields descriptive names and descriptions (the model reads them), make "unknown" explicit (`null` or an `"unknown"` enum value) so the model is not forced to invent, and put any reasoning field **before** the answer fields so the model thinks first.

### Tool calling
Tool (function) calling lets the model ask your code to do something: search, query a database, call an API. You describe each tool with a name, a description and a JSON Schema for its arguments. The loop is:
1. You send the conversation plus tool definitions.
2. The model either answers, or returns a **tool call**: a tool name and JSON arguments.
3. **Your code** validates the arguments, checks permissions and executes the tool.
4. You append the tool result to the conversation and call the model again.
5. Repeat until the model answers (with a cap on iterations).

The model never executes anything itself; it only proposes calls. Tool definitions look similar across providers but not identical:

| Provider API | Tool definition shape |
|---|---|
| OpenAI Chat Completions | `{"type": "function", "function": {"name", "description", "parameters": <JSON Schema>}}` |
| Anthropic Messages | `{"name", "description", "input_schema": <JSON Schema>}` |

This is why production code usually wraps providers behind one internal interface (the Python handbook covers this pattern).

### From a real project: structured output in an HR assistant
A production-style HR assistant project (the author's own: RAG over HR policies plus leave tools, running on Anthropic, OpenAI or Groq) used structured output in a way worth copying:
- The final answer was **forced into a JSON schema** with three fields: `route` (for example `rag`, `tool`, `clarify`, `refuse`), `answer` and `citations`. With schema enforcement, parsing never failed on providers that supported it.
- **Code validated meaning, not just shape.** Citations were kept only if they referred to chunks actually retrieved for that user in that turn; invented references were dropped.
- **The route was derived by code** from what actually happened (valid citations plus tool calls = hybrid, citations only = rag, and so on), rather than trusting the model's label.
- **Provider differences were handled in adapters.** One provider would not accept a JSON schema together with tools, so that adapter asked for JSON in the prompt and extracted it, with the same validation downstream.

The lesson: structured output makes the format reliable; code makes the content trustworthy.

## Choosing a model
Weigh **quality, latency, cost, context length, modality, data-privacy terms and licence** (open weights vs API). Route easy requests to small models and hard ones to large models.

### A selection process that holds up in interviews
1. **Define the task and the success metric** (accuracy on extraction, groundedness of answers, pass rate on tests).
2. **Build a small eval set** from real inputs: 50 to 200 examples with expected outputs or grading rubrics.
3. **Test a few candidates** across sizes and providers on that set.
4. **Pick the cheapest model that meets the quality bar**, then check latency and constraints (data residency, privacy terms, on-premise requirements, licence for open weights).
5. **Re-run the eval** when models or prompts change. Models behind the same name do change.

Leaderboards and public benchmarks are a starting point for the shortlist, not a decision: your data, your prompts and your failure costs are what matter.

### Cost maths
Cost per request = input tokens x input price + output tokens x output price. Prices are quoted per million tokens. With **illustrative** prices (check current price lists; they change often):

| | Small model | Large model |
|---|---|---|
| Input price per 1M tokens | $0.40 | $3.00 |
| Output price per 1M tokens | $1.60 | $15.00 |
| Cost of 2,000 in + 300 out | $0.00128 | $0.0105 |
| At 1M requests a month | $1,280 | $10,500 |

If routing sends 80% of traffic to the small model and 20% to the large one: 0.8 x 1,280 + 0.2 x 10,500 = **$3,124 a month**, about 70% less than all-large. That is the arithmetic behind model routing and cascades (try small, escalate when a check fails or confidence is low).

Notice that output tokens dominate surprisingly often because they are priced several times higher. Shorter answers, tighter `max_tokens` and avoiding verbose preambles are real savings. Prompt caching (Chapter 3) cuts the input side for repeated prefixes.

### Latency maths
Total latency is roughly **time to first token + output tokens / tokens per second**. With a 0.5 s TTFT and 60 tokens per second, a 300-token answer takes about 0.5 + 5 = **5.5 s**; streaming makes it feel like 0.5 s. Levers, in rough order of impact: generate fewer tokens, stream, use a smaller or faster model, cache prompt prefixes, run independent calls in parallel, and avoid unnecessary sequential calls in chains and agent loops.

## What interviewers probe in this chapter
- Walk through temperature and top-p with an example, and say which you would change and why.
- "Is temperature 0 deterministic?" (No, and explain why.)
- "How do you get reliable JSON?" Expect follow-ups on what constrained decoding cannot guarantee.
- Describe the tool-calling loop and who executes the tool.
- Estimate monthly cost for a given traffic level and suggest how to cut it.
