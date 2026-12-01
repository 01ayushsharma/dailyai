# RAG Engineer: outline review sheet

Course `rag-engineering` (auto-approved outline). Running project: **Ask Meridale** (fictional city council). All lessons are `new`; prerequisites are linked, never reteachd.

**Course totals:** 133 units: 1 placement quiz, 71 lessons, 2 deep dives (optional), 13 case files, 16 builds, 15 checks, 15 interview sets. Estimated time: ~20 h (7 min per lesson, 25 per build).

## Module 0: Find Your Starting Point (`rag-placement`)

### Chapter: Find your starting point

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `rag-placement-check` | Placement check: retrieval engineering | placement quiz | intermediate |  | 12 questions, each tagged with one of modules 1-8, so the result names the module to start from. | new |

**Build scenario:** None (placement quiz only).

**Total:** 1 units (1 placement quiz). Estimated time: ~0.2 h.

## Module 1: Why Retrieval Fails First (`retrieval-fundamentals`)

### Chapter: Anatomy of a production RAG system

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `rag-system-map` | The moving parts of a production RAG system | lesson | intermediate |  | Ingest, index, retrieve, assemble, generate, verify, operate: one diagram, one owner per stage; links to ai-engineer/rag-with-plain-python for the basics. | new |
| 2 | `six-ways-retrieval-fails` | Six ways retrieval goes wrong | lesson | intermediate |  | Taxonomy: missed chunk, wrong chunk, stale version, lost in context, unsupported answer, leaked document, with a Meridale example of each. | new |
| 3 | `rag-or-not` | RAG, fine-tuning or long context: choosing on evidence | lesson | intermediate |  | Decision checklist by knowledge size, change rate, access control and cost; honest limits of each. | new |

### Chapter: Ask Meridale and its harness

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `meridale-corpus-test-set` | Meet Meridale: the corpus and the test set | lesson | intermediate |  | Defines ~50 fictional documents and 60-100 questions (lookup, table, multi-hop, out-of-scope, outdated, staff-only), all labelled fictional. | new |
| 2 | `retrieval-and-answer-metrics` | Scoring retrieval and answers by hand | lesson | intermediate |  | recall@k, precision@k, MRR, nDCG on tiny worked numbers, then answer checks: correctness, citation accuracy, faithfulness, refusals. | new |
| 3 | `case-chatbot-wrong-law` | Case File: A city chatbot that explained the rules wrongly | case file | intermediate |  | Public reporting on New York City's MyCity business chatbot giving incorrect legal guidance; failure labels applied; source named. | new |
| 4 | `build-corpus-and-evals` | Build: the askmeridale package, harness and naive baseline | build | intermediate |  | Provider interface with fake model, Embedder interface, corpus loader, evals module, baseline scorecard; tests. | new |
| 5 | `check-retrieval-fundamentals` | Check: why retrieval fails first | check | intermediate |  | 6-8 questions on the failure taxonomy, metrics and test-set design. | new |
| 6 | `interview-rag-basics` | Interview Questions: RAG failures and evaluation basics | interview | intermediate |  | 8-12 Q&As: why RAG fails, metrics, test sets. | new |

**Build scenario:** Build the Meridale corpus loader, the 60-100 question test set and askmeridale.evals; run the naive baseline and print the first scorecard, with a failure label next to every miss.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 2: Lexical Search That Still Wins (`lexical-search`)

### Chapter: Inside a keyword index

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `inverted-index-by-hand` | The inverted index, built by hand | lesson | intermediate |  | Postings lists for five Meridale sentences, then a 30-line Python index. | new |
| 2 | `tokens-stems-stopwords` | Tokens, stems and stop words: what the index sees | lesson | intermediate |  | Tokenisation choices, stemming vs lemmas, why "R-12" and "R12" differ; effect on the harness. | new |
| 3 | `bm25-worked-example` | BM25 in plain words, then numbers, then code | lesson | intermediate |  | Term frequency saturation and length normalisation with a hand-worked score; k1 and b effects; formula last. | new |

