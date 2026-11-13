## The brief

You have joined a small company as its first data person. HR sends you the employee roster as a CSV and asks for a quick audit before anyone builds reports on it: how big is the file, are the columns the types you expect, which departments exist, and what does a typical salary look like? Below is the roster as CSV text; `StringIO` stands in for the file, so swap in a real path when you have one.

```python
import pandas as pd
from io import StringIO

raw = """name,department,salary,city,age
Asha,Engineering,72000,London,29
Ben,Sales,48000,Leeds,34
Chloe,Engineering,85000,London,41
Dev,Support,39000,Bristol,26
Elena,Sales,52000,Leeds,38
Farid,Engineering,91000,London,45
Grace,Support,41000,Bristol,31
Hugo,Marketing,56000,Leeds,36
"""
```

## What your program must do

1. Load the CSV text into a DataFrame called `roster`.
2. Print the number of rows and columns.
3. Print the dtype of every column.
4. Print the distinct departments and how many people are in each.
5. Print the mean and median salary, formatted with thousands separators and no decimals.
6. Print the most common city (or cities, if tied).

## Hints

- `read_csv(StringIO(raw))` loads the data; `shape` is a tuple you can unpack into two variables.
- `df.dtypes` is a Series, and `.to_string()` prints it without the trailing `dtype:` line.
- `unique()` lists departments and `value_counts()` counts them.
- In an f-string, `{value:,.0f}` adds commas and drops decimals; `mode()` returns a Series, so use `.tolist()`.

## Expected output

```text
Roster audit
Rows: 8, columns: 5
name          object
department    object
salary         int64
city          object
age            int64
Departments: ['Engineering', 'Sales', 'Support', 'Marketing']
department
Engineering    3
Sales          2
Support        2
Marketing      1
Mean salary: 60,500
Median salary: 54,000
Most common city: ['Leeds', 'London']
```

## Solution

```python
roster = pd.read_csv(StringIO(raw))

rows, cols = roster.shape
print("Roster audit")
print(f"Rows: {rows}, columns: {cols}")
print(roster.dtypes.to_string())

print("Departments:", roster["department"].unique().tolist())
print(roster["department"].value_counts().to_string())

salary = roster["salary"]
print(f"Mean salary: {salary.mean():,.0f}")
print(f"Median salary: {salary.median():,.0f}")
print("Most common city:", roster["city"].mode().tolist())
```

Walkthrough:

1. `read_csv` parsed the header and eight data rows, and guessed `int64` for the numeric columns and `object` for text.
2. `shape` returned `(8, 5)`, which we unpacked into `rows` and `cols`.
3. `dtypes` confirmed that `salary` and `age` are numeric, so averaging them is safe.
4. `unique()` gave four departments in order of first appearance, and `value_counts()` showed Engineering is the largest team with three people.
5. The mean (60,500) sits above the median (54,000), a hint that a few high earners pull the average up.
6. `mode()` found a tie between Leeds and London, so we print both.

## Stretch goals

- Print the share of staff in each department as a percentage using `normalize=True`.
- Use `describe()` on `salary` and `age` together with `roster[["salary", "age"]].describe()`.
- Write the roster back out with `to_csv("roster_audit.csv", index=False)` and read it again to check the shape matches.
