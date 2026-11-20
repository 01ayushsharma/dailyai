Prerequisites: shapes and axes (earlier lessons in this module).

## Why this matters

You have a grid of tea sales, three stalls by four days, and you want to add 2 bonus cups to every cell, or subtract each day's average, or divide each stall by its own total. The arrays you combine do not have the same shape, yet NumPy does the right thing without a loop. The mechanism is called **broadcasting**. When it works it feels like magic, and when it fails it gives a confusing shape error, so it is worth learning the exact rule.

## The idea

**Broadcasting** is NumPy's way of combining arrays of different shapes by stretching the smaller one, virtually, to fit the larger one. No copy is made; NumPy simply reuses the values.

To decide if two shapes are compatible, NumPy lines up their shapes from the **right-hand end** and compares them one position at a time:

1. If the two lengths are equal, that position is fine.
2. If one of them is 1, it is stretched to match the other.
3. If a shape runs out of positions, it is treated as having 1s on the left.
4. In every other case, NumPy raises a `ValueError`.

The result's shape takes the larger length at each position.

Some worked examples (each line shows the two shapes and the result):

```text
(3, 4) with ()      -> (3, 4)   a single number is stretched everywhere
(3, 4) with (4,)    -> (3, 4)   the row is repeated for each of the 3 rows
(3, 4) with (3, 1)  -> (3, 4)   the column is repeated across the 4 columns
(3, 1) with (1, 4)  -> (3, 4)   both are stretched: a full table
(3, 4) with (3,)    -> error    4 against 3 does not match
```

The last line is the classic trap: a 1D array of length 3 lines up against the **columns** (the right-hand end), not the rows. To make it a column, give it a second dimension with `reshape(3, 1)` or `[:, np.newaxis]`. (`np.newaxis` is simply an alias for `None`; it adds an axis of length 1.)

## Example

### A number and a row

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

print(sales + 2)

day_target = np.array([10, 15, 15, 20])
print(sales - day_target)
```

```text
[[14 20 17 22]
 [11 16 13 15]
 [24 19 21 23]]
[[ 2  3  0  0]
 [-1 -1 -4 -7]
 [12  2  4  1]]
```

The target row, with shape `(4,)`, lines up with the columns and is subtracted from every row. Notice that the first column of the result compares each stall's first day with a target of 10.

### A column and a row together

```python
import numpy as np

stall_prices = np.array([20, 25, 30])
day_weights = np.array([1, 2, 3, 4])

table = stall_prices.reshape(3, 1) * day_weights
print(table)
print(table.shape)
```

```text
[[ 20  40  60  80]
 [ 25  50  75 100]
 [ 30  60  90 120]]
(3, 4)
```

Shapes `(3, 1)` and `(4,)`, which is `(1, 4)` after padding on the left, give a full 3 by 4 table: every price multiplied by every weight. This pattern, "one value per row times one value per column", is very common.

### Dividing by each row's total

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

totals = sales.sum(axis=1, keepdims=True)
print(totals.shape)
print(np.round(sales / totals, 2))
```

```text
(3, 1)
[[0.18 0.28 0.23 0.31]
 [0.19 0.3  0.23 0.28]
 [0.28 0.22 0.24 0.27]]
```

This is the `keepdims` trick from the axes lesson: it keeps the totals in shape `(3, 1)`, so the rule works.

### The error

```python
# This code fails on purpose.
import numpy as np

sales = np.ones((3, 4))
stall_bonus = np.array([1, 2, 3])
print(sales + stall_bonus)
```

```text
Traceback (most recent call last):
  File "bonus.py", line 5, in <module>
    print(sales + stall_bonus)
          ~~~~~~^~~~~~~~~~~~~
ValueError: operands could not be broadcast together with shapes (3,4) (3,) 
```

The fix is `sales + stall_bonus.reshape(3, 1)`.

## Common mistakes

- **`operands could not be broadcast together with shapes (3,4) (3,)`.** Align shapes from the right and find the position that disagrees. Often a 1D array should be a column: add an axis with `reshape(-1, 1)`.
- **Getting a result and not noticing it is wrong.** Broadcasting never complains when the shapes happen to fit, such as `(3,)` against `(3, 3)`. Print the shape of results while you learn.
- **Subtracting the wrong mean.** `sales - sales.mean(axis=0)` removes column means, and `sales - sales.mean(axis=1, keepdims=True)` removes row means. Without `keepdims` the second form fails or is wrong.
- **Assuming a copy was made.** Broadcasting stretches virtually, so it is cheap. But it does not change the original arrays.
- **Confusing `(3,)` with `(3, 1)` and `(1, 3)`.** They are three different shapes: a flat row of 3, a column, and a row inside a grid.

## Try it

Make `distances = np.array([0, 10, 20])` (km from a start) and `speeds = np.array([40, 60])` (km per hour). Predict the shape of the table of travel **times** in hours, with one row per distance and one column per speed. Then compute it as `np.round(distances.reshape(3, 1) / speeds, 2)` and print it.

Expected result: the shape is `(3, 2)`, and the printed table is `[[0.   0.  ]`, `[0.25 0.17]`, `[0.5  0.33]]` on three lines.

## Recap

- Broadcasting combines arrays of different shapes by virtually stretching length-1 dimensions.
- Shapes are compared from the right; each pair of lengths must be equal or one of them must be 1.
- A flat array of length 3 lines up with columns. To use it as a column, reshape it to `(3, 1)`.
- `keepdims=True` keeps an aggregation's result shaped for later broadcasting.
- When you meet a "could not be broadcast" error, write both shapes down and align them from the right.
