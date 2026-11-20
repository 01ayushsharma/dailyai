## Why this matters

"Show me only the days with more than 15 cups." "Replace faulty readings with zero." "Count how many orders were late." These are questions about **conditions**, not positions. In plain Python you would write a loop with an `if`. In NumPy you describe the condition once and it is applied to every item. This is how data is filtered and cleaned in almost every analysis.

## The idea

Comparing an array with a number does not give one answer, it gives one answer **per item**. The result is an array of `True` and `False` values called a **boolean mask**:

For example, `cups > 15` gives one `True` or `False` for each item.

You can use a mask in three ways:

1. **Filter**: `sales[mask]` keeps only the items where the mask is `True`. The result is a new, shorter 1D array.
2. **Count**: `True` counts as 1 and `False` as 0, so `mask.sum()` is how many items matched and `mask.mean()` is the fraction that matched.
3. **Choose**: `np.where(mask, if_true, if_false)` builds a new array of the same shape, taking each item from `if_true` where the mask is `True` and from `if_false` where it is not.

To combine conditions you use `&` (and), `|` (or) and `~` (not), with **each condition in brackets**. The words `and`, `or` and `not` do not work on whole arrays.

`np.where(mask)` with only one argument is different: it returns the **positions** where the mask is `True`.

## Example

### Filtering and counting

```python
import numpy as np

cups = np.array([12, 18, 15, 20, 9, 25, 30])

busy = cups > 15
print(busy)
print(cups[busy])
print(busy.sum())
print(busy.mean())
```

```text
[False  True False  True False  True  True]
[18 20 25 30]
4
0.5714285714285714
```

Four days were busier than 15 cups, and that is about 57 per cent of the week. You can also write the mask directly inside the brackets: `cups[cups > 15]`.

### Combining conditions

```python
import numpy as np

cups = np.array([12, 18, 15, 20, 9, 25, 30])

medium = cups[(cups >= 12) & (cups <= 20)]
extreme = cups[(cups < 10) | (cups > 28)]
not_busy = cups[~(cups > 15)]

print(medium)
print(extreme)
print(not_busy)
```

```text
[12 18 15 20]
[ 9 30]
[12 15  9]
```

### Choosing values with `np.where`

```python
import numpy as np

cups = np.array([12, 18, 15, 20, 9, 25, 30])

labels = np.where(cups > 15, "busy", "quiet")
capped = np.where(cups > 20, 20, cups)

print(labels)
print(capped)
```

```text
['quiet' 'busy' 'quiet' 'busy' 'quiet' 'busy' 'busy']
[12 18 15 20  9 20 20]
```

The first call chose between two words, the second capped every value above 20. The second and third arguments can be single values or whole arrays of the same shape.

### Finding positions, and changing with a mask

```python
import numpy as np

cups = np.array([12, 18, 15, 20, 9, 25, 30])

print(np.where(cups > 20)[0])
cups[cups < 10] = 10
print(cups)
```

```text
[5 6]
[12 18 15 20 10 25 30]
```

The first line shows that the days at positions 5 and 6 were above 20. (`np.where(mask)` returns a tuple with one array per dimension, so `[0]` takes the array for a 1D input.) The assignment raised every value below 10 up to 10.

## Common mistakes

- **`ValueError: The truth value of an array with more than one element is ambiguous.`** You used `and`, `or` or `if` on a whole array. Use `&`, `|` and `~`, or `.any()` and `.all()` to ask "is at least one true" or "are all true".
- **Missing brackets in `cups > 12 & cups < 20`.** `&` is evaluated before the comparisons, which gives a confusing error. Write `(cups > 12) & (cups < 20)`.
- **Expecting a filter to keep the shape.** `grid[grid > 5]` returns a flat 1D array. Use `np.where` if you need the same shape.
- **Using `np.where` for filtering.** With three arguments it keeps the shape and replaces values. For filtering, use the mask.
- **Comparing decimals with `==`.** Results of calculations such as 0.1 + 0.2 may not equal 0.3 exactly. Use `np.isclose(a, b)` for decimals.

## Try it

For the `cups` array above, print how many days had **fewer than 15 or more than 25** cups, then print an array in which those days are replaced with `-1` and the other days are kept.

Expected result: `3` (the days with 12, 9 and 30 cups), then `[-1 18 15 20 -1 25 -1]`.

## Recap

- A comparison on an array gives a boolean mask with one `True` or `False` per item.
- `array[mask]` filters, `mask.sum()` counts, and `np.where(mask, a, b)` chooses between two values while keeping the shape.
- Combine conditions with `&`, `|` and `~`, with brackets around each condition.
- `np.where(mask)` with one argument returns the positions of the `True` items.
