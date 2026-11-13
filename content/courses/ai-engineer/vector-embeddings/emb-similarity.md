Every vector search engine boils down to one question: how close are two vectors? This lesson works through the three common similarity measures with real numbers, so you can choose the right metric and explain why your scores look the way they do.

## What a vector is here

An embedding is a list of numbers, such as 1,536 floats, produced by a model. Each number is a coordinate in a high-dimensional space. The individual coordinates have no human meaning, but **directions** do: texts about similar things point in similar directions.

To keep the arithmetic readable we will use three-dimensional vectors:

- `a = [1, 2, 2]`
- `b = [2, 1, 2]` - a slightly different direction
- `c = [2, 4, 4]` - exactly `2 * a`, same direction but twice as long

## Dot product

Multiply matching coordinates and add them up.

- `a . b = 1*2 + 2*1 + 2*2 = 8`
- `a . c = 1*2 + 2*4 + 2*4 = 18`

The dot product grows with both alignment and length. `c` scores higher than `b` partly because it is longer, not just because it is more similar. That is a problem if length carries no meaning, and a feature if it does - some recommendation models deliberately encode popularity in vector length.

## Cosine similarity

Cosine divides the dot product by both lengths, leaving only the angle. Lengths: `|a| = sqrt(1 + 4 + 4) = 3`, `|b| = 3`, `|c| = 6`.

- `cos(a, b) = 8 / (3 * 3) = 0.889`
- `cos(a, c) = 18 / (3 * 6) = 1.0`

Now `c` scores a perfect 1 because it points the same way as `a`. Cosine ranges from -1 (opposite) to 1 (identical direction). For text, cosine is the default because the length of an embedding usually reflects nothing useful.

## Euclidean distance

The straight-line distance between the two points, where **lower means closer**.

- `dist(a, b) = sqrt(1 + 1 + 0) = 1.414`
- `dist(a, c) = sqrt(1 + 4 + 4) = 3.0`

By Euclidean distance, `b` is closer to `a` than `c` is - the opposite conclusion to cosine. The metric matters.

```python
import numpy as np

a, b, c = np.array([1, 2, 2]), np.array([2, 1, 2]), np.array([2, 4, 4])
cos = lambda x, y: x @ y / (np.linalg.norm(x) * np.linalg.norm(y))
for name, y in [("b", b), ("c", c)]:
    print(name, a @ y, round(cos(a, y), 3), round(np.linalg.norm(a - y), 3))
# b 8 0.889 1.414
# c 18 1.0 3.0
```

## The normalisation shortcut

If every vector is scaled to length 1 (normalised), the three metrics agree on ranking:

- cosine equals the dot product, because both lengths are 1;
- squared Euclidean distance equals `2 - 2 * cosine`, so smaller distance always means higher cosine.

This is why many vector databases normalise on insert and then use the cheapest operation, the dot product. Many embedding APIs, including OpenAI's, already return unit-length vectors.

| Metric | Range | Better is | Sensitive to length | Typical use |
|---|---|---|---|---|
| Dot product | any | higher | Yes | Normalised embeddings, recommenders |
| Cosine | -1 to 1 | higher | No | Text embeddings |
| Euclidean | 0 upwards | lower | Yes | Clustering, image features |

## Interview tip

If asked "cosine or Euclidean?", answer: on normalised vectors they produce the same ranking, so pick whatever your index computes fastest. On unnormalised vectors, use the metric the embedding model was trained with - the model card usually says.

## Practice

Normalise `a` and `b`, then confirm that their dot product equals `cos(a, b)` and that the squared distance equals `2 - 2 * cos(a, b)`.

**Solution**

```python
ua, ub = a / np.linalg.norm(a), b / np.linalg.norm(b)
print(round(ua @ ub, 3), round(np.linalg.norm(ua - ub) ** 2, 3), round(2 - 2 * cos(a, b), 3))
# 0.889 0.222 0.222
```

## Key takeaways

- Dot product rewards both alignment and length; cosine keeps only the angle; Euclidean measures distance, where lower is closer.
- The same vectors can rank differently under different metrics.
- After normalisation, all three agree, so the dot product is the cheapest choice.
- Use the metric your embedding model was designed for.
