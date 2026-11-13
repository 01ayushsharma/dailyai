## The challenge

An employee table has gaps in four columns. Fill each column with a strategy that makes sense for what it holds.

```python
import numpy as np
import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger", "Barbara"],
    "age": [34, np.nan, 41, 29, np.nan, 38],
    "salary": [85000, 92000, np.nan, 78000, 99000, np.nan],
    "department": ["AI", None, "Data", "AI", None, "Data"],
    "bonus": [5000, np.nan, 7000, np.nan, np.nan, 6000],
})
```

Goal: fill `age` with the median, `salary` with the mean, `department` with the label "Unassigned" and `bonus` with 0 (no bonus was paid). Then print the table and the total number of missing cells.

## Hints

- Each column gets its own `fillna` call, assigned back to that column.
- `df["age"].median()` and `df["salary"].mean()` ignore NaN when calculating.
- Check your work with `df.isna().sum().sum()`, which should be 0.

## Solution

```python
df["age"] = df["age"].fillna(df["age"].median())
df["salary"] = df["salary"].fillna(df["salary"].mean())
df["department"] = df["department"].fillna("Unassigned")
df["bonus"] = df["bonus"].fillna(0)
print(df)
print(df.isna().sum().sum())
```

```text
      name   age   salary  department   bonus
0      Ada  34.0  85000.0          AI  5000.0
1     Alan  36.0  92000.0  Unassigned     0.0
2    Grace  41.0  88500.0        Data  7000.0
3    Linus  29.0  78000.0          AI     0.0
4   Edsger  36.0  99000.0  Unassigned     0.0
5  Barbara  38.0  88500.0        Data  6000.0
0
```

Step by step:

1. The known ages are 34, 41, 29 and 38. Their median is 36 (the average of the two middle values, 34 and 38), which fills Alan and Edsger.
2. The known salaries average 88500, which fills Grace and Barbara.
3. Missing departments get the label "Unassigned", since there is no meaningful average of text.
4. A missing bonus most likely means none was paid, so 0 is the honest value.
5. Counting missing cells again gives 0, so every gap is filled.

## Why this works

`fillna` returns a new Series, so each line assigns the result back to its column. The statistics are calculated on the real values only, because pandas skips NaN. A dictionary would do all four at once, but you would need to calculate the median and mean first.

Notice that the choice of fill is a decision about meaning: a missing age is "unknown", a missing bonus is "zero". The median is safer than the mean for ages and salaries when a few extreme values could drag the average.

## Key takeaways

- Choose the fill per column: median or mean for numbers, a label or the mode for text, 0 when "missing" means "none".
- Always assign the result of `fillna` back, then verify with `isna().sum().sum()`.
