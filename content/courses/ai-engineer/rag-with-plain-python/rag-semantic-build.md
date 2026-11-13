Keyword search fails when users and documents use different words. In this lesson you will swap BM25 for embeddings, rank documents with cosine similarity in NumPy, and tighten the answer prompt so every claim carries a citation. The documents are the same `DOCS` dictionary from the previous lesson.

## Where keyword search breaks

Ask the BM25 retriever "My laptop stopped working after a month" and it returns `shipping` and `returns`. Why? Both contain the phrase "working days". The warranty document - the right answer - shares no words with the query. Embeddings fix exactly this kind of failure.

## Step 1: embed the documents once

An embedding model turns text into a fixed-length vector. We embed every document at indexing time and keep the vectors in a NumPy matrix, one row per document. The OpenAI endpoint accepts a list, so one call embeds a whole batch.

```python
import numpy as np
from openai import OpenAI

EMBED_MODEL = "text-embedding-3-small"
CHAT_MODEL = "gpt-4o-mini"
client = OpenAI()  # reads OPENAI_API_KEY from the environment

def embed(texts: list[str]) -> np.ndarray:
    resp = client.embeddings.create(model=EMBED_MODEL, input=texts)
    return np.array([d.embedding for d in resp.data], dtype=np.float32)

IDS = list(DOCS)
MATRIX = embed([DOCS[i] for i in IDS])
print(MATRIX.shape)  # (4, 1536)
```

## Step 2: rank by cosine similarity

Cosine similarity measures the angle between two vectors: 1 means same direction, 0 means unrelated. Dividing the dot products by the vector lengths makes it independent of magnitude. NumPy scores the query against every row in one expression.

```python
def cosine(matrix: np.ndarray, vec: np.ndarray) -> np.ndarray:
    return matrix @ vec / (np.linalg.norm(matrix, axis=1) * np.linalg.norm(vec))

def search(query: str, k: int = 2, min_sim: float = 0.3) -> list[tuple[str, float]]:
    sims = cosine(MATRIX, embed([query])[0])
    top = np.argsort(sims)[::-1][:k]
    return [(IDS[i], round(float(sims[i]), 2)) for i in top if sims[i] >= min_sim]

print(search("My laptop stopped working after a month"))
# [('warranty', 0.46)]  - exact scores vary by model version
```

The `min_sim` threshold plays the role that "score above zero" played in BM25. Cosine scores are never exactly zero, so without a threshold every query would return something, however irrelevant. Tune it by looking at scores for questions you know are off-topic.

## Step 3: a stricter grounded prompt

Numbered sources make citations short and easy to verify. The rules forbid outside knowledge and define the exact refusal text, so your code can detect it.

```python
RULES = ("Answer using only the numbered sources. Cite every claim like [1]. "
         "If the sources do not contain the answer, reply exactly: I don't know.")

def answer(question: str) -> str:
    hits = search(question)
    if not hits:
        return "I don't know."
    sources = "\n".join(f"[{n}] {DOCS[d]}" for n, (d, _) in enumerate(hits, start=1))
    msgs = [{"role": "system", "content": RULES},
            {"role": "user", "content": f"Sources:\n{sources}\n\nQuestion: {question}"}]
    out = client.chat.completions.create(model=CHAT_MODEL, messages=msgs, temperature=0)
    return out.choices[0].message.content

print(answer("My laptop stopped working after a month"))
# Manufacturing faults are covered by a two-year warranty, but accidental damage is not [1].
```

## Common mistakes

- **Re-embedding documents on every query.** Embed once, store the matrix, and only embed the query per request.
- **Mixing models.** Query and document vectors must come from the same embedding model, or the scores are meaningless.
- **No threshold.** Semantic search always finds a "nearest" document, even for nonsense.

## Practice

OpenAI embeddings are already unit length, but other models are not. Pre-normalise `MATRIX` once so that search becomes a single dot product.

**Solution**

```python
UNIT = MATRIX / np.linalg.norm(MATRIX, axis=1, keepdims=True)
def fast_sims(query: str) -> np.ndarray:
    q = embed([query])[0]
    return UNIT @ (q / np.linalg.norm(q))  # identical to cosine(MATRIX, q)
```

## Key takeaways

- Embeddings retrieve by meaning, fixing the vocabulary mismatch that defeats keyword search.
- Embed documents once at indexing time; embed only the query per request, with the same model.
- Cosine similarity is a dot product of normalised vectors, so it is one line of NumPy.
- Add a similarity threshold and an exact refusal phrase so the system can say "I don't know".
