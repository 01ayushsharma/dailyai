Prerequisites: the cleaning lessons earlier in this module.

## Why this matters

Dates drive most business questions. How many orders came on Saturdays? How long did delivery take? What were the weekly totals? Dates stored as plain text cannot answer any of them: "10/03/2025" sorts before "2/03/2025" as text, and you cannot subtract two strings. Pandas has a proper date type, and once a column has it, a whole toolkit opens up.

## The idea

`pd.to_datetime(s)` converts a column of text into **datetime** values (type `datetime64[ns]`), which are dates with an optional time of day. When the format is not the ISO style `2025-03-01`, tell Pandas the layout with `format=`, using codes such as `%d` (day), `%m` (month), `%Y` (four-digit year) and `%H:%M` (hour and minute). This avoids guessing day first or month first. `errors="coerce"` turns entries that are not dates into `NaT` ("not a time", the date version of NaN).

The **`.dt` accessor** reads parts out of a datetime column, much like `.str` does for text:

- `s.dt.year`, `s.dt.month`, `s.dt.day`, `s.dt.hour`
- `s.dt.day_name()` gives "Monday" and so on, and `s.dt.dayofweek` gives 0 for Monday to 6 for Sunday
- `s.dt.date` gives the date without the time

Subtracting two datetime columns gives a **timedelta**, a length of time. Use `.dt.days` or `.dt.total_seconds()` to get numbers.

**Resampling** groups time-stamped rows into regular periods. With the dates as the index, `df.resample("D").sum()` gives daily totals and `resample("W")` gives weekly totals (weeks end on Sunday). Pandas 2.2 renamed the monthly code from `"M"` to `"ME"` (month end), so use `"ME"` on this version.

## Example

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "placed": ["01/03/2025 09:15", "01/03/2025 17:40", "03/03/2025 12:05", "not sure"],
        "delivered": ["01/03/2025 10:00", "01/03/2025 18:30", "04/03/2025 12:35", "05/03/2025 09:00"],
        "amount": [120, 80, 200, 50],
    }
)

layout = "%d/%m/%Y %H:%M"
orders["placed"] = pd.to_datetime(orders["placed"], format=layout, errors="coerce")
orders["delivered"] = pd.to_datetime(orders["delivered"], format=layout)

print(orders.dtypes)
print(orders)
```

```text
placed       datetime64[ns]
delivered    datetime64[ns]
amount                int64
dtype: object
               placed           delivered  amount
0 2025-03-01 09:15:00 2025-03-01 10:00:00     120
1 2025-03-01 17:40:00 2025-03-01 18:30:00      80
2 2025-03-03 12:05:00 2025-03-04 12:35:00     200
3                 NaT 2025-03-05 09:00:00      50
```

The two real timestamps in `placed` were read with the day first. The entry "not sure" became `NaT`. Now the `.dt` parts and time differences:

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "placed": pd.to_datetime(["2025-03-01 09:15", "2025-03-01 17:40", "2025-03-03 12:05"]),
        "delivered": pd.to_datetime(["2025-03-01 10:00", "2025-03-01 18:30", "2025-03-04 12:35"]),
    }
)

orders["weekday"] = orders["placed"].dt.day_name()
orders["hour"] = orders["placed"].dt.hour
orders["wait"] = orders["delivered"] - orders["placed"]
orders["wait_minutes"] = orders["wait"].dt.total_seconds() / 60

print(orders[["weekday", "hour", "wait", "wait_minutes"]])
print(orders["wait"].dt.days.tolist())
```

```text
    weekday  hour            wait  wait_minutes
0  Saturday     9 0 days 00:45:00          45.0
1  Saturday    17 0 days 00:50:00          50.0
2    Monday    12 1 days 00:30:00        1470.0
[0, 0, 1]
```

1 March 2025 was a Saturday, and 3 March a Monday. The wait is a timedelta, shown as days, hours and minutes, and `total_seconds() / 60` turns it into a plain number of minutes.

### Resampling

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "when": pd.to_datetime(
            ["2025-03-03", "2025-03-03", "2025-03-05", "2025-03-10", "2025-03-11"]
        ),
        "amount": [120, 80, 200, 50, 90],
    }
).set_index("when")

print(sales.resample("D").sum())
print(sales.resample("W").sum())
```

```text
            amount
when              
2025-03-03     200
2025-03-04       0
2025-03-05     200
2025-03-06       0
2025-03-07       0
2025-03-08       0
2025-03-09       0
2025-03-10      50
2025-03-11      90
            amount
when              
2025-03-09     400
2025-03-16     140
```

The daily result includes days with no orders (as zeros), which a plain group-by would leave out. The weekly result sums each week up to its Sunday (9 and 16 March).

## Common mistakes

- **Dates as `object`.** Reading a CSV without `parse_dates` leaves them as text. Convert with `pd.to_datetime`.
- **Day and month swapped.** `01/03/2025` is ambiguous. State the layout with `format="%d/%m/%Y"` rather than relying on a guess.
- **`AttributeError: Can only use .dt accessor with datetimelike values`.** The column is still text. Convert it first.
- **A `ValueError` on one bad entry.** Use `errors="coerce"` to get `NaT` for that entry, then look at those rows.
- **`FutureWarning` about `'M'`.** Monthly resampling uses `"ME"` in Pandas 2.2. Older tutorials write `"M"`.
- **`resample` on a column.** It needs the dates in the index, so call `set_index` first (or use `resample("D", on="when")`).

## Try it

Convert `pd.Series(["2025-03-01", "2025-03-08"])` to dates, subtract the first from the second, and print the number of days.

Expected result: `7`.

## Recap

- `pd.to_datetime` turns text into datetimes, with `format=` for the layout and `errors="coerce"` for bad entries.
- The `.dt` accessor reads year, month, hour, weekday name and more from a datetime column.
- Subtracting datetimes gives a timedelta, which `.dt.days` or `total_seconds()` turns into numbers.
- `resample("D")`, `"W"` or `"ME"` groups time-indexed rows into regular periods and includes empty ones.
