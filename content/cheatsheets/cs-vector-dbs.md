# Vector Databases Cheat Sheet

## What a vector DB does
Stores embeddings (arrays of floats) with metadata and answers **nearest-neighbour** queries: "give me the k vectors closest to this one". Exact search compares against every vector; production systems use **approximate** nearest-neighbour (ANN) indexes that trade a little recall for a lot of speed.

## Distance metrics
| Metric | Notes |
|---|---|
| **Cosine similarity** | Compares direction, ignores length. Default for text embeddings. |
| **Dot product** | Same ranking as cosine when vectors are normalised; faster. |
| **Euclidean (L2)** | Straight-line distance; use when the model was trained for it. |

Use the metric the embedding model recommends, and the same one at index and query time.

## Index types
| Index | How it works | Trade-off |
|---|---|---|
| **Flat** | Brute-force scan | Exact, slow beyond ~100k vectors |
| **HNSW** | Layered graph, greedy walk | Fast, high recall, **memory heavy**; tune `M`, `ef_construction`, `ef_search` |
| **IVF** | Cluster vectors, search the nearest clusters | Less memory; tune `nlist`, `nprobe` |
| **PQ / SQ** | Compress vectors (product / scalar quantisation) | Big memory savings, some recall loss |
| **DiskANN-style** | Graph index kept mostly on SSD | Huge datasets on a small RAM budget |

Higher `ef_search` / `nprobe` means better recall and higher latency. Measure **recall@k against an exact search** on your own data.

## Sizing in one line
`memory ≈ vectors × dimensions × 4 bytes` (float32), plus index overhead (HNSW adds roughly 20-50%).
Example: 1M vectors × 1536 dims × 4 B ≈ **6.1 GB** before the index.

## Metadata filtering
- **Pre-filter**: restrict candidates first, then search. Accurate, needs index support.
- **Post-filter**: search, then drop non-matching results. Can return fewer than k.
- Always filter by tenant / ACL **inside the database**, never after retrieval.

## Picking a store
| Option | Good fit |
|---|---|
| **pgvector** | Already on Postgres; up to a few million vectors; need SQL joins and transactions |
| **Qdrant / Weaviate / Milvus** | Larger scale, rich filtering, built-in hybrid search |
| **Pinecone** | Fully managed, minimal operations |
| **FAISS / Chroma** | Local prototypes, notebooks, embedded use |
| **Elasticsearch / OpenSearch** | Already running search; keyword + vector in one place |

## Checklist before production
- Store the **embedding model name and version** with each vector; re-embed everything when you change models.
- Keep the source text and a stable document ID so updates and deletes work.
- Use hybrid search (vector + BM25) for IDs, codes and rare terms.
- Back up the index or keep the pipeline able to rebuild it.
- Test recall and p95 latency with realistic filters and load.
