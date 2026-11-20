## Why this matters

After loading data, the first questions are simple. How many reviews gave five stars? Which city appears most? What is the typical rating? A few short methods that count and summarise a column answer all of these. You will use them constantly, both to understand data and to check your cleaning later.

## The idea

A column is a Series, and a Series has methods for counting and summarising:

- `s.value_counts()` counts how often each value appears, most frequent first. `normalize=True` gives shares (fractions of 1) instead of counts.
- `s.unique()` lists the distinct values in order of appearance, and `s.nunique()` counts them.
- `s.mean()` is the average, `s.median()` is the middle value after sorting, and `s.mode()` is the most common value (it returns a Series because there can be ties).
- `s.min()`, `s.max()`, `s.sum()` and `s.count()` work as you would expect. `count()` ignores missing values, whereas `len(s)` does not.

The **median** is less affected by extreme values than the mean. In a list of prices with one very large number, the mean is pulled upwards and the median is not.

Missing values are skipped by `mean`, `median`, `sum` and the others by default.

## Example

```python
import pandas as pd

reviews = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Chennai", "Delhi", "Pune"],
        "rating": [5, 4, 3, 5, 4, 5],
        "minutes_late": [0, 10, 25, 0, 5, 0],
    }
)

print(reviews["city"].value_counts())
print(reviews["rating"].value_counts(normalize=True))
print(reviews["city"].unique())
print(reviews["city"].nunique())
```

```text
city
Pune       3
Delhi      2
Chennai    1
Name: count, dtype: int64
rating
5    0.500000
4    0.333333
3    0.166667
Name: proportion, dtype: float64
['Pune' 'Delhi' 'Chennai']
3
```

Pune appears three times, which is half of all reviews. The `unique()` result is a NumPy array in order of first appearance. Now the summaries:

```python
import pandas as pd

reviews = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Chennai", "Delhi", "Pune"],
        "rating": [5, 4, 3, 5, 4, 5],
        "minutes_late": [0, 10, 25, 0, 5, 0],
    }
)

print(reviews["rating"].mean())
print(reviews["rating"].median())
print(reviews["rating"].mode()[0])
print(reviews["minutes_late"].mean())
print(reviews["minutes_late"].median())
print(reviews[["rating", "minutes_late"]].mean())
```

```text
4.333333333333333
4.5
5
6.666666666666667
2.5
rating          4.333333
minutes_late    6.666667
dtype: float64
```

Notice three things:

1. The mean rating is 4.33, but the most common rating (the mode) is 5.
2. For lateness, the mean (6.67 minutes) is higher than the median (2.5), because a single 25-minute delay pulls the average up. For skewed data, report both.
3. Calling `mean()` on a list of columns gives one result per column.

### Missing values and counts

```python
import numpy as np
import pandas as pd

ratings = pd.Series([5, 4, np.nan, 5])

print(len(ratings))
print(ratings.count())
print(ratings.mean())
print(ratings.value_counts())
print(ratings.value_counts(dropna=False))
```

```text
4
3
4.666666666666667
5.0    2
4.0    1
Name: count, dtype: int64
5.0    2
4.0    1
NaN    1
Name: count, dtype: int64
```

`value_counts()` leaves out missing values unless you pass `dropna=False`. If your counts seem too small, that is often the reason.

## Common mistakes

- **Using `mean()` on text.** You get a `TypeError` or nonsense results. Check `dtypes`; these summaries only make sense for numbers.
- **Treating `mode()` as a single value.** It returns a Series. Use `mode()[0]` for the first one, and expect more than one when there is a tie.
- **Quoting only the mean.** A few extreme values distort it. Look at the median and the minimum and maximum too.
- **Forgetting that `count()` skips missing values.** Use `len(s)` for the number of rows.
- **Believing `unique()` returns a Series.** It returns a NumPy array. Use `nunique()` when only the number matters.

## Try it

For the `reviews` table above, print the share of reviews from Pune as a fraction, using `value_counts(normalize=True)`.

Expected result: `0.5`.

## Recap

- `value_counts()` counts each distinct value, and `normalize=True` turns the counts into shares.
- `unique()` lists the distinct values, and `nunique()` counts them.
- `mean`, `median` and `mode` describe the typical value, and the median resists extreme values.
- Most summaries skip missing values, so `count()` and `len()` can differ.
