How you cut documents into chunks decides what retrieval can possibly find. Chunks that are too big dilute the match; chunks that are too small lose the context needed to answer. This lesson compares the main chunking strategies, explains overlap, and shows the parent-child pattern that gets the best of both sizes.

## Why chunk size matters

A chunk is embedded as a single vector, which is roughly an average of everything it says. A 3,000-word chunk covering returns, shipping and warranty matches every question weakly. A single sentence matches precisely but may omit the condition that changes the answer, such as "except for gift cards". Typical sizes are 200-800 tokens, but the right value depends on your documents and should be chosen by measuring retrieval on real questions.

## The main strategies

- **Fixed-size** - split every N words or tokens. Simple and predictable, but cuts through sentences and sections without regard for meaning.
- **Recursive** - try the largest natural boundary first (sections, then paragraphs, then sentences, then words), only splitting further when a piece is still too large. This respects document structure and is the sensible default.
- **Structure-aware** - split on headings in Markdown or HTML, or on functions in code, and copy the heading path into each chunk ("Returns > Gift cards").
- **Semantic** - embed each sentence and start a new chunk where similarity between neighbouring sentences drops sharply, which signals a topic change. Better boundaries, but costs an embedding call per sentence.
- **Parent-child** - index small chunks for precise matching, but return their larger parent section to the model.

## Overlap

Overlap repeats the last few words of one chunk at the start of the next, so a fact that straddles a boundary still appears whole in at least one chunk. 10-20% of the chunk size is common. Too much overlap inflates the index and fills the prompt with duplicates.

```python
def fixed_chunks(text: str, size: int = 8, overlap: int = 3) -> list[str]:
    words = text.split()
    step = size - overlap
    return [" ".join(words[i:i + size]) for i in range(0, max(len(words) - overlap, 1), step)]

for c in fixed_chunks("Refunds are issued within five working days. A receipt is required. Gift cards cannot be refunded."):
    print(c)
# Refunds are issued within five working days. A
# working days. A receipt is required. Gift cards
# required. Gift cards cannot be refunded.
```

The overlap keeps "Gift cards" together in the last chunk, but every chunk still starts or ends mid-sentence - the core weakness of fixed-size splitting.

## Parent-child retrieval

Search over sentences, answer with sections. Each child chunk stores the id of its parent; after retrieval you swap children for their (deduplicated) parents.

```python
PARENTS = {
    "returns": "Items can be returned within 30 days. A receipt is required. Gift cards cannot be refunded.",
    "warranty": "Electronics have a two-year warranty. Accidental damage is not covered.",
}
CHILDREN = [(s, pid) for pid, body in PARENTS.items() for s in body.split(". ")]

def parent_context(child_hits: list[tuple[str, str]]) -> list[str]:
    return [PARENTS[pid] for pid in dict.fromkeys(pid for _, pid in child_hits)]

print(len(parent_context([CHILDREN[1], CHILDREN[2]])))  # 1 - both children share one parent
```

## Common mistakes

- **Dropping metadata when chunking.** Every chunk needs its source, title and position for citations and filtering.
- **Tuning chunk size by intuition.** Try two or three sizes against a set of test questions and keep the winner.

## Practice

Write `paragraph_chunks(text, max_chars)` that splits on blank lines and merges consecutive paragraphs while the result stays within `max_chars`.

**Solution**

```python
def paragraph_chunks(text: str, max_chars: int = 300) -> list[str]:
    chunks: list[str] = []
    for para in text.split("\n\n"):
        if chunks and len(chunks[-1]) + len(para) + 2 <= max_chars:
            chunks[-1] += "\n\n" + para
        else:
            chunks.append(para)
    return chunks
```

## Key takeaways

- Chunk size trades precision against context; measure it, do not guess.
- Recursive, structure-aware splitting is the sensible default; semantic chunking finds better boundaries at extra cost.
- Overlap of 10-20% protects facts that straddle boundaries.
- Parent-child retrieval matches on small chunks but gives the model full sections.
