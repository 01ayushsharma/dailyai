# RAG Cheat Sheet

## The pipeline
```text
Ingest:   documents -> clean -> chunk -> embed -> store (vector DB + metadata)
Query:    question -> (rewrite) -> embed -> retrieve top-k -> (rerank) -> prompt -> LLM -> answer + citations
```

## Chunking
| Strategy | Use when |
|---|---|
| Fixed size (300-800 tokens, 10-15% overlap) | Good default |
| Recursive by headings/paragraphs | Structured docs, markdown, HTML |
| Semantic chunking | Topic shifts matter, worth the extra cost |
| Parent-child | Retrieve small chunks, feed larger parent for context |

## Retrieval upgrades (in order of payoff)
1. **Hybrid search** - BM25 keyword + vector, merged with Reciprocal Rank Fusion.
2. **Reranker** - cross-encoder rescoring of top 20-50 -> keep top 5.
3. **Query rewriting / HyDE** - fix vague or conversational queries.
4. **Metadata filters** - restrict by tenant, date, doc type.
5. **Contextual chunks** - prepend a document summary to each chunk before embedding.

## Common failure modes
- Answer is in the corpus but not retrieved -> improve chunking, hybrid search, rewrite.
- Retrieved but ignored -> fewer, better chunks; move key context nearer the question.
- Hallucination despite context -> instruct "answer only from context, else say you don't know"; require citations.
- Stale data -> incremental re-indexing with document versions.

## Metrics
- Retrieval: **recall@k, MRR, nDCG**
- Generation: **faithfulness, answer relevance, context precision** (RAGAS-style), plus human spot checks.
