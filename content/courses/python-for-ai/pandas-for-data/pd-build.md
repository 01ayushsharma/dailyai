## Why this matters

Data does not always arrive as a file. You may have values in a Python dictionary from a JSON response, a list of records from a loop, or a NumPy array from a calculation. To analyse any of them with Pandas, you first turn them into a DataFrame. The shape you start from decides how you write the call, and one common error (lists of different lengths) is worth recognising early.

## The idea

`pd.DataFrame(data)` accepts several shapes of data:

- **A dictionary of lists**: each key becomes a column name and each list holds that column's values. This is the most common form.
- **A list of dictionaries** (often called **records**): each dictionary becomes one row. Missing keys become NaN. This is the shape JSON data usually has.
- **A list of lists**: each inner list is a row. You must give `columns=[...]` or the columns are numbered 0, 1, 2.
- **A NumPy array**: a 2D array works like a list of lists, and you again name the columns with `columns=`.

In every case you can set the row labels with `index=[...]`. If you leave it out, rows are numbered from 0.

## Example

### From a dictionary of lists

```python
import pandas as pd

plants = pd.DataFrame(
    {
        "plant": ["basil", "mint", "tulsi"],
        "water_days": [2, 3, 2],
        "sunny": [True, False, True],
    }
)

print(plants)
print(plants.dtypes)
```

```text
   plant  water_days  sunny
0  basil           2   True
1   mint           3  False
2  tulsi           2   True
plant         object
water_days     int64
sunny           bool
dtype: object
```

### From a list of records

```python
import pandas as pd

records = [
    {"plant": "basil", "water_days": 2},
    {"plant": "mint", "water_days": 3, "note": "likes shade"},
    {"plant": "tulsi", "water_days": 2},
]

plants = pd.DataFrame(records)
print(plants)
```

```text
   plant  water_days         note
0  basil           2          NaN
1   mint           3  likes shade
2  tulsi           2          NaN
```

The second record had an extra key, so a `note` column appeared and the other rows got NaN there. Records are forgiving about missing keys.

### From lists and from arrays

```python
import numpy as np
import pandas as pd

rows = [["basil", 2], ["mint", 3]]
from_rows = pd.DataFrame(rows, columns=["plant", "water_days"])
print(from_rows)

grid = np.array([[12, 18], [15, 20]])
from_array = pd.DataFrame(grid, columns=["tea", "coffee"], index=["Mon", "Tue"])
print(from_array)
```

```text
   plant  water_days
0  basil           2
1   mint           3
     tea  coffee
Mon   12      18
Tue   15      20
```

Both calls named the columns, and the second also named the rows. Without `columns=`, you would see the column names 0 and 1, which is rarely what you want.

### Lists of different lengths

```python
# This code fails on purpose.
import pandas as pd

plants = pd.DataFrame({"plant": ["basil", "mint", "tulsi"], "water_days": [2, 3]})
```

```text
Traceback (most recent call last):
  File "demo.py", line 4, in <module>
    plants = pd.DataFrame({"plant": ["basil", "mint", "tulsi"], "water_days": [2, 3]})
  ... (lines inside Pandas left out)
ValueError: All arrays must be of the same length
```

Every column must have the same number of values. Count the items in each list before building the table. The middle lines of this traceback, inside Pandas, are left out.

## Common mistakes

- **`ValueError: All arrays must be of the same length`.** One list is shorter or longer than the others. Fix the data, or use records, which allow gaps.
- **`ValueError: If using all scalar values, you must pass an index`.** `pd.DataFrame({"a": 1, "b": 2})` has no length to work out. Wrap the values in lists (`{"a": [1], "b": [2]}`) or pass `index=[0]`.
- **Columns named 0 and 1.** You built from lists or an array and forgot `columns=[...]`.
- **Building a table by adding rows in a loop.** Appending row by row is slow and clumsy. Collect the records in a list, then call `pd.DataFrame(records)` once at the end.
- **Mixing up rows and columns.** A dictionary of lists gives one column per key. A list of lists gives one row per inner list.

## Try it

Build a DataFrame from this list of records: `[{"item": "chai", "qty": 3}, {"item": "coffee"}, {"item": "tea bag", "qty": 7}]`. Print it and print its `shape`.

Expected result: three rows with `qty` showing `3.0`, `NaN` and `7.0`, then `(3, 2)`.

## Recap

- `pd.DataFrame` accepts a dictionary of lists, a list of records, a list of lists or a NumPy array.
- Name columns with `columns=[...]` and rows with `index=[...]`; otherwise the labels are numbers.
- All columns built from lists must have the same length, while records may leave keys out.
- Build the whole list of records first and create the DataFrame once, not row by row.
