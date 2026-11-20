Prerequisites: indexing and slicing (earlier lesson in this module).

## Why this matters

You take the first three readings from a big array, fix a typo in them, and later notice that the original data has changed too. Nothing is broken: NumPy shared the memory instead of copying it, on purpose, to stay fast. But when you do not know it, it causes some of the hardest bugs to track down, because the change happens in a different place from where you see the symptom. Knowing which operations share and which copy is a short list worth memorising.

## The idea

A **view** is a new array object that looks at the **same data** as another array. Changing items through the view changes the original, and the other way round. A **copy** has its own separate data. Copying costs time and memory, so NumPy avoids it where it can.

The rules of thumb:

- **Basic slicing gives a view.** `a[1:4]`, `grid[:, 0]` and `a[::2]` all share memory with `a`.
- **`reshape`, `.T` and `ravel()` usually give views.** (`flatten()` always gives a copy.)
- **Fancy indexing and boolean masks give copies.** `a[[0, 2]]` and `a[a > 5]` are new arrays.
- **`.copy()`** always makes an independent copy.

Two tools help you check:

- `np.shares_memory(a, b)` returns `True` if the two arrays overlap in memory.
- A view has a `base` attribute that points to the array it was taken from. It is `None` for an array that owns its data.

There is one more twist. **Assignment with `=` copies nothing**: `b = a` makes `b` another name for the very same array, just like with Python lists.

## Example

### A slice shares memory

```python
import numpy as np

readings = np.array([10, 20, 30, 40, 50])
first_three = readings[:3]

first_three[0] = 999
print(readings)
print(np.shares_memory(readings, first_three))
```

```text
[999  20  30  40  50]
True
```

Changing `first_three` changed `readings`. This is not a bug; it is how slices work.

### Make a copy when you need independence

```python
import numpy as np

readings = np.array([10, 20, 30, 40, 50])
first_three = readings[:3].copy()

first_three[0] = 999
print(readings)
print(first_three)
print(np.shares_memory(readings, first_three))
```

```text
[10 20 30 40 50]
[999  20  30]
False
```

### Fancy indexing and masks copy

```python
import numpy as np

readings = np.array([10, 20, 30, 40, 50])

picked = readings[[0, 2]]
picked[0] = -1
big = readings[readings > 25]
big[0] = -1

print(readings)
print(np.shares_memory(readings, picked))
```

```text
[10 20 30 40 50]
False
```

Both changes stayed away from `readings`. So the same-looking operations behave differently: `readings[0:2]` shares memory, while `readings[[0, 1]]` does not.

### The bug that hides inside a function

A function that changes its argument also changes the caller's array, since the function receives the same array, not a copy:

```python
import numpy as np


def clip_negatives(values):
    values[values < 0] = 0
    return values


raw = np.array([3, -1, 4, -5])
clean = clip_negatives(raw)
print(raw)
print(clean)
```

```text
[3 0 4 0]
[3 0 4 0]
```

The original `raw` array changed. If you want to keep the raw data, copy first inside the function: `values = values.copy()`. The module on functions covered the same trap for lists.

## Common mistakes

- **Editing a slice and corrupting the original.** If you plan to change the part, call `.copy()` first.
- **Assuming `b = a` makes a copy.** It does not. Use `b = a.copy()`.
- **Assuming all selections share memory.** Only basic slices do. Masks and lists of positions give copies, so assigning to them does not change the original. Assign **through the original** instead: `readings[readings > 25] = 0`.
- **Copying everywhere to be safe.** Copies of large arrays cost time and memory. Copy when you intend to change data and the original must stay.
- **Forgetting that `reshape` may share memory.** Changing the reshaped array usually changes the source. Check with `np.shares_memory`.

## Try it

Create `a = np.arange(6)`. Make `b = a[2:5]` and set `b[:] = 0`. Print `a`. Then repeat with `c = a[[0, 1]]`, set `c[:] = 7`, and print `a` again.

Expected result: after the slice change `a` is `[0 1 0 0 0 5]`, and after the fancy-index change `a` is still `[0 1 0 0 0 5]`, because `c` was a copy.

## Recap

- A view shares data with the original array; a copy does not.
- Basic slices (and usually `reshape` and `.T`) give views; fancy indexing and masks give copies.
- `b = a` creates another name for the same array, and `a.copy()` creates an independent one.
- `np.shares_memory(a, b)` checks whether two arrays overlap.
- Functions that modify their array argument change the caller's data unless they copy first.
