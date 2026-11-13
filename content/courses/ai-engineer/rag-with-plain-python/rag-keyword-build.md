Time to build a working RAG system with nothing but the standard library and the OpenAI SDK. You will write a tokeniser, a BM25 ranker and a grounded answer function, and you will understand every line because no framework is hiding anything.

## Step 1: documents, tokens and statistics

The knowledge base is four short policy documents whose keys double as citation ids. In a real system these would be chunks loaded from files.

The tokeniser lowercases text, keeps alphanumeric words and drops stop words. At indexing time we precompute each document's tokens, the average length and the inverse document frequency (IDF) of every word.

## Step 2: BM25 scoring

BM25 is the ranking function behind most keyword search engines. For each query word it multiplies:

- **IDF** - rare words score higher than common ones.
- **Saturated term frequency** - repeats help with diminishing returns (controlled by `k1`), and `b` penalises long documents so they do not win just by containing more words.

```python
import math, re
from collections import Counter

DOCS = {
    "returns": "Items can be returned within 30 days of delivery. Refunds go back to the original payment method within 5 working days.",
    "shipping": "Standard delivery takes 3 to 5 working days. Shipping is free on orders over 50 GBP.",
    "warranty": "Electronics include a two-year warranty covering manufacturing faults but not accidental damage.",
    "accounts": "To reset your password, open the sign-in page and choose Forgot password. A reset link is emailed to you.",
}
STOP = set("a an and are be can do how i is it my of on or the to what when you your".split())
def tokenise(text: str) -> list[str]:
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP]
TOKS = {d: tokenise(t) for d, t in DOCS.items()}
AVG_LEN = sum(map(len, TOKS.values())) / len(TOKS)
DF = Counter(w for toks in TOKS.values() for w in set(toks))
IDF = {w: math.log(1 + (len(TOKS) - f + 0.5) / (f + 0.5)) for w, f in DF.items()}

def bm25(query: str, toks: list[str], k1: float = 1.5, b: float = 0.75) -> float:
    tf, norm = Counter(toks), k1 * (1 - b + b * len(toks) / AVG_LEN)
    return sum(IDF.get(w, 0) * tf[w] * (k1 + 1) / (tf[w] + norm) for w in tokenise(query))

def search(query: str, k: int = 2) -> list[tuple[str, float]]:
    ranked = sorted(((bm25(query, t), d) for d, t in TOKS.items()), reverse=True)
    return [(d, round(s, 2)) for s, d in ranked[:k] if s > 0]

print(search("Is delivery free?"))       # [('shipping', 1.91), ('returns', 0.63)]
print(search("Can I pay with crypto?"))  # []
```

"Delivery" also appears in the returns policy, so it ranks second with a lower score. Documents scoring zero are dropped, which matters next.

## Step 3: grounded generation

The top hits go to a chat model with strict rules: answer only from context, cite ids, otherwise say "I don't know". If retrieval finds nothing we skip the model entirely - cheaper, and no chance of a hallucinated answer.

```python
from openai import OpenAI
CHAT_MODEL = "gpt-4o-mini"
client = OpenAI()  # reads OPENAI_API_KEY from the environment
RULES = "Answer only from the context and cite sources like [returns]. If the context lacks the answer, reply: I don't know."
def answer(question: str) -> str:
    hits = search(question)
    if not hits:
        return "I don't know."
    context = "\n".join(f"[{d}] {DOCS[d]}" for d, _ in hits)
    msgs = [{"role": "system", "content": RULES},
            {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {question}"}]
    out = client.chat.completions.create(model=CHAT_MODEL, messages=msgs, temperature=0)
    return out.choices[0].message.content

print(answer("How long do refunds take?"))
# Refunds go back to your original payment method within 5 working days [returns].
```

## Common mistakes

- **No stemming** - "refund" will not match "refunds". Add a stemmer or at least strip plurals.
- **Calling the model with empty context** - it will often answer from memory anyway.
- **Trusting citations blindly** - check every cited id was in the context you sent.

## Practice

Write `retrieve(question, k, min_score)` that drops hits below `min_score`, so weak matches never reach the prompt.

**Solution**

```python
def retrieve(question: str, k: int = 2, min_score: float = 0.5) -> list[tuple[str, float]]:
    return [(d, s) for d, s in search(question, k) if s >= min_score]
print(retrieve("Is delivery free?", min_score=1.0))  # [('shipping', 1.91)]
```

## Key takeaways

- A complete keyword RAG system fits in about 40 lines of plain Python.
- BM25 rewards rare query words and repeats, with diminishing returns and a length penalty.
- Grounding comes from prompt rules plus refusing to call the model when retrieval finds nothing.
- Keep ids on every document so answers can cite sources.
