## Why this matters

You have found the holes in a table. Now you must decide what to do with them. Throwing away every row with a gap may leave you with almost nothing. Filling gaps with a guess can quietly bend your results. Pandas makes both options easy, so the real skill is choosing deliberately and saying what you chose. This lesson shows the tools and a simple way to decide.

## The idea

There are three families of strategy:

- **Drop** the rows or columns that have gaps: `dropna()`.
- **Fill** the gaps with a stand-in value: `fillna(value)`.
- **Carry** nearby values across the gap, which suits ordered data such as hourly readings: `ffill()` (forward fill, copying the last known value down) and `bfill()` (backward fill, copying the next known value up).

The options you will use most:

- `dropna()` removes every row that has any gap. `subset=["col"]` looks only at the columns you name. `how="all"` drops only rows where everything is missing. `thresh=n` keeps rows that have at least `n` known values.
- `fillna(0)` fills with one value. `fillna({"a": 0, "b": "none"})` fills each column with its own value. `fillna(df["a"].median())` fills with a calculated value.

All of these return a **new** table. To keep the result, assign it: `df = df.dropna()`, or fill one column with `df["a"] = df["a"].fillna(0)`. Avoid the `inplace=True` option, because it makes code harder to follow and is being discouraged. Also avoid `fillna(method="ffill")`: that form is deprecated since Pandas 2.1, so use `ffill()` instead.

How to choose: drop when the gap makes the row useless and few rows are affected. Fill with a typical value (usually the median) when the column matters and gaps are random. Carry values forward only for ordered data. Keep a note of what you did, since each choice changes the answer.

## Example

```python
import numpy as np
import pandas as pd

readings = pd.DataFrame(
    {
        "hour": [9, 10, 11, 12, 13],
        "temp": [24.0, np.nan, 27.0, np.nan, 29.0],
        "humidity": [60, 58, np.nan, np.nan, 52],
    }
)

print(readings.dropna())
print(readings.dropna(subset=["temp"]))
print(len(readings.dropna(thresh=2)))
```

```text
   hour  temp  humidity
0     9  24.0      60.0
4    13  29.0      52.0
   hour  temp  humidity
0     9  24.0      60.0
2    11  27.0       NaN
4    13  29.0      52.0
4
```

Dropping any gap leaves two rows out of five, so most data is lost. Looking only at `temp` keeps three. The `thresh=2` call keeps four rows, because it only drops row 3, which has a single known value (the `hour`). Now filling:

```python
import numpy as np
import pandas as pd

readings = pd.DataFrame(
    {
        "hour": [9, 10, 11, 12, 13],
        "temp": [24.0, np.nan, 27.0, np.nan, 29.0],
        "humidity": [60, 58, np.nan, np.nan, 52],
    }
)

filled = readings.copy()
filled["temp"] = filled["temp"].ffill()
filled["humidity"] = filled["humidity"].fillna(readings["humidity"].median())

print(filled)
print(readings["temp"].bfill().tolist())
```

```text
   hour  temp  humidity
0     9  24.0      60.0
1    10  24.0      58.0
2    11  27.0      58.0
3    12  27.0      58.0
4    13  29.0      52.0
[24.0, 27.0, 27.0, 29.0, 29.0]
```

Temperature gaps were filled with the last known reading, which makes sense for a slowly changing value. For humidity we used the median of the known values (58). `bfill` would copy the following reading backwards instead. The `copy()` kept the original table unchanged so we could compare.

### Filling several columns at once

```python
import numpy as np
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", None],
        "qty": [3, np.nan, 5],
        "tip": [np.nan, 10, np.nan],
    }
)

clean = orders.fillna({"item": "unknown", "qty": orders["qty"].median(), "tip": 0})
print(clean)
```

```text
      item  qty   tip
0     chai  3.0   0.0
1   coffee  4.0  10.0
2  unknown  5.0   0.0
```

A dictionary lets each column get a stand-in that fits its meaning: a label for text, the median for a quantity, and zero for a missing tip.

## Common mistakes

- **Nothing changed after `df.dropna()`.** It returns a new table. Assign the result, or the original stays as it was.
- **Dropping too much.** `dropna()` with no options removes a row for a gap in any column. Use `subset=` to look only at columns that matter.
- **Filling with the mean when there are extreme values.** A few huge values distort it. The median is a safer default.
- **Forward-filling unordered data.** `ffill()` copies the row above, which is only meaningful if the rows are in a sensible order, such as time. Sort first.
- **`FutureWarning` about `method=`.** `fillna(method="ffill")` is deprecated. Use `ffill()` or `bfill()`.
- **Hiding the fix.** Filled values look the same as real ones. Add a column such as `temp_was_missing = df["temp"].isna()` before filling when you need to tell them apart later.

## Try it

For the `orders` table above, drop the rows that have no `item`, then print the number of rows left.

Expected result: `2`.

## Recap

- `dropna()` removes rows with gaps, and `subset=`, `how=` and `thresh=` control which gaps count.
- `fillna(value)` fills with one value or with a dictionary of per-column values.
- `ffill()` and `bfill()` carry known values across gaps in ordered data.
- Every method returns a new table, so assign the result, and keep track of the choice you made.
