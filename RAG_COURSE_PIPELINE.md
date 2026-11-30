# Course pipeline: RAG Engineer

> Start with: *"Run RAG_COURSE_PIPELINE.md."*
> Resume with: *"Continue the course pipeline for rag-engineering."*

This brief adds a **course design** to the generic pipeline in `COURSE_PIPELINE_PROMPT.md`. Follow that file for the
mechanics (orchestrator, fresh subagent per unit of work, writer + independent reviewer per module, max 2 fix attempts,
state file `docs/content/rag-engineering-pipeline.json`, a commit after every stage, resume from the state file, final
report) and its safety rules. Where this file is more specific, this file wins. `COURSE = rag-engineering`.
Also read `AGENTIC_COURSE_PIPELINE.md` sections 3 and 4: the originality checks, unit types (Lesson, Case File, Build,
Check, Interview Questions, optional Deep Dive) and quality rules there apply here too, with the changes below.

## 1. What we are building
An **advanced, production-focused RAG course** for someone who has built a basic RAG app (the AI Engineer modules
`rag-with-plain-python`, `vector-embeddings` and `advanced-rag` are the prerequisite; link to them, never reteach them).
The learner finishes able to design, build, measure, secure and operate retrieval over messy real documents. It must be
**better than the reference course**: every technique measured on the same test set so learners see what actually
helps, the maths and internals explained simply, honest trade-offs, a running project, true case files, a system design
studio and interview practice.

### Reference material (coverage checklist and blocklist only)
- Reference A (AIdemy): `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json`, handbook
  "RAG Engineering — From Retrieval to Production" (and the RAG courses inside "Applied AI Engineer").
- Also check titles against `reference-b-agentic.json` and `reference-c-fde.json` in the same folder, so our titles do
  not echo any reference.

We only have their titles; never imitate or reconstruct their lessons. **Never reuse** their titles or close
paraphrases, module order, project names or the incident a reference pairs with a module. Never copy the references
into the repo.

## 2. Our course design (fixed; do not rename)

**Running project, our own:** *Ask Meridale.* Meridale is a fictional city council. Residents and council staff ask
questions about bylaws, permits, fees, waste collection, planning rules and meeting decisions. The documents are
deliberately messy: policy PDFs with tables, scanned forms, web pages, meeting minutes, fee schedules that change every
year (so old and new versions coexist), and **staff-only** documents residents must never see. Ask Meridale answers with
citations, says "I don't know" when the documents do not cover the question, respects access levels, and stays fresh as
documents change. Module 1 defines the corpus inline: about 40-60 short fictional documents (enough to show real
retrieval failures), plus a **test set of 60-100 questions** with the expected source passages and answers, covering easy
lookups, table questions, multi-hop questions, out-of-scope questions, outdated-version traps and staff-only traps.
All content is invented and labelled fictional.

**Code:** one Python package, `askmeridale/`, grows across the Builds. Every Build runs **offline**:
- A provider interface with the scripted **fake model** used in the Agentic course, plus adapters for real providers
  that read keys from environment variables.
- An **offline embedder** that needs no download (for example TF-IDF + truncated SVD from scikit-learn, or a hashing
  embedder), behind an `Embedder` interface so learners can swap in a real embedding model. `sentence-transformers` is
  installed, but **do not download models**; show real-model code as optional and parse-check it.
- Search with `rank_bm25`, vectors with NumPy and `chromadb` (always pass our own embeddings; never let Chroma use a
  default embedding function, because that downloads a model), documents parsed with `pypdf` and `bs4`, evaluation code
  written by hand. LangGraph (installed) for the self-checking retrieval module.

**The evaluation harness is the spine of the course.** Module 1 builds `askmeridale.evals` (retrieval metrics:
recall@k, precision@k, MRR, nDCG; answer checks: correctness against the expected answer, citation accuracy,
faithfulness via the fake judge, refusal on out-of-scope and access-denied questions). **Every Build ends by re-running
the harness and printing a before/after table** against the previous module's best pipeline. Each module's lessons
explain why a technique helped or did not on our data. Results are real outputs of our code, never invented numbers.

**Modules (ids and titles fixed; chapters and lessons are designed by the outline subagent):**