### Chapter: Keyword search in practice

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `fields-phrases-exact-codes` | Field boosts, phrases and exact codes | lesson | intermediate |  | Title vs body boosts, phrase queries, fee-code and permit-number lookup with rank_bm25 plus a code index. | new |
| 2 | `when-keywords-beat-vectors` | When keywords beat embeddings (and when they lose) | lesson | intermediate |  | Harness breakdown by question type; identifiers vs paraphrases. | new |
| 3 | `case-hypothetical-fee-code` | Case File (hypothetical): The fee code the vectors could not find | case file | intermediate |  | Clearly labelled hypothetical: a similar-looking fee code returns the wrong schedule; lessons on exact match. | new |
| 4 | `build-bm25-index` | Build: a BM25 retriever with an exact-code path | build | intermediate |  | askmeridale.lexical, tuned parameters, before/after table vs module 1 baseline. | new |
| 5 | `check-lexical-search` | Check: lexical search | check | intermediate |  | Questions on BM25 behaviour, tokenisation and exact match. | new |
| 6 | `interview-lexical-search` | Interview Questions: BM25 and keyword retrieval | interview | intermediate |  | 8-12 Q&As. | new |

**Build scenario:** Add a BM25 index with field boosts and an exact-match path for permit and fee codes; tune k1 and b on the harness and print before/after against the baseline.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 3: From Messy Files to Clean Chunks (`ingestion-chunking`)

### Chapter: Parsing messy files

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `pdf-html-parsing` | Getting text out of PDFs and web pages | lesson | intermediate |  | pypdf and bs4 on fictional council files; reading order, headers, footers, boilerplate. | new |
| 2 | `tables-and-scans` | Tables and scans: what survives extraction | lesson | intermediate |  | Fee tables flattened to rows; OCR concepts and error rates (no OCR install); keeping table headers with rows. | new |
| 3 | `metadata-that-pays-rent` | Metadata that pays for itself | lesson | intermediate |  | Source, effective date, version, supersedes, access level; schema and validation. | new |

### Chapter: Chunking with evidence

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `chunking-strategies-compared` | Chunking strategies side by side | lesson | intermediate |  | Fixed, recursive, structure-aware, semantic, sentence windows: what each keeps and breaks. | new |
| 2 | `chunk-size-experiments` | Chunk size and overlap: running the experiment | lesson | intermediate |  | Grid on the harness; why the best size differs by question type. | new |
| 3 | `deep-dive-layout-aware` | Deep Dive: layout-aware parsing and when to pay for it | deep dive | intermediate | yes | Layout models, cost versus gain, a decision rule. | new |
| 4 | `case-ai-overviews-satire` | Case File: When a search summary trusted a joke | case file | intermediate |  | Google's published explanation of AI Overviews errors (May 2024), source-quality lessons for ingestion; verify facts at writing. | new |
| 5 | `build-ingestion-pipeline` | Build: an ingestion pipeline with metadata and chunkers | build | intermediate |  | askmeridale.ingest and chunkers, harness grid, before/after table. | new |
| 6 | `check-ingestion-chunking` | Check: ingestion and chunking | check | intermediate |  | Questions on parsing traps, metadata, chunk trade-offs. | new |
| 7 | `interview-ingestion-chunking` | Interview Questions: ingestion and chunking | interview | intermediate |  | 8-12 Q&As. | new |

**Build scenario:** Parse the Meridale PDFs, HTML pages and a scanned-form transcript into chunks carrying source, date, version and access level; run a chunk-size grid on the harness and keep the winner.

