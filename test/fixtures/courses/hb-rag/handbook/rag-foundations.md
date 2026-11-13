**Retrieval-Augmented Generation** gives an LLM the right information *at question time* instead of hoping it memorised it. It is the most common pattern in real-world GenAI products - and the most asked topic in interviews.

This chapter builds the mental model you need for everything that follows: what RAG is, when it is the right tool, how a single question flows through the system, and why the naive version breaks. By the end you will have a working retriever in about 60 lines of plain Python and a two-question debugging method that solves most RAG bugs you will meet in production or in an interview.

## What RAG actually is

An LLM has two kinds of memory. **Parametric memory** is what it absorbed into its weights during training: grammar, general facts, reasoning habits. It is broad, but it is frozen at a training cut-off, it cannot tell you where a fact came from, and it knows nothing about your company's documents. **Non-parametric memory** is anything you put into the prompt at request time. It is narrow, but it is current, private and checkable.

RAG is a disciplined way to use the second kind. For every question you:

1. **Retrieve** a handful of passages that are likely to contain the answer, from a corpus you control.
2. **Augment** the prompt with those passages, numbered so they can be cited.
3. **Generate** an answer that is instructed to use only those passages, and to say so when they do not contain the answer.

Think of a closed-book versus an open-book exam. Without RAG the model answers from memory and fills gaps with plausible guesses; with RAG it answers with the relevant pages open, and you can check which page it used. Hand over the wrong pages and the answer is still wrong - which is why most of this handbook is about retrieval quality.

> The one-sentence definition interviewers like: *RAG separates knowledge from reasoning. The corpus holds the facts, the retriever finds the relevant ones, and the LLM reads and writes.*

## Why RAG beats the alternatives for knowledge
| Approach | Fresh data | Citations | Cost to update | Risk |
|---|---|---|---|---|
| Plain prompting | No | No | - | Hallucination |
| Fine-tuning | Slow | No | High | Stale again soon |
| **RAG** | **Yes** | **Yes** | **Low (re-index)** | Retrieval misses |

The key column is "cost to update". When a policy changes, a RAG system needs one document re-parsed and re-embedded - minutes of work. A fine-tuned model needs a new training run, a new evaluation and a new deployment, and it still cannot point to the sentence it learned the fact from. RAG reduces hallucination but does not eliminate it: if retrieval returns the wrong passage, or none, the model can still guess. Good systems detect weak retrieval and refuse instead.

## RAG vs fine-tuning vs long context

This is the most common opening question in a RAG interview, and a weak answer ("RAG is cheaper") is a red flag. The strong answer separates **knowledge** from **behaviour**, and treats long context as a third option with its own trade-offs.

| Need | Best tool | Why |
|---|---|---|
| Facts that change (policies, prices, tickets) | RAG | Update by re-indexing; answers can cite sources |
| Private or per-user data with access rules | RAG | Filter what each user can retrieve; nothing is baked into weights |
| A consistent output format, tone or style | Fine-tuning (or prompting first) | Behaviour is learned well from examples; facts are not |
| A narrow skill the base model is bad at (a DSL, a label scheme) | Fine-tuning | Teaches a pattern from many examples |
| Reasoning over one or a few documents the user supplies | Long context | Just put the whole document in the prompt |
| A large, changing corpus with many users | RAG | You cannot put 10,000 documents in every prompt |

**Long context is not a replacement for retrieval at scale.** Context windows of hundreds of thousands of tokens make it tempting to skip retrieval and paste everything in. That works for a contract or a short report. It stops working when the corpus is larger than the window, when every request would pay for hundreds of thousands of input tokens, when latency matters, or when some users must not see some documents. Models also use information in a very long prompt unevenly (see "lost in the middle" in the interview chapter). A practical rule: if the relevant material fits comfortably in the window and is the same for every user, try long context first; otherwise retrieve.

**They combine.** A common production shape is: RAG for knowledge, a fine-tuned or carefully prompted model for the output format, and prompt caching for the long, static part of the prompt. Say this in interviews - it shows you think in systems, not in either/or.

## The naive RAG pipeline
```text
Offline:  load -> clean -> chunk -> embed -> index
Online:   query -> embed -> top-k similarity search -> stuff into prompt -> generate
```

