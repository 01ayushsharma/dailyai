## The challenge

A customer table stores each address as one string. Your job is to produce three clean columns: `street`, `city` and `state`. Note that one row has a double space after a comma.

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus"],
    "address": ["12 Baker St, Austin, TX", "48 Pine Ave, Denver, CO",
                "7 Ocean Rd,  Miami, FL", "90 Hill Ln, Seattle, WA"],
})
```

Goal: add `street`, `city` and `state` columns with no leading or trailing spaces, then print `name`, `city` and `state`.

## Hints

- Split on the comma, not on the space - street names contain spaces.
- `str.split(",", expand=True)` gives one column per piece, numbered from 0.
- Pieces keep the space that followed the comma, so clean each with `str.strip()`.

## Solution

```python
parts = df["address"].str.split(",", expand=True)
df["street"] = parts[0].str.strip()
df["city"] = parts[1].str.strip()
df["state"] = parts[2].str.strip()
print(df[["name", "city", "state"]])
```

```text
    name     city state
0    Ada   Austin    TX
1   Alan   Denver    CO
2  Grace    Miami    FL
3  Linus  Seattle    WA
```

Step by step:

1. `split(",", expand=True)` cuts each address at both commas and returns a DataFrame with columns 0, 1 and 2. Column 1 still holds `' Austin'`, `'  Miami'` and so on, with leading spaces.
2. `parts[1]` selects the middle column as a Series, so `.str.strip()` can remove the spaces on both ends of every value.
3. Assigning to `df["city"]` adds the cleaned Series as a new column; rows line up by index.

## Why this works

Every address has exactly two commas, so the split always gives three pieces. Stripping afterwards handles the inconsistent spacing, including the double space in the Miami row.

If you only need the last piece, `df["address"].str.split(", ").str[-1]` returns the state directly. It is shorter, but the same trick for the city would keep the extra space in the Miami row, so the strip approach is safer.

## Key takeaways

- Split on the character that really separates the parts, then strip each piece.
- `expand=True` columns are numbered from 0 and can be selected like any column.
- Check messy rows (extra spaces) before trusting a shorter one-liner.
