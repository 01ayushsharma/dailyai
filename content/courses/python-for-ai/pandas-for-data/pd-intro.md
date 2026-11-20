## Why this matters

You have already met tables in this course: a CSV file read with the `csv` module, and NumPy arrays with rows and columns. NumPy is excellent for grids of numbers, but real data is rarely that tidy. A table of tea orders has dates, names, prices and counts side by side, and you want to refer to columns by name instead of by position. **Pandas** is the library built for exactly this kind of table, and it is the everyday tool for preparing data before any AI work.

## The idea

Install it once, then import it with the alias everyone uses (the alias idea was introduced in the modules lesson):

```bash
python -m pip install "pandas==2.2.*" "numpy==1.26.*"
```

On macOS and Linux use `python3 -m pip` instead. Pandas has two core objects.

A **Series** is one column of data: a list of values plus a label for each value. The labels are called the **index**. By default the index is 0, 1, 2 and so on, but you can use any labels, such as day names.

A **DataFrame** is a table: several Series side by side that share one index. Each column has a name, and each column can hold a different type of data (numbers in one, text in another). A DataFrame has `shape` (rows, columns), `index` (the row labels) and `columns` (the column names).

If you know plain Python, a useful comparison is this. A Series is like a dictionary whose keys are the index and whose values are one type, with fast whole-column maths like a NumPy array. A DataFrame is like a dictionary of Series that all use the same keys.

## Example

### A Series

```python
import pandas as pd

cups = pd.Series([12, 18, 15], index=["Mon", "Tue", "Wed"], name="cups")

print(cups)
print(cups["Tue"])
print(cups.mean())
print(cups * 2)
```

```text
Mon    12
Tue    18
Wed    15
Name: cups, dtype: int64
18
15.0
Mon    24
Tue    36
Wed    30
Name: cups, dtype: int64
```

Notice three things:

1. The left column is the index, and `cups["Tue"]` looks up a value by its label.
2. `dtype: int64` is the type of every value, as with NumPy arrays. (On some Windows setups you may see `int32`; the idea is the same.)
3. Arithmetic works on the whole Series at once, with no loop.

### A DataFrame

```python
import pandas as pd

shop = pd.DataFrame(
    {
        "cups": [12, 18, 15],
        "price": [10, 10, 12],
    },
    index=["Mon", "Tue", "Wed"],
)

print(shop)
print(shop.shape)
print(list(shop.columns))
print(list(shop.index))
print(type(shop["cups"]))
```

```text
     cups  price
Mon    12     10
Tue    18     10
Wed    15     12
(3, 2)
['cups', 'price']
['Mon', 'Tue', 'Wed']
<class 'pandas.core.series.Series'>
```

Each key of the dictionary became a column, and `shop["cups"]` hands you one column as a Series. Building tables in other ways is the topic of a later lesson in this module.

### The index lines up by label

```python
import pandas as pd

cups = pd.Series([12, 18, 15], index=["Mon", "Tue", "Wed"])
extra = pd.Series([3, 4, 5], index=["Wed", "Mon", "Thu"])

print(cups + extra)
```

```text
Mon    16.0
Thu     NaN
Tue     NaN
Wed    18.0
dtype: float64
```

Pandas matched the values by label, not by position. `Mon` and `Wed` were added, while `Tue` and `Thu` exist in only one Series and give **NaN**, short for "not a number", which Pandas uses to mean a missing value. The number type changed to `float64` because NaN is a decimal-style value. A later lesson in this module covers missing values properly.

## Common mistakes

- **`AttributeError: module 'pandas' has no attribute 'series'`.** The class names start with a capital letter: `pd.Series` and `pd.DataFrame`.
- **`NameError: name 'pd' is not defined`.** You forgot `import pandas as pd` at the top of the file. Each script needs its own import.
- **Treating the index as a position.** `cups["Tue"]` looks up a label. With the default 0, 1, 2 index, label and position look the same, which hides the difference until you filter or sort the table. The selection lesson in this module explains `loc` and `iloc`.
- **Expecting a mix of types in one column.** A column has one type. A column with numbers and the word "n/a" becomes text, and arithmetic on it fails. Fixing types is covered later in the module.
- **Confusing `shop["cups"]` and `shop[["cups"]]`.** One pair of brackets gives a Series, and a list inside the brackets gives a one-column DataFrame.

## Try it

Create a Series called `stock` with the values 5, 0 and 8 for the index labels `"basil"`, `"mint"` and `"tulsi"`. Print the value for `"tulsi"` and the sum of the whole Series.

Expected result: `8`, then `13`.

## Recap

- A Series is one labelled column of values, and a DataFrame is a table of Series that share one index.
- The index holds the row labels, and columns have names, so you can select by name instead of position.
- Arithmetic on a Series or DataFrame works on whole columns at once.
- When two Series are combined, Pandas matches values by index label and gives NaN where a label is missing.
