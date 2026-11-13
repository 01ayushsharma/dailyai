Retrieval in a strong RAG system usually happens in two passes: a fast, broad first pass that finds candidates, and a slower, precise second pass that orders and trims them. This lesson shows how to combine keyword and vector results with reciprocal rank fusion, rerank with a cross-encoder, and compress context before generation.

## Hybrid search

BM25 nails exact terms such as error codes; embeddings catch paraphrases. Hybrid search runs both and merges the lists. The difficulty is that their scores are on different scales - a BM25 score of 7.2 and a cosine of 0.41 cannot be added meaningfully.

**Reciprocal rank fusion (RRF)** sidesteps this by ignoring scores and using only rank positions. Each list gives a document `1 / (k + rank)`, and the contributions are summed. The constant `k` (60 by convention) stops the top position from dominating. Documents that appear high in both lists rise to the top.

```python
def rrf(rankings: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for ranking in rankings:
        for rank, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1 / (k + rank)
    return sorted(scores.items(), key=lambda kv: kv[1], reverse=True)

bm25_ids = ["err-502", "proxy-timeouts", "login-help"]
vector_ids = ["gateway-errors", "err-502", "proxy-timeouts"]
for doc_id, score in rrf([bm25_ids, vector_ids]):
    print(doc_id, round(score, 4))
# err-502 0.0325 / proxy-timeouts 0.032 / gateway-errors 0.0164 / login-help 0.0159
```

`err-502` wins because both retrievers found it, even though it was only second in the vector list. RRF needs no tuning or score normalisation, which is why it is the default fusion method in many search engines.

## Reranking with a cross-encoder

The embedding models used for retrieval are **bi-encoders**: query and document are embedded separately, which is what makes pre-computing and fast search possible. A **cross-encoder** reads the query and a document together in one pass, so it can judge relevance far more precisely - but it must run once per candidate at query time. The standard pattern is to retrieve 20-50 candidates cheaply, rerank them, and keep the top 3-5.

```python
from sentence_transformers import CrossEncoder

RERANK_MODEL = "cross-encoder/ms-marco-MiniLM-L-6-v2"
reranker = CrossEncoder(RERANK_MODEL)

def rerank(query: str, docs: list[str], top_n: int = 3) -> list[str]:
    scores = reranker.predict([(query, d) for d in docs])
    return [d for _, d in sorted(zip(scores, docs), reverse=True)][:top_n]
```

Hosted rerank APIs work the same way: send the query and candidates, get back relevance scores.

## Context compression

Even well-ranked chunks contain sentences irrelevant to the question. Compression removes them before generation, which cuts cost and keeps the model focused. Options range from cheap to thorough:

- drop chunks below a rerank score threshold;
- keep only sentences that relate to the query;
- ask a small model to extract the relevant sentences from each chunk.

Also remove near-duplicate chunks, and place the strongest evidence at the start or end of the context, where models attend most reliably.

## Common mistakes

- **Reranking too few candidates.** If the right chunk is not in the first-pass results, no reranker can recover it.
- **Adding raw BM25 and cosine scores.** Different scales make the sum meaningless; fuse by rank.

## Practice

Write `compress(query, passage)` that keeps only the sentences sharing at least one word with the query.

**Solution**

```python
import re

def compress(query: str, passage: str) -> str:
    words = lambda s: set(re.findall(r"[a-z0-9]+", s.lower()))
    return " ".join(s for s in re.split(r"(?<=[.!?])\s+", passage) if words(query) & words(s))

print(compress("gift card refunds", "Returns within 30 days. A receipt is required. Gift cards cannot be refunded."))
# Gift cards cannot be refunded.
```

## Key takeaways

- Hybrid search combines keyword precision on exact terms with semantic recall on paraphrases.
- Reciprocal rank fusion merges ranked lists by position, so score scales do not matter.
- Retrieve broadly with bi-encoders, then rerank a short list with a cross-encoder.
- Compress and deduplicate context so the model sees only relevant evidence.
