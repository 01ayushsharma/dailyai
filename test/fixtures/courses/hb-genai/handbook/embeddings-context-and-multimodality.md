This chapter covers what surrounds the model call: turning meaning into vectors, deciding what goes into the context window and paying for it, why models hallucinate and how to contain it, models that see and hear, reasoning models, and how to know whether any of it works.

## Embeddings
An embedding turns text (or images, audio) into a vector so that **semantic similarity becomes geometric closeness**. Compare with cosine similarity. They power search, clustering, deduplication, recommendations and RAG.

```python
import numpy as np
cos = lambda a, b: float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
```

### How embedding models learn "meaning"
Embedding models are usually trained **contrastively**: given pairs that should match (a question and its answer, a title and its article, a caption and its image), the training pushes their vectors together and pushes non-matching pairs apart. After training, "How many sick days do I get?" and "Sick leave entitlement is 12 days per year" land close together even though they share almost no words. That is the whole value over keyword search - and also the weakness: exact identifiers, codes and rare names can be blurred, which is why production retrieval often combines embeddings with keyword search (BM25).

### Similarity metrics
- **Cosine similarity** compares direction and ignores length. Range -1 to 1; higher means more similar.
- **Dot product** equals cosine similarity when vectors are **normalised** to length 1. Many systems normalise once at indexing time and then use the faster dot product.
- **Euclidean distance** on normalised vectors ranks results the same way as cosine.

Use whatever metric the embedding model was trained for; its documentation says.

### A tiny semantic search
```python
import numpy as np

def normalise(m: np.ndarray) -> np.ndarray:
    return m / np.linalg.norm(m, axis=-1, keepdims=True)

# Pretend 4-dimensional embeddings; a real model returns hundreds or thousands of dimensions.
docs = ["sick leave policy", "annual leave carry-forward", "expense claims", "laptop security"]
doc_vecs = normalise(np.array([
    [0.9, 0.1, 0.0, 0.1],
    [0.7, 0.6, 0.0, 0.0],
    [0.0, 0.1, 0.9, 0.2],
    [0.1, 0.0, 0.2, 0.9],
]))
query_vec = normalise(np.array([0.8, 0.3, 0.0, 0.1]))   # "how many days off when I am ill?"

scores = doc_vecs @ query_vec
for i in np.argsort(-scores):
    print(f"{scores[i]:.3f}  {docs[i]}")
```

With a real model you would replace the hand-written vectors with the model's output for each document and for the query. The search logic does not change.

### Choosing and using an embedding model
- **Evaluate on your data.** Build 50 to 100 real queries with the documents that should be found, and measure recall@k for each candidate. Public leaderboards such as MTEB are a shortlist, not an answer.
- **Language coverage.** An English-only model will quietly fail on Hindi or German queries; choose a multilingual model if users need one.
- **Dimensions** drive storage and search cost. Some models support truncating vectors to fewer dimensions (Matryoshka-style training) with modest quality loss.
- **Input limit.** Text beyond the model's maximum input is usually truncated silently - one reason chunks must stay under the limit.
- **Query vs document prefixes.** Some models expect an instruction or prefix for queries ("search query: ...") and different handling for documents. Missing it degrades results.
- **Hosting.** A small local model gives zero per-query cost, determinism and data that never leaves your servers; an API gives convenience and often higher quality.
- **Never mix models in one index.** Vectors from different models (or versions) live in different spaces. Changing models means re-embedding everything.

From the HR assistant project: it used a small local embedding model (384 dimensions, 512-token input limit) because no HR text could leave the machine, results had to be deterministic and the corpus was small. The 512-token limit is why chunks were capped at 350 tokens, and keyword search alongside it caught exact terms such as policy codes that the embeddings blurred. Its documented weakness was English-only coverage.

### Bi-encoders and cross-encoders
An embedding model is a **bi-encoder**: query and document are encoded separately, so document vectors can be computed in advance and searched fast. A **cross-encoder** (reranker) reads query and document **together** and outputs a relevance score. It is far more accurate but too slow to run over a whole corpus, so the standard pattern is: retrieve 20 to 100 candidates with embeddings (and keywords), then rerank the top candidates with a cross-encoder. The RAG handbook goes deep on this.

## Context windows
Bigger windows do not mean you should stuff everything in:
- Cost and latency rise with input size.
- Models can miss details buried mid-context ("lost in the middle").
- Retrieval + a focused prompt usually beats dumping whole corpora.

