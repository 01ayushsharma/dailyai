Prerequisites: shapes, axes and broadcasting (earlier lessons in this module). No maths beyond multiplication and square roots is assumed.

## Why this matters

AI systems that search by meaning, such as a search box that finds "hot sweet drink" when you typed "chai", turn text into lists of numbers called **embeddings** (a later part of the AI path covers how). Finding the closest match then comes down to a few lines of array maths: a **dot product** and a measure called **cosine similarity**. You can learn and run all of it with NumPy today, using tiny made-up vectors, and the same code works unchanged on the real ones.

## The idea

A **vector** is a 1D array of numbers, and a **matrix** is a 2D array. Three operations do almost everything:

- **Dot product.** Multiply two vectors item by item and add the results. `np.dot(a, b)` or `a @ b` gives one number. It is larger when the two vectors point in a similar direction.
- **Matrix multiplication.** The `@` operator also multiplies a matrix by a vector or by another matrix. Each result item is the dot product of one **row** of the left array with one **column** of the right. A `(m, n)` matrix times an `(n, k)` matrix gives an `(m, k)` matrix. The two inner numbers (`n`) must match. Note that `*` is **not** matrix multiplication: it multiplies item by item.
- **Norm.** `np.linalg.norm(v)` is the length of a vector: the square root of the sum of squares. For `[3, 4]` it is 5.

**Cosine similarity** divides the dot product by both lengths:

```text
cosine similarity = (a . b) / (length of a * length of b)
```

The result lies between -1 and 1. A value near 1 means the vectors point the same way, 0 means they are unrelated and -1 means opposite. Dividing by the lengths means only direction matters, not size, so a long text and a short text on the same topic can still match well.

## Example

### The pieces

```python
import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print(a @ b)
print((a * b).sum())
print(np.linalg.norm(np.array([3, 4])))
```

```text
32
32
5.0
```

`1*4 + 2*5 + 3*6 = 32`. The two ways of writing it agree.

### Matrix multiplication

```python
import numpy as np

left = np.array([[1, 2, 3],
                 [4, 5, 6]])
right = np.array([[1, 0],
                  [0, 1],
                  [1, 1]])

product = left @ right
print(product)
print(left.shape, right.shape, product.shape)
```

```text
[[ 4  5]
 [10 11]]
(2, 3) (3, 2) (2, 2)
```

The inner numbers (3 and 3) match and vanish, and the outer numbers (2 and 2) give the result's shape.

### Cosine similarity in a function

Each drink below is described by three made-up scores from 0 to 1: how sweet, how bitter and how hot it is. Real embeddings have hundreds of numbers learned by a model, but the idea is identical.

```python
import numpy as np


def cosine_similarity(first, second):
    return first @ second / (np.linalg.norm(first) * np.linalg.norm(second))


names = ["masala chai", "green tea", "black coffee", "lassi", "lemon soda"]
drinks = np.array([[0.8, 0.2, 0.9],
                   [0.1, 0.5, 0.9],
                   [0.1, 0.9, 0.9],
                   [0.9, 0.1, 0.1],
                   [0.7, 0.3, 0.0]])
wish = np.array([0.9, 0.1, 0.4])

print(round(cosine_similarity(drinks[0], wish), 2))
print(round(cosine_similarity(drinks[3], wish), 2))
```

```text
0.91
0.95
```

### Comparing one vector with every row at once

A loop over five drinks works, but matrices let you score them all together. `drinks @ wish` gives five dot products (shape `(5,)`), and `np.linalg.norm(drinks, axis=1)` gives five lengths:

```python
import numpy as np

names = ["masala chai", "green tea", "black coffee", "lassi", "lemon soda"]
drinks = np.array([[0.8, 0.2, 0.9],
                   [0.1, 0.5, 0.9],
                   [0.1, 0.9, 0.9],
                   [0.9, 0.1, 0.1],
                   [0.7, 0.3, 0.0]])
wish = np.array([0.9, 0.1, 0.4])

lengths = np.linalg.norm(drinks, axis=1)
scores = drinks @ wish / (lengths * np.linalg.norm(wish))
ranking = np.argsort(-scores)

print(np.round(scores, 2))
for position in ranking[:3]:
    print(names[position], round(scores[position], 2))
```

```text
[0.91 0.49 0.43 0.95 0.88]
lassi 0.95
masala chai 0.91
lemon soda 0.88
```

`np.argsort` returns the positions that would sort the array, smallest first. Negating the scores turns that into "largest first". This is the heart of a similarity search: score every row, then sort.

## Common mistakes

- **Using `*` when you meant `@`.** `a * b` multiplies item by item and keeps the shape. The dot product needs `@` or `np.dot`.
- **`ValueError: matmul: Input operand 1 has a mismatch in its core dimension`.** The inner numbers of the shapes differ, for example `(2, 3) @ (2, 3)`. Check shapes, and transpose one with `.T` if that is what you intend.
- **Dividing by a zero-length vector.** A vector of all zeros has norm 0, and the division gives `nan`. Guard against it when your data can contain empty vectors.
- **Reading dot product as similarity directly.** A long vector gives a large dot product even if the direction is poor. Cosine similarity removes the size effect.
- **Forgetting `axis=1` in the norm.** `np.linalg.norm(drinks)` returns one number for the whole matrix. Use `axis=1` for one length per row.

## Try it

Compute the cosine similarity between `np.array([1, 0])` and `np.array([0, 1])`, then between `np.array([1, 0])` and `np.array([2, 0])`. Predict both before running.

Expected result: `0.0` for the first pair (they are at right angles, so unrelated) and `1.0` for the second (they point the same way, only the length differs).

## Recap

- A dot product multiplies two vectors item by item and sums the result; in NumPy it is `a @ b`.
- `@` also does matrix multiplication, where the inner shapes must match, and `*` is always item by item.
- `np.linalg.norm` gives the length of a vector, and `axis=1` gives one per row.
- Cosine similarity is the dot product divided by both lengths, between -1 and 1, and compares direction only.
- Scoring every row with `matrix @ vector` and sorting with `argsort` is the core of similarity search.
