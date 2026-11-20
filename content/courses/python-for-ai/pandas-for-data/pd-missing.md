## Why this matters

Real data has holes. A customer skipped the rating box, a sensor lost power for an hour, a delivery was never recorded. If you ignore the holes, averages come out wrong, counts do not add up, and some calculations stop with errors. The first step is finding out where the holes are and how many there are. Fixing them comes in the next lesson.

## The idea

Pandas marks a missing value with **NaN** ("not a number"), which comes from NumPy, as you saw in an earlier lesson. In text columns, the Python value `None` also counts as missing. Both are treated the same by the methods below.

- `df.isna()` returns a table of the same shape, with `True` where a value is missing. `notna()` is the opposite. (`isnull()` is an older name for `isna()`.)
- `df.isna().sum()` counts the missing values in each column, because `True` counts as 1.
- `df.isna().mean()` gives the share of missing values in each column.
- `df.isna().any(axis=1)` is `True` for each row that has at least one hole, so you can look at the affected rows.
- `df.info()` shows the non-missing count per column, as in the inspection lesson.

Not every gap looks like NaN. An empty string, a space, the word `"unknown"`, or a made-up number such as `-1` or `999` are all real values to Pandas. They are called **placeholders**, and you must look for them yourself.

Data is missing for different reasons: nobody asked, the value does not apply, the measurement failed, or an error happened while the data was copied. The reason matters, because it decides what to do next.

## Example

```python
import numpy as np
import pandas as pd

deliveries = pd.DataFrame(
    {
        "order": [101, 102, 103, 104, 105],
        "rider": ["Asha", None, "Ravi", "Asha", None],
        "minutes": [22, np.nan, 31, np.nan, 18],
        "rating": [5, 4, np.nan, np.nan, 3],
    }
)

print(deliveries)
print(deliveries.isna().sum())
print(deliveries.isna().mean())
```

```text
   order rider  minutes  rating
0    101  Asha     22.0     5.0
1    102  None      NaN     4.0
2    103  Ravi     31.0     NaN
3    104  Asha      NaN     NaN
4    105  None     18.0     3.0
order      0
rider      2
minutes    2
rating     2
dtype: int64
order      0.0
rider      0.4
minutes    0.4
rating     0.4
dtype: float64
```

Notice three things:

1. `None` in the text column and `np.nan` in the number columns are both shown as missing (`None` and `NaN` in the printout).
2. Each of `rider`, `minutes` and `rating` is missing in 2 of the 5 rows, and `isna().mean()` shows that as 0.4, or 40 per cent.
3. The `order` column is complete, so its count is 0.

### Looking at the affected rows

```python
import numpy as np
import pandas as pd

deliveries = pd.DataFrame(
    {
        "order": [101, 102, 103, 104, 105],
        "rider": ["Asha", None, "Ravi", "Asha", None],
        "minutes": [22, np.nan, 31, np.nan, 18],
        "rating": [5, 4, np.nan, np.nan, 3],
    }
)

has_gap = deliveries.isna().any(axis=1)
print(has_gap.sum())
print(deliveries[has_gap])
print(deliveries["minutes"].mean())
```

```text
4
   order rider  minutes  rating
1    102  None      NaN     4.0
2    103  Ravi     31.0     NaN
3    104  Asha      NaN     NaN
4    105  None     18.0     3.0
23.666666666666668
```

Four of the five orders have at least one gap. The average of `minutes` was calculated from the three known values, not from all five, which is worth remembering when you report it.

### Placeholders that Pandas cannot see

```python
import pandas as pd

stock = pd.DataFrame(
    {
        "plant": ["basil", "mint", "tulsi", "aloe"],
        "qty": [25, -1, 12, 999],
        "note": ["ok", "", "unknown", "ok"],
    }
)

print(stock.isna().sum().sum())
print((stock["qty"] < 0).sum())
print((stock["note"] == "").sum())
print(stock["note"].value_counts())
```

```text
0
1
1
note
ok         2
           1
unknown    1
Name: count, dtype: int64
```

Pandas finds no missing values at all, yet at least three entries are really unknown. Looking at `value_counts()` and the minimum and maximum of each column is how you find placeholders. When reading a file, `na_values=["", "unknown", -1]` (see the loading lesson) turns known placeholders into real NaN straight away.

## Common mistakes

- **Using `== np.nan` to find gaps.** `NaN` is never equal to anything, even itself, so `df["x"] == np.nan` is `False` everywhere. Use `isna()`.
- **Trusting `isna().sum()` when it says 0.** Placeholders such as `-1`, `999`, `""` or `"unknown"` are invisible to it. Check with `value_counts()`, `min()` and `max()`.
- **Ignoring why data is missing.** A missing rating, because the customer skipped it, is different from a missing delivery time, because the system crashed. Decide what to do for each column.
- **Reporting an average without saying how many values it used.** Show `count()` next to `mean()`, or report the missing share.
- **Calling `isna` on a column and forgetting `.sum()`.** You get a long column of `True` and `False` rather than a count.

## Try it

Using the `deliveries` table, print the number of missing values in the `rating` column and the share of orders that have a rating, as a fraction.

Expected result: `2`, then `0.6`.

## Recap

- Missing values are NaN (or `None` in text columns), and `isna()` finds them.
- `isna().sum()` counts gaps per column, `isna().mean()` gives their share, and `isna().any(axis=1)` flags the affected rows.
- Placeholders such as `-1`, `999` or an empty string are not seen as missing until you convert them.
- Averages and sums skip missing values, so report how many values they used.
