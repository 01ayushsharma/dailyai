NumPy is the numerical engine under Pandas, scikit-learn, PyTorch and every embedding library you will use. In this lesson you will create arrays, understand dtypes and shapes, and reshape data - the foundations for working with vectors such as embeddings.

## Why arrays instead of lists

A Python list holds pointers to separate objects, each of which can be any type. A NumPy `ndarray` holds a single block of memory where every element has the same type. That one design choice gives you:

- **Speed** - loops run in compiled C code rather than the Python interpreter, often 10 to 100 times faster.
- **Less memory** - a million `float32` values take 4 MB, compared with roughly 30 MB as a list of Python floats.
- **Maths on whole arrays** - `a * 2` doubles every element; with a list it repeats the list.

```python
import numpy as np

a = np.array([1, 2, 3])
print(a * 2, [1, 2, 3] * 2)   # -> [2 4 6] [1, 2, 3, 1, 2, 3]
print(np.zeros((2, 3)).shape, np.arange(0, 10, 3))  # -> (2, 3) [0 3 6 9]
```

Besides `np.array`, the common constructors are `np.zeros`, `np.ones`, `np.full`, `np.arange` (like `range`, with a step), `np.linspace` (a fixed number of evenly spaced points) and `np.random.default_rng(seed).normal(size=...)` for random test data.

## dtypes

Every array has a `dtype` that fixes the type and size of each element. NumPy infers it from your data, but you can choose it explicitly:

| dtype | Bytes | Typical use |
| --- | --- | --- |
| `int64` | 8 | counts, token ids |
| `float64` | 8 | default for decimals, scientific maths |
| `float32` | 4 | embeddings and model weights |
| `float16` | 2 | compact GPU inference |
| `bool` | 1 | masks |

Embedding APIs return lists of floats, and storing them as `float32` halves memory compared with the default `float64` with no meaningful loss of accuracy for similarity search. Convert with `arr.astype(np.float32)`, which returns a new array.

## Shapes, dimensions and reshaping

An array's `shape` is a tuple giving its size along each axis, and `ndim` is the number of axes. A single embedding is 1-D, shape `(dim,)`. A batch of embeddings is 2-D, shape `(n_texts, dim)`, with one row per text.

```python
batch = np.arange(12, dtype=np.float32).reshape(3, 4)   # 3 texts, 4-dim vectors
print(batch.shape, batch.ndim, batch.dtype)  # -> (3, 4) 2 float32
print(batch.reshape(-1).shape, batch.T.shape)  # -> (12,) (4, 3)
```

`reshape` rearranges the same elements into a new shape; the total number of elements must stay the same. Passing `-1` for one dimension asks NumPy to work it out. `.T` transposes (swaps rows and columns), and `np.vstack` or `np.concatenate` join arrays - for example, adding new embeddings to an existing matrix.

## Axis: the idea that confuses everyone

Many functions take an `axis` argument. `axis=0` works down the rows, collapsing them, so `batch.sum(axis=0)` gives one value per column. `axis=1` works across the columns, giving one value per row. A useful memory aid: the axis you name is the one that disappears from the shape.

## Common mistakes

- **Mixed-type lists.** `np.array([1, "2"])` silently becomes an array of strings, so maths fails later. Clean inputs first.
- **Confusing `(n,)` with `(n, 1)`.** A 1-D array and a single-column 2-D array behave differently in maths. Check `.shape` whenever results look odd.
- **Integer overflow.** Fixed-size integers wrap around instead of growing like Python ints, so choose a dtype large enough.

## Practice

Create a `(4, 3)` float32 array of random values with seed 0, then compute the mean of each row.

**Solution**

```python
x = np.random.default_rng(0).normal(size=(4, 3)).astype(np.float32)
print(x.mean(axis=1).shape)   # -> (4,)
```

## Key takeaways

- Arrays are typed, contiguous blocks of memory, which makes them fast and compact.
- Choose dtypes deliberately; `float32` is the norm for embeddings.
- `shape`, `reshape`, `.T` and `concatenate` let you organise data into the layout you need.
- `axis=0` collapses rows, `axis=1` collapses columns.
