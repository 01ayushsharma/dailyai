Square brackets are fine for simple filters, but `loc` and `iloc` give you precise control over both rows and columns at once. The difference is one word: `loc` selects by **label** (the names in the index and columns), while `iloc` selects by **position** (0, 1, 2, ... counted from the top or left).

## Label versus position

On a fresh table the labels and positions are the same numbers, which hides the difference. Filter first, and they separate:

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
top = employees[employees["salary"] > 50000]
print(top.index.tolist())
print(top.loc[2, "name"])
print(top.iloc[2, 0])
```

```text
[0, 2, 4, 5, 7]
Chloe
Elena
```

`top` kept the original labels 0, 2, 4, 5, 7. So `loc[2]` asks "the row labelled 2", which is Chloe, while `iloc[2]` asks "the third row", which is Elena. In `iloc`, the `0` after the comma means the first column, `name`.

| | `loc` | `iloc` |
| --- | --- | --- |
| Selects by | labels | integer positions |
| Row example | `df.loc[2]` | `df.iloc[2]` |
| Column example | `df.loc[:, "salary"]` | `df.iloc[:, 2]` |
| Slice end | included | excluded |
| Accepts a boolean mask | yes | only a plain list of booleans |

## Slices: where off-by-one errors live

Both accept a slice `start:stop`, but they treat the stop differently. With `loc`, the stop label is **included**; with `iloc`, as in ordinary Python, the stop position is **excluded**.

```python
print(employees.loc[1:3, ["name", "salary"]])
print(employees.iloc[1:3, [0, 2]])
```

```text
    name  salary
1    Ben   48000
2  Chloe   85000
3    Dev   39000
    name  salary
1    Ben   48000
2  Chloe   85000
```

The format is always `[rows, columns]`. `loc` returned three rows (labels 1, 2 and 3), `iloc` returned two (positions 1 and 2). A lone colon `:` means "all".

## Rows and columns together, and setting values

A mask works in `loc`, and you can name the columns you want in the same step:

```python
print(employees.loc[employees["age"] > 40, ["name", "age"]])
```

```text
    name  age
2  Chloe   41
5  Farid   45
```

`loc` is also the safe way to change data. The left side picks the cells, and the right side is the new value:

```python
employees.loc[employees["name"] == "Dev", "salary"] = 42000
print(employees.loc[3, "salary"])
```

```text
42000
```

## Common mistakes

Using a label that does not exist, versus a position out of range:

```python
# error
print(employees.loc[10])
```

```text
KeyError: 10
```

```python
# error
print(employees.iloc[10])
```

```text
IndexError: single positional indexer is out-of-bounds
```

Assigning through chained brackets, such as `employees[employees["name"] == "Dev"]["salary"] = 42000`, raises a `SettingWithCopyWarning` and may not change your table at all, because the first brackets can return a copy. Always use one `loc[rows, column]` instead.

## Practice

Select the `city` and `age` of the first three rows by position.

**Solution**

```python
print(employees.iloc[:3, [3, 4]])
```

```text
     city  age
0  London   29
1   Leeds   34
2  London   41
```

`:3` takes positions 0 to 2, and `[3, 4]` are the positions of `city` and `age`.

## Key takeaways

- `loc` uses labels and includes the slice end; `iloc` uses positions and excludes it.
- Both take `[rows, columns]`; `:` means everything.
- After filtering, labels and positions differ, so choose carefully.
- Assign with a single `df.loc[rows, column] = value`, never with chained brackets.
