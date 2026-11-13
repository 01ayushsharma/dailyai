## The challenge

Using the employee table, remove everyone who earns below the average salary. Keep the rest, and print their name and salary.

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
```

Goal: do not type the average yourself; let pandas calculate it, so the code still works when the data changes.

## Hints

- You need one number first: the mean of the `salary` column.
- "Filter out below average" is the same as "keep at or above average".
- Compare the column with that number to make a mask, then select the columns you want with `loc`.

## Solution

```python
average = employees["salary"].mean()
mask = employees["salary"] >= average
print(average)
print(employees.loc[mask, ["name", "salary"]])
```

```text
60500.0
    name  salary
0   Asha   72000
2  Chloe   85000
5  Farid   91000
```

Step by step:

1. `mean()` returned 60500.0, a single number we stored in `average`.
2. Comparing the column with that number produced a True/False flag per row: salaries 72,000, 85,000 and 91,000 are `True`; the other five are `False`.
3. `loc[mask, [...]]` kept the rows flagged `True` and only the two columns we named.
4. To do it in one line: `employees.loc[employees["salary"] >= employees["salary"].mean(), ["name", "salary"]]`.

## Why this works

A column compared with a single number is compared row by row, and the number is reused for every row (this is called broadcasting). Because the threshold is calculated rather than typed, adding new employees changes the average and the result automatically. Use `>=` or `>` deliberately: it decides whether someone exactly on the average is kept.

## Key takeaways

- Compute the threshold with `mean()`, then compare the column against it.
- "Below average removed" means keep `>= average`.
- `loc[mask, [columns]]` filters rows and picks columns in one step.
