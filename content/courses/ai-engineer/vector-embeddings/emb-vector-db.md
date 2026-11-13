A NumPy matrix works for a few thousand chunks, not ten million. Vector databases store embeddings with text and metadata, search them in milliseconds using approximate indexes, and filter by fields such as region. This lesson explains those indexes intuitively and walks through a Chroma example.

## Why brute force stops scaling

Exact search compares the query with every stored vector - at a million 1,536-dimensional vectors, 1.5 billion multiplications per query. Vector databases instead use **approximate nearest neighbour** (ANN) indexes, trading a little **recall** (the share of true top-k results returned) for huge speed. Well-tuned indexes reach 95-99%.

## HNSW and IVF in plain terms

**HNSW (Hierarchical Navigable Small World)** builds a layered graph in which each vector links to its near neighbours. The top layer has few nodes and long links, like motorways; lower layers add more nodes and shorter links, like local roads. A search starts at the top, greedily hops towards the query, then drops a layer and repeats. It is fast and accurate but memory-hungry, and is the default in most databases.

**IVF (Inverted File index)** clusters the vectors into, say, 1,000 groups. A query is compared with the cluster centres first, then only the few closest clusters (the `nprobe` setting) are searched. It uses less memory and pairs well with compression for very large collections.

| | HNSW | IVF |
|---|---|---|
| Idea | Navigate a neighbour graph | Search only the nearest clusters |
| Speed and recall | Excellent | Good, tune `nprobe` |
| Memory | Higher | Lower |
| Needs training step | No | Yes (clustering) |

## Metadata filtering

Similarity alone cannot know that a UK customer should not see the US policy. Store metadata with every chunk - source, region, date, access level - and filter at query time. Filtering is also a security control: never rely on the model to ignore forbidden documents.

## A small Chroma example

Chroma is an open-source vector database that runs in-process. Given raw documents, it embeds them with a small built-in local model; in production you would usually pass your own embeddings.

```python
import chromadb

client = chromadb.PersistentClient(path="./chroma_db")
col = client.get_or_create_collection("policies", metadata={"hnsw:space": "cosine"})
col.upsert(
    ids=["uk-returns", "us-returns", "uk-warranty", "us-warranty"],
    documents=["UK customers can return items within 30 days for a full refund.",
               "US customers can return items within 60 days for store credit.",
               "UK electronics carry a two-year warranty against manufacturing faults.",
               "US electronics carry a one-year limited warranty."],
    metadatas=[{"region": "uk", "topic": "returns"}, {"region": "us", "topic": "returns"},
               {"region": "uk", "topic": "warranty"}, {"region": "us", "topic": "warranty"}],
)
q = "my laptop broke after a month"
print(col.query(query_texts=[q], n_results=2)["ids"][0])
# ['us-warranty', 'uk-warranty']
print(col.query(query_texts=[q], n_results=2, where={"region": "uk"})["ids"][0])
# ['uk-warranty', 'uk-returns']
```

Without the filter, the wrong country's policy ranks first. Chroma reports cosine distance (1 minus similarity), so lower is better, and `upsert` makes re-running indexing safe.

## Common mistakes

- **Filtering after retrieval.** Discarding non-UK results from the top 5 can leave nothing. Filter inside the query.
- **Forgetting to delete.** When a source changes, remove its old chunks or stale answers keep appearing.

## Practice

Query only UK warranty documents by combining two conditions in the filter.

**Solution**

```python
where = {"$and": [{"region": "uk"}, {"topic": "warranty"}]}
print(col.query(query_texts=[q], n_results=1, where=where)["ids"][0])  # ['uk-warranty']
```

## Key takeaways

- Vector databases use approximate indexes to search millions of vectors quickly, trading a little recall for speed.
- HNSW navigates a layered neighbour graph; IVF searches only the closest clusters.
- Store metadata with every chunk and filter inside the query, for relevance and for access control.
- Use upserts and deletes so the index stays in sync with your sources.
