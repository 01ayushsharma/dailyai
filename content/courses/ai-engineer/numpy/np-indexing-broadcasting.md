Getting exactly the elements you want, and combining arrays of different shapes without writing loops, is most of day-to-day NumPy. In this lesson you will slice multi-dimensional arrays, filter with boolean and fancy indexing, and use broadcasting to normalise a batch of vectors in one line.

## Basic indexing and slicing

Indexing works like Python lists, extended to several axes separated by commas. For a 2-D array, the first index picks rows and the second picks columns:

```python
import numpy as np

scores = np.array([[0.9, 0.2, 0.4],
                   [0.1, 0.8, 0.3],
                   [0.5, 0.6, 0.7]])
print(scores[1, 2], scores[0], scores[:, 1])   # -> 0.3 [0.9 0.2 0.4] [0.2 0.8 0.6]
print(scores[:2, 1:].shape)                    # -> (2, 2)
```

- `scores[1, 2]` - a single element (row 1, column 2).
- `scores[0]` - the whole first row.
- `scores[:, 1]` - every row, column 1. The lone colon means "all".
- `scores[:2, 1:]` - a sub-block, using normal `start:stop:step` slices.

Negative indices count from the end, so `scores[-1]` is the last row.

## Boolean and fancy indexing

Comparisons produce boolean arrays of the same shape, and using one as an index keeps only the `True` elements. This is the NumPy version of filtering a DataFrame:

```python
print(scores[scores > 0.6])            # -> [0.9 0.8 0.7]
print(np.argsort(scores[0])[::-1])     # -> [0 2 1]
print(scores[[2, 0]][:, 0])            # -> [0.5 0.9]
```

Fancy indexing means indexing with a list or array of integers, as in `scores[[2, 0]]`, which picks rows 2 and 0 in that order. Combined with `np.argsort` (the positions that would sort an array), it is how retrieval systems pick the top-k most similar documents: sort the similarity scores, reverse, and take the first k indices.

Note the difference in what you get back. Basic slices return **views** that share memory with the original array, while boolean and fancy indexing return **copies**. You will explore why this matters in the next lesson.

## Broadcasting

Broadcasting lets NumPy combine arrays of different shapes without copying data. It compares shapes from the rightmost dimension leftwards, and two dimensions are compatible when they are equal or one of them is 1. A dimension of size 1 is stretched to match the other.

| Shape A | Shape B | Result |
| --- | --- | --- |
| `(3, 4)` | `(4,)` | `(3, 4)` - B is applied to every row |
| `(3, 4)` | `(3, 1)` | `(3, 4)` - B is applied to every column |
| `(3, 4)` | `(3,)` | error - 4 and 3 do not match |

The classic AI example is normalising a batch of embeddings so each row has length 1. The row norms have shape `(n,)`, so you keep the dimension with `keepdims=True` to get `(n, 1)`, which broadcasts across each row:

```python
emb = np.array([[3.0, 4.0], [1.0, 0.0]])
unit = emb / np.linalg.norm(emb, axis=1, keepdims=True)
print(unit)   # -> [[0.6 0.8] [1.  0. ]]
```

Without `keepdims=True`, a `(2, 2)` array divided by a `(2,)` array would divide each column instead - and because the shapes happen to be compatible, you would get a wrong answer with no error at all.

## Common mistakes

- **Silent broadcasting bugs.** Square matrices make wrong shapes look compatible. Assert expected shapes in your code.
- **Using `and` on arrays.** As in Pandas, use `&` and `|` with parentheses: `scores[(scores > 0.2) & (scores < 0.8)]`.
- **Expecting a copy from a slice.** `row = scores[0]; row[0] = 0` changes `scores` too.

## Practice

Subtract the mean of each column from `scores`, so every column is centred on zero.

**Solution**

```python
centred = scores - scores.mean(axis=0)
print(np.allclose(centred.mean(axis=0), 0))   # -> True
```

## Key takeaways

- Use comma-separated indices and slices to reach any element, row, column or block.
- Boolean masks filter values; integer arrays and `argsort` select and reorder items.
- Broadcasting matches shapes from the right; size-1 dimensions stretch.
- Use `keepdims=True` for row-wise operations, and check shapes to avoid silent errors.
