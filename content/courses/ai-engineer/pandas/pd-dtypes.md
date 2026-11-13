Every column in a DataFrame has a **dtype**, short for data type. It decides what you can do with the values: numbers can be averaged, text cannot. Many pandas surprises come down to a column having a different dtype from the one you expected.

## Checking dtypes

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
print(employees.dtypes)
```

```text
name          object
department    object
salary         int64
city          object
age            int64
dtype: object
```

The common dtypes:

| dtype | Holds | Example |
| --- | --- | --- |
| `int64` | whole numbers | `salary` |
| `float64` | decimals (and missing numbers) | `3.14` |
| `object` | usually text, or mixed values | `name` |
| `bool` | True / False | `age > 30` |
| `category` | a small set of repeated labels | `department` |
| `datetime64` | dates and times | covered in a later lesson |

Pandas guesses the dtype when it loads data. `object` is its catch-all for text.

## Changing a dtype with astype

`astype` converts a whole column. Converting to `category` is a space-saver for repeated labels, and `"string"` is pandas' dedicated text type:

```python
employees["department"] = employees["department"].astype("category")
employees["name"] = employees["name"].astype("string")
print(employees.dtypes[["name", "department"]])
print(employees["department"].cat.categories)
```

```text
name          string[python]
department          category
dtype: object
Index(['Engineering', 'Marketing', 'Sales', 'Support'], dtype='object')
```

The `.cat.categories` line lists the distinct labels stored by the category column.

## Why dtypes matter: numbers stored as text

Imagine a token log where one entry is the text `"n/a"`. The whole column is read as text:

```python
usage = pd.DataFrame({"request": ["r1", "r2", "r3", "r4"], "tokens": ["420", "1310", "n/a", "95"]})
print(usage["tokens"].iloc[0] + usage["tokens"].iloc[1])
```

```text
4201310
```

Text values join instead of adding. To fix that you need real numbers, and a plain conversion fails on the bad entry:

```python
# error
usage["tokens"].astype(int)
```

```text
ValueError: invalid literal for int() with base 10: 'n/a'
```

`pd.to_numeric(..., errors="coerce")` converts what it can and turns anything unconvertible into `NaN` (a missing value):

```python
usage["tokens"] = pd.to_numeric(usage["tokens"], errors="coerce")
print(usage["tokens"])
print(usage["tokens"].sum())
```

```text
0     420.0
1    1310.0
2       NaN
3      95.0
Name: tokens, dtype: float64
1825.0
```

The column became `float64` because `NaN` is a decimal-type marker, and `sum()` skips the missing value.

## Common mistakes

- Assuming a column is numeric because it looks numeric. Check `df.dtypes` after loading.
- Using `errors="coerce"` without looking at the result: it silently hides bad data, so count the `NaN` values afterwards.

## Practice

Convert the `age` column of `employees` to `float64` and print its dtype.

**Solution**

```python
print(employees["age"].astype("float64").dtype)
```

```text
float64
```

`astype` returns a new Series; assign it back if you want to keep it.

## Key takeaways

- `df.dtypes` shows each column's type; text is `object` by default.
- `astype` converts a column; `to_numeric(errors="coerce")` safely converts messy text to numbers.
- Text that looks like numbers behaves like text until converted.
- `category` suits columns with few distinct repeated labels.
