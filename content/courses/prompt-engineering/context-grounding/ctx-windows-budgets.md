## Why this matters

Every model call has a hard limit on how much text it can handle, and every token you send costs money and adds delay. As apps grow, prompts fill up with system rules, chat history, retrieved documents and examples, until something gets cut off or the bill surprises you. **Context engineering** starts with treating the context window as a budget: deciding what goes in, how much of each, and what gets left out.

## The idea

The **context window** is the maximum number of tokens a model can process in one call, counting both the input you send and the output it writes. Sizes vary widely between models, from a few thousand tokens to hundreds of thousands or more. Check the documentation for the exact limit of the model you use.

Three reasons not to simply fill the window:

1. **Cost and latency** grow with input size. Sending a whole manual for every question is slow and expensive.
2. **Quality can drop** with lots of irrelevant text. The model has to find the useful part among distractions (the next lesson covers where it looks hardest).
3. **Output needs room.** If the input uses nearly the whole window, the reply gets cut short.

So plan a **token budget**: a fixed allowance for each part of the prompt.

```text
Context window (example: 16,000 tokens)
+----------------------+---------+----------------+------------------+------------------+
| system + rules 800   | ex. 600 | history 3,000  | documents 8,000  | reply reserve 2,000 | + safety margin
+----------------------+---------+----------------+------------------+------------------+
```

Each part gets a cap. When a part is over its cap, you **trim** it by a rule you chose in advance:

| Part | Typical trimming rule |
|---|---|
| System prompt | Keep it all; make it shorter by editing, not by cutting at runtime. |
| Examples | Use fewer or shorter examples, or pick only the most relevant. |
| Chat history | Keep the latest turns; summarise older ones (see the memory lesson). |
| Documents | Send only the most relevant chunks, not whole files. |
| Reply reserve | Set `max_tokens` and keep that much free. |

Count with a tokenizer, not by characters. For OpenAI models, `tiktoken` gives exact counts; for others it is a reasonable estimate, so leave a safety margin of around 10%.

## Example

A small budget helper that builds a prompt from parts, trims history from the oldest end and documents from the least relevant end, and reports what it used:

```python
# context_budget.py
import os
import tiktoken
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
enc = tiktoken.get_encoding("o200k_base")

BUDGET = {"history": 1500, "documents": 3000}
REPLY_RESERVE = 500


def tokens(text: str) -> int:
    return len(enc.encode(text))


def fit_from_end(items: list[str], limit: int) -> list[str]:
    """Keep the last items (newest) that fit within limit tokens."""
    kept, used = [], 0
    for item in reversed(items):
        cost = tokens(item)
        if used + cost > limit:
            break
        kept.insert(0, item)
        used += cost
    return kept


def fit_from_start(items: list[str], limit: int) -> list[str]:
    """Keep the first items (most relevant) that fit within limit tokens."""
    kept, used = [], 0
    for item in items:
        cost = tokens(item)
        if used + cost > limit:
            break
        kept.append(item)
        used += cost
    return kept


system = "You answer questions about the CityBikes rental scheme. Use only the documents provided."
history = [f"user: question {i} about bike {i}\nassistant: answer {i} " + "detail " * 60 for i in range(1, 30)]
documents = [  # already sorted by relevance, most relevant first
    "Bikes can be hired from any dock with the app. The first 30 minutes of each ride are free for members.",
    "Members pay Rs 499 per year. Non-members pay Rs 25 per 30 minutes.",
    "Docks close for maintenance on the first Monday of each month from 6am to 8am.",
] + ["Old FAQ entry: " + "filler " * 200 for _ in range(20)]
question = "How much does a 45-minute ride cost for a member?"

kept_history = fit_from_end(history, BUDGET["history"])
kept_docs = fit_from_start(documents, BUDGET["documents"])

messages = [
    {"role": "system", "content": system},
    {"role": "user", "content": "Earlier conversation:\n" + "\n".join(kept_history)},
    {"role": "user", "content": "Documents:\n" + "\n---\n".join(kept_docs) + f"\n\nQuestion: {question}"},
]
used = sum(tokens(m["content"]) for m in messages)
print(f"history {len(kept_history)}/{len(history)} turns, docs {len(kept_docs)}/{len(documents)}, input ~{used} tokens")

reply = client.chat.completions.create(model=MODEL, messages=messages, max_tokens=REPLY_RESERVE, temperature=0)
print(reply.choices[0].message.content)
print("Actual input tokens:", reply.usage.prompt_tokens)
```

Expected output (counts will differ slightly):

```text
history 20/29 turns, docs 17/23, input ~4520 tokens
For members, the first 30 minutes are free, so you pay for the remaining 15 minutes ...
Actual input tokens: 4535
```

The answer itself depends on a gap in the documents: the scheme only states the non-member rate, so a careful model should say the member price for the extra 15 minutes is not given. That is the next problem to solve (grounding). Here, notice the mechanics: old turns and low-relevance documents were dropped by rule, the three useful documents stayed, and the estimate closely matches what the API reports.

Also note that most of the 17 kept documents are still filler. Budgets control size; **relevance** decides what is worth including. The grounding lesson covers retrieval.

## Common mistakes

- **Sending everything because it fits.** A bigger window is not a reason to fill it; irrelevant text costs money and can distract.
- **No room for the reply.** Always reserve output tokens and set `max_tokens`.
- **Trimming by characters.** Character cuts can split words and misjudge cost. Count tokens.
- **Cutting from the wrong end.** For history, drop the oldest; for ranked documents, drop the least relevant.
- **Forgetting hidden parts.** Tool definitions, schemas and examples all count towards the window.

## Try it

Set `BUDGET["documents"]` to 200 and run again.

Expected result: only the three short documents are kept (all filler entries are dropped because each one alone is too big), the input token count drops sharply, and the answer still uses the membership and pricing facts.

## Recap

- The context window caps input plus output tokens in one call.
- Treat it as a budget: a cap for each prompt part and a reserve for the reply.
- Trim by rule: oldest history first, least relevant documents first.
- Count with a tokenizer and keep a safety margin.
- Budgets control size; relevance decides what deserves the space.