### Thinking in token budgets
The context window must hold everything: system prompt, tool definitions, retrieved context, conversation history, the new message **and** the output. Treat it as a budget you allocate deliberately, for example:

| Part | Budget | Policy |
|---|---|---|
| System prompt + tool schemas | ~2,000 | Fixed; written once, cached |
| Retrieved context | <= 3,000 | Ranked, deduplicated, packed until full |
| Conversation history | <= 2,000 | Last N turns, older turns summarised or dropped |
| User message | <= 1,000 | Validated length at the API |
| Reserved for output | 1,000 | Set `max_tokens` accordingly |

Code enforces the budget, not the prompt. A simple packer:

```python
import tiktoken

enc = tiktoken.get_encoding("o200k_base")

def pack(chunks: list[str], budget: int) -> list[str]:
    """Add ranked chunks until the token budget is spent."""
    packed, used = [], 0
    for chunk in chunks:                      # chunks arrive sorted by relevance
        n = len(enc.encode(chunk))
        if used + n > budget:
            continue                          # skip this one; a smaller chunk may still fit
        packed.append(chunk)
        used += n
    return packed
```

The HR assistant project worked exactly like this: retrieved text was limited to 3,000 tokens per model call, each search was capped at 1,800 tokens, at most three chunks came from any one document (for diversity), near-duplicate chunks were collapsed, and the running total was logged on every call. The largest corpus payload observed in live calls stayed under the limit because code, not the model, decided what went in.

### Long context or RAG?
| | Long context (send it all) | RAG (retrieve the relevant parts) |
|---|---|---|
| Best for | One large document, deep cross-references, small corpora | Large or changing corpora, many users, citations |
| Cost per request | High: you pay for every token every time (less with caching) | Low: only relevant chunks |
| Latency | Higher (long prefill) | Lower |
| Failure mode | Missed details mid-context | Retrieval misses the right chunk |
| Freshness | Re-send updated documents | Re-index changed documents |

Many real systems combine them: retrieve generously, then use a fairly large context. Decide with an eval set rather than by taste.

## Prompt caching
Providers can cache the **static prefix** of long prompts (system prompt, documents), cutting cost and latency substantially. Put stable content first and variable content last.

### How it works and how to design for it
Caching reuses the computed state (in effect, the KV cache from Chapter 1) of a prompt **prefix** that exactly matches a recent request. The match is on the exact sequence of tokens from the beginning of the prompt, so:
- **Order matters.** System prompt, then tool definitions, then long reference documents, then conversation history, then the new message. Anything that changes per request (a timestamp, the user's name, a request ID) placed early in the prompt breaks the cache for everything after it.
- **Keep the prefix byte-identical.** Do not reorder tools, regenerate formatting or inject dates into the system prompt. Put per-request details in a later block.
- **Know your provider's mechanics.** Some providers cache automatically above a minimum prompt length; others require you to mark cache breakpoints explicitly (for example Anthropic's `cache_control`). Caches expire after a short idle period, and cached input tokens are billed at a discount (cache writes may cost a little more). Check current documentation for minimum lengths, lifetimes and prices.
- **Measure it.** API responses report cached token counts; log them so you can see your hit rate.

The HR assistant project marked its roughly 1,550-token instruction block as cacheable and added the per-request requester details (role, region, dates) as a separate block after it, so repeated calls reused the instructions.

## Hallucination: causes and containment
"Hallucination" covers fluent output that is false or unsupported. It is not a bug in one model; it follows from the objective.

**Why it happens**
- **The objective rewards plausibility.** Nothing in next-token prediction says "stop if you are not sure".
- **Knowledge gaps and cutoffs.** Asked about something rare, recent or private, the model produces the most plausible-looking answer.
- **Pressure to answer.** Preference tuning can reward confident, helpful-sounding answers over "I don't know".
- **Bad or missing context.** Retrieval returned the wrong chunk, or the right fact was lost in a long context.
- **Compounding.** Once a wrong token is generated, later tokens condition on it and elaborate the error.

