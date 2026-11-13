The `dt` accessor holds more than year and month. It can also reformat dates as text, chop off the time of day, and round timestamps to the nearest hour. This lesson gives you the overview so you know what to reach for.

## A map of the dt accessor

Remember that an **accessor** is a toolbox on a Series; `.dt` is the one for dates. Here are the most useful tools.

| Tool | Kind | Returns |
|---|---|---|
| `dt.year`, `dt.month`, `dt.day` | attribute | integers |
| `dt.hour`, `dt.minute`, `dt.second` | attribute | integers |
| `dt.dayofweek`, `dt.quarter` | attribute | integers |
| `dt.day_name()`, `dt.month_name()` | method | text names |
| `dt.strftime(fmt)` | method | text in your layout |
| `dt.normalize()` | method | same day at 00:00:00 |
| `dt.floor(freq)`, `dt.round(freq)` | method | timestamps snapped to a unit |
| `dt.date` | attribute | plain Python dates |

## Formatting with strftime

`strftime` (string from time) turns dates into text using the same codes as `format` in `to_datetime`. Use it to build labels for reports. Here are three model-run timestamps:

```python
import pandas as pd

logs = pd.DataFrame({
    "model": ["a", "b", "c"],
    "ts": pd.to_datetime(["2025-03-09 14:47:35", "2025-03-09 23:59:10", "2025-03-10 00:12:45"]),
})
print(logs["ts"].dt.strftime("%d %b %Y, %H:%M").tolist())
```

```text
['09 Mar 2025, 14:47', '09 Mar 2025, 23:59', '10 Mar 2025, 00:12']
```

`%d` is the day, `%b` the short month name, `%Y` the year, `%H:%M` hours and minutes. The result is plain text, not dates any more, so use it for display. Keep the real date column for any calculation.

## Normalise, floor and round

- `normalize()` sets the time to midnight, so all runs on the same day become equal. This makes it easy to count runs per day.
- `floor("h")` rounds down to the start of the hour; `round("h")` goes to the nearest hour.

```python
view = pd.DataFrame({
    "ts": logs["ts"],
    "floor_h": logs["ts"].dt.floor("h"),
    "round_h": logs["ts"].dt.round("h"),
})
print(view)
print(logs["ts"].dt.normalize().value_counts().sort_index())
```

```text
                   ts             floor_h             round_h
0 2025-03-09 14:47:35 2025-03-09 14:00:00 2025-03-09 15:00:00
1 2025-03-09 23:59:10 2025-03-09 23:00:00 2025-03-10 00:00:00
2 2025-03-10 00:12:45 2025-03-10 00:00:00 2025-03-10 00:00:00
ts
2025-03-09    2
2025-03-10    1
Name: count, dtype: int64
```

Step by step: 14:47:35 floors to 14:00 but rounds up to 15:00 because it is past the half hour. 23:59:10 rounds up to midnight of the next day. `normalize()` then drops the time of every value, so two runs fall on 9 March and one on 10 March.

## What if you change it?

Use `floor("D")` and you get the same result as `normalize()` for whole days. Use `"15min"` as the unit to snap to quarter hours.

## Common mistakes

- Using the output of `strftime` for maths. It is text (`object`), so subtracting two of them fails.
- Wrong format codes: `%m` is month number, but `%M` is minutes. `"%Y-%M"` gives a minute, not a month.
- Rounding and expecting the day to stay the same. `round("h")` can move 23:59 into the next day.
- Calling `.dt` on a text column, which raises `AttributeError: Can only use .dt accessor with datetimelike values`.

## Practice

Create a text column `month` such as `"2025-03"` from the timestamps.

**Solution**

```python
logs["month"] = logs["ts"].dt.strftime("%Y-%m")
print(logs["month"].tolist())
```

```text
['2025-03', '2025-03', '2025-03']
```

`%Y-%m` writes the four-digit year, a hyphen and the two-digit month number.

## Key takeaways

- `.dt` offers attributes (`year`, `hour`), methods (`day_name()`) and formatting (`strftime`).
- `strftime` makes display text; keep real dates for calculations.
- `normalize()` removes the time; `floor` and `round` snap to a unit such as hours.
- Format codes are case-sensitive: `%m` month, `%M` minute.
