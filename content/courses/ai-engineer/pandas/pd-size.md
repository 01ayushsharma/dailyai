Before you analyse a table you want to know how big it is: how many rows, how many columns, how many cells. Pandas answers with a few attributes you can read instantly, even when the table has millions of rows.

## Rows, columns and cells

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
print(employees.shape)
print(employees.size)
print(len(employees))
print(employees.ndim)
```

```text
(8, 5)
40
8
2
```

What each one means:

| Expression | Result | Meaning |
| --- | --- | --- |
| `df.shape` | `(8, 5)` | a tuple: (rows, columns) |
| `df.size` | `40` | total cells, rows times columns |
| `len(df)` | `8` | number of rows only |
| `df.ndim` | `2` | number of dimensions (a table has 2) |

An **axis** is a direction in the table: axis 0 runs down the rows and axis 1 runs across the columns. That is why `shape[0]` is the row count and `shape[1]` the column count.

```python
rows, cols = employees.shape
print(f"{rows} rows, {cols} columns")
print(employees["salary"].shape, employees["salary"].ndim)
```

```text
8 rows, 5 columns
(8,) 1
```

A single column is a Series, which is one-dimensional, so its shape has just one number. The trailing comma in `(8,)` is how Python writes a tuple with one item.

## Column names and memory

`.columns` lists the column labels, and `.index` describes the row labels:

```python
print(employees.columns)
print(employees.index)
```

```text
Index(['name', 'department', 'salary', 'city', 'age'], dtype='object')
RangeIndex(start=0, stop=8, step=1)
```

For large data, `memory_usage()` reports the bytes used by each column (numbers take 8 bytes each), and `memory_usage(deep=True)` also counts the text itself. Exact figures vary with your pandas version, so treat them as a guide. This matters when a file is too big for your machine's memory.

## Common mistakes

`shape` is an attribute, not a method, so there are no brackets:

```python
# error
employees.shape()
```

```text
TypeError: 'tuple' object is not callable
```

Another trap: `len(df)` counts rows, not columns. For columns use `len(df.columns)` or `df.shape[1]`.

## Practice

Print how many cells a table with 12 rows and 4 columns would have, using a tiny DataFrame you create.

**Solution**

```python
t = pd.DataFrame({"a": range(12), "b": 0, "c": 1, "d": 2})
print(t.shape, t.size)
```

```text
(12, 4) 48
```

Twelve rows times four columns gives 48 cells; single values such as `0` are repeated to fill the column.

## Key takeaways

- `df.shape` gives `(rows, columns)`; `len(df)` gives just the rows.
- `df.size` is rows times columns; `df.ndim` is 2 for a DataFrame and 1 for a Series.
- `shape` and `size` are attributes, so no brackets.
- `memory_usage()` hints at how heavy a table is.
