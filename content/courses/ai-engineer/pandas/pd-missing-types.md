Real data has holes: a sensor that skipped a reading, a form field left blank, a date nobody recorded. Pandas marks these holes with special values so that calculations can skip them instead of crashing. This lesson shows what those markers are and why they behave oddly.

## The missing value markers

A **missing value** means "no data here". Pandas has several markers, chosen by the column's type:

| Marker | Used in | Notes |
|---|---|---|
| `NaN` (Not a Number) | float columns | the standard marker, from NumPy |
| `None` | object (text) columns | Python's own "nothing" |
| `NaT` (Not a Time) | datetime columns | NaN's equivalent for dates |
| `pd.NA` | nullable dtypes such as `Int64` | newer marker that works for any type |

You rarely need to pick one. Pandas converts what you give it, and the checks you will learn work on all of them.

## Why NaN is a float

`NaN` is a special floating-point number, so a column that contains NaN must be a float column. Watch what happens to whole numbers:

```python
import numpy as np
import pandas as pd

s = pd.Series([1.5, None, 3.0])
print(s)
print(pd.Series([1, 2, 3]).dtype, pd.Series([1, 2, np.nan]).dtype)
```

```text
0    1.5
1    NaN
2    3.0
dtype: float64
int64 float64
```

Step by step: the `None` in the list was turned into `NaN` so the column could stay numeric. In the second line, adding one NaN made the integers `1, 2` become floats, because `int64` has no way to hold NaN. If you need integers with holes, use the nullable type: `pd.Series([1, None, 3], dtype="Int64")` shows `<NA>` in the gap and keeps whole numbers.

## NaN is not equal to anything

NaN is defined as not equal to itself, so ordinary comparisons cannot find it:

```python
print(np.nan == np.nan)
print((s == np.nan).tolist())
print((s == None).tolist())
print(s.isna().tolist())
```

```text
False
[False, False, False]
[False, False, False]
[False, True, False]
```

Both `s == np.nan` and `s == None` report nothing missing, even though row 1 clearly is. Only `isna()` finds the gap. Calculations skip missing values by default: `s.sum()` is 4.5 and `s.mean()` is 2.25, using just the two real numbers.

## What counts as missing?

Only the markers above. A zero, an empty string `""` or the word "N/A" is a real value as far as pandas is concerned, which is why `pd.isna(0)` and `pd.isna("")` are both False. Placeholders like these must be converted to real missing values, which a later lesson covers.

## Common mistakes

- Testing with `== np.nan` or `== None`. It never matches; use `isna()` or `notna()`.
- Being surprised that integer columns turn into floats (1 becomes 1.0) once a NaN appears.
- Treating `""`, `0` or `-999` as missing automatically. Pandas does not.
- Mixing up the markers when printing: text columns may show `None` or `NaN`, dates show `NaT`, nullable columns show `<NA>`. They all mean the same thing.

## Practice

Which of `0`, `""`, `None` and `np.nan` does `pd.isna` report as missing?

**Solution**

```python
print([pd.isna(v) for v in [0, "", None, np.nan]])
```

```text
[False, False, True, True]
```

Only `None` and `np.nan` are missing markers; zero and the empty string are ordinary values.

## Key takeaways

- NaN (floats), None (text), NaT (dates) and `pd.NA` (nullable types) all mean "missing".
- Columns with NaN are floats, unless you choose a nullable dtype such as `Int64`.
- Never test for missing values with `==`; use `isna()` and `notna()`.
- Sums and means skip missing values by default.
