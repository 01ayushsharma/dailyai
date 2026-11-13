Most real data arrives as a CSV file: comma-separated values, one row per line. `pd.read_csv()` turns that file into a DataFrame in one call.

## Reading a file from a path

Normally you pass the file's path. First we create a small file so you can follow along:

```python
import pandas as pd
from pathlib import Path

raw = """name,department,salary,hired
Asha,Engineering,72000,2021-03-01
Ben,Sales,48000,2019-07-15
Chloe,Engineering,85000,2018-01-20
Dev,Support,39000,2022-09-05
"""
Path("employees.csv").write_text(raw)

df = pd.read_csv("employees.csv")
print(df)
```

```text
    name   department  salary       hired
0   Asha  Engineering   72000  2021-03-01
1    Ben        Sales   48000  2019-07-15
2  Chloe  Engineering   85000  2018-01-20
3    Dev      Support   39000  2022-09-05
```

What pandas did: it read the first line as column names (the **header**), split each line at commas and guessed a dtype per column.

## A stand-in for a file: StringIO

`io.StringIO` wraps text so it behaves like an open file. Lessons use it so every example runs without extra files; `read_csv` treats it exactly like a path:

```python
from io import StringIO

df = pd.read_csv(StringIO(raw))
print(df.shape)
```

```text
(4, 4)
```

## Options you will use often

| Option | What it does |
| --- | --- |
| `sep=";"` | the separator, when it is not a comma |
| `header=None, names=[...]` | the file has no header row, so supply names |
| `index_col="name"` | use a column as the row labels |
| `usecols=["name", "salary"]` | load only these columns |
| `nrows=3` | read only the first 3 rows |
| `dtype={"salary": "float64"}` | force a type for a column |
| `parse_dates=["hired"]` | read a column as dates (dates get their own lesson later) |

```python
small = pd.read_csv(StringIO(raw), usecols=["name", "salary"], index_col="name", nrows=2)
print(small)
```

```text
       salary
name         
Asha    72000
Ben     48000
```

Here `usecols` kept two columns, `index_col` moved `name` into the index, and `nrows` stopped after two rows.

## Writing a CSV

`to_csv` is the reverse. Pass `index=False` unless you want the row numbers saved as an extra column:

```python
df.to_csv("employees_copy.csv", index=False)
```

## Common mistakes

A wrong separator gives one long column instead of several:

```python
semi = "name;salary\nAsha;72000\nBen;48000\n"
print(pd.read_csv(StringIO(semi)).columns.tolist())
print(pd.read_csv(StringIO(semi), sep=";").columns.tolist())
```

```text
['name;salary']
['name', 'salary']
```

A mistyped path raises `FileNotFoundError: [Errno 2] No such file or directory: 'emploees.csv'`, so check the file name and your current folder.

## Practice

Read only the `department` and `salary` columns from `raw`, keeping the first 2 rows.

**Solution**

```python
print(pd.read_csv(StringIO(raw), usecols=["department", "salary"], nrows=2).shape)
```

```text
(2, 2)
```

`usecols` picks the columns and `nrows` limits the rows.

## Key takeaways

- `pd.read_csv(path)` returns a DataFrame; `StringIO` lets you test with text instead of a file.
- `sep`, `header`, `index_col`, `usecols`, `nrows` and `dtype` control what is loaded.
- A single odd-looking column name usually means the wrong `sep`.
- Save with `to_csv(path, index=False)`.