**What reduces it, in order of impact**
1. **Ground answers in provided sources** (RAG, tool results) and instruct the model to answer only from them.
2. **Make "I don't know" a valid, explicit output** - an enum value or a fixed no-answer message - so the model is not forced to invent.
3. **Require citations to source IDs, and verify them in code.** Drop or flag claims citing sources that were not retrieved.
4. **Use tools for facts and arithmetic**: calculators, databases and APIs instead of model memory.
5. **Lower temperature** for factual tasks.
6. **Add verification**: a second pass that checks claims against sources, or deterministic checks on numbers and dates.
7. **Measure it** with evals for groundedness and faithfulness, and monitor production samples.

Nothing reduces hallucination to zero, so design the product for it: show sources, let users verify, and keep humans in the loop for high-stakes actions.

## Multimodal models
Modern models accept images, audio and documents. Typical uses: invoice/receipt extraction, chart understanding, UI screenshot analysis, voice assistants. Remember to resize images and respect per-image token costs.

### How images become tokens
A vision encoder splits an image into patches (small squares), turns each patch into a vector, and projects those vectors into the same space as text token embeddings. The language model then attends over image "tokens" and text tokens together. Consequences:
- **Images cost tokens**, roughly in proportion to resolution, so a full-resolution photo can cost as much as pages of text. Resize to what the task needs; most providers document how image size maps to tokens.
- **Fine detail can be lost** when images are downscaled: small print, dense tables, tiny chart labels. Crop the relevant region or tile large documents.
- **Counting, precise spatial reasoning and reading exact numbers off charts** remain weaker than text understanding. Verify extracted numbers.

For **documents**, decide between sending page images to a multimodal model and extracting text first (PDF text layer, OCR). Text extraction is cheaper and exact when a text layer exists; vision helps with layout, handwriting, stamps and charts. Scanned pages with no text layer need OCR or vision - the HR assistant project hit exactly this with a scanned memo and used local OCR.

For **audio**, systems either transcribe speech to text and use a text model (simple, debuggable, adds latency) or use native speech models that take and produce audio directly (lower latency, more natural, harder to inspect).

## Reasoning models
Models that "think" before answering trade latency and cost for accuracy on maths, code and planning. Use them where correctness matters; avoid them for simple lookups.

A reasoning model generates a long internal chain of thought before its final answer, trained with reinforcement learning on tasks where answers can be checked. Practical points:
- **You pay for thinking tokens**, usually billed as output, even when they are hidden. A short answer can cost many times what it looks like.
- **Latency rises**, sometimes to tens of seconds. Many APIs expose an effort or thinking-budget setting to trade quality against cost and time.
- **Prompt them differently.** Describe the goal, constraints and what a good answer looks like; detailed step-by-step instructions matter less because the model plans itself.
- **Use them selectively**: complex analysis, tricky code, multi-step planning and agent orchestration - not classification, extraction or chit-chat. Routing between a fast model and a reasoning model gives the best of both.

## Evaluation basics
You cannot improve what you do not measure, and LLM output is too variable to check by eyeballing a few examples.
1. **Build a golden set**: real inputs (anonymised) with expected outputs or grading criteria. Start with 50 to 200 examples covering common cases and known hard cases; add every production failure you find.
2. **Choose metrics per task**:
   - Classification and extraction: exact match, accuracy, precision and recall per field.
   - Retrieval: recall@k and MRR - did the right document appear, and how high?
   - Generation: groundedness (supported by sources?), relevance, completeness, format validity.
3. **Use LLM-as-judge carefully** for open-ended outputs: a strong model grades against a written rubric. Validate the judge against human labels on a sample, prefer pairwise comparisons or simple pass/fail rubrics over 1-10 scores, and watch for known biases such as favouring longer answers or the first option shown.
4. **Run evals on every change** - prompt edits, model upgrades, retrieval changes - and compare with the previous run. A prompt change that fixes one case often breaks two others.
5. **Monitor production**: sample real traffic, track user feedback, refusal rate, no-answer rate, latency and cost per request.

The LLM Evaluation & LLMOps handbook covers this in depth; for interviews, the key message is "eval set first, then iterate", with concrete metrics.

## What interviewers probe in this chapter
- Embeddings: how they are trained, cosine vs dot product, how you pick a model, why you cannot mix models in one index.
- Long context vs RAG, with the cost, latency and lost-in-the-middle trade-offs.
- Prompt caching: what makes a cache hit and how you order a prompt.
- Hallucination: causes and a layered mitigation plan, not just "use RAG".
- Multimodality: image token costs and when to OCR instead.
- How you would evaluate an LLM feature before and after launch.
