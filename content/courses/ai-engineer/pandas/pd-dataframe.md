A **DataFrame** is a table: rows and columns, just like a spreadsheet. Each column is a Series, and all the columns share the same row labels. It is the object you will use most in pandas.

## A table with labelled rows and columns

Here is a small employee table that we will reuse throughout this module. We build it from a dict: each key is a column name and each value is that column's list of data:

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support",
                   "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol",
             "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
print(employees)
```

```text
    name   department  salary     city  age
0   Asha  Engineering   72000   London   29
1    Ben        Sales   48000    Leeds   34
2  Chloe  Engineering   85000   London   41
3    Dev      Support   39000  Bristol   26
4  Elena        Sales   52000    Leeds   38
5  Farid  Engineering   91000   London   45
6  Grace      Support   41000  Bristol   31
7   Hugo    Marketing   56000    Leeds   36
```

The parts of the table: each line is a **row** (one employee), each column is a Series such as `salary`, and the numbers `0` to `7` on the left are the **index** (the row labels). We gave no `index=`, so pandas numbered the rows from 0.

## Peeking at big tables

Real tables have thousands of rows, so you rarely print everything. `df.head(n)` shows the first `n` rows and `df.tail(n)` the last `n`.

`info()` prints a technical summary: the number of rows, each column's dtype and how many values are not missing.

```python
employees[["name", "salary"]].info()
```

```text
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 8 entries, 0 to 7
Data columns (total 2 columns):
 #   Column  Non-Null Count  Dtype 
---  ------  --------------  ----- 
 0   name    8 non-null      object
 1   salary  8 non-null      int64 
dtypes: int64(1), object(1)
memory usage: 260.0+ bytes
```

The memory figure can differ on your machine. Text columns appear as `object`.

## Columns: reading and adding

Square brackets with a column name return that column as a Series, and `df[["a", "b"]]` (a list inside the brackets) returns several columns as a smaller DataFrame. A new name on the left creates a new column:

```python
employees["salary_k"] = employees["salary"] / 1000
print(employees[["name", "salary_k"]].head(2))
```

```text
   name  salary_k
0  Asha      72.0
1   Ben      48.0
```

## Common mistakes

A misspelt column name raises `KeyError: 'Salary'`, because pandas names are case sensitive. Print `employees.columns` to see the exact names.

## Practice

Add a column `monthly` holding each salary divided by 12, and print the first value.

**Solution**

```python
employees["monthly"] = employees["salary"] / 12
print(employees["monthly"].iloc[0])
```

The first value is `6000.0`; dividing the whole column is vectorised.

## Key takeaways

- A DataFrame is a table: a collection of Series that share one index.
- `head()`, `tail()` and `info()` are the quickest ways to inspect a new table.
- `df["col"]` gives a Series; `df[["a", "b"]]` gives a DataFrame.
- Assigning to a new column name adds a column.
