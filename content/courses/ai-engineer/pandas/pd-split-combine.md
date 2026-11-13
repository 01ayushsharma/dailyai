Real text columns rarely arrive in the shape you need. A full name sits in one column when you want two, or two columns need to become one label. This lesson covers cutting strings apart with `str.split` and gluing them together again.

An **accessor** is a small toolbox attached to a Series. `.str` is the toolbox for text: it applies a string method to every row at once, so you never write a loop.

## Splitting one column into many

Think of `split` as cutting a loaf at every space. Here is a small contact list.

```python
import pandas as pd

df = pd.DataFrame({
    "full_name": ["Ada Lovelace", "Alan Mathison Turing", "Grace Hopper"],
    "email": ["ada@lab.ai", "alan@lab.ai", "grace@navy.org"],
})
print(df["full_name"].str.split(" "))
```

```text
0             [Ada, Lovelace]
1    [Alan, Mathison, Turing]
2             [Grace, Hopper]
Name: full_name, dtype: object
```

Each cell became a Python list. That is rarely useful, so add `expand=True` to spread the pieces over columns, and `n=1` to cut only once (at the first space):

```python
parts = df["full_name"].str.split(" ", n=1, expand=True)
print(parts)
```

```text
       0                1
0    Ada         Lovelace
1   Alan  Mathison Turing
2  Grace           Hopper
```

Step by step: pandas split each name at the first space only, so "Mathison Turing" stayed together. `expand=True` turned the lists into a DataFrame with columns 0 and 1. Assign it to two new columns with `df[["first", "rest"]] = parts`. Without `n=1`, "Alan Mathison Turing" would produce three columns and the other rows would get `None` in the third.

## Combining strings

The simplest way is `+`, exactly as with Python strings:

```python
df[["first", "rest"]] = parts
print(df["first"] + " <" + df["email"] + ">")
```

```text
0          Ada <ada@lab.ai>
1        Alan <alan@lab.ai>
2    Grace <grace@navy.org>
dtype: object
```

`str.cat` does the same with a separator: `df["first"].str.cat(df["email"], sep=" | ")`. `str.join` is different: it glues the *elements of a list* in each cell. After `df["email"].str.split("@")` each cell is a list, and `.str.join(" at ")` turns `["ada", "lab.ai"]` into `ada at lab.ai`. You can also pick one list element with `.str[1]` to get just the domain.

## Searching with str.contains

`str.contains` returns True or False per row, so it works as a filter mask:

```python
print(df[df["email"].str.contains("lab")]["first"])
```

```text
0     Ada
1    Alan
Name: first, dtype: object
```

## Common mistakes

- Splitting without `expand=True` and then wondering why the column holds lists.
- Adding a number to text: `df["first"] + 5` raises `TypeError: can only concatenate str (not "int") to str`. Convert first with `.astype(str)`.
- Using `.str` on a numeric column: `AttributeError: Can only use .str accessor with string values!`. Convert with `astype(str)` first.
- Filtering with `str.contains` when the column has missing values. The mask then holds `None`, which breaks filtering. Use `str.contains("lab", na=False)`.

## Practice

Split `"prompt_id"` values such as `"chat-042"` into a label and a number column.

**Solution**

```python
ids = pd.DataFrame({"prompt_id": ["chat-042", "chat-043", "qa-007"]})
ids[["kind", "num"]] = ids["prompt_id"].str.split("-", expand=True)
```

The separator is "-", so each id is cut in two and `expand=True` creates one column per piece.

## Key takeaways

- `str.split(sep, n=..., expand=True)` turns one text column into several.
- `+` and `str.cat` combine columns; `str.join` glues the items of a list in each cell.
- `str.contains` gives a True/False mask - add `na=False` when values may be missing.
- `.str` only works on text columns.
