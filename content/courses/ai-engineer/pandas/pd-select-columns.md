Real tables are often wide, with dozens of columns, and you usually need only a few. Selecting columns is how you trim a table to the part you care about. The one rule that trips people up is the difference between asking for one column and asking for a list of columns.

## One column or a list of columns

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
one = employees["salary"]
several = employees[["name", "salary"]]
print(type(one).__name__, type(several).__name__)
print(several.head(3))
```

```text
Series DataFrame
    name  salary
0   Asha   72000
1    Ben   48000
2  Chloe   85000
```

A single name gives a Series (one column). A **list** of names, written with a second pair of brackets, gives a DataFrame. The outer brackets mean "select"; the inner brackets build the list. The order of the list becomes the order of the columns, so `employees[["salary", "name"]]` also reorders them.

## Dropping columns instead

When you want everything except a few columns, `drop(columns=...)` is clearer than listing the rest. It returns a new DataFrame and leaves the original alone.

```python
print(employees.drop(columns=["city", "age"]).head(2))
```

```text
   name   department  salary
0  Asha  Engineering   72000
1   Ben        Sales   48000
```

## Selecting by name pattern or by type

With many similarly named columns, `filter(like=...)` keeps those whose names contain some text. `select_dtypes` keeps columns by dtype. Here is a small token-usage table:

```python
usage = pd.DataFrame({
    "model": ["small", "large", "small"],
    "tokens_in": [120, 900, 340],
    "tokens_out": [45, 400, 150],
    "latency_ms": [210, 1450, 380],
})
print(usage.filter(like="tokens"))
print(usage.select_dtypes(include="number").columns.tolist())
print(usage.select_dtypes(exclude="number").columns.tolist())
```

```text
   tokens_in  tokens_out
0        120          45
1        900         400
2        340         150
['tokens_in', 'tokens_out', 'latency_ms']
['model']
```

| Goal | Tool |
| --- | --- |
| One column as a Series | `df["a"]` |
| Several columns as a DataFrame | `df[["a", "b"]]` |
| Everything except some columns | `df.drop(columns=[...])` |
| Columns whose name contains text | `df.filter(like="text")` |
| Only numeric (or text) columns | `df.select_dtypes(include=...)` |

## Common mistakes

Forgetting the inner brackets makes pandas look for a single column with a tuple as its name:

```python
# error
employees["name", "salary"]
```

```text
KeyError: ('name', 'salary')
```

Write `employees[["name", "salary"]]`. Another common slip is `drop` without `columns=`, because by default it looks for a row label:

```python
# error
employees.drop("city")
```

```text
KeyError: "['city'] not found in axis"
```

Use `drop(columns=["city"])`, or `drop("city", axis=1)`, where `axis=1` means "along the columns".

## Practice

From `usage`, keep only `model` and `latency_ms`.

**Solution**

```python
print(usage[["model", "latency_ms"]])
```

```text
   model  latency_ms
0  small         210
1  large        1450
2  small         380
```

The inner list names the two columns to keep, in order.

## Key takeaways

- `df["a"]` returns a Series; `df[["a"]]` or `df[["a", "b"]]` returns a DataFrame.
- `drop(columns=[...])` removes columns without changing the original.
- `filter(like="text")` selects by name; `select_dtypes` selects by type.
- Double brackets for several columns; a tuple in single brackets raises `KeyError`.
