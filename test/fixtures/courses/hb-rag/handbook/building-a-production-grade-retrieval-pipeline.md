Chapter 1 ended with a list of ways naive RAG fails. This chapter fixes them stage by stage, in the order data flows, with the intuition, the decision you must make, code where it helps, and what goes wrong in practice.

Throughout, we draw on **a production-style HR assistant project** built by the author: 30 HR documents in four formats (including a scanned memo with no text layer), three versions of the leave policy, regional addenda for India, the US and Germany, an out-of-date FAQ, HR-only salary documents, and a wiki page with a planted prompt-injection instruction. The documents contradict each other on purpose. The corpus is small (145 chunks), but the problems are exactly the ones you meet at scale. Its design principle runs through this chapter: **the LLM interprets and writes; code enforces every rule that has a correct answer** - access control, which version wins, the token budget and citation validity.

<figure class="diagram">
<svg viewBox="0 0 760 370" role="img" aria-labelledby="ret-t ret-d">
<title id="ret-t">Filter-before-rank hybrid retrieval</title><desc id="ret-d">The rewritten query first passes an eligibility filter on tenant, role, region and date. Only eligible chunks are searched, by BM25 and by dense vectors in parallel. The two ranked lists are fused with reciprocal rank fusion. Fused candidates pass a relevance gate, are reranked by a cross-encoder, packed into a token budget, and sent to the LLM, which must cite or refuse.</desc>
<defs><marker id="ah-ret" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="28">STAGE 1: FIND CANDIDATES</text>
<rect class="d-box alt" x="30" y="110" width="120" height="58" rx="10"/><text class="d-txt" x="90" y="135">Query</text><text class="d-sub" x="90" y="152">rewritten</text>
<rect class="d-box warn" x="180" y="110" width="130" height="58" rx="10"/><text class="d-txt" x="245" y="135">Filter first</text><text class="d-sub" x="245" y="152">tenant, role, date</text>
<rect class="d-box" x="345" y="40" width="130" height="58" rx="10"/><text class="d-txt" x="410" y="65">BM25</text><text class="d-sub" x="410" y="82">exact terms, top 40</text>
<rect class="d-box" x="345" y="180" width="130" height="58" rx="10"/><text class="d-txt" x="410" y="205">Dense vectors</text><text class="d-sub" x="410" y="222">meaning, top 40</text>
<rect class="d-box" x="510" y="110" width="130" height="58" rx="10"/><text class="d-txt" x="575" y="135">Fuse (RRF)</text><text class="d-sub" x="575" y="152">ranks, not scores</text>
<path class="d-line" d="M150 139H178" marker-end="url(#ah-ret)"/>
<path class="d-line" d="M310 125H327V69H343" marker-end="url(#ah-ret)"/>
<path class="d-line" d="M310 153H327V209H343" marker-end="url(#ah-ret)"/>
<path class="d-line" d="M475 69H492V125H508" marker-end="url(#ah-ret)"/>
<path class="d-line" d="M475 209H492V153H508" marker-end="url(#ah-ret)"/>
<path class="d-line dash" d="M575 168V252H105V288" marker-end="url(#ah-ret)"/><text class="d-sub" x="220" y="244">fused candidates</text>
<text class="d-label" x="130" y="278">STAGE 2: PRECISION AND ASSEMBLY</text>
<rect class="d-box" x="30" y="290" width="150" height="58" rx="10"/><text class="d-txt" x="105" y="315">Relevance gate</text><text class="d-sub" x="105" y="332">drop weak hits</text>
<rect class="d-box" x="220" y="290" width="150" height="58" rx="10"/><text class="d-txt" x="295" y="315">Rerank</text><text class="d-sub" x="295" y="332">cross-encoder, top 5</text>
<rect class="d-box" x="410" y="290" width="150" height="58" rx="10"/><text class="d-txt" x="485" y="315">Pack</text><text class="d-sub" x="485" y="332">budget, dedupe, order</text>
<rect class="d-box good" x="600" y="290" width="130" height="58" rx="10"/><text class="d-txt" x="665" y="315">LLM</text><text class="d-sub" x="665" y="332">cite or refuse</text>
<path class="d-line" d="M180 319H218" marker-end="url(#ah-ret)"/><path class="d-line" d="M370 319H408" marker-end="url(#ah-ret)"/><path class="d-line" d="M560 319H598" marker-end="url(#ah-ret)"/>
</svg>
<figcaption>A production retrieval path: restrict first, search two ways, fuse, then spend precision effort only on the survivors.</figcaption>
</figure>

