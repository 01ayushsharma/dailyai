Prerequisites: arrays, masks and aggregations (earlier lessons in this module).

## Why this matters

You want fake data to test a script, a shuffled list of customers, or a quick answer to "how likely is it that two dice add up to 7?". Computers have no real dice, but they have **random number generators** that give numbers that look random. Used carefully, with a **seed**, they make experiments you can repeat exactly. Simulation with random numbers is also how you sample training data and check ideas before doing any maths.

## The idea

A **pseudo-random number generator** produces a long sequence of numbers that behaves like random ones, but is fully decided by a starting value called the **seed**. The same seed gives the same sequence, which is what makes a result **reproducible**: you and a colleague, or you and yourself next week, get identical numbers.

NumPy's current interface is the **Generator**. You create one object and ask it for numbers:

```text
rng = np.random.default_rng(seed)
```

`rng` is the usual name for it (short for random number generator). Its main methods:

- `rng.random(size)` gives decimals from 0 up to, but not including, 1.
- `rng.integers(low, high, size)` gives whole numbers from `low` up to, but **excluding**, `high`.
- `rng.normal(mean, spread, size)` gives numbers from a bell-shaped distribution centred on `mean`. The `spread` (standard deviation) says how far values typically stray.
- `rng.choice(options, size)` picks from a list, and `rng.permutation(n)` returns the numbers 0 to n-1 shuffled.

You may also see `np.random.seed(...)` and `np.random.rand(...)` in older code. That older **legacy** interface still works, but it uses one hidden global generator. Prefer `default_rng`, which keeps the state in an object you control.

**Version note.** NumPy promises the same numbers for the same seed within one version. It does not promise identical streams across versions. Do not depend on exact values in tests; check properties instead, such as the shape and the range.

## Example

### Seeds make results repeatable

```python
import numpy as np

rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5))

rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5))
```

```text
[1 5 4 3 3]
[1 5 4 3 3]
```

Five dice rolls (1 to 6), twice. Resetting to the same seed repeated them exactly. Without a seed (`np.random.default_rng()`), every run is different.

### The other methods

```python
import numpy as np

rng = np.random.default_rng(7)

print(rng.random(3).round(2))
print(rng.normal(100, 15, size=4).round(1))
print(rng.choice(["chai", "coffee", "lassi"], size=5))
print(rng.permutation(5))
```

```text
[0.63 0.9  0.78]
[ 86.6  93.2  85.1 100.9]
['coffee' 'lassi' 'chai' 'lassi' 'chai']
[3 4 1 2 0]
```

The numbers above come from NumPy 1.26, and other versions may give different values. What stays true everywhere is the shape and range of each result: three decimals below 1, four numbers around 100, five choices from the list, and a shuffle of the numbers 0 to 4. The `.round(2)` calls only shorten the printed decimals.

### A simple simulation (Monte Carlo)

A **Monte Carlo simulation** estimates an answer by running a random experiment many times and counting how often something happens. Here: how often do two dice add up to 7?

```python
import numpy as np

rng = np.random.default_rng(1)
trials = 200_000

rolls = rng.integers(1, 7, size=(trials, 2))
totals = rolls.sum(axis=1)
chance = (totals == 7).mean()

print(rolls.shape)
print(round(chance, 2))
```

```text
(200000, 2)
0.17
```

Every row of `rolls` is one throw of two dice. A mask `totals == 7` marks the lucky throws, and `.mean()` of a mask is the fraction of `True`. The exact answer from counting the 36 combinations is 6 out of 36, which is 0.1667, so 0.17 is close. More trials make the estimate steadier, and the whole experiment ran without a single Python loop.

## Common mistakes

- **Using `rng.integers(1, 6)` for a die.** The top value is excluded, so you would never roll a 6. Write `rng.integers(1, 7)`.
- **Creating a new generator inside a loop with the same seed.** Each pass then repeats the same numbers. Create `rng` once and reuse it.
- **Expecting two runs to match without a seed.** `default_rng()` with no argument starts differently every time. Set a seed while testing.
- **Mixing the legacy and new interfaces.** `np.random.seed(1)` does not affect a `default_rng` object, and the other way round. Pick one, preferably the generator.
- **Treating one small sample as the truth.** Ten rolls say little. Use a large number of trials and compare with exact answers where you can.

## Try it

Roll one die 60,000 times with `rng = np.random.default_rng(3)`, then count how many sixes you got using a mask.

Expected result: a count close to 10,000 (one sixth of 60,000). With NumPy 1.26 it is `9985`. Another NumPy version may give a nearby number, and on the same version it is the same every run.

## Recap

- A seeded generator gives the same sequence every time, which makes random experiments reproducible.
- Use `rng = np.random.default_rng(seed)` once, then call `rng.random`, `rng.integers`, `rng.normal`, `rng.choice` and `rng.permutation`.
- `integers(low, high)` excludes `high`.
- A Monte Carlo simulation counts how often something happens over many random trials, and masks make that a one-liner.
- Do not rely on exact random values across NumPy versions; test shapes and ranges.