<figure class="diagram">
<svg viewBox="0 0 760 290" role="img" aria-labelledby="rag-t rag-d">
<title id="rag-t">RAG pipeline</title><desc id="rag-d">Offline: documents are chunked, embedded and stored in a vector index. Online: the question is embedded, the index is searched, results are reranked and passed to the LLM, which returns an answer with citations.</desc>
<defs><marker id="ah-rag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="28">OFFLINE: INDEXING</text>
<rect class="d-box" x="30" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="102" y="67">Documents</text><text class="d-sub" x="102" y="84">PDFs, wikis, tickets</text>
<rect class="d-box" x="215" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="287" y="67">Chunk &amp; clean</text><text class="d-sub" x="287" y="84">300-800 tokens</text>
<rect class="d-box" x="400" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="472" y="67">Embed</text><text class="d-sub" x="472" y="84">one vector per chunk</text>
<rect class="d-box good" x="585" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="657" y="67">Vector index</text><text class="d-sub" x="657" y="84">HNSW + BM25</text>
<path class="d-line" d="M175 71H213" marker-end="url(#ah-rag)"/><path class="d-line" d="M360 71H398" marker-end="url(#ah-rag)"/><path class="d-line" d="M545 71H583" marker-end="url(#ah-rag)"/>
<text class="d-label" x="30" y="178">ONLINE: QUESTION TIME</text>
<rect class="d-box alt" x="30" y="195" width="118" height="58" rx="10"/><text class="d-txt" x="89" y="220">Question</text><text class="d-sub" x="89" y="237">rewritten if needed</text>
<rect class="d-box alt" x="178" y="195" width="118" height="58" rx="10"/><text class="d-txt" x="237" y="220">Hybrid search</text><text class="d-sub" x="237" y="237">top-k candidates</text>
<rect class="d-box alt" x="326" y="195" width="118" height="58" rx="10"/><text class="d-txt" x="385" y="220">Rerank</text><text class="d-sub" x="385" y="237">cross-encoder</text>
<rect class="d-box alt" x="474" y="195" width="118" height="58" rx="10"/><text class="d-txt" x="533" y="220">LLM</text><text class="d-sub" x="533" y="237">prompt + context</text>
<rect class="d-box good" x="622" y="195" width="108" height="58" rx="10"/><text class="d-txt" x="676" y="220">Answer</text><text class="d-sub" x="676" y="237">with citations</text>
<path class="d-line" d="M148 224H176" marker-end="url(#ah-rag)"/><path class="d-line" d="M296 224H324" marker-end="url(#ah-rag)"/><path class="d-line" d="M444 224H472" marker-end="url(#ah-rag)"/><path class="d-line" d="M592 224H620" marker-end="url(#ah-rag)"/>
<path class="d-line dash" d="M657 100V146H237V193" marker-end="url(#ah-rag)"/><text class="d-sub" x="447" y="140">search the index</text>
</svg>
<figcaption>The two halves of RAG: build the index once offline, then retrieve and generate for every question.</figcaption>
</figure>

The offline half runs when documents change. The online half runs on every question: retrieval usually takes milliseconds, the LLM call usually seconds. That asymmetry means you can afford a lot of cleverness in retrieval (hybrid search, filters, reranking) before users notice.

## Walking one question through the pipeline

Abstract diagrams hide the details that interviews probe, so let us follow one question end to end. The corpus is a company's HR documents. An employee in India asks: *"How many sick days do I get?"*

**Offline (already done).** The leave policy PDF was parsed into sections. Section "7. Sick leave" became one chunk of about 120 tokens, stored with metadata: `doc_id=POL-LEAVE-V2`, `section="7. Sick leave"`, `effective_date=2026-04-01`, `regions=[GLOBAL]`, `access=all`. Its text was embedded into a 384-dimensional vector and also indexed for keyword search.

**1. Query understanding.** The question is already standalone. (A follow-up like "and in Germany?" would first be rewritten into a full question - chapter 2.)

**2. Filtering.** Before anything is ranked, candidates are restricted to documents this employee may read and that apply to their region and date. Salary documents and other regions' addenda are never scored.

**3. Retrieval.** The question is embedded and compared with every candidate chunk while keyword search runs in parallel. The top three might be: policy v2 "7. Sick leave" (12 days), an out-of-date FAQ (10 days), and the superseded policy v1 (10 days).

Notice the problem already: two of the top three chunks are *wrong for today*. Similarity tells you a chunk is about the topic, not that it is the authoritative answer. Chapter 2 shows how a production system handles versions and authority.

**4. Prompt assembly.** The chunks are numbered and placed in the prompt with instructions to answer only from them, cite them, and say "I don't know" otherwise.

**5. Generation and checks.** The model answers "You get 12 days of paid sick leave per year [1]." Code checks that `[1]` refers to a chunk that was really retrieved before the answer is returned with a citation the user can click.

## A minimal implementation
The shape of every RAG system fits in a dozen lines. This is a sketch: `embed`, `index` and `llm` stand for whatever embedding model, vector store and LLM client you use.

