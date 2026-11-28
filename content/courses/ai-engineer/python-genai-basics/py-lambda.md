A lambda is a tiny function written on one line, without a name. It is handy when you need a quick rule for one moment, such as "sort these by score", and do not want to define a whole function for it.

## Lambda syntax

**Anonymous** means nameless. The pattern is `lambda parameters: expression`, and the expression's value is returned automatically. Compare the two spellings of the same idea:

```python
def double(n):
    return n * 2

double_l = lambda n: n * 2

print(double(5), double_l(5))
# 10 10
```

Walkthrough: `lambda n: n * 2` creates a function taking `n` and returning `n * 2`. We store it in `double_l` and call it like any function. Change the expression to `n * 3` and the result becomes 15. A lambda can hold only one expression, so no loops or multiple lines.

## Where lambdas shine: sorting

The `sorted` function accepts a `key=` argument: a function that says what to sort by. A lambda fits perfectly.

```python
models = [
    {"name": "alpha", "score": 82},
    {"name": "beta", "score": 91},
    {"name": "gamma", "score": 77},
]

best_first = sorted(models, key=lambda m: m["score"], reverse=True)
print([m["name"] for m in best_first])
# ['beta', 'alpha', 'gamma']
```

Step by step: for each dictionary `m`, Python calls the lambda to get its score (82, 91, 77), orders by those numbers, and `reverse=True` puts the highest first. Remove `reverse=True` and you get lowest first.

## map and filter versus comprehensions

`map(function, items)` applies a function to every item; `filter(function, items)` keeps items where the function gives `True`. Both return lazy results, so wrap them in `list()` to see them. A list comprehension does the same job and is usually clearer.

```python
scores = [82, 91, 77]

with_map = list(map(lambda s: s + 5, scores))
with_filter = list(filter(lambda s: s > 80, scores))
as_comprehension = [s + 5 for s in scores]
print(with_map, with_filter, as_comprehension)
# [87, 96, 82] [82, 91] [87, 96, 82]
```

| Goal | map / filter | Comprehension |
|---|---|---|
| Change each item | `list(map(f, xs))` | `[f(x) for x in xs]` |
| Keep some items | `list(filter(f, xs))` | `[x for x in xs if cond]` |

## When not to use a lambda

The readability rule: if the lambda needs thought, give it a name with `def`. Named functions have docstrings, show up clearly in error messages and can be reused. Storing a lambda in a variable (as `double_l` above) gains nothing over `def`.

## Common mistakes

| Mistake | Error message | Fix |
|---|---|---|
| Using `return` inside | `SyntaxError: invalid syntax` | Write only the expression |
| Wrong argument count | `TypeError: <lambda>() missing 1 required positional argument: 'n'` | Pass what it expects |
| Printing the lambda | `<function <lambda> at 0x...>` | Call it with `()` |

## Practice

Sort the words `["pear", "fig", "banana"]` by length, shortest first.

**Solution**

```python
words = ["pear", "fig", "banana"]
print(sorted(words, key=lambda w: len(w)))
# ['fig', 'pear', 'banana']
```

The lambda returns each word's length (4, 3, 6), and `sorted` orders by those.

## Key takeaways

- `lambda x: expression` is a one-line nameless function.
- It is best as a short `key=` rule for `sorted`.
- Comprehensions usually read better than `map` and `filter`.
- If a lambda is hard to read, use `def`.
