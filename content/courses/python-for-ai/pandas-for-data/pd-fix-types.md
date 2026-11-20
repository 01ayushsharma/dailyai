## Why this matters

Two problems quietly spoil many summaries. The same order appears twice, so revenue is counted double. And a number column arrives as text because one cell says "tbc", so averages fail or sort in a strange order. Both are cheap to fix once you know the tools, and both are worth checking in every new dataset.

## The idea

**Duplicates** are rows that repeat. `df.duplicated()` returns `True` for each row that repeats an earlier one, and `df.drop_duplicates()` removes them. By default a row counts as a duplicate only if **all** columns match. Use `subset=["col", ...]` to compare chosen columns only, and `keep="last"` to keep the final copy instead of the first.

**Fixing types** means converting a column to the type it should have:

- `s.astype(int)`, `astype(float)`, `astype(str)` and `astype(bool)` convert the whole column. They stop with an error if a value cannot be converted.
- `pd.to_numeric(s, errors="coerce")` converts text to numbers and turns anything that is not a number into NaN instead of failing. Count the new gaps afterwards, since they show what could not be read.
- `astype("category")` stores a column that repeats a few labels (such as city names) as a **category**, which saves memory and records that the values come from a fixed set.

A whole-number column cannot hold NaN with the ordinary `int64` type. Either fill the gaps first, or use the nullable type `"Int64"` (capital I), which allows missing values.

## Example

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "order": [1, 2, 2, 3, 3],
        "item": ["chai", "coffee", "coffee", "chai", "chai"],
        "qty": [3, 2, 2, 1, 4],
    }
)

print(orders.duplicated().tolist())
print(orders.drop_duplicates())
print(orders.drop_duplicates(subset=["order"], keep="last"))
```

```text
[False, False, True, False, False]
   order    item  qty
0      1    chai    3
1      2  coffee    2
3      3    chai    1
4      3    chai    4
   order    item  qty
0      1    chai    3
2      2  coffee    2
4      3    chai    4
```

Row 2 repeats row 1 exactly. Rows 3 and 4 share an order number but have different quantities, so the full-row check keeps both. With `subset=["order"]` and `keep="last"`, only the final row of each order survives. Whether that is right depends on your data, so look before you drop.

### Converting text to numbers

```python
import pandas as pd

shop = pd.DataFrame(
    {
        "plant": ["basil", "mint", "tulsi", "aloe"],
        "price": ["40", "35", "tbc", "60"],
        "stock": ["25", "30", "12", "8"],
    }
)

print(shop.dtypes)

shop["stock"] = shop["stock"].astype("int64")
shop["price"] = pd.to_numeric(shop["price"], errors="coerce")

print(shop.dtypes)
print(shop["price"].isna().sum())
print(shop["price"].mean())
```

```text
plant    object
price    object
stock    object
dtype: object
plant     object
price    float64
stock      int64
dtype: object
1
45.0
```

Both columns were text at first. `astype("int64")` worked for `stock` because every value was a clean number. `price` contained "tbc", so we used `to_numeric` with `errors="coerce"`, which turned that one entry into NaN and left the others as numbers. The mean now works and ignores the gap.

### Categories and nullable integers

```python
import pandas as pd

cities = pd.Series(["Pune", "Delhi", "Pune", "Pune", "Delhi"])
print(cities.astype("category").cat.categories.tolist())

counts = pd.Series([3, None, 5])
print(counts.dtype)
print(counts.astype("Int64").tolist())
```

```text
['Delhi', 'Pune']
float64
[3, <NA>, 5]
```

The category keeps one copy of each label. `[3, None, 5]` becomes `float64` automatically because of the gap. Converting to `"Int64"` brings back whole numbers and shows the gap as `<NA>`, which is Pandas' marker for a missing value in the nullable types.

### Converting with a gap in the way

```python
# This code fails on purpose.
import numpy as np
import pandas as pd

counts = pd.Series([3, np.nan, 5])
print(counts.astype(int))
```

```text
Traceback (most recent call last):
  File "demo.py", line 6, in <module>
    print(counts.astype(int))
  ... (lines inside Pandas left out)
pandas.errors.IntCastingNaNError: Cannot convert non-finite values (NA or inf) to integer
```

An ordinary integer cannot hold NaN. Fill the gap first, or convert to `"Int64"`. The middle lines of this traceback, inside Pandas, are left out.

## Common mistakes

- **Dropping real data as duplicates.** Two orders for the same customer on the same day may be genuine. Choose `subset=` carefully and look at `duplicated()` before dropping.
- **`ValueError: invalid literal for int() with base 10: 'tbc'`.** `astype(int)` met a value that is not a number. Use `to_numeric(errors="coerce")`, then check the new gaps.
- **`IntCastingNaNError`.** You tried to turn a column with NaN into `int`. Fill the gaps, or use `"Int64"`.
- **Silently coercing everything.** `errors="coerce"` hides problems. Count the new NaN values and look at the original entries that failed.
- **Converting to `str` too early.** `astype(str)` turns NaN into the text `"nan"`, which is no longer missing. Convert numbers first, text last.

## Try it

Convert this Series to numbers and print how many entries could not be converted: `pd.Series(["10", "x", "30", "40.5"])`.

Expected result: `1`.

## Recap

- `duplicated()` marks repeated rows, and `drop_duplicates(subset=, keep=)` removes them.
- `astype` converts a clean column, and `pd.to_numeric(errors="coerce")` converts messy text, turning failures into NaN.
- Count the NaN values created by `coerce`, because they show what could not be read.
- The `"Int64"` type allows whole numbers with gaps, and `"category"` suits columns with a few repeated labels.
