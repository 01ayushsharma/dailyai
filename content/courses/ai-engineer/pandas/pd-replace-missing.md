Once you know where the gaps are, you can fill them in. Filling gaps with a sensible substitute is called **imputation**. The right choice depends on the column: a sensor reading, a category and a placeholder like -999 each need different treatment.

## Turn sentinel values into real gaps first

A **sentinel value** is a fake number that stands in for "no data", such as -999. If you leave it in, it ruins averages, so convert it to NaN with `replace`.

```python
import numpy as np
import pandas as pd

r = pd.DataFrame({
    "time": ["09:00", "09:05", "09:10", "09:15", "09:20", "09:25"],
    "temp": [20.0, np.nan, np.nan, 23.0, -999, 24.0],
    "site": ["north", None, "north", "south", None, "south"],
})
r["temp"] = r["temp"].replace(-999, np.nan)
print(r["temp"].tolist())
```

```text
[20.0, nan, nan, 23.0, nan, 24.0]
```

`replace(-999, np.nan)` swapped every -999 for NaN. Row 4 is now a proper gap, so there are three missing temperatures.

## fillna: fill with a value

`fillna` returns a new Series or DataFrame with the gaps filled. Pass a single value, a statistic like the mean, or a dictionary giving each column its own value.

```python
print(r["temp"].fillna(r["temp"].mean().round(1)).tolist())
print(r.fillna({"temp": 0, "site": "unknown"}))
```

```text
[20.0, 22.3, 22.3, 23.0, 22.3, 24.0]
    time  temp     site
0  09:00  20.0    north
1  09:05   0.0  unknown
2  09:10   0.0    north
3  09:15  23.0    south
4  09:20   0.0  unknown
5  09:25  24.0    south
```

Step by step: `mean()` ignores the NaN values and returns 22.33 (the average of 20, 23 and 24), which is then rounded to 22.3 and written into each gap. The dictionary version fills `temp` with 0 and `site` with "unknown". Zero is a poor choice for a temperature, which shows why the value must make sense for the column. Use the mean for roughly symmetric numbers, the median when there are outliers, and the mode (most common value) or a label like "unknown" for categories.

## Filling from neighbours

Readings over time are related to the ones next to them, so you can copy or blend neighbours:

| Method | Idea | Result for temp |
|---|---|---|
| `ffill()` | carry the last known value forward | 20, 20, 20, 23, 23, 24 |
| `bfill()` | pull the next known value backwards | 20, 23, 23, 23, 24, 24 |
| `interpolate()` | draw a straight line between known values | 20, 21, 22, 23, 23.5, 24 |

```python
print(r["temp"].interpolate().tolist())
```

```text
[20.0, 21.0, 22.0, 23.0, 23.5, 24.0]
```

The two gaps between 20 and 23 are filled with 21 and 22, evenly spaced. Interpolation suits smooth quantities such as temperature, but not categories.

## Common mistakes

- Expecting `fillna` to change the original. `r["temp"].fillna(0)` alone leaves `r` unchanged; assign it with `r["temp"] = r["temp"].fillna(0)`.
- Forgetting sentinel values. A mean calculated with -999 inside is wildly wrong.
- Using the deprecated `fillna(method="ffill")`. Call `ffill()` or `bfill()` directly.
- Filling with a convenient number such as 0 that distorts the statistics.

## Practice

Fill the missing `site` values with the most common site.

**Solution**

```python
most_common = r["site"].mode()[0]
r["site"] = r["site"].fillna(most_common)
print(r["site"].tolist())
```

```text
['north', 'north', 'north', 'south', 'north', 'south']
```

`mode()` returns the most frequent value (ties come back sorted, and `[0]` takes the first, "north"); `fillna` then fills both gaps with it.

## Key takeaways

- Convert sentinel values such as -999 to NaN with `replace` before doing anything else.
- `fillna` takes a value, a statistic, or a dictionary with one value per column, and returns a new object.
- `ffill`, `bfill` and `interpolate` fill gaps from neighbouring readings.
- Choose a fill that matches the meaning of the column.
