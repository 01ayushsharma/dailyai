Every retrieval system, recommender and semantic search feature boils down to comparing vectors quickly. In this lesson you will replace Python loops with vectorised NumPy code, understand when an operation creates a view or a copy, and compute cosine similarity between embeddings for a whole collection at once.

## Vectorisation: let NumPy do the loop

Vectorisation means expressing a calculation as operations on whole arrays rather than writing a Python `for` loop over elements. The loop still happens, but inside NumPy's compiled code, which avoids the cost of the interpreter handling each element.

```python
import numpy as np, time

x = np.random.default_rng(0).random(1_000_000)
t = time.perf_counter(); total = sum(v * v for v in x); slow = time.perf_counter() - t
t = time.perf_counter(); total2 = np.dot(x, x); fast = time.perf_counter() - t
print(np.isclose(total, total2), slow > 10 * fast)   # -> True True
```

Rules of thumb for vectorising:

- Replace element loops with arithmetic on arrays (`a * b`, `a + 1`, `np.sqrt(a)`).
- Replace `if` inside loops with boolean masks or `np.where(cond, a, b)`.
- Replace running totals with reductions such as `sum`, `mean`, `max` and `argmax`, using `axis` for per-row results.
- Replace nested loops over pairs with matrix multiplication (`@`) or broadcasting.

## Views versus copies

To stay fast, NumPy avoids copying data when it can. A **view** is a new array object that looks at the same memory as the original; a **copy** owns its own memory.

| Operation | Returns |
| --- | --- |
| Basic slice `a[1:5]`, `a[:, 0]` | view |
| `reshape`, `.T` (when possible) | view |
| Boolean mask `a[a > 0]` | copy |
| Fancy index `a[[0, 2]]` | copy |
| `a.copy()`, `astype(...)` | copy |

Views are great for performance but surprising when you modify them: changing a view changes the original. Call `.copy()` whenever you intend to edit a slice independently, and use `np.shares_memory(a, b)` to check if you are unsure. Memory layout matters too: arrays are stored row by row by default, so operations that walk along rows (`axis=1` for 2-D data) touch memory in order and tend to be faster.

## The maths behind embeddings

An embedding model turns a piece of text into a vector, typically with hundreds or thousands of dimensions, so that texts with similar meaning point in similar directions. The standard way to compare them is **cosine similarity**: the dot product of two vectors divided by the product of their lengths. It ranges from -1 (opposite) through 0 (unrelated) to 1 (same direction), and it ignores vector length, so a long document and a short query can still match.

If you normalise every vector to length 1 first, cosine similarity becomes a plain dot product. Then a single matrix multiplication scores one query against every document:

```python
docs = np.array([[0.9, 0.1, 0.0], [0.1, 0.9, 0.2], [0.8, 0.3, 0.1]], dtype=np.float32)
query = np.array([1.0, 0.2, 0.0], dtype=np.float32)
docs_n = docs / np.linalg.norm(docs, axis=1, keepdims=True)
sims = docs_n @ (query / np.linalg.norm(query))
print(np.round(sims, 3), np.argsort(sims)[::-1][:2])   # -> [0.996 0.296 0.98 ] [0 2]
```

This is exactly what a small in-memory vector store does: normalise once when documents are added, then answer each query with one `@` and an `argsort`. Libraries such as FAISS and vector databases add indexing so this scales to millions of vectors, but the maths is the same.

## Interview tip

If asked why embeddings are often normalised, explain that it turns cosine similarity into a dot product, which is cheaper and lets you score a whole collection with one matrix multiplication. Mention that for unit vectors, ranking by dot product, cosine similarity or Euclidean distance gives the same order.

## Practice

Compute the full pairwise cosine similarity matrix for `docs` and confirm the diagonal is all ones.

**Solution**

```python
sim_matrix = docs_n @ docs_n.T
print(sim_matrix.shape, np.allclose(np.diag(sim_matrix), 1))   # -> (3, 3) True
```

## Key takeaways

- Vectorised array operations replace Python loops and are typically orders of magnitude faster.
- Slices and reshapes usually return views; masks, fancy indexing and `astype` return copies.
- Cosine similarity compares direction; normalise vectors and it becomes a dot product.
- One matrix multiplication plus `argsort` is the core of semantic search.
