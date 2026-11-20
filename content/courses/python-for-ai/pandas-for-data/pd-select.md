## Why this matters

Once a table is loaded, nearly every task starts with picking part of it: one column, a few columns, one row, a block of rows. Pandas has several ways to do this, and mixing them up is the most common reason for a `KeyError` or for results that quietly come from the wrong row. Two tools do almost everything: **`loc`**, which works with labels, and **`iloc`**, which works with positions.

## The idea

- `df["price"]` selects one column as a Series. `df[["price", "stock"]]` (a list inside the brackets) selects several columns as a DataFrame.
- `df.loc[rows, columns]` selects by **label**: the names in the index and the column names.
- `df.iloc[rows, columns]` selects by **position**: whole numbers counted from 0, like list indexes.
- You can pass a single label or position, a list, or a slice (`a:b`). Leave a part out, or use `:`, to mean "all".

The two slice rules differ, and this is the one thing to memorise:

- `loc` slices **include** the end label: `loc["a":"c"]` gives a, b and c.
- `iloc` slices **exclude** the end position, like a Python list: `iloc[0:2]` gives rows 0 and 1.

You can also assign with `loc`: `df.loc[row, column] = value` changes the table in place. For a table indexed by names, `set_index("plant")` turns a column into the index, which makes `loc` selections read naturally.

## Example

```python
import pandas as pd

shop = pd.DataFrame(
    {
        "price": [40, 35, 50, 60],
        "stock": [25, 30, 12, 8],
        "sunny": [True, False, True, False],
    },
    index=["basil", "mint", "tulsi", "aloe"],
)

print(shop["price"])
print(shop[["price", "stock"]])
```

```text
basil    40
mint     35
tulsi    50
aloe     60
Name: price, dtype: int64
       price  stock
basil     40     25
mint      35     30
tulsi     50     12
aloe      60      8
```

Now rows, by label and by position:

```python
import pandas as pd

shop = pd.DataFrame(
    {
        "price": [40, 35, 50, 60],
        "stock": [25, 30, 12, 8],
        "sunny": [True, False, True, False],
    },
    index=["basil", "mint", "tulsi", "aloe"],
)

print(shop.loc["mint"])
print(shop.loc["mint", "price"])
print(shop.loc["basil":"tulsi", "price":"stock"])
print(shop.iloc[0, 1])
print(shop.iloc[0:2, 0:2])
```

```text
price       35
stock       30
sunny    False
Name: mint, dtype: object
35
       price  stock
basil     40     25
mint      35     30
tulsi     50     12
25
       price  stock
basil     40     25
mint      35     30
```

Notice three things:

1. `shop.loc["mint"]` returns one row as a Series, with the column names as its index.
2. The `loc` slice reached `tulsi` (three rows), while the `iloc` slice `0:2` stopped before row 2 (two rows). Column labels in `loc` slices are inclusive too.
3. `iloc[0, 1]` is row 0, column 1, which is the stock of basil: 25.

### Changing values

```python
import pandas as pd

shop = pd.DataFrame(
    {"price": [40, 35, 50], "stock": [25, 30, 12]},
    index=["basil", "mint", "tulsi"],
)

shop.loc["mint", "stock"] = 28
shop.loc[:, "price"] = shop["price"] + 5
shop["on_sale"] = False
shop.loc["tulsi", "on_sale"] = True

print(shop)
```

```text
       price  stock  on_sale
basil     45     25    False
mint      40     28    False
tulsi     55     12     True
```

The first line changed one cell, the second changed a whole column, and the last two created a new column and then set one value in it. Assigning to a new column name with `df["name"] = ...` is how you add columns.

### A label that does not exist

```python
# This code fails on purpose.
import pandas as pd

shop = pd.DataFrame({"price": [40, 35]}, index=["basil", "mint"])
print(shop["mint"])
```

```text
Traceback (most recent call last):
  File "demo.py", line 5, in <module>
    print(shop["mint"])
  ... (lines inside Pandas left out)
KeyError: 'mint'
```

Plain brackets look for a **column** called `mint`, and there is none. A row label needs `loc`: `shop.loc["mint"]`.

## Common mistakes

- **`KeyError` with plain brackets.** `df["x"]` selects columns only. Use `df.loc["x"]` for a row label.
- **Off-by-one slices.** `loc["a":"c"]` includes `c` but `iloc[0:2]` does not include position 2. Say which you are using out loud before you run it.
- **Using `iloc` after the table has been sorted or filtered.** The positions change but the labels stay. If you mean "the row called mint", use `loc`.
- **Chained assignment such as `df["price"]["mint"] = 99`.** It may change a temporary copy and silently do nothing. Write `df.loc["mint", "price"] = 99` instead. Pandas 3.0 will make chained assignment never work, so avoid it now.
- **Expecting a Series where you got a DataFrame.** `df["price"]` is a Series, but `df[["price"]]` is a table with one column.

## Try it

Using the first `shop` table above, print the stock of `"aloe"` twice: once with `loc` and once with `iloc`.

Expected result: `8` and `8`.

## Recap

- `df["col"]` gives a column and `df[["a", "b"]]` gives several columns.
- `loc` selects by label with inclusive slices, and `iloc` selects by position with exclusive slices.
- `df.loc[row, column] = value` changes values safely, and `df["new"] = ...` adds a column.
- Avoid chained assignment; always assign with a single `loc`.