## 1. Ingestion and chunking
- Parse structure-aware (PDF layout, tables, headings). Garbage in -> garbage out.
- Chunk 300-800 tokens with 10-15% overlap, or split by headings.
- Store **metadata**: source, page, section, date, access level.
- Consider **parent-child**: embed small chunks, return the larger parent for context.

### Parsing messy formats

Parsing is the least glamorous stage and the one that most often caps quality silently. If a table becomes a soup of numbers, or a page footer is glued into the middle of a rule, nothing downstream can repair it. Aim for one target representation regardless of format: an ordered list of blocks, each with a kind (paragraph or table), text, nearest heading, page and flags such as "came from OCR".

How the HR assistant handled each format:

- **PDF** stores positioned characters, not structure. With `pdfplumber`, count character font sizes; the most common size is body text, and a bold line larger than body text is a heading. Small text near the top or bottom edge is a running header, footer or page number and is dropped. Tables are extracted separately and text inside a table's bounding box is skipped so values are not duplicated.
- **DOCX and HTML** carry structure directly: paragraph styles or `h2`-`h6` tags give headings (after removing `script`, `nav` and `footer` from HTML), and tables give rows.
- **Scanned PDF.** Render the page to an image (200 dpi worked well) and run OCR, then repair what OCR breaks: group text boxes into rows by vertical overlap before reading left to right (this fixed an interleaved two-column header), and restore dropped spaces ("Corehoursof10:00"). It is a heuristic; a few errors remained, and an honest write-up says so.

Two rules came out of that work. **The manifest beats the document**: titles, dates, regions and access levels came from a metadata file, not from each document's own header table. And **look at the parsed output**: every parsing bug was obvious within seconds of reading sample blocks and invisible in aggregate metrics. For charts and diagrams, index a text description generated by a vision-capable model, with a pointer back to the image.

### Metadata is half the system

Every chunk should carry enough metadata to filter, rank, cite and debug without re-reading the source:

| Field | Used for |
|---|---|
| `doc_id`, `chunk_id` | Citations, de-duplication, upserts |
| `title`, `section` / heading path, `page` | Human-readable citations ("Leave Policy v2, section 7") |
| `doc_type` (policy, addendum, FAQ, wiki...) | Authority when documents disagree |
| `effective_date`, `version` | Which version applies on a given date |
| `regions`, `tenant_id`, `access_level` | Filtering before ranking |
| `content_hash`, `ingested_at` | Incremental re-indexing and freshness checks |
| `ocr`, `ocr_confidence` | Flagging low-confidence text for review |

If a field will ever be used in a filter, store it as structured metadata, not only inside the chunk text.

### Chunking strategies compared

Chunking decides what a "unit of evidence" is. Too small and a chunk loses the context that gives it meaning ("This applies after 3 days" - what does?). Too large and it dilutes the embedding with unrelated text, wastes the token budget and makes citations vague.

| Strategy | How it works | Main trade-off |
|---|---|---|
| Fixed-size with overlap | Every N tokens, 10-15% overlap | Simple, but cuts rules and tables mid-way |
| Recursive splitting | Paragraphs, then sentences, until under the limit | Sensible default for prose; blind to sections |
| Structure-aware (by heading) | One chunk per section, split only if too long | Matches units of meaning and citation; needs good parsing |
| Semantic splitting | Split where adjacent-sentence similarity drops | Finds topic shifts without headings; extra compute |
| Sentence window | Index sentences, return their neighbours | Very precise; many tiny vectors |
| Parent-child (small-to-big) | Index small chunks, return the parent section | Precision plus context; extra storage and tokens |

**Why the HR assistant chose heading-aware chunks with a 350-token cap and no overlap.** HR sections are short and self-contained ("7. Sick leave" is about 120 tokens), so a section is the natural unit of meaning and of citation, and section-aligned chunks enable the same-named-section trick described later. The cap keeps every chunk under the embedding model's 512-token input limit, so nothing is silently truncated. Overlap exists to repair arbitrary cut points; section boundaries are not arbitrary, so it would only duplicate text. Result: 145 chunks, most between 25 and 220 tokens.

**A contrasting choice.** **An incident-triage copilot project**, also by the author, indexed operating procedures: heading-aware with a heading path ("Diagnostic sequence > Step 2"), but packed to about 800 characters with 120 characters of overlap, because long step-by-step sections risk separating a step from its precondition. Same principle, different corpus, different setting - which is the real answer to "what chunk size should I use?": *start from the structure of your documents, then measure on your eval set.*

**Tables** are where naive chunking does the most damage: "1.75" means nothing, "2-5 years: 1.75 days per month" is an answer. Render tables as Markdown with the header row, keep them whole when they fit, and otherwise split by rows with **the header repeated in every part** - never mid-row.

