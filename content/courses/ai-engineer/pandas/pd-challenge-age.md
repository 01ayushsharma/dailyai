## The challenge

HR wants each employee's age and how long they have worked at the company. To keep the output reproducible, treat "today" as a fixed date.

```python
import pandas as pd

TODAY = pd.Timestamp("2025-01-15")
emp = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger"],
    "birth": pd.to_datetime(["1990-03-12", "1985-01-15", "1992-11-30", "1988-07-04", "1979-01-16"]),
    "hired": pd.to_datetime(["2018-06-01", "2015-01-15", "2022-09-12", "2020-02-29", "2010-05-20"]),
})
```

Goal: add `age` (whole years) and `tenure_years` (years since hire, one decimal place), then print `name`, `age` and `tenure_years`.

## Hints

- Subtract a date column from `TODAY` to get timedeltas, then use `.dt.days`.
- A year is about 365.25 days, which allows for leap years.
- Floor-divide (`//`) the days for whole years of age; divide (`/`) and `round(1)` for tenure.

## Solution

```python
emp["age"] = ((TODAY - emp["birth"]).dt.days // 365.25).astype(int)
emp["tenure_years"] = ((TODAY - emp["hired"]).dt.days / 365.25).round(1)
print(emp[["name", "age", "tenure_years"]])
```

```text
     name  age  tenure_years
0     Ada   34           6.6
1    Alan   40          10.0
2   Grace   32           2.3
3   Linus   36           4.9
4  Edsger   45          14.7
```

Step by step:

1. `TODAY - emp["birth"]` subtracts each birth date from the fixed date, giving a column of timedeltas.
2. `.dt.days` converts each timedelta to an integer count of days, for example 14610 for Alan.
3. `// 365.25` divides and rounds down, so 14610 days gives exactly 40 and a person who has not yet had their birthday stays one year younger. `astype(int)` removes the `.0`.
4. For tenure, the same days are divided without flooring and `round(1)` keeps one decimal.
5. Assigning to new columns adds them to `emp`.

## Why this works

Dates behave like numbers once you subtract them: the result is a length of time you can convert to days and then to years. Edsger, born on 16 January, has not had his 46th birthday yet on 15 January, so his age is 45. Alan's birthday is today, so he is 40.

The 365.25 divisor is an approximation. It is accurate for most rows but can be off by one around birthdays in unusual cases, so use it for reports, not for legal age checks.

## Key takeaways

- A date minus a date gives a timedelta; `.dt.days` makes it a number.
- Divide days by 365.25 for approximate years; use `//` for whole years.
- Use a fixed `TODAY` constant so results never change between runs.
