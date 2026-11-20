## Why this matters

The first minute with a new dataset decides how the next hour goes. You should know how big it is, what each column contains, and what looks wrong, before you calculate anything. A price column stored as text, a column that is half empty, or a count of 999 hidden among small numbers will each wreck an average. A handful of inspection methods show all of this at once.

## The idea

These methods answer different questions:

- `df.head(n)` and `df.tail(n)` show the first or last `n` rows (default 5), so you can look at real values.
- `df.shape` is a tuple of (rows, columns), and `len(df)` is the number of rows.
- `df.dtypes` lists each column's type, and `df.columns` lists the names.
- `df.info()` prints a summary: the count of non-missing values per column, the type, and the memory used. It prints directly and returns nothing, so do not wrap it in `print`.
- `df.describe()` gives statistics for the number columns: count, mean, standard deviation, minimum, quartiles and maximum. Add `include="all"` to see text columns too.

Types you will see: `int64` (whole numbers), `float64` (decimals), `bool`, `datetime64[ns]` (dates) and `object` (usually text). An `object` column that you expected to hold numbers is the commonest warning sign.

## Example

The table below is a small plant-shop stock list. It has deliberate problems.

```python
import io

import pandas as pd

text = """plant,price,stock,rating
basil,40,25,4.5
mint,35,30,4.1
tulsi,50,12,
aloe,tbc,8,3.9
fern,45,999,4.7
"""

shop = pd.read_csv(io.StringIO(text))

print(shop.head(3))
print(shop.shape)
print(shop.dtypes)
```

```text
   plant price  stock  rating
0  basil    40     25     4.5
1   mint    35     30     4.1
2  tulsi    50     12     NaN
(5, 4)
plant      object
price      object
stock       int64
rating    float64
dtype: object
```

`price` is `object` instead of a number, which tells you that a non-number (the `tbc`) is in the column. Now the summary:

```python
import io

import pandas as pd

text = """plant,price,stock,rating
basil,40,25,4.5
mint,35,30,4.1
tulsi,50,12,
aloe,tbc,8,3.9
fern,45,999,4.7
"""

shop = pd.read_csv(io.StringIO(text))
shop.info()
```

```text
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 5 entries, 0 to 4
Data columns (total 4 columns):
 #   Column  Non-Null Count  Dtype  
---  ------  --------------  -----  
 0   plant   5 non-null      object 
 1   price   5 non-null      object 
 2   stock   5 non-null      int64  
 3   rating  4 non-null      float64
dtypes: float64(1), int64(1), object(2)
memory usage: 292.0+ bytes
```

The line `rating 4 non-null` against 5 entries shows one missing rating. Finally the statistics:

```python
import io

import pandas as pd

text = """plant,price,stock,rating
basil,40,25,4.5
mint,35,30,4.1
tulsi,50,12,
aloe,tbc,8,3.9
fern,45,999,4.7
"""

shop = pd.read_csv(io.StringIO(text))
print(shop.describe())
```

```text
            stock    rating
count    5.000000  4.000000
mean   214.800000  4.300000
std    438.474287  0.365148
min      8.000000  3.900000
25%     12.000000  4.050000
50%     25.000000  4.300000
75%     30.000000  4.550000
max    999.000000  4.700000
```

Notice three things:

1. `price` is missing from the statistics, because it is text.
2. The `stock` maximum is 999 against a median of 25, which is suspicious (perhaps a placeholder meaning "unknown").
3. `rating` has a `count` of 4, so its mean of 4.3 ignores the missing value.

Spotting a problem is the first step. Later lessons in this module fix each kind: missing values, wrong types and odd entries.

## Common mistakes

- **`print(df.info())` shows `None` at the end.** `info()` prints for you and returns nothing. Call it alone.
- **Trusting `describe()` on every column.** It skips text columns by default, so a missing column in the output is itself a clue.
- **Reading only `head()`.** The first rows are often the cleanest. Check `tail()` too, and `sample(5, random_state=0)` for random rows.
- **Ignoring `object` where numbers were expected.** One stray word makes the whole column text, and then sums and means fail or join strings together.
- **Judging size by rows alone.** `shape` gives both numbers; a table with 3 rows and 4000 columns needs a different approach from one with 4000 rows.

## Try it

Using the `shop` table above, print how many rows and columns it has on one line in the form `5 rows, 4 columns`, using `shape` and an f-string.

Expected result: `5 rows, 4 columns`.

## Recap

- Start with `head`, `shape`, `dtypes`, `info` and `describe` before any calculation.
- `info()` shows non-missing counts, so gaps appear at a glance; `describe()` shows ranges and averages for number columns.
- An `object` column where you expected numbers means that some entry is not a number.
- Impossible or extreme values show up in the minimum, maximum and median of `describe()`.
