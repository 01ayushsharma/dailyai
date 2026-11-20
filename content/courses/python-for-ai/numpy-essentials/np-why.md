## Why this matters

Imagine you track how many cups of tea a stall sells each minute for a year. That is over half a million numbers, and you want to double them, add them up or compare them. A Python list can hold them, but it was built for mixed, everyday collections, not for crunching numbers. NumPy is the library built for the second job. Almost every AI and data library, including Pandas, sits on top of it, so this module is the foundation for the next one.

## The idea

**NumPy** is a library for fast maths on whole collections of numbers. Its main object is the **array** (its type is called `ndarray`): a fixed-size grid of values that all have the same type, stored side by side in one block of memory.

Install it once, with the version pinned so your results match this course. Run this in a terminal (use `python3` on macOS and Linux):

```powershell
python -m pip install "numpy==1.26.*"
```

NumPy 2 is also current. This course was checked with NumPy 1.26, and where the two versions differ we say so. NumPy 1.26 installs on Python 3.11 and 3.12; on a newer Python the install fails with a "no matching distribution" error, so use 3.11 or 3.12 for this course. By convention the library is imported under the short name `np`.

An array differs from a list in three ways:

1. **One type for everything.** A list can hold a number, a word and a list. An array holds one **data type** (**dtype**), such as whole numbers or decimals. Because NumPy knows every item is the same, it does not need to check each one.
2. **Maths applies to everything at once.** `array * 2` doubles every item. This is called a **vectorised** operation, and the vectorising lesson later in this module goes deeper. With a list, `* 2` repeats the list instead.
3. **Speed.** The loop that does the work runs in fast compiled code (C), not in Python. For large collections the difference can be a factor of tens or more.

The price is rigidity: an array has a fixed size and one type. For small mixed collections, a list is still the right tool.

## Example

First check that NumPy is installed and see the version. Your version number may differ.

```python
import numpy as np

print(np.__version__)
```

```text
1.26.4
```

Now compare `*` on a list and on an array.

```python
import numpy as np

cups_list = [1, 2, 3]
cups_array = np.array([1, 2, 3])

print(cups_list * 2)
print(cups_array * 2)
print(cups_array + 10)
```

```text
[1, 2, 3, 1, 2, 3]
[2 4 6]
[11 12 13]
```

Notice that the list repeats, while the array does arithmetic on each item. Also notice that arrays print without commas.

The one-type rule shows itself when you mix types. NumPy quietly picks a type that fits everything:

```python
import numpy as np

with_decimal = np.array([1, 2.5, 3])
with_word = np.array([1, "two", 3])

print(with_decimal)
print(with_word)
```

```text
[1.  2.5 3. ]
['1' 'two' '3']
```

The whole numbers became decimals, and in the second array everything became text, including the 1 and the 3. This silent conversion is called **upcasting**. It is convenient, but it can surprise you.

Finally, a small timing demo. It adds up a million doubled numbers, first with a Python loop over a list and then with an array. (`time.perf_counter()` gives the current time in seconds; an optional lesson at the end of this module covers timing properly. The `dtype="int64"` part asks for large whole numbers so the total fits on every system, and the dtypes lesson explains why.)

```python
import time

import numpy as np

size = 1_000_000
numbers_list = list(range(size))
numbers_array = np.arange(size, dtype="int64")

start = time.perf_counter()
total_list = sum(number * 2 for number in numbers_list)
list_seconds = time.perf_counter() - start

start = time.perf_counter()
total_array = (numbers_array * 2).sum()
array_seconds = time.perf_counter() - start

print("Same answer:", total_list == total_array)
print(f"List: {list_seconds:.4f} s, array: {array_seconds:.4f} s")
```

Output (your timings will differ, but the array should be clearly faster):

```text
Same answer: True
List: 0.0412 s, array: 0.0032 s
```

## Common mistakes

- **Expecting `list * 2` and `array * 2` to match.** On a list, `*` repeats; on an array, it multiplies each item. Check which kind of object you hold with `type(x)`.
- **`ModuleNotFoundError: No module named 'numpy'`.** NumPy is not installed in the Python you are running. Install it with `python -m pip install "numpy==1.26.*"`, using the same `python` you run scripts with.
- **Putting mixed values in an array.** `np.array([1, "two"])` turns everything into text. If you need mixed data, keep a list, or wait for Pandas.
- **Using NumPy for three numbers.** For tiny collections a list is simpler, and the speed gain only appears with larger data.
- **Timing a single run and trusting it.** One run is noisy. The optional timing lesson at the end of this module shows how to measure properly.

## Try it

Create `cups.py` and type the following. Before running it, predict the output of each `print`.

```python
import numpy as np

morning = np.array([4, 6, 5])
evening = np.array([7, 3, 8])

print(morning + evening)
print(morning * 3)
print([4, 6, 5] + [7, 3, 8])
```

Expected result: `[11  9 13]`, then `[12 18 15]`, then `[4, 6, 5, 7, 3, 8]`. The first two lines are array arithmetic, item by item. The last line joins two lists, because `+` on lists means "stick together".

## Recap

- A NumPy array is a fixed-size grid of values that all share one type, stored in one block of memory.
- Arithmetic on an array applies to every item, so `array * 2` doubles each value, while `list * 2` repeats the list.
- Arrays are much faster than lists for large numeric work, because the looping happens in compiled code.
- Mixing types in `np.array(...)` silently upcasts everything to one type.
- Install with `python -m pip install "numpy==1.26.*"` and import it as `np`.
