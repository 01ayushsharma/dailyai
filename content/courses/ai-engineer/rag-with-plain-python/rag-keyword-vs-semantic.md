Retrieval is the heart of RAG, and there are two families of search to choose from. This lesson compares keyword search and semantic search, shows exactly where each one breaks, and explains why production systems usually combine them.

## Keyword search: matching words

Keyword (lexical) search scores a document by the words it shares with the query. Classic algorithms such as TF-IDF and BM25 refine this with two ideas:

- **Term frequency** - a document that mentions "refund" five times is probably more about refunds than one that mentions it once.
- **Inverse document frequency** - rare words matter more. Matching "refund" tells you a lot; matching "the" tells you nothing.

Keyword search is fast, cheap, needs no model, and is easy to debug: you can see exactly which words matched. It shines on exact terms - product codes, error messages, names and acronyms such as `ERR_502` or `ISO 27001`.

Its weakness is vocabulary mismatch. Users rarely phrase questions with the same words as your documents.

```python
query = "how do i reset my password"
doc = "to regain access, change your login credentials from the sign-in page"
shared = set(query.split()) & set(doc.split())
print(shared)
# set()
```

The document answers the question perfectly, yet shares zero words with it. A keyword system would never retrieve it.

## Semantic search: matching meaning

Semantic search converts text into an **embedding** - a list of numbers that captures meaning - using a model trained on huge amounts of text. Texts with similar meaning land close together in this vector space, even when they use different words. "Reset my password" and "change your login credentials" end up near each other.

At query time you embed the question, then find the stored chunks whose vectors are closest, usually by cosine similarity. You will implement this yourself two lessons from now.

Semantic search handles synonyms, paraphrases and even other languages. But it has its own failure modes:

- It can blur exact identifiers. `ERR_502` and `ERR_504` look almost identical to an embedding model.
- It costs money and time to embed every chunk and every query.
- It is harder to explain why a result ranked first.

## Side by side

| | Keyword (BM25, TF-IDF) | Semantic (embeddings) |
|---|---|---|
| Matches | Exact words | Meaning |
| Synonyms and paraphrase | Poor | Strong |
| Codes, names, rare terms | Strong | Can be weak |
| Needs a model | No | Yes |
| Cost per query | Near zero | One embedding call |
| Explainability | High | Low |

## Why not choose just one?

Because their errors are different, they complement each other. **Hybrid search** runs both and merges the ranked lists, so a query like "fix ERR_502 after login change" benefits from the exact match on the error code and the semantic match on the rest. You will build hybrid search with reciprocal rank fusion in the Sharper Retrieval Pipelines module.

In this module you will build both pipelines from scratch: first keyword RAG, then semantic RAG. Building keyword search first is worthwhile - it makes a strong baseline, and if a fancier system cannot beat it, the fancier system is not worth the cost.

## Common mistakes

- Assuming embeddings are always better. On technical corpora full of identifiers, BM25 often wins outright.
- Forgetting to normalise text for keyword search. Without lowercasing and stripping punctuation, "Password?" never matches "password".

## Practice

Write `overlap(query, doc)` that lowercases both strings, strips basic punctuation, and returns the number of shared words.

**Solution**

```python
import re

def overlap(query: str, doc: str) -> int:
    words = lambda s: set(re.findall(r"[a-z0-9]+", s.lower()))
    return len(words(query) & words(doc))

print(overlap("Reset my Password?", "Forgot your password? Reset it here."))
# 2
```

## Key takeaways

- Keyword search matches words and excels at exact terms; semantic search matches meaning and excels at paraphrase.
- Vocabulary mismatch is the main weakness of keyword search; blurred identifiers are a weakness of embeddings.
- Their errors differ, so hybrid search usually beats either alone.
- Always build a keyword baseline before reaching for embeddings.
