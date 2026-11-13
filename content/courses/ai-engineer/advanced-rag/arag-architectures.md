The pipeline you built earlier - retrieve the top chunks, paste them into a prompt - is called naive RAG. It is a fine start, but it fails in predictable ways. This lesson maps those failures to the three generations of RAG architecture, so you can tell which improvement a struggling system actually needs.

## Naive RAG

Naive RAG is a straight line: chunk, embed, retrieve top-k, generate. Every query takes the same path. Its typical failures are:

- **Low precision** - retrieved chunks are on-topic but do not contain the answer, and the noise distracts the model.
- **Low recall** - the right chunk exists but is never retrieved, often because the question is phrased differently from the document.
- **Lost context** - a chunk cut mid-explanation makes no sense on its own.
- **Redundancy** - five near-identical chunks fill the prompt with the same fact.

## Advanced RAG

Advanced RAG keeps the straight line but adds optimisation at three points:

- **Indexing** - better chunking, cleaner text, richer metadata.
- **Pre-retrieval** - improve the query before searching: rewriting, expanding into several queries, hypothetical answers (HyDE).
- **Post-retrieval** - improve what was found before generating: reranking, deduplication, compressing the context.

Each technique targets one failure. Query rewriting attacks low recall; reranking attacks low precision; better chunking attacks lost context. The rest of this module covers each in turn.

## Modular RAG

Modular RAG treats each stage as an interchangeable component with a common interface, and allows non-linear flows: routing a question to different indexes, looping back to retrieve again if the answer looks weak, or skipping retrieval entirely for small talk. Agentic RAG, where a model decides which tool to call next, is the far end of this spectrum.

The practical benefit is that you can swap or add a stage and measure its effect in isolation. Here is the idea in miniature: every step takes a state dictionary and returns an updated one.

```python
DOCS = ["Refunds take 5 working days.", "Shipping is free over 50 GBP.", "Refunds need a receipt."]
STOP = {"a", "do", "how", "i", "is", "the"}
words = lambda text: set(text.lower().strip("?.").split()) - STOP

def retrieve(s: dict) -> dict:
    return s | {"hits": [d for d in DOCS if words(s["query"]) & words(d)]}

def rerank(s: dict) -> dict:
    score = lambda d: len(words(s["query"]) & words(d))
    return s | {"hits": sorted(s["hits"], key=score, reverse=True)[:1]}

def run(question: str, steps: list) -> list[str]:
    state = {"question": question, "query": question}
    for step in steps:
        state = step(state)
    return state["hits"]

print(run("Do refunds need a receipt?", [retrieve]))          # both refund docs
print(run("Do refunds need a receipt?", [retrieve, rerank]))  # ['Refunds need a receipt.']
```

Adding a stage is one list entry, and comparing pipelines is one line each.

## Comparing the three

| | Naive | Advanced | Modular |
|---|---|---|---|
| Flow | Fixed, linear | Linear with extra stages | Composable, can branch or loop |
| Main fix | - | Query and result quality | Flexibility and specialisation |
| Complexity | Low | Medium | Higher |
| Start here when | Prototyping | Evaluations show specific failures | Many sources or query types |

## Interview tip

Do not answer "how would you improve this RAG system?" with a list of techniques. Ask first what is failing: is the right chunk missing from the results (a retrieval problem) or present but ignored (a generation or context problem)? Then pick the technique that targets that failure.

## Practice

The question "How do I get my money back?" retrieves nothing. Write an `expand` step that rewrites "money back" to "refunds", and add it to the front of the pipeline.

**Solution**

```python
def expand(s: dict) -> dict:
    return s | {"query": s["query"].replace("money back", "refunds")}

print(run("How do I get my money back?", [expand, retrieve, rerank]))
# ['Refunds take 5 working days.']
```

## Key takeaways

- Naive RAG fails through low precision, low recall, lost context and redundancy.
- Advanced RAG adds indexing, pre-retrieval and post-retrieval improvements, each aimed at a specific failure.
- Modular RAG makes stages swappable and allows routing and loops.
- Diagnose the failure before choosing the technique.
