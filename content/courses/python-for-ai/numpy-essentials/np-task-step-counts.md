## Goal

Analyse a month of hourly step counts from a fitness band with NumPy only: totals, the busiest hour, faulty readings, a normalised table and a speed comparison. You will use axes, masks, `np.where`, broadcasting and vectorisation together, and you will not write a loop except in the one place where you are asked to.

## Scenario

Kavya wears a fitness band that records her steps for every hour of the day. After 30 days she has a table with one row per day and one column per hour. The band is old: sometimes it fails during the day and stores a 0 where a real reading should be. Kavya wants to know her best day, her busiest hour, how many readings failed, a cleaned table in which the failures are replaced by typical values, and each day's steps as shares of that day's total. She also wonders whether the array approach is really faster than loops.

## Starter code

Save this as `step_counts.py`. It builds the data (using a seed, so everybody gets the same table) and prints its shape. It runs, but does nothing else yet.

```python
# step_counts.py - starter for the step-count analyser
import timeit

import numpy as np

rng = np.random.default_rng(7)
steps = rng.integers(0, 60, size=(30, 24))
steps[:, 6:22] = rng.integers(100, 900, size=(30, 16))

steps[4, 9] = 0
steps[12, 15] = 0
steps[12, 16] = 0
steps[20, 7] = 0
steps[27, 18] = 0

print(steps.shape)

# TODO steps 1 to 6 go below this line
```

Rows are days 0 to 29, and columns are hours 0 to 23. Hours 6 to 21 are the daytime, when a reading of 0 means the band failed.

## Steps

1. **Daily totals.** Compute `daily_totals` with one call to `sum`, choosing the right axis. Print the best day as `Best day: <day number from 1> with <steps> steps`. Use `argmax` and `max`, and add 1 so that days count from 1.
2. **Busiest hour.** Compute the mean of each hour across all days (`axis=0`) and print `Busiest hour: <hour number>`.
3. **Mask the faulty readings.** Make a boolean array `daytime` of length 24 that is `True` for hours 6 to 21. Then build `faulty = (steps == 0) & daytime`. Broadcasting stretches `daytime` across all 30 rows. Print `Faulty readings: <count>`.
4. **Clean the table.** Let `valid = ~faulty`. Compute `hour_means` as the sum of the valid readings per hour divided by the count of valid readings per hour (`(steps * valid).sum(axis=0) / valid.sum(axis=0)`). Build `cleaned = np.where(faulty, hour_means, steps)`. Print `Cleaned total: <sum, as a whole number>` using `int(round(cleaned.sum()))`.
5. **Normalise each day.** Divide each row of `cleaned` by its own total, using `keepdims=True`, so each row becomes shares that add up to 1. Print the shape and whether every row sums to 1, using `np.allclose`.
6. **Compare speed.** Write `loop_version()`, which does step 5 with two nested `for` loops (day and hour), and `array_version()`, which does it in one line. Print `Same result: <True or False>`. Time both with `timeit.repeat(..., number=20, repeat=5)`, take the minimum of each, and print `Array version is faster: <True or False>`.

## Expected output

```text
(30, 24)
Best day: 4 with 10444 steps
Busiest hour: 17
Faulty readings: 5
Cleaned total: 250460
(30, 24) True
Same result: True
Array version is faster: True
```

The numbers come from NumPy 1.26. The generator promises the same values for one version, but another version could give slightly different data. If so, the shape, the count of 5 faulty readings, `True` for the share check and `True` for the speed comparison should still match, and the others should be close.

## Self-check

- [ ] `daily_totals` has 30 items (one per day), and `hour_means` has 24 (one per hour).
- [ ] The only loops in the file are inside `loop_version`.
- [ ] `faulty` is True for exactly 5 readings, and none of them is at night.
- [ ] `cleaned` has no zeros in the daytime columns.
- [ ] Every row of the normalised table sums to 1, and `shares.shape` is `(30, 24)`.
- [ ] The two versions give the same result, and the timing used the minimum of several repeats.

## Stretch goal

Find, for each cleaned day, the hour with the most steps (`argmax` along `axis=1`), and then print which hour was the peak on the most days using `np.bincount(peaks).argmax()`. (`np.bincount` counts how often each whole number occurs.) Print `Most common peak hour: <hour> on <days> days`.

Expected result: `Most common peak hour: 15 on 5 days`.
