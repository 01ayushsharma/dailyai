A retrieval-augmented generation (RAG) prototype is easy; keeping one correct as documents change is the real work. In this lesson you will learn to treat a RAG pipeline as an operational system: scoping the corpus, managing chunking and re-indexing, running the vector store, and versioning prompts through a proper lifecycle.

## Scoping the corpus

The quality of a RAG system is capped by what is in its index. Before tuning anything, decide:

- **Which sources** are authoritative. Indexing every wiki page, including outdated drafts, guarantees contradictory answers.
- **Who owns each source** and how often it changes.
- **Who may see what.** If a document has access restrictions, retrieval must enforce them, typically by storing permissions as metadata and filtering at query time.

A narrow, well-owned corpus beats a large, messy one.

## Chunking and re-indexing

Chunking splits documents into retrievable pieces. There is no universal best size; a few hundred tokens with some overlap is a common starting point, then measure retrieval quality on your evaluation set.

The operational problem is change. When a document is edited, its old chunks must be removed and new ones added, or the model will retrieve stale text. A reliable pattern is to give every chunk a stable ID derived from its source and position, and a content hash to detect changes.

```python
import hashlib


def chunk_text(text: str, size: int = 800, overlap: int = 100) -> list[str]:
    step = size - overlap
    return [text[i : i + size] for i in range(0, max(len(text), 1), step)]


def build_chunks(doc_id: str, text: str, chunker_version: str = "v2") -> list[dict]:
    chunks = []
    for n, piece in enumerate(chunk_text(text)):
        chunks.append({
            "id": f"{doc_id}:{chunker_version}:{n}",
            "hash": hashlib.sha256(piece.encode()).hexdigest()[:16],
            "text": piece,
            "metadata": {"doc_id": doc_id, "chunker": chunker_version},
        })
    return chunks


print([c["id"] for c in build_chunks("handbook.md", "x" * 2000)])
```

On each sync, compare hashes: re-embed only changed chunks and delete IDs that no longer exist. Including the chunker version in the ID means changing your chunking strategy produces a clean, separate set of chunks.

## Vector-store operations

Treat the vector store like a database, because it is one.

- **Re-embedding** - switching embedding model makes old vectors incompatible. Build a new index alongside the old one, evaluate it, then switch reads over (a blue-green swap) rather than mutating in place.
- **Backups and rebuilds** - keep the source documents and pipeline code so you can rebuild the index from scratch.
- **Metadata filters** - store document ID, source, date and permissions so you can filter, delete and audit.
- **Monitoring** - track index size, query latency and the share of queries that return low-similarity results.

## Prompts have a lifecycle

Prompts are code that happens to be written in English. Give them the same discipline.

| Stage | What happens |
|---|---|
| Draft | Written and tried locally against a few examples |
| Evaluated | Run against the full eval set; scores recorded |
| Staged | Deployed to a small share of traffic or an internal group |
| Production | Default version, pinned by ID |
| Retired | Kept for audit and rollback, no longer served |

Store prompts in version control or a prompt registry, refer to them by name and version (`support_answer@v7`), and log the version with every request. When quality drops you can then answer "what changed?" immediately and roll back by changing one value.

## Common mistakes

- Re-indexing by appending only, so deleted or edited documents keep resurfacing.
- Changing the embedding model in place and silently mixing incompatible vectors.
- Editing a production prompt directly with no version or evaluation record.

## Practice

A policy document is edited and one paragraph removed. Using the hash-and-ID scheme above, what should the sync job do?

**Solution**

```text
Rebuild chunks for the document, compare IDs and hashes with the index,
re-embed chunks whose hash changed, and delete chunk IDs that no longer
exist so the removed paragraph cannot be retrieved.
```

## Key takeaways

- Scope the corpus to authoritative, owned sources and enforce permissions at retrieval.
- Stable chunk IDs plus content hashes make incremental re-indexing safe.
- Change embedding models with a side-by-side rebuild and swap, never in place.
- Version prompts, log the version per request, and move them through a defined lifecycle.
