## The challenge

A small shop records daily quantities of two drinks for two weeks (1 to 14 January 2024). 1 January is a Monday.

```python
import pandas as pd

daily = pd.DataFrame({
    "date": pd.date_range("2024-01-01", periods=14, freq="D"),
    "product": ["Tea", "Coffee"] * 7,
    "qty": [4, 7, 5, 6, 3, 9, 8, 2, 6, 5, 7, 4, 9, 3],
})
```

**Goal:** a table with one row per week and product, showing the total quantity sold.

## Hints

- A date is not a group by itself; you need to bucket days into weeks. `pd.Grouper(key="date", freq="W")` does exactly that.
- You can put a Grouper and a normal column name together in one groupby list.
- Finish with `reset_index()` so the week becomes a column.

## Solution

```python
weekly = (
    daily.groupby([pd.Grouper(key="date", freq="W"), "product"])["qty"]
    .sum()
    .reset_index()
)
print(weekly)
```

```text
        date product  qty
0 2024-01-07  Coffee   22
1 2024-01-07     Tea   20
2 2024-01-14  Coffee   14
3 2024-01-14     Tea   22
```

Step by step:

1. `pd.Grouper(key="date", freq="W")` sorts each day into a week. `"W"` means weeks ending on Sunday, so 1 to 7 January share the label 2024-01-07.
2. Adding `"product"` splits each week again, giving four piles.
3. `["qty"].sum()` adds up each pile. Week 1 Tea is 4 + 5 + 3 + 8 = 20 (days 1, 3, 5, 7).
4. `reset_index()` moves the week and product labels back into columns.

## Why this works

A **Grouper** is a rule for building groups from a column instead of using its raw values. Grouping by weeks works only because `date` is a real datetime column, which is why a text date would not work. The alternative is `daily["date"].dt.isocalendar().week`, which gives week numbers 1 and 2 instead of end dates.

## Key takeaways

- `pd.Grouper(key=..., freq="W")` turns a datetime column into weekly groups.
- Mix a Grouper with ordinary columns to split by time and category together.
- Weekly labels show the week-ending Sunday by default.
