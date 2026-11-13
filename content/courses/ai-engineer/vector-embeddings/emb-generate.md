Choosing an embedding model is one of the few RAG decisions that is expensive to reverse: change it and you must re-embed everything. This lesson shows how to generate embeddings efficiently, both through an API and locally, and gives you a checklist for picking a model.

## Generating embeddings through an API

The OpenAI embeddings endpoint takes a list of strings and returns one vector per string, in order. Send batches rather than one call per text - it is far faster and cheaper on rate limits. The `text-embedding-3` models also accept a `dimensions` argument that returns shorter vectors, already normalised to unit length.

```python
import numpy as np
from openai import OpenAI
EMBED_MODEL = "text-embedding-3-small"
client = OpenAI()  # reads OPENAI_API_KEY from the environment
def embed_batch(texts: list[str], dims: int = 512, batch_size: int = 256) -> np.ndarray:
    vectors = []
    for i in range(0, len(texts), batch_size):
        resp = client.embeddings.create(model=EMBED_MODEL, input=texts[i:i + batch_size], dimensions=dims)
        vectors.extend(d.embedding for d in resp.data)
    return np.array(vectors, dtype=np.float32)

vecs = embed_batch(["refund policy", "how do I return an item?"])
print(vecs.shape, np.linalg.norm(vecs, axis=1).round(3))  # (2, 512) [1. 1.]
```

## Generating embeddings locally

Open models from the Sentence Transformers library (built on BERT-style encoders) run on your own machine. There is no per-call cost and no data leaves your network, which matters for sensitive documents.

```python
from sentence_transformers import SentenceTransformer
LOCAL_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
model = SentenceTransformer(LOCAL_MODEL)
vecs = model.encode(["refund policy", "how do I return an item?"], normalize_embeddings=True)
print(vecs.shape)  # (2, 384)
```

The same idea extends beyond text. CLIP-style models embed images and text into one shared space, so a text query can find a photo. Audio and video are usually embedded per segment or frame with a model trained for that medium.

## Choosing a model

Work through these questions in order:

- **Quality on your data.** Leaderboards such as MTEB are a starting point. Build 20-50 real questions with known correct documents and measure recall for each candidate.
- **Languages.** Cross-language search needs a multilingual model; English-only models place translations far apart.
- **Dimensions.** More dimensions can capture more nuance but cost storage and search speed. A million 1,536-float vectors take about 6 GB.
- **Cost, privacy and hosting.** API models charge per token; local models cost hardware, but data never leaves your network.
- **Normalisation.** Know whether vectors come back unit length. If not, normalise them or use cosine.

| | API model (e.g. text-embedding-3-small) | Local model (e.g. MiniLM) |
|---|---|---|
| Setup | API key | Download and run |
| Running cost | Per token | Your hardware |
| Data leaves your network | Yes | No |
| Typical dimensions | 512-3,072 (adjustable) | 384-1,024 |

## Common mistakes

- **Embedding one text per request.** Batch, and cache results keyed by a hash of the text so unchanged chunks are never re-embedded.
- **Upgrading the model for queries only.** Every stored vector must come from the same model and dimension setting as the query.

## Practice

Write `cached_embed(texts)` that only calls `embed_batch` for texts not already in a dictionary cache.

**Solution**

```python
CACHE: dict[str, np.ndarray] = {}
def cached_embed(texts: list[str]) -> np.ndarray:
    missing = [t for t in dict.fromkeys(texts) if t not in CACHE]
    if missing:
        CACHE.update(zip(missing, embed_batch(missing)))
    return np.stack([CACHE[t] for t in texts])
```

## Key takeaways

- Batch embedding calls and cache results; never re-embed unchanged text.
- API models are simple and strong; local models give privacy and zero per-call cost.
- Choose by measured recall on your own questions, then languages, dimensions, cost and privacy.
- Query and document vectors must always come from the same model and settings.
