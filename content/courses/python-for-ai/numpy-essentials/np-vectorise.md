## Why this matters

The habit that most separates NumPy code from "Python code that happens to use NumPy" is not writing loops over arrays. A loop that visits a million numbers one by one throws away the speed you installed NumPy to get. The fix is almost always the same: describe the calculation once, on the whole array. This lesson shows how to turn a loop into one line, and which NumPy functions do the work.

## The idea

**Vectorisation** means replacing an explicit Python loop with an operation on whole arrays. The loop still happens, but inside NumPy's compiled code, which is far faster, and your code gets shorter and easier to read.

The building blocks are **universal functions**, usually called **ufuncs**. A ufunc is a NumPy function that works on every item of an array, and on pairs of items from two arrays. You have already used some without the name:

- The operators `+ - * / ** %` and the comparisons `> < ==` are ufuncs in disguise.
- Named ones include `np.sqrt`, `np.exp`, `np.log`, `np.abs`, `np.round`, `np.minimum` and `np.maximum`.

`np.minimum(a, b)` and `np.maximum(a, b)` take the smaller or larger of each **pair** of items, which differs from `a.min()`, which finds the smallest item in one array. Ufuncs also use broadcasting, so a number or a smaller array can be combined with a large array.

The recipe for rewriting a loop:

1. Identify what the loop does to each item on its own.
2. Write that same calculation using the array in place of one item.
3. If the loop has an `if`, use a mask or `np.where` (see the masks lesson).

Not everything can be vectorised. If each step needs the result of the previous step, or you must call a function that only understands single numbers, a loop may remain.

## Example

### A loop and its array version

```python
import numpy as np

celsius = np.array([18.0, 22.5, 30.0, 35.5])

fahrenheit_loop = []
for value in celsius:
    fahrenheit_loop.append(value * 9 / 5 + 32)

fahrenheit = celsius * 9 / 5 + 32

print(fahrenheit_loop)
print(fahrenheit)
print(np.allclose(fahrenheit_loop, fahrenheit))
```

```text
[64.4, 72.5, 86.0, 95.9]
[64.4 72.5 86.  95.9]
True
```

`np.allclose(a, b)` asks whether two arrays are equal, allowing for tiny rounding differences. The loop version took four lines and a list to build. The array version is one line, and the formula reads exactly like the maths.

### A loop with an `if`

A shop adds 18 per cent tax to prices above 100 rupees, and nothing below that:

```python
import numpy as np

prices = np.array([40.0, 120.0, 99.0, 250.0])

taxed = np.where(prices > 100, prices * 1.18, prices)
print(np.round(taxed, 2))
```

```text
[ 40.  141.6  99.  295. ]
```

The condition becomes a mask, and `np.where` picks between the two versions of the price. No `for` and no `if` statement remain.

### Ufuncs

```python
import numpy as np

values = np.array([4, 9, 16])
changes = np.array([-3.5, 2.0, -0.5])

print(np.sqrt(values))
print(np.abs(changes))
print(np.maximum(changes, 0))
print(np.exp(np.array([0, 1])))
```

```text
[2. 3. 4.]
[3.5 2.  0.5]
[0. 2. 0.]
[1.         2.71828183]
```

`np.maximum(changes, 0)` replaces every negative value with 0. That is a common way to clip values.

### The function that only accepts one number

Python's own `math.sqrt` knows only single numbers. Handing it an array fails:

```python
# This code fails on purpose.
import math

import numpy as np

print(math.sqrt(np.array([4, 9, 16])))
```

```text
Traceback (most recent call last):
  File "root.py", line 5, in <module>
    print(math.sqrt(np.array([4, 9, 16])))
          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
TypeError: only length-1 arrays can be converted to Python scalars
```

This wording is from NumPy 1.26. NumPy 2 words it differently, but the cause is the same. Use `np.sqrt` for arrays.

## Common mistakes

- **Looping over an array to build a result.** If the body of the loop treats each item on its own, it can nearly always be one array expression.
- **`TypeError: only length-1 arrays can be converted to Python scalars`.** A function from the `math` module was given an array. Use the NumPy equivalent: `np.sqrt`, `np.exp`, `np.log`.
- **Using `if array > 0:`.** This raises the "truth value is ambiguous" error. Use a mask or `np.where`.
- **Using `np.max(a, b)` for pairwise maximum.** The second argument of `np.max` is the axis. For pairs, use `np.maximum(a, b)`.
- **Vectorising everything blindly.** A clear loop over 10 items is fine. Vectorise when the data is large or the loop is obviously per item.

## Try it

You have `km = np.array([5.0, 12.5, 8.0, 21.1])`. Without a loop, compute the same distances in miles (multiply by 0.621) and round each to 1 decimal place. Then replace any distance below 5 miles with 5, using `np.maximum`.

Expected result: the miles are `[ 3.1  7.8  5.   13.1]` after rounding, and after the minimum rule `[ 5.   7.8  5.  13.1]`.

## Recap

- Vectorisation replaces a Python loop with one operation on a whole array, which is both shorter and much faster.
- Ufuncs such as `np.sqrt`, `np.exp`, `np.abs` and `np.maximum` apply to every item, and use broadcasting.
- A loop with an `if` becomes a mask or `np.where`.
- Functions from the `math` module only accept single numbers, so use the `np` versions on arrays.
- Keep a loop when each step depends on the previous result.
