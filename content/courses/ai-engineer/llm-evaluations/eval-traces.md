You cannot fix failures you have never looked at. In this lesson you will learn how to capture traces of every LLM call, review them systematically, and turn messy observations into a short list of failure categories that tell you what to evaluate and fix first.

## What a trace is

A trace is a complete record of one request through your system: the user input, the exact prompt, the response and metadata. For RAG or agent systems it also holds retrieved documents and every tool call. Good traces let you answer "why did the bot say that?" weeks later. Record at least:

- an id, timestamp, model name and settings
- the user input and conversation history
- intermediate steps such as retrieved chunks or tool calls
- the final output, latency and token counts

Observability platforms do this for you, but a JSON Lines file is enough to start.

```python
import json, time, uuid
from openai import OpenAI
client = OpenAI()  # reads OPENAI_API_KEY from the environment

def answer(question: str) -> str:
    start = time.time()
    msgs = [{"role": "system", "content": "You are Acme Broadband support. Be brief."},
            {"role": "user", "content": question}]
    resp = client.chat.completions.create(model="gpt-4o-mini", temperature=0, messages=msgs)
    out = resp.choices[0].message.content
    trace = {"id": str(uuid.uuid4()), "ts": start, "messages": msgs, "output": out,
             "latency_s": round(time.time() - start, 2), "tokens": resp.usage.total_tokens}
    open("traces.jsonl", "a", encoding="utf-8").write(json.dumps(trace) + "\n")
    return out
```

## Error analysis: read before you measure

Error analysis is the most valuable and most skipped step in LLM evaluation. Read a sample of real traces and record what went wrong before choosing any metric.

### Step 1: open coding

Take 50 to 100 traces: a random sample plus some flagged by users. For each, write a short free-text note on the first thing that went wrong, or "fine". Do not use a predefined list yet. Notes might read "quoted the old price", "treated a business customer as a home user", "correct but three paragraphs long" or "invented a router model". The reviewer should know the domain - often a product manager or support lead.

### Step 2: group into failure categories

Cluster the notes into a handful of categories (sometimes called axial coding):

| Failure category | Example note | Count |
|---|---|---|
| Wrong or outdated facts | quoted old price | 14 |
| Style or length | far too long | 11 |
| Ignored user context | business treated as home | 9 |
| Hallucinated entity | invented router model | 6 |

### Step 3: count and prioritise

Store a category label per trace in a spreadsheet or a `label` field, then count with `collections.Counter`. Weigh frequency by impact: a wrong price hurts more than a long answer even if it is rarer. The top categories become your first evals, and often point straight at fixes such as updating the knowledge base or adding one line to the prompt.

## Common mistakes

- Writing an LLM judge for generic "helpfulness" before reading a single trace. Generic criteria miss your real failures.
- Reviewing only complaint traces, which skews the picture.
- Doing it once. Repeat after significant changes, because fixing one failure often reveals the next.

## Practice

Load `traces.jsonl` and print the latency and output start of the three slowest traces.

**Solution**

```python
import json

traces = [json.loads(l) for l in open("traces.jsonl", encoding="utf-8")]
for t in sorted(traces, key=lambda t: t["latency_s"], reverse=True)[:3]:
    print(t["latency_s"], t["output"][:60])
```

## Key takeaways

- A trace records everything about one request, including intermediate steps.
- Error analysis means reading traces, writing open notes, then grouping them into failure categories.
- Weigh categories by frequency and impact to decide which evals and fixes come first.
- Repeat the process after changes, because the failure landscape shifts.
