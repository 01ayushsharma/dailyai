## Why this matters

Almost every analysis starts with a file. Someone exports orders from a billing tool as a CSV, or sends a spreadsheet, and you need it as a DataFrame in as few lines as possible. You met the `csv` module earlier in the course, which gave you rows as lists that you had to convert yourself. `pd.read_csv` does the reading, the splitting and the type guessing in one call. The options decide whether the result is right or quietly wrong.

## The idea

`pd.read_csv(source)` reads a CSV and returns a DataFrame. The source is usually a file path, but it can be anything that behaves like a file. In the examples below, `io.StringIO(text)` wraps a string so that it acts like a file. That way each example is complete and needs no download.

The options you will use most:

- `sep` is the separator between values. The default is a comma. Use `sep=";"` or `sep="\t"` for other files.
- `header` says which row holds the column names. The default is the first row. Use `header=None` with `names=[...]` when the file has no header row.
- `usecols` keeps only the columns you list, and `nrows` reads only the first few rows (useful for a first look at a huge file).
- `dtype` forces a type for a column, for example `{"code": str}` to keep leading zeros.
- `parse_dates` turns the listed columns into real dates. The dates lesson in this module shows what you can do with them.
- `na_values` lists extra strings, such as `"n/a"`, that should count as missing.

For Excel files, `pd.read_excel("file.xlsx")` works the same way, but it needs an extra package: `python -m pip install "openpyxl==3.1.*"`.

## Example

### A first read

```python
import io

import pandas as pd

text = """date,item,qty,price
2025-03-01,chai,3,10
2025-03-01,coffee,2,25
2025-03-02,chai,5,10
"""

orders = pd.read_csv(io.StringIO(text))
print(orders)
print(orders.dtypes)
```

```text
         date    item  qty  price
0  2025-03-01    chai    3     10
1  2025-03-01  coffee    2     25
2  2025-03-02    chai    5     10
date     object
item     object
qty       int64
price     int64
dtype: object
```

Pandas guessed that `qty` and `price` are whole numbers. `date` is shown as `object`, which is the type Pandas uses for text, so it is still a string and not yet a date.

### Using options

```python
import io

import pandas as pd

text = """code;item;qty;date
007;chai;3;01/03/2025
012;coffee;2;02/03/2025
-;tea bag;n/a;03/03/2025
"""

orders = pd.read_csv(
    io.StringIO(text),
    sep=";",
    dtype={"code": str},
    na_values=["n/a", "-"],
    parse_dates=["date"],
    dayfirst=True,
    usecols=["code", "item", "qty", "date"],
    nrows=3,
)
print(orders)
print(orders.dtypes)
```

```text
  code     item  qty       date
0  007     chai  3.0 2025-03-01
1  012   coffee  2.0 2025-03-02
2  NaN  tea bag  NaN 2025-03-03
code            object
item            object
qty            float64
date    datetime64[ns]
dtype: object
```

The separator was a semicolon, so without `sep` you would get one column with everything in it. `dtype` kept the code `007` intact, `na_values` turned the two placeholder strings into `NaN`, and `dayfirst=True` said that `01/03/2025` means 1 March. The `date` column is now a real date type (`datetime64`).

### Files on disk

```python
from pathlib import Path

import pandas as pd

Path("orders.csv").write_text("item,qty\nchai,3\ncoffee,2\n", encoding="utf-8")

orders = pd.read_csv("orders.csv")
orders["qty"] = orders["qty"] * 2
orders.to_csv("orders_doubled.csv", index=False)

print(pd.read_csv("orders_doubled.csv"))
```

```text
     item  qty
0    chai    6
1  coffee    4
```

`to_csv` writes a DataFrame back out. Pass `index=False` unless you want the row numbers saved as an extra column. A relative path such as `"orders.csv"` is looked up in the folder where you run Python, so a missing file is usually a "wrong folder" problem (the file paths lesson in an earlier module explains this).

## Common mistakes

- **`FileNotFoundError: [Errno 2] No such file or directory: 'orders.csv'`.** Python looks in the current folder, not where the script is saved. Check with `Path.cwd()`, or use a full path.
- **One wide column holding everything.** The separator is not a comma. Look at the raw text and pass `sep=`.
- **Codes lose their leading zeros.** `007` becomes `7` because Pandas guessed a number. Pass `dtype={"code": str}`.
- **Dates stay as text.** Without `parse_dates` they are `object`. Also say `dayfirst=True` if the file writes day before month, or 01/03 is read as 3 January.
- **`ImportError: Missing optional dependency 'openpyxl'`.** `read_excel` needs the extra package. Install it with the pinned command above.
- **A stray extra column called `Unnamed: 0`.** The file was saved with its index. Drop it with `usecols`, or save with `index=False` in future.

## Try it

Read this text with `read_csv` and `io.StringIO`: `"name|stock\nbasil|5\nmint|\n"` (the separator is `|`). Print the DataFrame and then the type of the `stock` column.

Expected result: two rows, with `stock` shown as `5.0` and `NaN`, and the type `float64` (a missing value forces decimals).

## Recap

- `pd.read_csv` returns a DataFrame and guesses the column types.
- `sep`, `header`, `usecols`, `nrows`, `dtype`, `parse_dates` and `na_values` control how the file is read.
- Use `dtype=str` for codes and identifiers, and `parse_dates` plus `dayfirst` for dates.
- `to_csv(path, index=False)` writes a DataFrame to a file, and `read_excel` needs the `openpyxl` package.
