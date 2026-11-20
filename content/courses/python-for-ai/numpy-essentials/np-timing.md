Prerequisites: vectorisation (earlier lesson in this module). This lesson is optional.

## Why this matters

"The array version is faster" is a claim, and claims about speed are easy to get wrong. A single stopwatch reading changes from run to run, because your computer is also busy with other things. If you time one run of each, you may "prove" the opposite of the truth. Python includes a small module called `timeit` that repeats the code many times and helps you read the answer sensibly. It lets you check your own speed-ups instead of trusting folklore.

## The idea

**Timing** a piece of code means running it and measuring how long it takes. The standard-library module `timeit` does this with some care:

- `timeit.timeit(stmt, number=N, globals=...)` runs `stmt` N times in a row and returns the **total** seconds. Divide by N for the time per run.
- `timeit.repeat(stmt, number=N, repeat=R, globals=...)` does that R times and returns a list of R totals.
- `stmt` is the code to measure, given as text or as a function with no arguments (for example a `lambda`).
- `globals=globals()` lets the measured code see the names in your script.

Why repeat? The fastest of several repeats is the run that was disturbed least by other programs, so **the minimum is the usual summary**. The mean is pulled up by interruptions that are not about your code.

Three habits make a timing trustworthy:

1. **Set up outside the timer.** Build the data first, and time only the work.
2. **Compare the same answer.** Check that both versions return the same result before you compare their speed.
3. **Use a realistic size.** The array advantage grows with data size, and for 5 items a list can win.

In a notebook, `%timeit expression` does all of this in one line. (It is a notebook command, not Python syntax, so it does not work in a script.)

## Example

Compare summing the squares of a million numbers in a loop and in NumPy. Your timings will differ. What matters is the ratio.

```python
import timeit

import numpy as np

size = 1_000_000
numbers_list = list(range(size))
numbers_array = np.arange(size, dtype="int64")


def squares_loop():
    return sum(number * number for number in numbers_list)


def squares_numpy():
    return (numbers_array * numbers_array).sum()


print("Same answer:", squares_loop() == squares_numpy())

loop_times = timeit.repeat(squares_loop, number=3, repeat=5)
numpy_times = timeit.repeat(squares_numpy, number=3, repeat=5)

loop_best = min(loop_times) / 3
numpy_best = min(numpy_times) / 3

print(f"Loop:  {loop_best * 1000:.1f} ms per run")
print(f"NumPy: {numpy_best * 1000:.1f} ms per run")
print(f"NumPy is about {loop_best / numpy_best:.0f} times faster")
```

Output (your numbers will differ):

```text
Same answer: True
Loop:  73.4 ms per run
NumPy: 3.1 ms per run
NumPy is about 24 times faster
```

Notice:

1. The two functions were checked to give the same answer first.
2. Passing a function (not text) is the simplest way to time code, and the data is built before the timer starts.
3. `number=3, repeat=5` means 5 measurements of 3 runs each. The code takes the minimum and divides by 3.
4. A ratio such as "about 60 times" is a better thing to say than raw milliseconds, because the ratio travels between machines better than the times do.

### When size changes the answer

```python
import timeit

import numpy as np

for size in [10, 1_000, 100_000]:
    values_list = list(range(size))
    values_array = np.arange(size, dtype="int64")
    loop_time = min(timeit.repeat(lambda: sum(values_list), number=200, repeat=5))
    numpy_time = min(timeit.repeat(lambda: values_array.sum(), number=200, repeat=5))
    print(f"{size:>7}: list {loop_time / 200 * 1e6:9.2f} us, array {numpy_time / 200 * 1e6:9.2f} us")
```

Output (again, your numbers will differ):

```text
     10: list      0.11 us, array      1.16 us
   1000: list      3.16 us, array      1.44 us
 100000: list    796.97 us, array     27.95 us
```

(`us` is microseconds, millionths of a second.) For 10 numbers, Python's built-in `sum` on a list can beat the array, because calling into NumPy has a small fixed cost. For large data, NumPy wins clearly. This is why you measure with realistic sizes, and do not assume.

## Common mistakes

- **Timing a single run.** One reading is noise. Use `repeat` and take the minimum.
- **Timing the setup too.** If building the data sits inside the measured function, you compare the wrong things. Create data before the timer starts.
- **Comparing results that are not equal.** A fast version that gives a wrong answer is not a speed-up. Check equality first.
- **`NameError` inside the timed text.** When `stmt` is a string, it cannot see your variables unless you pass `globals=globals()`. Passing a function avoids this.
- **Trusting a tiny test.** A result on 10 items may reverse at 1,000,000 items. Test the size you really use.

## Try it

Use `timeit.timeit` with `number=1000` to time `np.arange(1000).sum()` as a function wrapped in a `lambda`, then print the time per run in microseconds.

Expected result: one line such as `3.2 microseconds per run`. Your number will differ, but it should be a small positive number, usually somewhere between 1 and 50.

## Recap

- `timeit` runs code repeatedly and reports total seconds, so divide by `number` for the time per run.
- Use `timeit.repeat` and take the minimum, which is least disturbed by other programs.
- Build data outside the timer, check the answers match, and test realistic sizes.
- NumPy's advantage appears for large arrays, and tiny arrays may even be slower than lists.
- In a notebook, `%timeit` does the same in one line.
