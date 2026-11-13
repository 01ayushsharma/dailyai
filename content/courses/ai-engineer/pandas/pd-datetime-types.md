When dates are read from a file they arrive as plain text, so pandas cannot sort them by time, subtract them or pull out the month. Converting text to a real date type is the first step in any time-based analysis.

## Dates stored as text versus real dates

Think of "2025-01-05" as a label on a box. Until you open the box (convert it), pandas only sees characters. Here are timestamps from some model training runs.

```python
import pandas as pd

runs = pd.DataFrame({
    "run": ["r1", "r2", "r3"],
    "started": ["2025-01-05 09:30", "2025-01-06 14:00", "2025-02-01 08:15"],
})
print(runs.dtypes)
runs["started"] = pd.to_datetime(runs["started"])
print(runs["started"].dtype)
```

```text
run        object
started    object
dtype: object
datetime64[ns]
```

`object` means text. `pd.to_datetime` parsed each string and the column became `datetime64[ns]`, pandas' date-and-time type, stored with nanosecond precision. A single value of that type is a **Timestamp**:

```python
t = pd.Timestamp("2025-03-02 10:30")
print(t, type(t).__name__)
```

```text
2025-03-02 10:30:00 Timestamp
```

## Telling pandas the format

Dates like "03/04/2025" are ambiguous: is it 3 April or 4 March? Guessing is dangerous, so state the layout with `format`. In a format string `%d` is day, `%m` month, `%Y` four-digit year, `%H:%M` hours and minutes.

```python
d = pd.Series(["03/04/2025", "25/12/2025"])
print(pd.to_datetime(d, format="%d/%m/%Y").tolist())
```

```text
[Timestamp('2025-04-03 00:00:00'), Timestamp('2025-12-25 00:00:00')]
```

Step by step: with `%d/%m/%Y` the first number is the day, so "03/04/2025" is 3 April. Without a format, pandas assumes month first and would read it as 4 March. Shortcut: `dayfirst=True` flips the assumption without a full format.

## Bad values and NaT

If one value cannot be read, `to_datetime` stops. Add `errors="coerce"` to turn unreadable values into **NaT** (Not a Time), pandas' missing marker for dates:

```python
bad = pd.Series(["2025-01-05", "not a date"])
print(pd.to_datetime(bad, errors="coerce"))
```

```text
0   2025-01-05
1          NaT
dtype: datetime64[ns]
```

## Building a run of dates

`pd.date_range("2025-01-01", periods=4, freq="D")` creates four consecutive days; `freq="ME"` gives month ends. This is handy for test data and schedules.

## Common mistakes

- Leaving dates as text. Sorting then compares characters, so "10/01/2025" sorts before "2/01/2025".
- Day and month confusion with slashes. Always pass `format` or `dayfirst=True` when the order matters.
- Calling `to_datetime` on bad text: `ValueError: time data "not a date" doesn't match format "%Y-%m-%d", at position 1`. Use `errors="coerce"` and then check for NaT.
- A wrong format: `format="%m/%d/%Y"` on "25/12/2025" raises the same kind of `ValueError`, since there is no month 25.
- Forgetting to assign: `pd.to_datetime(df["started"])` alone does not change the column.

## Practice

Convert `["2025-06-01", "2025-06-15"]` to dates and print the dtype.

**Solution**

```python
s = pd.to_datetime(pd.Series(["2025-06-01", "2025-06-15"]))
print(s.dtype)
```

```text
datetime64[ns]
```

ISO-style text (year-month-day) is parsed without a format, and the result has the date dtype.

## Key takeaways

- `pd.to_datetime` turns text into `datetime64[ns]`; single values are Timestamps.
- Pass `format=` (or `dayfirst=True`) for ambiguous dates such as 03/04/2025.
- `errors="coerce"` converts unreadable dates to NaT instead of failing.
- `pd.date_range` builds regular sequences of dates.
