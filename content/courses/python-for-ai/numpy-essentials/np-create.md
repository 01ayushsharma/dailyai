## Why this matters

Before you can do maths on an array, you need to get one. Sometimes you already have numbers, such as a week of tea sales typed into a list. Sometimes you need a row of evenly spaced values for a chart, or a grid of zeros to fill in later. NumPy has a small set of functions for each situation, and you will use them in almost every NumPy script you write.

## The idea

Each creation function returns a new **array**, and you pick the one that matches what you know:

- `np.array(...)` turns an existing list into an array. A list of lists becomes a grid with rows and columns.
- `np.arange(start, stop, step)` counts like Python's `range`: it starts at `start`, stops **before** `stop`, and moves by `step`.
- `np.linspace(start, stop, count)` gives exactly `count` evenly spaced values and **includes** `stop`.
- `np.zeros(shape)`, `np.ones(shape)` and `np.full(shape, value)` build an array of a given **shape** filled with one value.

A **shape** is a tuple that says how many items there are along each direction. `(2, 3)` means 2 rows and 3 columns. The next lesson looks at shapes in detail. A **1D array** is a plain row of values, and a **2D array** is a grid of rows and columns.

The rule of thumb: use `arange` when you know the **step** between values, and `linspace` when you know **how many** values you want.

## Example

### From existing data

```python
import numpy as np

tea_sales = np.array([12, 18, 15, 20])
two_days = np.array([[12, 18, 15], [9, 14, 11]])

print(tea_sales)
print(two_days)
```

```text
[12 18 15 20]
[[12 18 15]
 [ 9 14 11]]
```

The outer brackets hold the rows, and each inner list is one row. All rows must be the same length.

### Counting and spacing

```python
import numpy as np

print(np.arange(0, 10, 2))
print(np.arange(5))
print(np.linspace(0, 1, 5))
```

```text
[0 2 4 6 8]
[0 1 2 3 4]
[0.   0.25 0.5  0.75 1.  ]
```

Notice three things:

1. `arange(0, 10, 2)` stops before 10, just like `range`.
2. `arange(5)` with one number means "from 0 up to, but not including, 5".
3. `linspace(0, 1, 5)` includes both ends, and always returns decimals.

### Filled arrays

```python
import numpy as np

print(np.zeros((2, 3)))
print(np.ones(3))
print(np.full((2, 2), 7))
```

```text
[[0. 0. 0.]
 [0. 0. 0.]]
[1. 1. 1.]
[[7 7]
 [7 7]]
```

`zeros` and `ones` give decimals by default (the dots show it), while `full` takes its type from the value you give it. A common use is to make a blank grid first, then fill it in a loop, or to make a starting row of 1s as a default weight.

### Why `linspace` beats a decimal step

Decimal steps in `arange` can surprise you, because decimals such as 0.1 cannot be stored exactly. The number of items you get may be one more or less than you expect.

```python
import numpy as np

temperatures = np.linspace(60, 100, 5)
print(temperatures)
print(len(temperatures))
```

```text
[ 60.  70.  80.  90. 100.]
5
```

Asking for 5 values gives exactly 5. This is handy for the x-values of a chart.

## Common mistakes

- **`TypeError: Cannot interpret '3' as a data type`.** You wrote `np.zeros(2, 3)`. The shape must be **one** tuple, so write `np.zeros((2, 3))` with double brackets. The second argument of `zeros` is the data type, which is why 3 confuses it. Wording of this message can differ slightly between NumPy versions.
- **Expecting `arange` to include the stop value.** `np.arange(1, 5)` gives `[1 2 3 4]`. Use `linspace` when you need the end included.
- **Using `arange` with a decimal step to get an exact count.** Floating-point rounding can add or drop an item. Use `linspace` and state the count.
- **Rows of different lengths.** `np.array([[1, 2], [3]])` does not give a clean grid. In current NumPy versions it raises a `ValueError` about an inhomogeneous shape. Make every row the same length.
- **Forgetting the integer in `full`.** `np.full((2, 2), 7)` is whole numbers, but `np.full((2, 2), 7.0)` is decimals. The value you give decides the type.

The first mistake fails on purpose here, so you can see its report:

```python
# This code fails on purpose.
import numpy as np

grid = np.zeros(2, 3)
```

```text
Traceback (most recent call last):
  File "grid.py", line 4, in <module>
    grid = np.zeros(2, 3)
           ^^^^^^^^^^^^^^
TypeError: Cannot interpret '3' as a data type
```

## Try it

Make an array of the temperatures 15, 20, 25, 30, 35 in two different ways, once with `arange` and once with `linspace`, and print both.

Expected result: `arange(15, 40, 5)` prints `[15 20 25 30 35]` (whole numbers, stop at 40 so 35 is the last item), and `linspace(15, 35, 5)` prints `[15. 20. 25. 30. 35.]` (decimals).

## Recap

- `np.array(list)` converts a list, and a list of equal-length lists becomes a 2D grid.
- `arange` takes a step and excludes the stop value; `linspace` takes a count and includes the stop value.
- `zeros`, `ones` and `full` take a shape as one tuple, such as `(2, 3)`.
- When you need an exact number of evenly spaced decimals, choose `linspace`.
