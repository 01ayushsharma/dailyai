Users write short, vague or conversational questions, and documents are written in a completely different style. Pre-retrieval techniques fix the query before it reaches the index. By the end of this lesson you will be able to implement query rewriting, multi-query expansion, HyDE and routing, and know when each is worth its extra model call.

## Query rewriting

The simplest and most valuable step. In a chat, "what about for laptops?" means nothing on its own; rewrite it into a standalone question using the conversation history. Rewriting can also fix spelling, expand acronyms and strip filler such as "hi, quick question".

Two related variants:

- **Decomposition** - split "Compare the UK and US return windows" into one sub-question per country, retrieve for each, then combine.
- **Step-back prompting** - ask a more general question first ("What is the returns policy?") to retrieve background the specific question needs.

## Multi-query expansion

One phrasing finds one neighbourhood of the vector space. Asking a model for three alternative phrasings, searching with each and merging the results raises recall, because a relevant chunk only has to match one of them.

## HyDE: hypothetical document embeddings

Questions and answers look different: "how long do refunds take?" versus "Refunds are processed within five working days." HyDE asks the model to write a plausible answer passage, then embeds that passage instead of the question. The fake answer sits closer to real answers in vector space. It does not matter if its facts are wrong - only the retrieved real documents reach the final prompt.

## Routing

Not every question should hit the same index. A router sends billing questions to the billing collection, technical ones to the support knowledge base, and greetings straight to the model with no retrieval. Routing can be rules, a small classifier or a cheap model call.

```python
from openai import OpenAI

CHAT_MODEL = "gpt-4o-mini"
client = OpenAI()  # reads OPENAI_API_KEY from the environment
ROUTES = {"billing": "invoices, payments, refunds", "technical": "errors, login, devices"}

def llm(prompt: str) -> str:
    out = client.chat.completions.create(model=CHAT_MODEL, temperature=0,
                                         messages=[{"role": "user", "content": prompt}])
    return out.choices[0].message.content.strip()

def multi_query(question: str, n: int = 3) -> list[str]:
    text = llm(f"Write {n} different search queries for this question, one per line, no numbering:\n{question}")
    return [question] + [q.strip() for q in text.splitlines() if q.strip()][:n]

def hyde(question: str) -> str:
    return llm(f"Write a short passage from a company policy that answers: {question}")

def route(question: str) -> str:
    options = "\n".join(f"{k}: {v}" for k, v in ROUTES.items())
    choice = llm(f"Choose the best index for the question. Reply with the name only.\n{options}\nQuestion: {question}")
    return choice if choice in ROUTES else "billing"

print(route("Why was I charged twice?"))  # billing
```

Note the fallback in `route`: never trust free-text model output to be a valid key. Structured outputs or a fixed default keep the pipeline safe.

## Choosing techniques

| Technique | Fixes | Extra cost |
|---|---|---|
| Rewriting | Vague or follow-up questions | One model call |
| Multi-query | Low recall from narrow phrasing | One call plus N searches |
| HyDE | Question and document styles differ | One call |
| Decomposition | Multi-part questions | One call plus N searches |
| Routing | Several distinct sources | One call or a classifier |

Every technique adds latency. Add one at a time and keep it only if your retrieval metrics improve.

## Common mistakes

- **Using HyDE for exact lookups.** For product codes or names the invented passage adds noise; plain keyword search wins.
- **Dropping the original question.** Always search with it as well as the rewrites.

## Practice

Write `standalone(history, question)` that rewrites a follow-up question into a self-contained one using `llm`.

**Solution**

```python
def standalone(history: list[str], question: str) -> str:
    convo = "\n".join(history)
    return llm(f"Rewrite the last question so it is fully self-contained. Reply with the question only.\n"
               f"Conversation:\n{convo}\nLast question: {question}")
```

## Key takeaways

- Fix the query before searching: rewrite follow-ups, decompose multi-part questions, step back for background.
- Multi-query and HyDE raise recall by searching from several points in vector space.
- Routing sends each question to the right index, or to none.
- Every technique costs latency, so measure before keeping it.
