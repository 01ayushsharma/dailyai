## Why this matters

You have a table of tea sales: three stalls, four days. How many cups did each stall sell? Which day was best overall? Which stall had the best single day? Each question collapses the table in a different direction. NumPy answers all of them with one function plus one idea, the **axis**, and getting the axis right is the most common source of wrong answers in NumPy code.

## The idea

An **aggregation** reduces many numbers to fewer. Common ones are `sum`, `mean` (the average), `min`, `max`, and `argmax`, which gives the **position** of the largest value instead of the value itself. (`argmin` gives the position of the smallest.)

Without further instructions, an aggregation flattens the whole array and returns one number. To keep some structure, pass `axis=`:

- `axis=0` runs **down** the rows, so it collapses the rows and gives one result per **column**.
- `axis=1` runs **across** the columns, so it collapses the columns and gives one result per **row**.

An easy way to remember it: **the axis you name is the one that disappears**. A `(3, 4)` array summed over `axis=0` becomes `(4,)`, and over `axis=1` becomes `(3,)`.

<figure class="diagram">
<svg viewBox="0 0 700 250" role="img" aria-labelledby="np-axes-t np-axes-d">
<title id="np-axes-t">Axis 0 and axis 1 on a 3 by 4 table</title><desc id="np-axes-d">A table with 3 rows and 4 columns. An arrow pointing down labelled axis 0 gives one total per column, 4 results. An arrow pointing right labelled axis 1 gives one total per row, 3 results.</desc>
<defs><marker id="ah-np-axes" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="60" y="30" width="320" height="150" rx="8"/>
<text class="d-txt" x="220" y="70">3 rows (stalls)</text>
<text class="d-txt" x="220" y="110">by</text>
<text class="d-txt" x="220" y="150">4 columns (days)</text>
<path class="d-line" d="M30 40V170" marker-end="url(#ah-np-axes)"/>
<text class="d-sub" x="30" y="205">axis=0</text>
<text class="d-sub" x="30" y="225">down: 4 results</text>
<path class="d-line" d="M70 205H370" marker-end="url(#ah-np-axes)"/>
<text class="d-sub" x="450" y="100">axis=1: across, 3 results</text>
<text class="d-sub" x="450" y="125">(one per row)</text>
</svg>
</figure>

## Example

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

print(sales.sum())
print(sales.sum(axis=0))
print(sales.sum(axis=1))
print(sales.mean(axis=1))
```

```text
191
[43 49 45 54]
[65 47 79]
[16.25 11.75 19.75]
```

Notice:

1. With no axis, `sum()` adds all 12 numbers into one total.
2. `axis=0` gives 4 totals, one per day (column). Day 4 was the busiest.
3. `axis=1` gives 3 totals, one per stall (row). Stall 3 sold the most.

### Finding the best

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

print(sales.max())
print(sales.argmax())
print(sales.argmax(axis=1))
print(sales.sum(axis=0).argmax())
```

```text
22
8
[3 1 0]
3
```

`argmax()` with no axis counts positions in the flattened array (position 8 is the 22). With `axis=1` it gives, for each stall, the day number (counting from 0) of its best day. The last line finds the best day overall: sum down the columns, then take the position of the largest total.

### Keeping the dimensions

Suppose you want each stall's sales as a share of its own total. The totals have shape `(3,)`, which does not line up with `(3, 4)`. Adding `keepdims=True` keeps the collapsed axis as length 1:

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

The shape `(3, 1)` lets each row be divided by its own total. The rules behind this are the topic of the broadcasting lesson later in this module.

## Common mistakes

- **Swapping the axes.** If you get 4 numbers when you expected 3, you used `axis=0` where you meant `axis=1`. Check the result's shape against your expectation.
- **Reading `argmax` as a value.** It returns a position. The value is `sales.max()`, or `sales.flat[position]`.
- **Counting from 1.** Positions start at 0, so `argmax` result 3 is the fourth day.
- **Forgetting `keepdims` and getting a wrong-shaped division.** Dividing `(3, 4)` by `(3,)` raises a shape error or divides along the wrong direction. Use `keepdims=True`.
- **Using the built-in `sum` on a 2D array.** Python's `sum(sales)` adds row by row and returns an array. Use `sales.sum()` or `np.sum(sales)`.

## Try it

For the `sales` array above, print the average sales per day (one number per column), rounded to 1 decimal place with `np.round(..., 1)`.

Expected result: `[14.3 16.3 15.  18. ]`. You need `axis=0`, because you want one result per column.

## Recap

- Aggregations such as `sum`, `mean`, `max` and `argmax` reduce an array, and with no axis they flatten it to one number.
- The axis you name disappears: `axis=0` gives one result per column, `axis=1` one result per row.
- `argmax` and `argmin` return positions that start at 0, not values.
- `keepdims=True` keeps the collapsed axis with length 1, so the result can be used in later arithmetic with the original array.
