"How many days until the trial ends?" and "which jobs ran for more than a month?" are questions about the distance between two dates. Pandas measures that distance with a special type called a timedelta, and lets you move dates forwards or backwards by adding one.

## Subtracting dates gives a timedelta

A **Timedelta** is a length of time, such as 30 days or 2 days 3 hours, stored in the `timedelta64[ns]` type. Subtract one date column from another and pandas returns a column of them.

```python
import pandas as pd

t = pd.DataFrame({
    "user": ["Ada", "Alan", "Grace"],
    "start": pd.to_datetime(["2025-01-01", "2025-01-10", "2025-02-01"]),
    "end": pd.to_datetime(["2025-01-31", "2025-03-11", "2025-02-15"]),
})
t["gap"] = t["end"] - t["start"]
t["days"] = t["gap"].dt.days
print(t)
```

```text
    user      start        end     gap  days
0    Ada 2025-01-01 2025-01-31 30 days    30
1   Alan 2025-01-10 2025-03-11 60 days    60
2  Grace 2025-02-01 2025-02-15 14 days    14
```

Step by step: `t["end"] - t["start"]` subtracts row by row, so Ada's 31 January minus 1 January gives 30 days. The `gap` column has a timedelta dtype. `.dt.days` is the whole-day part as an integer, ready for maths or filtering. For finer units use `.dt.total_seconds()`.

## Creating and adding timedeltas

Build a fixed length of time with `pd.Timedelta(days=2, hours=3)`, and add it to a date column to shift every row.

```python
print(t["start"] + pd.Timedelta(days=30))
```

```text
0   2025-01-31
1   2025-02-09
2   2025-03-03
Name: start, dtype: datetime64[ns]
```

Each start date moved forward 30 days exactly. Subtracting a timedelta moves backwards, and subtracting a single Timestamp from a column, for example `t["end"] - pd.Timestamp("2025-02-01")`, gives the days relative to that date (negative if earlier).

## Timedelta versus DateOffset

A Timedelta is an exact length: 30 days is always 30 days. A **DateOffset** moves by calendar units, where months have different lengths.

| Need | Use | From 31 Jan 2025 |
|---|---|---|
| Exactly 30 days later | `pd.Timedelta(days=30)` | 2 Mar 2025 |
| Same day next month | `pd.DateOffset(months=1)` | 28 Feb 2025 |

`pd.Timestamp("2025-01-31") + pd.DateOffset(months=1)` gives `2025-02-28`, because February has no 31st and pandas clamps to the month end.

## Comparing timedeltas

Timedeltas compare with other timedeltas, so `t["gap"] > pd.Timedelta(days=30)` is True only for Alan. Comparing `t["days"] > 30` gives the same answer using the integer column.

## Common mistakes

- Adding a plain number: `t["start"] + 7` raises `TypeError: Addition/subtraction of integers and integer-arrays with DatetimeArray is no longer supported`. Say what the 7 means: `pd.Timedelta(days=7)`.
- Subtracting text columns. Both columns must be real dates, or you get a `TypeError`.
- Using `Timedelta(months=1)`. Timedelta has no months because they vary in length; use `DateOffset`.
- Reading the `gap` column as a number. It prints as "30 days" but is a timedelta, so use `.dt.days` when you need an integer.

## Practice

Which users have a gap of more than 20 days?

**Solution**

```python
print(t.loc[t["days"] > 20, "user"].tolist())
```

```text
['Ada', 'Alan']
```

The boolean mask on the integer `days` column picks rows 0 and 1, and `loc` returns their `user` values.

## Key takeaways

- Date minus date gives a timedelta; `.dt.days` turns it into an integer.
- Add or subtract `pd.Timedelta(...)` to shift dates by an exact length.
- Use `pd.DateOffset(months=...)` for calendar steps.
- Never add a bare integer to a date.
