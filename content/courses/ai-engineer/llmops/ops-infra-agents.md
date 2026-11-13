Model choice is also an infrastructure and budget choice. In this lesson you will compare calling a hosted API with self-hosting an open model on vLLM using a worked cost example, apply caching and routing to cut spend, and design a multi-turn agent with human-in-the-loop checkpoints.

## API or self-hosted?

| Factor | Hosted API | Self-hosted (for example vLLM) |
|---|---|---|
| Upfront effort | Minimal | GPUs, deployment, scaling, on-call |
| Cost shape | Per token, scales linearly | Per GPU hour, flat while utilised |
| Model quality | Access to frontier models | Limited to open-weight models |
| Data control | Provider terms apply | Data stays in your environment |
| Latency control | Shared capacity | Tunable, but you own it |

vLLM is an open-source inference server with efficient batching and memory management. It exposes an OpenAI-compatible endpoint, so application code barely changes:

```bash
pip install vllm
vllm serve Qwen/Qwen2.5-7B-Instruct --port 8000
```

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="not-needed")
resp = client.chat.completions.create(
    model="Qwen/Qwen2.5-7B-Instruct",
    messages=[{"role": "user", "content": "Summarise vLLM in one line."}],
)
print(resp.choices[0].message.content)
```

## A worked cost comparison

The numbers below are **illustrative assumptions**, not current prices. Always plug in your own quotes.

- Traffic: 20 million input and 5 million output tokens per day.
- API price for a small model: 0.40 dollars per million input tokens, 1.60 per million output.
- Self-hosting: one GPU at 2.50 dollars per hour, able to serve this traffic for a 7B model, plus an estimated 1,500 dollars per month of engineering and on-call time.

```python
DAYS = 30
api = (20 * 0.40 + 5 * 1.60) * DAYS
gpu = 2.50 * 24 * DAYS
self_hosted = gpu + 1500
print(f"API: ${api:,.0f}/month  self-hosted: ${self_hosted:,.0f}/month")
print(f"API at 10x traffic: ${api * 10:,.0f}/month")
```

This prints roughly 480 dollars a month for the API against 3,300 for self-hosting. At ten times the traffic the API costs about 4,800, while self-hosting might need two or three GPUs - now the two are close. The pattern holds generally: APIs win at low or spiky volume; self-hosting can win at high, steady volume, or when data must stay in-house.

## Caching and routing

- **Exact caching** - store responses keyed by a hash of model, prompt version and input. Ideal for repeated FAQs.
- **Prompt caching** - many providers discount repeated prompt prefixes, so put stable content (system prompt, tool definitions) first.
- **Semantic caching** - reuse answers for similar questions; set a strict similarity threshold to avoid wrong matches.
- **Routing** - send easy requests to a small model and hard ones to a large model, using rules or a lightweight classifier, with a fallback provider for outages.

## Multi-turn agents with human checkpoints

An agent loops: the model chooses a tool, your code runs it, the result goes back to the model, until it answers. For production:

- **Persist state** after every step so a conversation can pause and resume across requests or servers.
- **Classify tools by risk.** Read-only tools run automatically; tools with side effects (sending, paying, deleting) pause the run and create an approval request.
- **Show the reviewer** the proposed action, its arguments and the reasoning context, and let them approve, edit or reject.
- **Bound the loop** with a maximum number of steps and a budget in tokens or money.

## Interview tip

When asked to choose between API and self-hosting, do not answer with a single number. Show the cost model, state assumptions, and name the non-cost factors: data residency, model quality and team capacity to run GPUs.

## Practice

Using the example prices, what is the monthly API cost if output tokens double to 10 million a day?

**Solution**

```text
(20 * 0.40 + 10 * 1.60) * 30 = (8 + 16) * 30 = 720 dollars per month.
```

## Key takeaways

- APIs suit low or variable volume; self-hosting can pay off at high, steady volume.
- Always include engineering and on-call time in self-hosting costs.
- Caching and routing are often the cheapest cost reduction available.
- Agents need persisted state, risk-classified tools, human approval and hard limits.