### A heading-aware chunker you can run

This chunker turns Markdown (a common intermediate format after parsing) into section-aligned chunks with a token cap. Oversized tables are split by rows with the header repeated; oversized paragraphs are split on sentence boundaries. Requirements: Python 3.9+; `tiktoken` is optional for exact token counts.

```python
# chunker.py - Python 3.9+. Optional: pip install tiktoken (exact token counts).
import re

try:
    import tiktoken
    _enc = tiktoken.get_encoding("cl100k_base")
    count_tokens = lambda text: len(_enc.encode(text))
except ImportError:
    count_tokens = lambda text: int(len(text.split()) * 1.3) + 1   # rough fallback


def sections(md):
    """Yield (heading, blocks); a block is one paragraph or one whole table."""
    md = re.sub(r"^(#{1,6}\s.*)$", r"\n\1\n", md, flags=re.M)     # headings become own blocks
    heading, blocks = "", []
    for block in (b.strip() for b in re.split(r"\n\s*\n", md)):
        if not block:
            continue
        if re.match(r"#{1,6}\s", block):
            if blocks:
                yield heading, blocks
            heading, blocks = block.lstrip("#").strip(), []
        else:
            blocks.append(block)
    if blocks:
        yield heading, blocks


def split_block(block, max_tokens):
    """Split an oversized table by rows (repeating the header), or prose by sentences."""
    if block.startswith("|"):
        rows = block.splitlines()
        head, units, joiner = rows[:2], rows[2:], "\n"   # header row + |---| row
    else:
        head, units, joiner = [], re.split(r"(?<=[.!?])\s+", block), " "
    parts, cur = [], []
    for unit in units:
        if cur and count_tokens(joiner.join(head + cur + [unit])) > max_tokens:
            parts.append(joiner.join(head + cur))
            cur = []
        cur.append(unit)
    return parts + [joiner.join(head + cur)] if cur else parts


def chunk_document(doc_id, title, md, max_tokens=350):
    chunks = []
    for heading, blocks in sections(md):
        pieces = [p for b in blocks for p in
                  ([b] if count_tokens(b) <= max_tokens else split_block(b, max_tokens))]
        cur = []
        for piece in pieces + [None]:                      # None flushes the last chunk
            if cur and (piece is None or count_tokens("\n\n".join(cur + [piece])) > max_tokens):
                text = f"## {heading}\n" + "\n\n".join(cur)
                chunks.append({"chunk_id": f"{doc_id}#{len(chunks)}", "doc_id": doc_id,
                               "locator": heading,              # becomes the citation
                               "text": text,                    # what the LLM sees
                               "index_text": f"{title}\n{text}"})   # what search sees
                cur = []
            if piece is not None:
                cur.append(piece)
    return chunks
```

Try it on a section containing a table, with `max_tokens` set very low (say 20) to force splits: every table part begins with the section heading and the `| column | names |` header row, so no value loses its meaning. Use 300-500 tokens for real documents. Two details are worth pointing out in an interview:

- **Each chunk's text starts with its heading**, so the section name travels with the content into the prompt and becomes the citation locator.
- **`index_text` prepends the document title.** Queries that name a document ("Germany addendum sick leave") then match its chunks, and same-named sections in v1 and v2 of a policy become distinguishable. The incident copilot did the same with a "Title > Heading" prefix, stripped before display. This contextual-header trick is cheap and usually helps recall.

### Keeping the index fresh

Compute a content hash per document and re-process only what changed; use deterministic chunk ids (the incident copilot hashed `doc_id | position | text`) so re-ingestion is an idempotent upsert; **propagate deletions**, the most commonly forgotten step; keep versions as separate documents with effective dates if users may ask about the past; and re-embed everything when you change the embedding model, because vectors from different models are not comparable.

## 2. Embeddings and vector stores
Pick an embedding model by language coverage, dimensions, cost and benchmark scores (MTEB). Stores: pgvector, Qdrant, Weaviate, Pinecone, Chroma. Use **HNSW** indexes for fast approximate nearest neighbour search; tune `ef_search` for the recall/latency trade-off.

### What an embedding gives you

An embedding model maps text to a fixed-length vector so that similar meanings land close together. Retrieval models are trained on (query, relevant passage) pairs, so a question lands near the passage that answers it even with no shared words: "doctor's note" near "medical certificate". Because query and passage are embedded separately (a **bi-encoder**), the corpus is embedded once, offline. Embeddings are weak on exact identifiers and codes ("ERR-4417", "L5"), negation, and anything that depends on structured fields such as dates and regions - hence the keyword search and metadata filters in the following sections.

