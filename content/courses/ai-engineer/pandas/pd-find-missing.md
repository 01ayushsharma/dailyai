Before fixing missing data you need to find it and measure it: which columns have gaps, how many, and which rows are affected. Pandas answers all three questions with a handful of one-line checks built around `isna()`.

## Load a small sensor log

Here is an IoT sensor log with gaps, built from CSV text so it runs anywhere.

```python
import io
import pandas as pd

csv = """sensor,site,temp,humidity,status
s1,north,21.5,40,ok
s2,north,,42,ok
s3,south,19.0,,fault
s4,south,,,
s5,east,22.1,38,ok
s6,east,20.4,41,ok
"""
df = pd.read_csv(io.StringIO(csv))
```

Empty fields in a CSV are read as NaN automatically. `df.info()` is the quickest first look: its "Non-Null Count" column shows `4 non-null` for `temp` out of 6 rows, so two values are missing.

## isna, notna and counting

`df.isna()` returns a DataFrame of True/False with the same shape: True wherever a value is missing. `notna()` is the exact opposite. Because True counts as 1, `sum()` counts the gaps per column and `mean()` gives the share of gaps. Multiply by 100 for a percentage.

```python
report = pd.DataFrame({
    "missing": df.isna().sum(),
    "percent": (df.isna().mean() * 100).round(1),
})
print(report)
```

```text
          missing  percent
sensor          0      0.0
site            0      0.0
temp            2     33.3
humidity        2     33.3
status          1     16.7
```

Step by step: `df.isna()` marked each empty cell True. `.sum()` added up the True values down each column, so `temp` has 2. `.mean()` divided by the 6 rows, giving 0.333, and `* 100` and `round(1)` turned it into 33.3 percent. `df.isna().sum().sum()` would add the columns together to give the total of 5 missing cells.

## Finding the affected rows

To see the rows themselves, ask which rows have at least one missing value. `any(axis=1)` checks across each row, and the resulting True/False Series is a boolean mask like those you used for filtering.

```python
print(df[df.isna().any(axis=1)])
```

```text
  sensor   site  temp  humidity status
1     s2  north   NaN      42.0     ok
2     s3  south  19.0       NaN  fault
3     s4  south   NaN       NaN    NaN
```

Rows 1, 2 and 3 each have a gap. To keep only complete rows in one column, use `df[df["temp"].notna()]`. Change `any` to `all` and you would find rows where everything is missing, which here is none.

## Common mistakes

- Filtering with `df[df["temp"] == None]`. It returns an empty result because `==` never matches missing values. Use `df[df["temp"].isna()]`.
- Writing `df.isna.sum()` without brackets: `isna` is a method, so you get `AttributeError: 'function' object has no attribute 'sum'`.
- Forgetting that placeholder text such as "N/A" or `-999` is not counted. If `isna().sum()` looks too low, check `value_counts()` for fake values.
- Using `axis=0` (the default) in `any()` and getting one answer per column instead of one per row.

## Practice

Print the number of missing `humidity` readings.

**Solution**

```python
print(df["humidity"].isna().sum())
```

```text
2
```

`isna()` marks each missing humidity value True and `sum()` counts the Trues.

## Key takeaways

- `isna()` and `notna()` give True/False for each cell; never use `== None` or `== np.nan`.
- `isna().sum()` counts gaps per column, and `isna().mean()` gives the share.
- `df.isna().any(axis=1)` builds a mask of rows with at least one gap.
- `df.info()` shows non-null counts at a glance.