| # | id | Title | Must cover |
|---|---|---|---|
| 0 | `rag-placement` | Find Your Starting Point | Placement quiz (`placement: true`) mapping to modules 1-8 |
| 1 | `retrieval-fundamentals` | Why Retrieval Fails First | Anatomy of a production RAG system; a taxonomy of failures (missed chunk, wrong chunk, stale version, lost in context, unsupported answer, leaked document); baseline pipeline; the Ask Meridale corpus, test set and eval harness; setup |
| 2 | `lexical-search` | Lexical Search That Still Wins | Inverted indexes, tokenisation, stemming, BM25 parameters, field boosting, phrase and exact-match queries (IDs, fee codes); when keyword search beats embeddings |
| 3 | `ingestion-chunking` | From Messy Files to Clean Chunks | Parsing PDFs, HTML, tables and scans (OCR concepts); cleaning; metadata (source, date, version, access level); chunking strategies (fixed, recursive, structure-aware, semantic, sentence windows); chunk size experiments with the harness |
| 4 | `embedding-models` | Picking and Testing Embedding Models | What embeddings capture and miss; model families and benchmarks (and why to test on your own data); dimensions, normalisation, cost; domain adaptation and fine-tuning embeddings at concept level; multilingual queries |
| 5 | `vector-databases-depth` | Vector Indexes Under the Hood | Exact vs approximate search; HNSW, IVF, product quantisation explained simply; recall vs speed; metadata filtering (pre vs post); choosing a store (pgvector, Chroma, Qdrant, Weaviate, managed services) with a comparison table |
| 6 | `hybrid-reranking` | Fusing and Re-Ranking Results | Hybrid search; reciprocal rank fusion and score normalisation; cross-encoder and LLM re-rankers; diversity (MMR); cost and latency of each stage |
| 7 | `query-transformation` | Rewriting the Question | Query rewriting, expansion, decomposition into sub-questions, step-back questions, HyDE, routing to the right index, handling conversational follow-ups |
| 8 | `grounded-generation` | Answers That Cite Their Sources | Context assembly and ordering; compression; citation formats and checking; abstaining when unsupported; handling conflicting or outdated sources; long-context models vs RAG |
| 9 | `advanced-rag-architectures` | Beyond the Single Pass | Parent-child and multi-vector retrieval; summaries and hierarchical indexes; knowledge graphs and GraphRAG; structured data (text-to-SQL over the fee tables); multimodal documents (tables, images) |
| 10 | `agentic-corrective-rag` | Retrieval That Checks Itself | Corrective retrieval, self-reflective retrieval, adaptive retrieval (decide whether to retrieve), multi-hop agent loops with LangGraph; when an agent is worth the extra cost |
| 11 | `evaluating-rag` | Measuring Retrieval and Answers | Building and maintaining test sets (with domain experts, synthetic questions and their pitfalls); retrieval vs generation metrics; LLM judges and calibrating them against human labels; frameworks such as RAGAS, TruLens and DeepEval explained, with our hand-written equivalents; regression gates in CI; online feedback |
| 12 | `securing-rag` | Keeping RAG Safe | Prompt injection hidden in documents; document-level access control enforced at retrieval time; PII detection and redaction; data poisoning; leaking the system prompt or other users' data; audit logs |
| 13 | `rag-production` | RAG at Scale | Incremental indexing and freshness; versioned documents; deletes and re-embeds; caching (semantic and exact); latency budgets per stage; cost per query; monitoring retrieval quality in production; feedback loops |
| 14 | `rag-design-studio` | RAG System Design Studio | A design framework; 4 worked designs (internal knowledge assistant, customer support over product docs, legal or policy search with citations, e-commerce product search); trade-off tables; system design interview practice |
| 15 | `rag-capstone` | Capstone: Ship a Retrieval Service | Ask Meridale as a FastAPI service with access control, evals in CI, monitoring and a write-up with the final before/after table from module 1 to the end; how to present it in interviews |

Replace the module list in `content/courses/rag-engineering/course.json` with these (keep ids that already exist; the
new ids are `lexical-search` and `grounded-generation`). Update `title` (keep "RAG Engineer"), `level: "Advanced"`,
`tagline`, `tags`, `outcomes` (5-6) and prerequisites (AI Engineer RAG modules, or the placement quiz).

**Size:** 3-5 Lessons per module + 1 Case File + 1 Build + Check + Interview Questions (module 0: placement quiz only;
modules 14-15: no Case File required). Roughly 110-130 units.

## 3. Changes to the rules taken from `AGENTIC_COURSE_PIPELINE.md`
- Originality: `node scripts/check-originality.js --fuzzy "<reference A>" "<reference B>" "<reference C>" rag-engineering`.
  Every flagged title is renamed (generic 1-3 word terms such as "Hybrid search" or "Re-ranking" are allowed).
- Code checks: run everything that uses the standard library, NumPy, pandas, scikit-learn, `rank_bm25`, `chromadb`
  (with our own embeddings), `pypdf`, `bs4`, `fastapi`, `langchain` or `langgraph`. Code that needs a model download,
  a paid API, `faiss`, `ragas` or other missing packages is parse-checked and listed. Do not install or download anything.
- **Maths made simple:** BM25, cosine similarity, HNSW, product quantisation, RRF and the metrics are each explained
  first in words with a tiny worked example by hand (numbers a learner can follow), then in code, then the formula.
- **Benchmarks and model claims:** do not quote leaderboard scores, prices or model rankings as facts; tell learners how
  to check current numbers and why their own test set matters more.
- **Case Files** must be true, publicly reported incidents (for example chatbots giving wrong policy answers, leaked
  internal documents, fabricated citations) with the source type named and no invented details; otherwise use a clearly
  labelled hypothetical. Do not use the incident a reference pairs with the same topic.
- Lesson length: 900-1500 words; Builds 1200-2000.

## 4. Other files to update
- `content/roadmap-topics.json`: link the RAG Engineer roadmap topics (and RAG topics in other roadmaps) to the new
  modules and lessons. Check `content/roadmaps.json` still validates.
- AI Engineer's `advanced-rag` module stays as the introduction; add a one-line "Go deeper: RAG Engineer" link in its
  module description only. Do not change its lessons.
- Database rows referencing old RAG module ids are mapped to the new ids, never deleted. Cheat sheets `cs-rag` and
  `cs-vector-dbs` keep their "Related course" link to `rag-engineering`.

## 5. Final report additions
In `docs/content/rag-engineering-REPORT.md` also include: the coverage checklist (every topic from reference A -> where
we cover it, or why we left it out), what our course has that the reference lacks, the originality check output, the
full before/after metrics table across modules (real outputs), Case Files with sources, and code blocks to check on a
machine with the missing packages or models.
