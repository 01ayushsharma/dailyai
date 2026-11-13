## The challenge

A payroll export stored salaries as text, so you cannot average them. Some values have stray spaces around them.

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger"],
    "salary": ["$85,000", " $92,500 ", "$110,000", "$78,250", "$99,000"],
})
print(df["salary"].dtype)
```

```text
object
```

Goal: convert `salary` into whole numbers, then print the average salary and the dtypes.

## Hints

- The `$` and `,` characters stop Python from reading the text as a number. Remove them with `str.replace(..., regex=False)`.
- Trim the spaces with `str.strip()`.
- After cleaning, convert with `astype("int64")`.

## Solution

```python
cleaned = (
    df["salary"]
    .str.replace("$", "", regex=False)
    .str.replace(",", "", regex=False)
    .str.strip()
)
print(cleaned.tolist())
df["salary"] = cleaned.astype("int64")
print(df.dtypes)
print(df["salary"].mean())
```

```text
['85000', '92500', '110000', '78250', '99000']
name      object
salary     int64
dtype: object
92950.0
```

Step by step:

1. The first replace deletes each `$` as plain text (`regex=False`, since `$` is special in regex).
2. The second replace deletes the thousands commas.
3. `strip()` removes the spaces around `" $92,500 "`, which would otherwise make `astype` fail.
4. `tolist()` shows the result is still text, just clean text.
5. `astype("int64")` converts each string to a whole number, and we assign it back so the DataFrame is updated.
6. `mean()` now works because the column is numeric.

## Why this works

A number can only be parsed when the string holds nothing but digits (and an optional sign or decimal point). Cleaning removes everything else first. Skipping the cleaning gives `ValueError: invalid literal for int() with base 10: '$85,000'`.

A shorter version uses one pattern: `df["salary"].str.replace(r"[$,\s]", "", regex=True)` removes any dollar sign, comma or whitespace in one go. If some entries might be missing or invalid, `pd.to_numeric(cleaned, errors="coerce")` turns the bad ones into NaN instead of raising an error.

## Key takeaways

- Strip symbols and spaces first, then convert with `astype` or `pd.to_numeric`.
- Assign the converted column back, or the DataFrame stays as text.
- Use `errors="coerce"` in `to_numeric` when invalid values should become NaN.