```python
def answer(question, index, llm, k=5):
    hits = index.search(embed(question), k=k)
    context = "\n\n".join(f"[{i+1}] {h.text}" for i, h in enumerate(hits))
    prompt = f"""Answer using ONLY the context. Cite sources like [1].
If the answer is not in the context, say you don't know.

Context:
{context}

Question: {question}"""
    return llm(prompt), hits
```

Three details in this sketch matter more than they look. Numbering the context (`[1]`, `[2]`) is what makes citations possible. "ONLY the context" plus an explicit way out ("say you don't know") is what makes refusals possible. Returning `hits` alongside the answer is what makes debugging possible - always keep what was retrieved next to what was said.

## A runnable toy RAG in about 60 lines

To make the moving parts concrete, here is a complete keyword retriever (BM25, explained properly in chapter 2) with a relevance gate and a grounded prompt. It needs only Python 3.9+ and the standard library. The `llm` argument is any function that takes a prompt and returns text; the demo just prints the prompt so you can see exactly what a model would receive.

```python
# toy_rag.py - Python 3.9+, standard library only.
import math
import re
from collections import Counter

DOCS = {
    "LEAVE-V2#sick": "Sick leave. Employees receive 12 days of paid sick leave "
                     "per calendar year. A medical certificate is required after "
                     "3 consecutive sick days.",
    "LEAVE-V2#carry": "Carrying annual leave forward. Up to 10 unused annual leave "
                      "days may be carried into the next year and must be used by 31 March.",
    "REMOTE#wfh": "Working from home. Employees may work from home up to 2 days "
                  "per week with manager approval.",
    "ITSEC#passwords": "Passwords must be at least 14 characters long and are changed "
                       "after a suspected compromise.",
}

STOP = {"a", "an", "the", "of", "to", "and", "is", "are", "per", "do", "i", "how",
        "many", "what", "get", "be", "may", "in", "for", "with", "after", "must", "by"}


def tokens(text):
    return [t for t in re.findall(r"[a-z0-9]+", text.lower()) if t not in STOP]


class BM25:
    def __init__(self, docs, k1=1.5, b=0.75):
        self.ids = list(docs)
        self.toks = [tokens(docs[i]) for i in self.ids]
        self.k1, self.b = k1, b
        self.avgdl = sum(map(len, self.toks)) / len(self.toks)
        n = len(self.toks)
        df = Counter(t for doc in self.toks for t in set(doc))
        self.idf = {t: math.log((n - c + 0.5) / (c + 0.5) + 1) for t, c in df.items()}

    def search(self, query, k=3):
        q = tokens(query)
        results = []
        for doc_id, doc in zip(self.ids, self.toks):
            tf = Counter(doc)
            norm = self.k1 * (1 - self.b + self.b * len(doc) / self.avgdl)
            score = sum(self.idf[t] * tf[t] * (self.k1 + 1) / (tf[t] + norm)
                        for t in q if t in tf)
            if score > 0:                       # relevance gate: no shared term, no hit
                results.append((round(score, 3), doc_id))
        return sorted(results, reverse=True)[:k]


def build_prompt(question, hits):
    context = "\n".join(f"[{n}] {DOCS[doc_id]}" for n, (_, doc_id) in enumerate(hits, 1))
    return ("Answer using ONLY the numbered sources. Cite them like [1].\n"
            "If the sources do not contain the answer, reply exactly: NOT_FOUND\n\n"
            f"Sources:\n{context}\n\nQuestion: {question}")


def answer(question, index, llm):
    hits = index.search(question)
    if not hits:                                # nothing relevant: refuse, do not guess
        return "The documents don't cover this question.", []
    return llm(build_prompt(question, hits)), hits


if __name__ == "__main__":
    index = BM25(DOCS)
    print(index.search("How many sick days do I get?"))
    print(index.search("What is the parking policy?"))
    show_prompt = lambda p: "(model output would go here)\n--- prompt sent ---\n" + p
    text, hits = answer("How many sick days do I get?", index, show_prompt)
    print(text)
```

Running it prints:

```text
[(2.353, 'LEAVE-V2#sick'), (0.371, 'REMOTE#wfh'), (0.328, 'LEAVE-V2#carry')]
[]
(model output would go here)
--- prompt sent ---
Answer using ONLY the numbered sources. Cite them like [1].
...
```

Read that output like an engineer; it already shows three lessons of this handbook:

- **The right chunk wins clearly** (2.35 against 0.37) because "sick" is a rare, specific term in this corpus.
- **Noise rides along.** The work-from-home and carry-forward chunks match only on the common word "days", yet enter the prompt because `k=3`. Rerankers and score floors exist to remove that noise.
- **An honest empty result is a feature.** "Parking policy" shares no terms with any document, so the system refuses instead of improvising. Dense search always returns *something*, which is why production systems add an explicit relevance gate.

