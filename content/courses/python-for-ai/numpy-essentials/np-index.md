## Why this matters

Once you have an array, you rarely want all of it. You want Monday's sales, the third stall, the last three readings, or the first column. **Indexing** picks out single items and **slicing** picks out ranges. If you have used lists, you already know most of it. NumPy adds one convenient extra for grids, and a second way of picking items by a list of positions.

## The idea

A **position** (also called an **index**) says where an item sits, counting from 0. Negative positions count from the end, so `-1` is the last item.

For a 1D array it works like a list:

- `a[2]` is the item at position 2.
- `a[1:4]` is a **slice**: positions 1, 2 and 3. The stop position is excluded.
- `a[::2]` is every second item. The pattern is `start:stop:step`, and any part can be left out.

For a 2D array you give one position per dimension, **inside the same brackets, separated by a comma**: `grid[row, column]`. This is different from lists of lists, where you would write `grid[row][column]`. Both work on arrays, but the comma form is the standard one, and it also works with slices.

- `grid[1, 2]` is a single item (row 1, column 2).
- `grid[1]` is the whole of row 1, and `grid[:, 2]` is the whole of column 2. A bare `:` means "everything along this dimension".
- `grid[0:2, 1:3]` is a block.

**Fancy indexing** means passing a **list of positions** to pick several separate items in one go, such as `a[[0, 3, 4]]`.

One warning: a slice shares memory with the original array, so changing the slice changes the original. A later lesson in this module, on views and copies, explains this properly.

## Example

### A row of values

```python
import numpy as np

week = np.array([12, 18, 15, 20, 9, 25, 30])

print(week[0])
print(week[-1])
print(week[1:4])
print(week[::2])
print(week[[0, 5, 6]])
```

```text
12
30
[18 15 20]
[12 15  9 30]
[12 25 30]
```

Notice that the slice `week[1:4]` stops before position 4, and that the last line picks three separate days by listing their positions.

### A grid

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

print(sales[1, 2])
print(sales[0])
print(sales[:, 1])
print(sales[0:2, 1:3])
print(sales[-1, -2:])
```

```text
11
[12 18 15 20]
[18 14 17]
[[18 15]
 [14 11]]
[19 21]
```

Read each one aloud: "row 1, column 2", "all of row 0", "every row, column 1", "rows 0 and 1, columns 1 and 2", "the last row, the last two columns".

### Changing values

You can assign to an index or a slice. NumPy will fill every selected item:

```python
import numpy as np

readings = np.array([5, 7, 9, 11, 13])
readings[0] = 100
readings[3:] = 0
print(readings)
```

```text
[100   7   9   0   0]
```

### Fancy indexing on a grid

```python
import numpy as np

sales = np.array([[12, 18, 15, 20],
                  [9, 14, 11, 13],
                  [22, 17, 19, 21]])

print(sales[[2, 0]])
print(sales[[0, 1, 2], [3, 0, 1]])
```

```text
[[22 17 19 21]
 [12 18 15 20]]
[20  9 17]
```

A single list of positions picks whole rows, in the order you list them. Two lists together are matched in pairs: here the items at (0, 3), (1, 0) and (2, 1). Fancy indexing gives you a **copy**, not a view.

## Common mistakes

- **`IndexError: index 7 is out of bounds for axis 0 with size 7`.** Positions run from 0 to `size - 1`. In a slice, going past the end is allowed, but a single index is not.
- **Writing `sales[1][2]` and expecting something faster or different.** It works, but it creates a temporary row first. Use `sales[1, 2]`.
- **Thinking a slice includes the stop.** `week[1:4]` has 3 items, not 4.
- **Editing a slice and being surprised the original changed.** A slice shares memory with the original (see the views lesson). Use `.copy()` when you want an independent array.
- **Mixing up the two lists in fancy indexing.** `sales[[0, 1], [2, 3]]` picks two single items, not a 2 by 2 block. For a block, use slices, or `np.ix_` (an advanced helper you do not need yet).

## Try it

Using the `sales` grid above, print the middle two days (columns 1 and 2) for **all** stalls, and then the best stall's last day using `sales[2, -1]`.

Expected result: first a 3 by 2 grid, `[[18 15]` `[14 11]` `[17 19]]` (shown on three lines in your terminal), then `21`.

## Recap

- Positions start at 0, negatives count from the end, and a slice `start:stop` excludes the stop.
- Grids use `grid[row, column]`, and a bare `:` selects everything along that dimension.
- Assigning to an index or slice changes every selected item.
- Fancy indexing with a list of positions picks separate items and returns a copy.
- A slice is a view of the original data, so changing it changes the original.