### Choosing an embedding model

| Criterion | What to check |
|---|---|
| Language coverage | English-only models degrade badly on other languages; use a multilingual model if any users or documents are non-English |
| Max input tokens | Chunks longer than the limit are truncated silently; keep chunks under it |
| Dimensions | More dimensions can capture more nuance but cost memory and search time linearly |
| Domain fit | Legal, medical and code corpora may benefit from domain-tuned models; test on your data |
| Hosting | Local models keep data in-house and are deterministic and free per query; API models need no infrastructure |
| Benchmarks | The MTEB leaderboard is a good shortlist, not a decision. Rankings on public datasets do not guarantee rankings on your corpus |

The HR assistant used `BAAI/bge-small-en-v1.5`: 384 dimensions, a 512-token input limit, small enough to bake into a Docker image and run on CPU, so no HR text left the machine. Its weakness is that it is English-only; German or Hindi questions would need a multilingual model such as `bge-m3` or `multilingual-e5`.

### Normalisation and asymmetric queries

Most retrieval models are meant to be compared with **cosine similarity**. L2-normalise every vector and cosine equals the dot product, so scoring a query against N chunks is one matrix-vector product. Configure the store's metric to match; mixing metrics is a quiet source of bad rankings.

Queries and passages also look different, and several model families are trained for that asymmetry with markers: **E5** models expect `"query: "` and `"passage: "` prefixes; the English **BGE v1.5** models recommend `"Represent this sentence for searching relevant passages: "` before short queries and nothing before passages. Some libraries apply these for you (the HR assistant's `fastembed` has separate `query_embed()` and `embed()` methods). Forgetting them does not crash anything; it just quietly lowers recall.

### Dense search in a few lines

Requirements: `pip install sentence-transformers numpy` (downloads the model on first run).

```python
import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("BAAI/bge-small-en-v1.5")
# corpus: matrix = model.encode(texts, normalize_embeddings=True)  -> shape (n, 384)
QUERY_PREFIX = "Represent this sentence for searching relevant passages: "


def dense_search(query, matrix, ids, candidates=None, k=10):
    """candidates: indexes of chunks this user may see (filter BEFORE ranking)."""
    q = model.encode(QUERY_PREFIX + query, normalize_embeddings=True)
    idx = np.arange(len(ids)) if candidates is None else np.asarray(candidates)
    scores = matrix[idx] @ q                                       # cosine, since normalised
    order = np.argsort(-scores)[:k]
    return [(float(scores[o]), ids[idx[o]]) for o in order]
```

The `candidates` argument scores only chunks this user may see - the filter-before-rank property covered below. At a few thousand chunks, an in-memory matrix like this is genuinely the right design; the HR assistant used exactly this, with no vector database.

### Vector indexes: how approximate search stays fast

Exact search compares the query with every vector: fine for thousands, too slow for hundreds of millions. **Approximate nearest neighbour (ANN)** indexes trade a little recall for a lot of speed.

**HNSW** builds a graph linking each vector to a few near neighbours, with sparser "express" layers on top; a search enters at the top, greedily hops towards the query, then descends and refines. Knobs: `M` (links per node: recall versus memory), `ef_construction` (build effort) and `ef_search` (candidates explored per query: recall versus latency). Excellent recall, incremental inserts, memory-hungry. It is the default in most vector databases and in pgvector.

**IVF** clusters vectors into `nlist` cells with k-means and searches only the `nprobe` nearest cells. Cheaper in memory and fast to build, but needs training data and can miss neighbours just across a cell boundary.

**PQ (product quantisation)** compresses vectors: split each into `m` sub-vectors and store the id of the nearest centroid from a 256-entry codebook, one byte each. A 384-dimensional float32 vector (1,536 bytes) becomes 48 bytes with `m = 48`; distances become approximate, so the top results are often re-scored with full vectors.

Memory arithmetic worth having ready: 1 million x 384 dimensions x 4 bytes = about 1.5 GB of raw vectors before index overhead; at 1,536 dimensions, about 6 GB.

| Index | Recall | Memory | Build | Good for |
|---|---|---|---|---|
| Flat (exact) | Perfect | Raw vectors | None | Up to tens of thousands of vectors; ground truth for testing |
| HNSW | Very high, tunable | High | Moderate, incremental | The general default |
| IVF | Good, tunable via `nprobe` | Moderate | Needs training | Large, fairly static collections |
| IVF-PQ | Lower, then re-score | Very low | Needs training | Very large collections under memory pressure |

### Picking a store

The deciding questions are operational, not mathematical: do you already run Postgres, how many vectors and how fast do they change, how selective are your filters, do you need built-in keyword search or multi-tenancy, and who will operate it? Benchmark recall and latency on your own data with your own filters before committing.

## 3. Hybrid search + reranking
```python
dense = vector_search(q, k=40)
sparse = bm25_search(q, k=40)
fused = reciprocal_rank_fusion([dense, sparse])   # score = sum over lists of 1/(60 + rank)
top = reranker.rerank(q, fused[:30])[:5]          # cross-encoder
```
Hybrid fixes exact-term misses; reranking fixes noisy top-k. Together they usually give the biggest quality jump for the least work.

### BM25, explained properly

BM25 is the keyword ranking function behind most search engines. Each query term found in a document adds a score that grows with its frequency in the document and its rarity in the corpus, corrected for document length:

```text
score(D, Q) = sum over terms t in Q of
              IDF(t) * f(t, D) * (k1 + 1) / ( f(t, D) + k1 * (1 - b + b * |D| / avgdl) )

IDF(t)  = ln( (N - n(t) + 0.5) / (n(t) + 0.5) + 1 )
f(t, D) = count of t in D       |D| = length of D       avgdl = average document length
N       = number of documents   n(t) = number of documents containing t
```

**IDF** rewards rare terms ("Ugadi", a regional holiday, says far more than "leave"). **`k1`** (typically 1.2-2.0) makes term frequency saturate, so the tenth "sick" adds much less than the first. **`b`** (typically 0.75) penalises long documents, which match more terms by chance. The toy retriever in chapter 1 is a complete implementation; the HR assistant hand-wrote one too (`k1 = 1.4`, `b = 0.75`, plus stop words and a tiny stemmer so "days" matches "day"). At scale, use the BM25 in your search engine or vector database.

### Why dense and sparse fail differently

BM25 finds "ERR-4417" or the German legal term "BUrlG" instantly where embeddings blur them; embeddings find "Is a doctor's note needed?" when the document says "medical certificate", where BM25 has no shared word to match. They fail on *different* questions, which is exactly why combining them works.

### Reciprocal rank fusion, with a worked example

You cannot simply add BM25 and cosine scores: BM25 is unbounded and corpus-dependent (scores of 2 or 20 are both possible), while cosine similarity lives roughly between 0 and 1. **Reciprocal rank fusion (RRF)** sidesteps calibration by using only ranks:

```text
RRF(d) = sum over ranked lists L of  1 / (k + rank_L(d))       with k = 60 by convention
```

A document missing from a list contributes nothing from that list. The constant `k` damps the advantage of the very top ranks so that agreement between lists matters more than a single first place.

Worked example. Dense search returns A, B, C, D, E and BM25 returns F, C, A, G, B for the same query:

| Doc | Dense rank | BM25 rank | RRF score | Final rank |
|---|---|---|---|---|
| A | 1 | 3 | 1/61 + 1/63 = 0.03227 | 1 |
| C | 3 | 2 | 1/63 + 1/62 = 0.03200 | 2 |
| B | 2 | 5 | 1/62 + 1/65 = 0.03151 | 3 |
| F | - | 1 | 1/61 = 0.01639 | 4 |
| D | 4 | - | 1/64 = 0.01563 | 5 (tie) |
| G | - | 4 | 1/64 = 0.01563 | 5 (tie) |
| E | 5 | - | 1/65 = 0.01538 | 7 |

The lesson: F was BM25's first choice, but because dense search did not find it at all, it drops below three documents that *both* retrievers liked. RRF rewards consensus. Implementation:

```python
def rrf(ranked_lists, k=60):
    scores = {}
    for ranking in ranked_lists:
        for rank, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)

print(rrf([["A", "B", "C", "D", "E"], ["F", "C", "A", "G", "B"]]))
# ['A', 'C', 'B', 'F', 'D', 'G', 'E']
```

Because fusion can only promote what at least one retriever found, retrieve a generous number from each (for example 20-50) before fusing.

### When weighted score fusion is the better choice

RRF throws away the *margin* between results: ranks 1 and 2 look the same whether their scores were 0.84 and 0.22 or 0.31 and 0.29. If you need a calibrated confidence - to decide whether to answer at all - a weighted sum of normalised scores can be better. The incident copilot used `0.6 x dense + 0.4 x BM25` for exactly that reason.

Its hardest retrieval bug makes a perfect interview story: BM25 scores were normalised by the best score per query, so the top hit scored 1.0 for *every* query, nonsense included, and garbage cleared the confidence floor. The fix was an absolute curve, `raw / (raw + 8)`. **Per-query normalisation destroys the information a confidence threshold needs.**

### The relevance gate: letting retrieval return nothing

Dense search always returns its top k, even for "What's the weather in Paris?" asked to an HR bot, and a model handed irrelevant chunks is tempted to improvise. The HR assistant accepted a chunk only if it had a BM25 match *or* cosine similarity of at least 0.62; if nothing passed, it returned a fixed "the documents don't cover this" answer. The incident copilot used a fused-score floor of 0.32, chosen by measurement: in-domain queries scored about 0.53-0.64, out-of-domain ones ("quarterly marketing budget spreadsheet") 0.26 and below. The floor sat in the gap, and the measurement was recorded next to the constant so anyone changing the corpus or model would know to re-measure. Thresholds are corpus- and model-specific: calibrate on labelled in-scope and out-of-scope questions.

### Metadata filtering and access control: filter before ranking

Wherever users have different permissions, access control belongs **inside the retrieval query**, before ranking. Telling the model in the prompt fails: injection or plain error bypasses it, and the restricted text is already in its context. Retrieving the top k and then deleting what the user may not see fails too: it leaks through logs, traces and timing, and if 9 of the top 10 belong to another tenant the user gets one chunk. **Restrict the candidate set first, then rank only eligible chunks.**

In the HR assistant, eligibility came from the database per request, never from the message: the role can read the access level, the document covers the user's region or is global, and its effective date is not after the reference date. Only eligible chunks were scored, and a test asserted that no HR-only text appeared in any LLM request made for an ordinary employee. A subtler rule: a restricted document gets the same fixed "documents don't cover this" answer as a missing topic, because "I can't access that document" reveals that it exists.

In a vector database, this is a filter clause in the same query as the similarity search. With pgvector:

```sql
-- <=> is pgvector's cosine distance operator; smaller is closer
SELECT chunk_id, text
FROM chunks
WHERE tenant_id = $1
  AND access_level = ANY($2)          -- levels this user's role may read
  AND effective_date <= $3
ORDER BY embedding <=> $4
LIMIT 40;
```

One practical caveat: with an approximate index, some engines find the nearest neighbours first and apply the filter afterwards, which can return fewer rows than `LIMIT` when the filter is selective. Engines handle this differently (filter-aware graph traversal, iterative scans, partitioning), so test your most selective filters, and consider a separate index or partition per large tenant.

### Reranking with cross-encoders

A bi-encoder compresses each chunk into one vector before it ever sees the query, so its ranking is coarse. A **cross-encoder** reads the query and a candidate *together* through a transformer and outputs one relevance score, which lets it notice details like negation, the exact entity asked about, or that a chunk only mentions the topic in passing. It is far more accurate, and far too slow to run over a whole corpus - so you run it on the top 20-50 fused candidates and keep the best 3-8.

Requirements: `pip install sentence-transformers` (downloads the model on first run).

```python
from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")


def rerank(query, chunks, top_n=5):
    scores = reranker.predict([(query, c["text"]) for c in chunks])
    ranked = sorted(zip(scores, chunks), key=lambda pair: pair[0], reverse=True)
    return [c for _, c in ranked[:top_n]]
```

Cost scales with candidates times length, so cap both. Treat scores as relative within one query unless you have calibrated them. Hosted rerank APIs work the same way. And rerankers fix ordering, not recall: if the right chunk is not among the candidates, reranking cannot find it.

## 4. Query transformation
- **Rewrite** conversational follow-ups into standalone queries.
- **Decompose** multi-part questions into sub-queries.
- **HyDE**: embed a hypothetical answer instead of the question.

Users do not write search queries; they write messages. Query transformation turns a message into one or more queries that match how the corpus is written.

| Technique | What it does | Cost or risk |
|---|---|---|
| Standalone rewrite | Uses history to turn "and for Germany?" into a full question | One small LLM call; almost always needed in chat |
| Decomposition | Splits "compare US and German carry-forward" into two queries | Several retrievals plus a merge |
| Multi-query | 3-5 paraphrases, retrieve for each, fuse with RRF | More retrievals; more noise if fused carelessly |
| HyDE | Embeds an LLM-written hypothetical answer instead of the question | An LLM call first; a wrong guess drags retrieval off course |
| Vocabulary mapping | Expands known jargon ("WFH" -> "working from home") | A maintained list; deterministic and cheap |

A standalone-rewrite prompt that works well:

```text
Rewrite the user's last message as a single standalone search query.
Use the conversation only to resolve references like "it", "that" or "and for X".
Keep names, codes, numbers and dates exactly as written.
Do not answer the question. Output only the query.

Conversation:
{history}
Last message: {message}
```

Two judgement calls interviewers like: rewriting must **preserve exact tokens** (an LLM that "tidies" `ERR-4417` into "the error" has just broken keyword search), and every technique that adds an LLM call before retrieval adds latency to every request - so measure the gain on your eval set and apply it selectively, for example only to follow-ups or only when first-pass retrieval is weak.

## 5. Generation hygiene
Number sources, demand citations, instruct "say you don't know", and keep context small and ordered by relevance.

### Context packing and token budgets

Retrieval produces a ranked list; packing decides what enters the prompt. A token budget is not just about cost: every irrelevant chunk is a distraction. The HR assistant packed context with these rules, all in code:

- A **per-search budget** (1,800 tokens) inside a **per-call budget** (3,000 tokens of corpus text), at most two searches per message, and earlier turns kept as text only so old chunks were never silently re-sent.
- **At most 3 chunks per document**, so one long document cannot crowd out others.
- **Precedence-aware de-duplication.** Chunks with token-set Jaccard similarity of 0.8 or more (the same section in v1 and v2) are duplicates: keep the higher-precedence copy *whatever its rank*; on a tie keep both so the conflict can be reported.
- **Same-named section pull-in.** For each selected chunk, add the same-named section from any higher-precedence eligible document, so a regional override is never missed: a match on the global "Carrying annual leave forward" also brings the India addendum's section of the same name.
- **Skip, don't truncate.** A chunk that would break the budget is skipped; a smaller one later may still fit.

A compact, runnable version of packing and citation validation (Python 3.9+, standard library only):

```python
# pack.py - Python 3.9+, standard library only.
import re


def count_tokens(text):                    # swap in tiktoken for exact counts
    return int(len(text.split()) * 1.3) + 1


def jaccard(a, b):
    A, B = set(a.lower().split()), set(b.lower().split())
    return len(A & B) / len(A | B) if (A | B) else 0.0


def pack(ranked, precedence, budget=1800, per_doc_cap=3, dup_threshold=0.8):
    """ranked: chunks in relevance order. precedence(chunk) -> sortable key, higher wins."""
    chosen = []
    for ch in ranked:
        if sum(c["doc_id"] == ch["doc_id"] for c in chosen) >= per_doc_cap:
            continue                                   # no single doc floods the context
        dup = next((c for c in chosen if jaccard(c["text"], ch["text"]) >= dup_threshold), None)
        if dup is not None:
            if precedence(ch) > precedence(dup):
                chosen[chosen.index(dup)] = ch         # the superseded copy loses its slot
            elif precedence(ch) == precedence(dup):
                chosen.append(ch)                      # tie: keep both, report a conflict
            continue
        if sum(count_tokens(c["text"]) for c in chosen) + count_tokens(ch["text"]) <= budget:
            chosen.append(ch)                          # else skip; a smaller one may still fit
    return chosen


def finalise(answer, chosen, no_answer="The documents don't cover this question."):
    cited = {int(n) for n in re.findall(r"\[(\d+)\]", answer)}
    valid = sorted(n for n in cited if 1 <= n <= len(chosen))
    if not valid:                                      # claimed answer, no real evidence
        return {"route": "no_answer", "answer": no_answer, "citations": []}
    return {"route": "rag", "answer": answer,
            "citations": [chosen[n - 1]["doc_id"] for n in valid]}
```

Feed it v1 and v2 of the same carry-forward section (Jaccard similarity about 0.86), with v1 ranked first and `precedence=lambda c: c["version"]`: only v2 survives. Pass `finalise` an answer citing `[1]` and it returns a citation to v2; cite a non-existent `[4]` and it returns the fixed no-answer response.

This was a real bug. In the HR assistant's first live run, de-duplication kept whichever copy ranked higher. v1's carry-forward section outranked v2's, they were more than 80% identical, so v2 was discarded - and the model confidently gave the superseded 30 June deadline *with a real, valid citation*. The fix was precedence-aware de-duplication, and the lesson is that **a valid citation proves the answer came from a document, not from the right document.**

### The prompt, and citations validated by code

Put the strongest evidence first. Wrap each source in delimiters carrying its id, document and section, and **escape** the document text so a document cannot close the tag and fake a new source or instruction (the HR assistant escaped `<` and `>` inside its `<chunk>` tags). State the rules plainly: answer only from the sources, cite every claim with `[n]`, report disagreements and cite both, otherwise use the refusal path. Ask for structured output (`answer`, `citations`, a route such as `rag` or `no_answer`) when code must act on the result.

Then never trust the model's citations blindly. Keep only citations that refer to chunks actually retrieved for this user in this turn; convert a grounded answer left with no valid citation into a no-answer; strip internal ids (like `C1`) that models copy into the prose; optionally verify that quoted excerpts appear verbatim in the source (the incident copilot had a test for exactly that). And use **fixed wording** for refusals: the HR assistant's model originally said "this is not in the documents I can access", which hints that restricted documents exist.

## Handling conflicts and versions

Similarity search treats all documents as equals. Real corpora do not: policies have versions, regions override global rules, and an official policy outranks an informal FAQ even when the FAQ is newer. That needs explicit rules, in code.

The HR assistant used two steps:

**Eligibility** (a filter, before ranking): the user's role may read the document's access level; the document covers the user's region or is global; and its effective date is on or before the reference date (today, or a past date the user asked about).

**Precedence** (an order among eligible documents), as a tuple compared left to right:

```text
precedence_key(doc) = (authority, scope, effective_date)
authority = 1 for policy / addendum / memo / handbook / calendar, 0 for FAQ / wiki
scope     = 1 for a regional document, 0 for a global one
```

Authority beats scope, and scope beats recency. Worked examples:

| Question | Who | Ranking | Answer |
|---|---|---|---|
| Sick days? | India employee | Policy v2 (1,0,2026-04) > v1 (1,0,2025) > FAQ (0,0,2026-05) | 12 days. The FAQ is newest but loses on authority |
| Sick days? | Germany employee | German addendum (1,1,2025) > policy v2 (1,0,2026-04) | 30 days. Older, but regional |
| Sick days in 2025? | India employee | Reference date 2025-12-31, so v2 is not yet eligible; v1 wins | 10 days |

Other rules: ties (a policy and its official summary) are marked so the model reports a conflict instead of silently choosing; future-dated documents appear as "UPCOMING" only if no current document would still outrank them; and a past reference date passed by the model is clamped by code so it can never look into the future.

The division of labour is the point: **code computes the order; the model only judges which statements describe the same rule.** That remaining judgement was the main residual risk in the project, and saying so plainly is part of a strong answer. The next step at scale is extracting per-rule facts at ingestion, so that precedence becomes fully structured.

## Evaluating RAG
Build a golden set of 50-200 questions with reference answers and source chunks.
- Retrieval: **recall@k, MRR, nDCG**.
- Generation: **faithfulness** (is the answer supported?), **answer relevance**, **context precision**.
- Use LLM judges, but calibrate against human labels.

### Building the golden set

Each case records the question; who is asking (role, region, tenant - the right answer depends on it); the ids of the chunks that contain the answer; a reference answer or pass criteria; and the expected route (answer, no-answer, refuse). Cover the main intents, the known hard cases (versions, overrides, tables, exact codes, multi-part questions), **negative cases** (uncovered questions, restricted content asked by users without access, injection attempts) and every production failure you find. Start with 30-50 hand-written cases; LLM-generated questions help coverage but are often too easy because they reuse the chunk's own words.

### Retrieval metrics

- **Recall@k**: the fraction of relevant chunks in the top k - whether generation even had a chance.
- **MRR**: the mean of 1/rank of the first relevant result - rewards putting it near the top.
- **nDCG@k**: discounts relevant results by log of position, normalised by the ideal order; supports graded relevance.
- **Context precision**: the share of chunks in the final context that are relevant - a measure of noise.

```python
def recall_at_k(retrieved, relevant, k):
    return len(set(retrieved[:k]) & set(relevant)) / len(relevant)

def reciprocal_rank(retrieved, relevant):
    for rank, doc_id in enumerate(retrieved, start=1):
        if doc_id in relevant:
            return 1.0 / rank
    return 0.0
```

Average each metric over the golden set, and break it down by category (versions, tables, multi-part...) so you can see *which* kind of question is failing.

### Generation metrics

**Faithfulness** (is every claim supported by the context? usually an LLM judge that lists claims and marks each), **answer relevance**, **answer correctness** against the reference, **citation precision** (do cited sources support their sentences?) and **refusal correctness**. Calibrate any judge against 50-100 human labels before trusting it; the evaluation and LLMOps handbook covers judges and CI gates in depth.

### Testing a RAG system deterministically

The HR assistant's 161 tests needed no API key: a scripted fake LLM let the real retrieval, filtering, packing and citation code run deterministically, including a test that no restricted text appeared in any LLM request for an ordinary employee. A live smoke test of about 20 real queries still found four bugs on its first run - the argument for having both.
