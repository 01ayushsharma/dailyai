A language model only knows what was in its training data, and it will happily guess when it does not know. Retrieval-augmented generation (RAG) fixes this by fetching relevant text at question time and handing it to the model. By the end of this lesson you will be able to explain the RAG flow step by step and say when RAG is the right tool.

## The problem RAG solves

Ask a model about your company's refund policy and one of three things happens: it refuses, it gives a generic answer, or it invents a plausible policy. None of these is acceptable in a product.

The model has three gaps:

- **Private knowledge** - your documents were never in its training data.
- **Fresh knowledge** - anything after its training cut-off is missing.
- **Traceability** - even when it is right, you cannot see where the answer came from.

Fine-tuning is slow, expensive and still gives no citations. RAG is simpler: keep knowledge outside the model, look up the relevant pieces per question, and paste them into the prompt.

## The RAG flow

A RAG system has two phases. Indexing happens ahead of time; querying happens on every request.

```text
INDEXING (offline)
  documents -> split into chunks -> build a searchable index

QUERYING (per request)
  question -> retrieve top-k chunks -> build prompt -> LLM -> answer + citations
```

Each step has a clear job:

1. **Load** the source documents (web pages, PDFs, tickets, wiki pages).
2. **Chunk** them into passages small enough to be specific but large enough to make sense on their own.
3. **Index** the chunks so they can be searched quickly - by keywords, by embeddings, or both.
4. **Retrieve** the few chunks most relevant to the user's question.
5. **Augment** the prompt: instructions, the retrieved chunks, then the question.
6. **Generate** an answer that uses only the supplied context and cites it.

The key insight is that the model is no longer the source of truth. It reads the passages you found and writes an answer from them. If retrieval finds the right text, even a small model answers well. If retrieval fails, no model can save you.

The "augment" step is plain string building: rules, numbered passages, then the question. Numbering lets the model cite sources, and an explicit "I don't know" rule gives it a safe exit instead of guessing. You will write exactly this in the practice task.

## When to use RAG (and when not to)

| Situation | Best fit |
|---|---|
| Answers depend on documents that change often | RAG |
| You need citations or auditability | RAG |
| You want a different tone, format or skill | Prompting or fine-tuning |
| The whole knowledge base fits easily in the context window | Just include it all |

RAG is about **knowledge**, fine-tuning is about **behaviour**. Many production systems use both, but RAG is almost always the first thing to try because it is cheap and easy to update - change a document and the next answer reflects it.

## Interview tip

When asked "why not just use a long context window?", mention cost, latency and accuracy. Sending 200 pages on every request is expensive and slow, and models are measurably worse at finding a fact buried in the middle of a long prompt. Retrieval keeps the prompt short and focused.

## Practice

Write a function `build_prompt(question, passages)` that numbers a list of passage strings as `[1]`, `[2]`, ... and returns a prompt containing the rules, the context and the question.

**Solution**

```python
def build_prompt(question: str, passages: list[str]) -> str:
    context = "\n".join(f"[{i}] {p}" for i, p in enumerate(passages, start=1))
    return ("Answer using only the context. Cite sources like [1].\n"
            "If the answer is not in the context, say \"I don't know\".\n\n"
            f"Context:\n{context}\n\nQuestion: {question}")

print(build_prompt("Is shipping free?", ["Shipping is free over 50 GBP."]).splitlines()[4])
# [1] Shipping is free over 50 GBP.
```

## Key takeaways

- RAG retrieves relevant text at question time and puts it in the prompt, so the model answers from evidence rather than memory.
- The flow is load, chunk, index (offline) then retrieve, augment, generate (per request).
- Retrieval quality sets the ceiling on answer quality.
- Use RAG for knowledge and citations; use fine-tuning for behaviour and style.
