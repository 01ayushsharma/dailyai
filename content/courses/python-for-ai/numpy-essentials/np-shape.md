## Why this matters

Nearly every NumPy error you meet in your first months is about shapes: two arrays that do not line up, or a result with one dimension too many. Knowing how to read an array's shape and type, and how to rearrange it, lets you fix these in a minute instead of guessing. It also matters for AI work, where a batch of data is just an array whose shape you must get right.

## The idea

Every array carries a few facts about itself, called **attributes**. You read them without brackets:

- `ndim`: the number of dimensions (1 for a row, 2 for a grid).
- `shape`: a tuple with the length of each dimension, such as `(3, 4)` for 3 rows and 4 columns.
- `size`: the total number of items (3 times 4 is 12).
- `dtype`: the **data type** of every item, such as `int64` (whole numbers stored in 64 bits) or `float64` (decimals).

You can change the shape without changing the data:

- `reshape(rows, columns)` returns the same items arranged in a new shape. The number of items must stay the same. Writing `-1` for one length means "work this one out for me".
- `flatten()` turns any array into a 1D array.
- `.T` is the **transpose**: rows become columns and columns become rows.

You can also change the type with `astype(...)`, which returns a converted copy.

**Version note.** The default whole-number type depends on your system and NumPy version. With NumPy 1.x on Windows it is `int32`; on Linux and macOS it is `int64`; NumPy 2 uses `int64` everywhere. When the size of the type matters, name it yourself, for example `dtype="int64"`.

## Example

### Reading the attributes

```python
import numpy as np

sales = np.array([[12.5, 18.0, 15.5, 20.0],
                  [9.0, 14.5, 11.0, 13.5],
                  [22.0, 17.5, 19.0, 21.5]])

print(sales.ndim)
print(sales.shape)
print(sales.size)
print(sales.dtype)
```

```text
2
(3, 4)
12
float64
```

Think of this as 3 stalls (rows) over 4 days (columns).

### Reshaping

```python
import numpy as np

counts = np.arange(1, 7)
print(counts.reshape(2, 3))
print(counts.reshape(3, -1))
print(counts.reshape(2, 3).T)
print(counts.reshape(2, 3).flatten())
```

```text
[[1 2 3]
 [4 5 6]]
[[1 2]
 [3 4]
 [5 6]]
[[1 4]
 [2 5]
 [3 6]]
[1 2 3 4 5 6]
```

Notice:

1. Items fill the new shape row by row, from left to right.
2. `reshape(3, -1)` worked out that 6 items in 3 rows means 2 columns.
3. The transpose of a 2 by 3 grid is a 3 by 2 grid.

### Changing the type

```python
import numpy as np

prices = np.array([39.99, 12.5, 7.0])
print(prices.astype("int64"))
print(np.array([1, 2, 3]).astype("float64"))
```

```text
[39 12  7]
[1. 2. 3.]
```

Converting decimals to whole numbers **cuts off** the decimal part, it does not round. Use `np.round(prices)` first if you want rounding.

### The size of a type matters

Each whole-number type has a limit. A 32-bit type stops at about 2.1 billion. Beyond that, NumPy wraps around without a warning:

```python
import numpy as np

big = np.array([2_000_000_000], dtype="int32")
print(big * 2)
print(big.astype("int64") * 2)
```

```text
[-294967296]
[4000000000]
```

The first result is wrong, because the answer does not fit in 32 bits. This is why the timing demo earlier named `int64`. Totals of large data are where this bites.

## Common mistakes

- **`ValueError: cannot reshape array of size 6 into shape (4,)`.** The new shape needs the same number of items. Check `size`, and let `-1` work out one length.
- **Forgetting `shape` is an attribute.** Write `sales.shape`, not `sales.shape()`. A tuple cannot be called, so the second form raises a `TypeError`.
- **Expecting `reshape` or `.T` to change the array in place.** They return a new view of the data. Store the result, for example `grid = counts.reshape(2, 3)`.
- **Expecting `astype` to round.** It truncates toward zero, so 39.99 becomes 39.
- **Trusting an integer total on a small type.** Name `int64` (or use decimals) when sums can get large.

## Try it

Make the numbers 1 to 12 with `arange`, reshape them to 3 rows and 4 columns, and print the shape of the result and the shape of its transpose.

Expected result: `(3, 4)` and `(4, 3)`. Then print `.size` for both, which is 12 each time, because transposing never changes how many items there are.

## Recap

- `ndim`, `shape`, `size` and `dtype` describe an array, and are attributes, not calls.
- `reshape` rearranges the same items, and `-1` lets NumPy work out one length.
- `flatten()` gives a 1D array, and `.T` swaps rows and columns.
- `astype` converts the type and cuts decimals off instead of rounding.
- A type has a size limit, so name `int64` when totals can be large.
