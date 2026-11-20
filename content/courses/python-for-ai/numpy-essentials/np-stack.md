Prerequisites: shapes and axes (earlier lessons in this module).

## Why this matters

Data rarely arrives as one tidy array. This week's sales come in one array and next week's in another. Three stalls report separately and you want one table. Or you have one big table and want to cut it into training and test parts. Joining arrays together and splitting them apart are everyday jobs, and each needs you to say along which axis it happens.

## The idea

Joining arrays is called **stacking** or **concatenating**. The key difference between the two main functions:

- `np.concatenate((a, b), axis=...)` joins arrays **along an existing axis**. The number of dimensions stays the same. The arrays must match in every other dimension.
- `np.stack((a, b), axis=...)` joins arrays of **identical shape** along a **new** axis, so the result has one more dimension.

Two shortcuts cover the most common cases for 2D data:

- `np.vstack((a, b))` stacks **vertically**: rows are added below. It equals `concatenate` with `axis=0`.
- `np.hstack((a, b))` stacks **horizontally**: columns are added on the right. It equals `concatenate` with `axis=1`.

Notice that these functions take **one tuple (or list) of arrays**, not several separate arguments. Splitting goes the other way: `np.split(a, parts)` cuts an array into equal parts, or at given positions if you pass a list of positions. `np.array_split` does the same but allows unequal parts when the length does not divide evenly.

## Example

### Joining along existing axes

```python
import numpy as np

week_one = np.array([[12, 18, 15], [9, 14, 11]])
week_two = np.array([[20, 22, 19], [13, 12, 16]])

print(np.concatenate((week_one, week_two), axis=0))
print(np.hstack((week_one, week_two)))
```

```text
[[12 18 15]
 [ 9 14 11]
 [20 22 19]
 [13 12 16]]
[[12 18 15 20 22 19]
 [ 9 14 11 13 12 16]]
```

Each array has 2 stalls and 3 days. Joining along `axis=0` adds more stalls (a 4 by 3 result). Joining across columns, as `hstack` does, adds more days (a 2 by 6 result).

### A new axis with `stack`

```python
import numpy as np

week_one = np.array([[12, 18, 15], [9, 14, 11]])
week_two = np.array([[20, 22, 19], [13, 12, 16]])

weeks = np.stack((week_one, week_two))
print(weeks.shape)
print(weeks[1, 0])
```

```text
(2, 2, 3)
[20 22 19]
```

`stack` put the two weeks into a new first axis: shape `(weeks, stalls, days)`. `weeks[1, 0]` is week 2, stall 0.

### Adding a column

```python
import numpy as np

sales = np.array([[12, 18, 15], [9, 14, 11]])
totals = sales.sum(axis=1)

with_totals = np.column_stack((sales, totals))
print(with_totals)
```

```text
[[12 18 15 45]
 [ 9 14 11 34]]
```

The totals are a flat array of 2 items. `column_stack` treats each 1D array as a column, so it can be placed next to a 2D grid. With `hstack` you would first need `totals.reshape(2, 1)`.

### Splitting

```python
import numpy as np

readings = np.arange(10)

first, second = np.split(readings, 2)
head, middle, tail = np.split(readings, [3, 7])

print(first, second)
print(head, middle, tail)
```

```text
[0 1 2 3 4] [5 6 7 8 9]
[0 1 2] [3 4 5 6] [7 8 9]
```

With a number, `split` cuts into that many equal parts. With a list, it cuts **at those positions**, so `[3, 7]` gives three parts. The result is a list of arrays, which here are unpacked into names.

## Common mistakes

- **`TypeError` from `np.concatenate(a, b)`.** The arrays must be wrapped in one tuple: `np.concatenate((a, b))`. The second argument of the function is the axis.
- **`ValueError: all the input array dimensions except for the concatenation axis must match exactly`.** You tried to join shapes that disagree elsewhere, such as `(2, 3)` and `(3, 3)` along `axis=1`. Print both shapes and pick the matching axis.
- **Confusing `concatenate` with `stack`.** `concatenate` keeps the number of dimensions, `stack` adds one. Check `.ndim` after joining.
- **`ValueError: array split does not result in an equal division`.** `np.split(a, 3)` on 10 items cannot cut evenly. Use `np.array_split(a, 3)` for parts of sizes 4, 3 and 3.
- **Splitting a 2D array and forgetting the axis.** `np.split(grid, 2)` splits rows by default. Pass `axis=1` to cut columns.

## Try it

Make `a = np.array([[1, 2], [3, 4]])` and `b = np.array([[5, 6]])`. Join them so the result has 3 rows, then print the result and its shape.

Expected result: `[[1 2]` `[3 4]` `[5 6]]` and `(3, 2)`. You need to add rows, so use `np.vstack((a, b))`. Using `hstack` would fail, because 2 rows do not match 1 row.

## Recap

- `concatenate` joins along an existing axis, and `stack` joins identical shapes along a new axis.
- `vstack` adds rows, `hstack` adds columns, and `column_stack` places 1D arrays as columns.
- These functions take one tuple of arrays, not separate arguments.
- `split` cuts into equal parts or at listed positions; `array_split` allows unequal parts.
- Most errors here are shape mismatches, so print the shapes before joining.
