A full date holds several facts: the year, the month, the day, the weekday. Analysts constantly need just one of them, for example "how many sign-ups per month?" or "do we get more traffic on Fridays?". Pandas can pull each part out of a whole column in one go.

## The dt accessor

An **accessor** is a toolbox attached to a Series. You met `.str` for text; `.dt` is the equivalent for dates. It only works on columns whose dtype is a real date (see the previous lesson). Let us extract parts from subscription sign-up dates.

```python
import pandas as pd

subs = pd.DataFrame({
    "customer": ["Ada", "Alan", "Grace", "Linus"],
    "signup": pd.to_datetime(["2024-12-31", "2025-01-15", "2025-02-14", "2025-07-04"]),
})
subs["year"] = subs["signup"].dt.year
subs["month"] = subs["signup"].dt.month
subs["day"] = subs["signup"].dt.day
print(subs)
```

```text
  customer     signup  year  month  day
0      Ada 2024-12-31  2024     12   31
1     Alan 2025-01-15  2025      1   15
2    Grace 2025-02-14  2025      2   14
3    Linus 2025-07-04  2025      7    4
```

Step by step: `subs["signup"]` is the date column, `.dt` opens the date toolbox, and `.year` returns an integer Series with the year of each row. We assigned each result to a new column. Notice these are attributes, not methods, so there are no brackets.

## Weekday, name and quarter

`dayofweek` counts Monday as 0 up to Sunday as 6. `day_name()` and `month_name()` give readable text, and `quarter` returns 1 to 4. The first two are methods, so they need brackets.

```python
subs["weekday"] = subs["signup"].dt.dayofweek
subs["day_name"] = subs["signup"].dt.day_name()
subs["quarter"] = subs["signup"].dt.quarter
print(subs[["customer", "weekday", "day_name", "quarter"]])
```

```text
  customer  weekday   day_name  quarter
0      Ada        1    Tuesday        4
1     Alan        2  Wednesday        1
2    Grace        4     Friday        1
3    Linus        4     Friday        3
```

Ada signed up on 31 December 2024, a Tuesday in the fourth quarter. Because the results are normal columns, you can filter with them, as in `subs[subs["signup"].dt.dayofweek == 4]`, which keeps the Friday sign-ups (Grace and Linus). Likewise `dt.is_month_end` is True for Ada only.

## What if you change it?

Swap `dt.month` for `dt.month_name()` to get "December" instead of 12. Use `dt.month` when you need to sort or calculate, and the name when you need to display it.

## Common mistakes

- Using `.dt` on text: `pd.Series(["2025-01-05"]).dt.year` raises `AttributeError: Can only use .dt accessor with datetimelike values`. Convert with `pd.to_datetime` first.
- Adding brackets to attributes (`.dt.year()` fails) or leaving them off methods (`.dt.day_name` returns a method object, not names).
- Assuming Sunday is 0. In pandas Monday is 0.
- Expecting `dt.month` to include the year. December 2024 and December 2025 both give 12, so group by year too when data spans years.

## Practice

Print the month names of the sign-up dates.

**Solution**

```python
print(subs["signup"].dt.month_name().tolist())
```

```text
['December', 'January', 'February', 'July']
```

`month_name()` is a method on the `.dt` accessor that converts each date to its month's English name.

## Key takeaways

- `.dt` works only on real date columns; convert text first.
- `year`, `month`, `day`, `dayofweek` and `quarter` are attributes; `day_name()` and `month_name()` are methods.
- Monday is 0 for `dayofweek`.
- Extracted parts are ordinary Series, ready for filtering and counting.