**Total:** 10 units (5 lesson, 1 deep dive, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.5 h.

## Module 4: Picking and Testing Embedding Models (`embedding-models`)

### Chapter: What embeddings capture and miss

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `meaning-as-coordinates` | Meaning as coordinates: cosine similarity by hand | lesson | advanced |  | Three-dimensional toy vectors, cosine and dot product, normalisation. | new |
| 2 | `embedding-blind-spots` | Embedding blind spots: negation, numbers and rare terms | lesson | advanced |  | Experiments on Meridale pairs that look alike but differ. | new |
| 3 | `offline-embedders` | Offline embedders and the Embedder interface | lesson | advanced |  | Hashing and TF-IDF+SVD embedders; swapping in a real model (parse-checked, no download). | new |

### Chapter: Choosing and adapting a model

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `model-choice-your-data` | Choosing a model: benchmarks, cost and your own test set | lesson | advanced |  | Families, dimensions, context length, price per token; how to check current figures; no quoted rankings. | new |
| 2 | `adapting-embeddings` | Domain adaptation and multilingual queries | lesson | advanced | yes | Fine-tuning at concept level, synthetic pairs, translated queries, when not to bother. | new |
| 3 | `case-hypothetical-model-swap` | Case File (hypothetical): The embedding upgrade that lowered recall | case file | advanced |  | Labelled hypothetical: re-embedding with a new model without re-running evals. | new |
| 4 | `build-embedder-bakeoff` | Build: an embedder bake-off on the harness | build | advanced |  | askmeridale.embed with two embedders and an optional adapter, results table. | new |
| 5 | `check-embedding-models` | Check: embedding models | check | advanced |  | Questions on similarity, dimensions, evaluation. | new |
| 6 | `interview-embedding-models` | Interview Questions: embeddings | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Implement the Embedder interface twice (hashing and TF-IDF+SVD), add an optional real-model adapter, compare all on the harness and report where each fails.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 5: Vector Indexes Under the Hood (`vector-databases-depth`)

### Chapter: Search without reading everything

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `exact-vs-approximate` | Exact versus approximate nearest neighbours | lesson | advanced |  | Brute force cost, the idea of trading recall for speed, measuring recall of an index. | new |
| 2 | `hnsw-in-pictures` | HNSW: small-world graphs explained | lesson | advanced |  | Layers, greedy walk, efConstruction and efSearch on a tiny drawn graph. | new |
| 3 | `ivf-and-quantisation` | IVF and product quantisation, simply | lesson | advanced |  | Cluster then probe; compress vectors into codes; memory versus accuracy, worked by hand. | new |

### Chapter: Using a store well

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `filtering-pre-or-post` | Metadata filtering: before, after or during the search | lesson | advanced |  | Why post-filtering can return nothing; filtered HNSW; Chroma where clauses. | new |
| 2 | `choosing-a-vector-store` | Choosing a store: pgvector, Chroma, Qdrant, Weaviate and managed options | lesson | advanced |  | Comparison table of criteria (scale, filters, ops, cost) with no benchmark claims. | new |
| 3 | `case-hypothetical-filter-empty` | Case File (hypothetical): The filter that returned nothing | case file | advanced |  | Labelled hypothetical about post-filter recall loss on a rare access level. | new |
| 4 | `build-index-lab` | Build: indexes, filters and a recall-versus-speed report | build | advanced |  | askmeridale.index with exact and Chroma backends (own embeddings), filter tests, table. | new |
| 5 | `check-vector-databases` | Check: vector indexes | check | advanced |  | Questions on ANN, HNSW, IVF, PQ, filters. | new |
| 6 | `interview-vector-databases` | Interview Questions: vector search internals | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Index the chunks three ways (exact NumPy, Chroma, a hand-written HNSW-style graph demo), measure recall against speed, and add pre- and post-filtering on access level.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 6: Fusing and Re-Ranking Results (`hybrid-reranking`)

### Chapter: Combining retrievers

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `why-hybrid-search` | Why hybrid search works | lesson | advanced |  | Complementary failures shown on the harness; top-k and score thresholds. | new |
| 2 | `rank-fusion-by-hand` | Reciprocal rank fusion and score normalisation, by hand | lesson | advanced |  | RRF on two small lists, min-max and z-score pitfalls, weights. | new |

### Chapter: Second-stage ranking

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `cross-encoder-reranking` | Cross-encoders and LLM re-rankers | lesson | advanced |  | Two-stage retrieval, how a cross-encoder differs from a bi-encoder, LLM judging as ranker, adapters (parse-checked). | new |
| 2 | `diversity-with-mmr` | Diversity: maximal marginal relevance | lesson | advanced |  | Worked MMR numbers; duplicate versions of the same bylaw. | new |
| 3 | `stage-cost-latency` | What each stage costs in time and money | lesson | advanced |  | Latency budget per stage, measured on our code. | new |
| 4 | `case-hypothetical-fusion-scores` | Case File (hypothetical): Adding raw scores that were never comparable | case file | advanced |  | Labelled hypothetical about mixing BM25 and cosine scores. | new |
| 5 | `build-hybrid-pipeline` | Build: hybrid retrieval with fusion and re-ranking | build | advanced |  | askmeridale.hybrid and rerank, ablation table. | new |
| 6 | `check-hybrid-reranking` | Check: fusion and re-ranking | check | advanced |  | Questions on RRF, normalisation, rerankers, MMR. | new |
| 7 | `interview-hybrid-reranking` | Interview Questions: fusion, rankers and diversity | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Fuse BM25 and vector results with RRF, add a re-ranker stage (offline stand-in plus a cross-encoder adapter) and MMR, and record accuracy, latency and cost per stage.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 7: Rewriting the Question (`query-transformation`)

### Chapter: Reshaping the query

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `rewrite-and-expand` | Rewriting and expanding vague questions | lesson | advanced |  | Rewrite, expansion, multi-query and fusion of variants; when it hurts. | new |
| 2 | `decompose-and-step-back` | Sub-questions and step-back questions | lesson | advanced |  | Multi-hop Meridale questions, decomposition, merging evidence. | new |
| 3 | `hyde-and-self-query` | HyDE and self-written filters | lesson | advanced |  | Hypothetical answers as queries; letting a model produce metadata filters safely. | new |

### Chapter: Routing and conversation

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `routing-to-indexes` | Routing a question to the right index | lesson | advanced |  | Rule, classifier and model routers; fallbacks. | new |
| 2 | `follow-up-questions` | Follow-ups: resolving "what about last year?" | lesson | advanced |  | Condense history into a standalone query; staleness traps. | new |
| 3 | `case-hypothetical-rewrite-drift` | Case File (hypothetical): The rewrite that changed the question | case file | advanced |  | Labelled hypothetical of a rewriter dropping a constraint. | new |
| 4 | `build-query-layer` | Build: a query-transformation layer | build | advanced |  | askmeridale.queries, per-question-type before/after table. | new |
| 5 | `check-query-transformation` | Check: query transformation | check | advanced |  | Questions on techniques and when to use them. | new |
| 6 | `interview-query-transformation` | Interview Questions: query rewriting and routing | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Add rewriting, sub-question decomposition, HyDE, routing and a follow-up resolver using the fake model; measure each on the question types it targets.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 8: Answers That Cite Their Sources (`grounded-generation`)

### Chapter: Building the context

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `context-assembly-order` | Assembling and ordering context | lesson | advanced |  | Budgeting, ordering, the lost-in-the-middle effect, measured with the harness. | new |
| 2 | `context-compression` | Compressing context without losing the answer | lesson | advanced |  | Extractive trimming, sentence filtering, model summaries and their risks. | new |
| 3 | `long-context-vs-retrieval` | Long context versus retrieval, measured | lesson | advanced | yes | Stuffing the whole corpus versus retrieving; cost and accuracy trade. | new |

### Chapter: Citing and abstaining

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `citation-formats-and-checks` | Citation formats and checking them in code | lesson | advanced |  | Passage ids, quote spans, verification, failure modes. | new |
| 2 | `abstain-and-conflict` | Abstaining on gaps and reconciling conflicting sources | lesson | advanced |  | Support thresholds, outdated versus current rules, explaining conflicts. | new |
| 3 | `case-fabricated-citations-court` | Case File: Court filings with cases that did not exist | case file | advanced |  | Mata v. Avianca sanctions (S.D.N.Y., 2023): court record as source; verification lessons. | new |
| 4 | `build-cited-answers` | Build: cited, abstaining answers | build | advanced |  | askmeridale.generate and verify, harness answer metrics before/after. | new |
| 5 | `check-grounded-generation` | Check: grounded generation | check | advanced |  | Questions on context, citations, abstention. | new |
| 6 | `interview-grounded-generation` | Interview Questions: grounding and citations | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Assemble context, require inline citations, verify each against the retrieved text in code, and make Ask Meridale abstain or flag conflicts; report citation accuracy and refusal rate.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 9: Beyond the Single Pass (`advanced-rag-architectures`)

### Chapter: Reshaping the index

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `parent-child-multivector` | Parent-child and multi-vector retrieval | lesson | advanced |  | Search small, read big; multiple vectors per document; link to ai-engineer/arag-chunking. | new |
| 2 | `summary-and-hierarchical-indexes` | Summaries and hierarchical indexes | lesson | advanced |  | Document, section and chunk levels; routing down the tree. | new |
| 3 | `graphs-and-graphrag` | Knowledge graphs and GraphRAG | lesson | advanced | yes | Entities and relations from minutes; when graphs help; cost of building them. | new |

### Chapter: Beyond plain text

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `text-to-sql-fee-tables` | Structured data: text-to-SQL over the fee tables | lesson | advanced |  | Schema prompts, read-only connections, validation, sqlite3. | new |
| 2 | `multimodal-documents` | Tables, figures and scanned images | lesson | advanced | yes | Captioning, table-to-text, image embeddings (parse-checked). | new |
| 3 | `case-hypothetical-sql-wrong-year` | Case File (hypothetical): The fee query that used last year's table | case file | advanced |  | Labelled hypothetical on text-to-SQL ignoring versions. | new |
| 4 | `build-architecture-upgrades` | Build: parent-child, summaries and SQL tool | build | advanced |  | askmeridale.architectures, per-type results. | new |
| 5 | `check-advanced-architectures` | Check: advanced architectures | check | advanced |  | Questions on trade-offs of each pattern. | new |
| 6 | `interview-advanced-architectures` | Interview Questions: advanced RAG patterns | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Add parent-child retrieval, a summary tree, a text-to-SQL path over fee tables with read-only safeguards, and a small entity graph; record gains per question type and the added cost.

**Total:** 9 units (5 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 10: Retrieval That Checks Itself (`agentic-corrective-rag`)

### Chapter: Checking retrieval

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `corrective-and-self-reflective` | Corrective and self-reflective retrieval | lesson | advanced |  | Grade, correct, fall back; reflection tokens as a concept. | new |
| 2 | `adaptive-retrieval` | Adaptive retrieval: deciding whether to retrieve | lesson | advanced |  | Router for no-retrieval, single pass, multi-step. | new |

### Chapter: Loops and their cost

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `langgraph-retrieval-loops` | Retrieval loops in LangGraph | lesson | advanced |  | State, nodes, conditional edges, step budget; fake-model tests. | new |
| 2 | `when-an-agent-pays-off` | When an agent is worth the extra cost | lesson | advanced |  | Measured accuracy gain versus latency and spend; links to agentic-ai-engineer/agentic-retrieval. | new |
| 3 | `case-hypothetical-retrieval-loop` | Case File (hypothetical): The loop that kept searching | case file | advanced |  | Labelled hypothetical about runaway retries and cost. | new |
| 4 | `build-corrective-graph` | Build: a self-checking retrieval graph | build | advanced |  | askmeridale.graph, comparison table. | new |
| 5 | `check-agentic-corrective` | Check: self-checking retrieval | check | advanced |  | Questions on grading, adaptivity and cost. | new |
| 6 | `interview-agentic-corrective` | Interview Questions: self-checking retrieval and agent loops | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Build a LangGraph graph that decides whether to retrieve, grades results, rewrites and retries within a step budget, then compare with the single pass on accuracy, latency and cost.

**Total:** 8 units (4 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.2 h.

## Module 11: Measuring Retrieval and Answers (`evaluating-rag`)

### Chapter: Test sets and metrics

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `building-test-sets` | Building and maintaining a test set | lesson | advanced |  | Working with domain experts, coverage by question type, versioning, leakage. | new |
| 2 | `synthetic-questions-pitfalls` | Synthetic questions and their pitfalls | lesson | advanced |  | Generating questions from chunks; why they flatter the system. | new |
| 3 | `retrieval-vs-generation-metrics` | Separating retrieval metrics from answer metrics | lesson | advanced |  | Where to look first when an answer is wrong; diagnostic table. | new |

### Chapter: Judges and gates

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `judges-and-calibration` | LLM judges and calibrating them against humans | lesson | advanced |  | Agreement rates, bias, position effects, calibration set. | new |
| 2 | `rag-eval-frameworks` | RAGAS, TruLens and DeepEval, and our hand-written equivalents | lesson | advanced |  | What each measures; mapping to askmeridale.evals; code parse-checked. | new |
| 3 | `gates-and-online-feedback` | Regression gates in CI and online feedback | lesson | advanced | yes | Thresholds, noise, thumbs and reformulation signals. | new |
| 4 | `case-legal-tools-study` | Case File: Legal research tools that still hallucinated | case file | advanced |  | Stanford RegLab/HAI study of AI legal research tools (2024), published paper as source; no figures invented. | new |
| 5 | `build-eval-gate` | Build: calibrated judges and a CI regression gate | build | advanced |  | askmeridale.evals extensions and a gate script. | new |
| 6 | `check-evaluating-rag` | Check: evaluating RAG | check | advanced |  | Questions on test sets, judges, gates. | new |
| 7 | `interview-evaluating-rag` | Interview Questions: RAG evaluation | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Grow the test set with synthetic questions, label a sample by hand, calibrate the fake and a real-judge adapter against it, and add a regression gate that fails when recall or faithfulness drops.

**Total:** 10 units (6 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.5 h.

## Module 12: Keeping RAG Safe (`securing-rag`)

### Chapter: Attacks on retrieval

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `injection-in-documents` | Instructions hidden in documents | lesson | advanced |  | Indirect injection, trust boundaries, quarantine and delimiters. | new |
| 2 | `poisoning-and-leaks` | Poisoning and leaks | lesson | advanced |  | Poisoned documents, system-prompt and cross-user leakage; links to agentic-ai-engineer/guardrails-oversight. | new |

### Chapter: Defences

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `access-control-at-retrieval` | Access control enforced at retrieval time | lesson | advanced |  | Filter by role before ranking; why prompt-level rules fail. | new |
| 2 | `pii-and-audit` | PII redaction and audit logs | lesson | advanced |  | Detection by patterns, redaction at ingest and output, who-saw-what logs. | new |
| 3 | `case-slack-ai-injection` | Case File: A workspace assistant that read what it should not | case file | advanced |  | PromptArmor disclosure on Slack AI (Aug 2024) and the vendor's statement; verify details at writing. | new |
| 4 | `build-secure-retrieval` | Build: secured retrieval with filters, screening and audit | build | advanced |  | askmeridale.security with attack tests. | new |
| 5 | `check-securing-rag` | Check: keeping RAG safe | check | advanced |  | Questions on injection, ACLs, PII. | new |
| 6 | `interview-securing-rag` | Interview Questions: RAG security | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Plant poisoned and staff-only documents in the corpus, then add access filters at retrieval, injection screening, PII redaction and audit logs; show the attacks failing and the harness scores holding.

**Total:** 8 units (4 lesson, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.2 h.

## Module 13: RAG at Scale (`rag-production`)

### Chapter: Keeping the index fresh

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `incremental-indexing` | Incremental indexing and versioned documents | lesson | advanced |  | Change detection, superseded versions, deletes and re-embeds. | new |
| 2 | `caching-and-budgets` | Caches, latency budgets and cost per query | lesson | advanced |  | Exact and semantic caches; per-stage budgets; measured with our harness. | new |
| 3 | `errors-retries-fallbacks` | Errors, retries and fallbacks | lesson | advanced |  | Timeouts, partial failure, degraded modes, batching. | new |

### Chapter: Watching quality

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `monitoring-retrieval-quality` | Monitoring retrieval quality and debugging bad answers | lesson | advanced |  | Traces, drift signals, replaying failures; feedback loops. | new |
| 2 | `deep-dive-scaling` | Deep Dive: scaling reads, writes and re-embeds | deep dive | advanced | yes | Sharding, queues, backfills. | new |
| 3 | `case-hypothetical-stale-fees` | Case File (hypothetical): The fee schedule nobody re-indexed | case file | advanced |  | Labelled hypothetical on stale versions. | new |
| 4 | `build-fresh-and-monitored` | Build: freshness, caching and monitoring | build | advanced |  | askmeridale.ops, tests and table. | new |
| 5 | `check-rag-production` | Check: RAG at scale | check | advanced |  | Questions on freshness, cache, monitoring. | new |
| 6 | `interview-rag-production` | Interview Questions: running RAG in production | interview | advanced |  | 8-12 Q&As. | new |

**Build scenario:** Add incremental indexing with versions and deletes, exact and semantic caches, a latency and cost budget report, and a retrieval-quality monitor fed by feedback events.

**Total:** 9 units (4 lesson, 1 deep dive, 1 case file, 1 build, 1 check, 1 interview). Estimated time: ~1.3 h.

## Module 14: RAG System Design Studio (`rag-design-studio`)

### Chapter: Framework and worked designs

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `rag-design-framework` | A design framework for retrieval systems | lesson | advanced |  | Requirements, data, risks, stages, evals, operations; a reusable template. | new |
| 2 | `design-internal-knowledge` | Design 1: an internal knowledge assistant | lesson | advanced |  | Access control, freshness, sprawl; trade-off table. | new |
| 3 | `design-support-docs` | Design 2: customer support over product docs | lesson | advanced |  | Versions, deflection metrics, escalation; trade-off table. | new |
| 4 | `design-policy-search` | Design 3: legal or policy search with citations | lesson | advanced |  | Precision, citation checks, audit; trade-off table. | new |
| 5 | `design-product-search` | Design 4: e-commerce product search | lesson | advanced |  | Hybrid, attributes, ranking signals; trade-off table. | new |

### Chapter: Practice

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `build-design-review` | Build: write and defend a design | build | advanced |  | Design doc exercise with a self-review rubric. | new |
| 2 | `check-design-studio` | Check: design judgement | check | advanced |  | Scenario questions picking trade-offs. | new |
| 3 | `interview-rag-system-design` | Interview Questions: RAG system design | interview | advanced |  | 8-12 Q&As with model outlines. | new |

**Build scenario:** Produce a one-page design for a fifth scenario of your choice using the framework, with a trade-off table and an eval plan.

**Total:** 8 units (5 lesson, 1 build, 1 check, 1 interview). Estimated time: ~1.2 h.

## Module 15: Capstone: Ship a Retrieval Service (`rag-capstone`)

### Chapter: Ship the service

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `capstone-brief` | Capstone brief and acceptance checklist | lesson | advanced |  | What done means: scorecard targets, access tests, monitoring, README. | new |
| 2 | `build-fastapi-service` | Build: Ask Meridale as a FastAPI service with access control | build | advanced |  | askmeridale.api, auth by role, tests with TestClient. | new |
| 3 | `build-ci-and-monitoring` | Build: evals in CI and monitoring | build | advanced |  | CI gate script, metrics endpoint, final before/after table across all modules. | new |

### Chapter: Tell the story

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `write-up-before-after` | Writing up the before/after honestly | lesson | advanced |  | Results table, what did not help, limits and next steps. | new |
| 2 | `presenting-in-interviews` | Presenting the project in interviews | lesson | advanced |  | Two-minute pitch, deep-dive questions, demo script. | new |
| 3 | `check-capstone` | Check: shipping retrieval | check | advanced |  | Questions across the course. | new |
| 4 | `interview-rag-capstone` | Interview Questions: your retrieval project | interview | advanced |  | 8-12 Q&As on defending choices. | new |

**Build scenario:** Ship Ask Meridale as a FastAPI service with role-based access, evals in CI, monitoring and a written before/after table from module 1 to the end.

**Total:** 7 units (3 lesson, 2 build, 1 check, 1 interview). Estimated time: ~1.4 h.


## Coverage check against reference A (titles only)

| Reference topic | Where we cover it |
|---|---|
| What RAG is, architecture, building blocks | Module 1 (rag-system-map); basics linked to ai-engineer RAG modules |
| Hallucination, RAG vs fine-tuning, prompting, long context, "should you use RAG" | Module 1 (rag-or-not), Module 8 (long-context-vs-retrieval) |
| Keyword search, inverted index, BM25, sparse vs dense | Module 2, Module 6 |
| Retrieval metrics (top-k, precision, recall) | Module 1 (metrics), Module 11 |
| Embeddings, models, dimensions, similarity, cosine, sentence-transformers | Module 4 (real-model code optional and parse-checked) |
| Plain-Python RAG, prompt, citations | Prerequisite (ai-engineer); citations deepened in Module 8 |
| LangChain essentials (chains, LCEL, memory) | Left out on purpose: owned by ai-engineer / agentic-ai-engineer; LangGraph appears in Module 10 |
| Loaders: PDF, CSV, JSON, web; splitters; semantic chunking; chunk size; metadata | Module 3 |
| Vector DB architecture, HNSW, IVF, CRUD, persistence | Module 5 (CRUD and persistence inside the Build) |
| Top-k, score thresholds, MMR, BM25 in practice, hybrid, ensembles, re-ranking, cross-encoders | Module 6 |
| Contextual compression | Module 8; parent-document retrieval Module 9 |
| Self-query, multi-query, expansion, rewrite/decompose/step-back, metadata-aware retrieval, routing | Module 7 |
| RAG Fusion, RRF, HyDE | Modules 6 and 7 |
| Corrective RAG, Self-RAG, Graph RAG, multimodal | Modules 10, 9 |
| Agentic RAG, LangGraph, ReAct, plan-and-execute, reflection, checkpointing | Module 10 (ReAct, plan-execute and checkpointing linked to agentic-ai-engineer, not retaught) |
| Evaluation datasets, retrieval/generation metrics, RAGAS metrics, regression tests | Module 11 (hand-written equivalents) |
| Security: injection, indirect injection, poisoning, PII, access control, output validation, citation validation | Module 12, Module 8 |
| Production: latency, caching, batching, cost, errors, retries, logging, monitoring, debugging, scaling, incremental indexing | Module 13 |
| Deployment and capstone | Module 15 (FastAPI service, CI gates) |

Not covered on purpose: token-level cost tuning beyond context budgets (Module 8/13 cover budgets), vendor-specific deployment guides (change quickly; linked to the capstone checklist).

Reference B and C titles were only used as a blocklist for titles.

**What we add that the reference lacks:** one evaluation harness and one test set used by every module with real before/after tables; failure taxonomy; vector index internals by hand; access control and staleness traps in the data; a design studio with four worked designs; interview sets in each module.