Swap `show_prompt` for a call to any LLM client and you have a working, if basic, RAG system.

## The four quality levers

Every RAG improvement you will ever make pulls one of four levers. Naming them helps you diagnose problems and structure interview answers.

| Lever | Question it answers | Typical techniques |
|---|---|---|
| **Recall** | Is the answer anywhere in the candidates? | Better parsing and chunking, hybrid search, query rewriting, larger candidate pool |
| **Precision** | Are the top few chunks the right ones? | Reranking, metadata filters, score floors, de-duplication |
| **Context assembly** | Does the prompt present the evidence well? | Ordering, token budgets, one chunk per idea, version and authority handling |
| **Generation** | Does the model use the evidence faithfully? | Grounding instructions, citations, refusal path, verification step, model choice |

The levers are ordered: recall caps everything after it. If the answer never reaches the candidate set, no reranker or prompt can recover it. That is why experienced engineers measure retrieval first.

## Where naive RAG breaks
- The question is vague or multi-part.
- Relevant text is split across chunks.
- Exact terms (IDs, error codes) are missed by embeddings.
- Retrieved chunks are noisy and distract the model.

Each of these has a recognisable symptom and a standard fix:

| Symptom you see | Root cause | Standard fix (chapter) |
|---|---|---|
| "What about for contractors?" returns random results | Follow-up depends on chat history; the query alone is meaningless | Rewrite into a standalone query (2) |
| "Compare the US and German leave rules" gets half an answer | Multi-part question, one retrieval | Decompose into sub-queries, or agentic planning (2, 3) |
| Answer quotes a rule but misses its exception in the next paragraph | Fixed-size chunking cut the section in half | Structure-aware chunking, parent-child retrieval (2) |
| A table value is reported without its meaning | Table row separated from its header | Keep tables whole or repeat the header (2) |
| "ERR-4417" or "SKU 99-A12" finds nothing useful | Embeddings blur rare exact tokens | Hybrid search with BM25 (2) |
| Correct chunk is retrieved at rank 9 and not used | Coarse bi-encoder ordering | Cross-encoder reranking (2) |
| Answer cites an out-of-date version | Similarity ignores authority and dates | Metadata, eligibility filters, precedence rules (2) |
| Confident answer to a question the corpus does not cover | Dense search always returns something | Relevance gate, fixed "no answer" path (2) |
| A user sees content from another team | Access rules applied after retrieval or only in the prompt | Filter inside the retrieval query (2) |

## The two questions that solve most RAG bugs

When an answer is wrong, do not touch the prompt first. Ask, in order:

1. **Was the right chunk retrieved?** Look at the logged candidates for that request. If the correct passage is not there, the bug is in retrieval: parsing, chunking, the query, the index, or filters. Prompt changes cannot fix it.
2. **If it was retrieved, was it used correctly?** If the right evidence reached the prompt and the answer is still wrong, the bug is in generation: the instructions, the order or amount of context, conflicting chunks, or the model itself.

This split is so useful that you should design for it from day one: log the query, the filters applied, the candidate list with scores, the final context and the answer for every request, under one request id. Measured over a test set, question 1 becomes **recall@k** and question 2 becomes **faithfulness** - the two metrics that anchor RAG evaluation in chapter 2.

## Vocabulary you must be fluent in

- **Chunk** - the unit you index and retrieve: a section, paragraph group or table, usually a few hundred tokens.
- **Bi-encoder** - embeds query and document *separately*, so documents are embedded once, offline. Fast, slightly coarse.
- **Cross-encoder** - reads query and document *together* and outputs a relevance score. Accurate; used to rerank the top 20-50.
- **BM25** - the standard keyword relevance formula; rewards rare terms that appear in a document.
- **Hybrid search** - dense and keyword retrieval run together, results fused.
- **Faithfulness** - whether every claim in the answer is supported by the retrieved context.
- **Recall@k** - the fraction of questions whose correct chunk appears in the top k.

## What interviewers probe in this chapter

- Can you explain *why* RAG, not just *what* RAG is? Use the knowledge-versus-behaviour split and the cost-to-update argument.
- Do you know when *not* to use RAG? Small, static, single-user material fits in long context; style and format belong to prompting or fine-tuning.
- Can you describe the two halves of the pipeline and where latency goes? Retrieval is fast; generation dominates.
- Can you debug systematically? The two questions above, backed by per-request logging, are the answer they want.
- Do you understand that similarity is not correctness? Out-of-date and low-authority chunks look just as similar as the right one.

The next chapters fix each of these.
