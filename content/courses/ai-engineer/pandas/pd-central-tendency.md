"What is a typical salary?" sounds simple, but "typical" has more than one answer. The **mean**, **median** and **mode** are three ways to describe the centre of a column, and choosing the wrong one can mislead you badly.

## Mean, median and mode

- **Mean**: add everything up and divide by the count (the average).
- **Median**: sort the values and take the middle one; with an even count, the average of the middle two.
- **Mode**: the most common value.

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
salary = employees["salary"]
print(salary.mean())
print(salary.median())
print(employees["department"].mode())
```

```text
60500.0
54000.0
0    Engineering
Name: department, dtype: object
```

Walkthrough: the eight salaries sum to 484,000, and 484,000 divided by 8 is 60,500. Sorted, the middle pair is 52,000 and 56,000, so the median is 54,000. `mode()` always returns a Series, because there can be a tie:

```python
print(employees["city"].mode())
```

```text
0     Leeds
1    London
Name: city, dtype: object
```

Leeds and London each appear three times, so both are modes. Use `.iloc[0]` if you need just one.

## When the mean misleads

The mean is pulled by extreme values called **outliers**. Add one executive earning 400,000 and watch:

```python
with_boss = pd.concat([salary, pd.Series([400000])], ignore_index=True)
print(round(with_boss.mean()))
print(with_boss.median())
```

```text
98222
56000.0
```

One new person lifted the mean by 37,000 and no regular employee earns anywhere near it. The median moved only from 54,000 to 56,000. As a rule: use the median when data is skewed or has outliers, the mean when values are fairly even, and the mode for categories.

## Spread and summaries

Centre is only half the story. `std` (standard deviation) measures how spread out values are, and `min` and `max` give the range. `describe()` gathers them all:

```python
print(salary.min(), salary.max())
print(salary.describe())
```

```text
39000 91000
count        8.000000
mean     60500.000000
std      19835.033941
min      39000.000000
25%      46250.000000
50%      54000.000000
75%      75250.000000
max      91000.000000
Name: salary, dtype: float64
```

The `50%` row is the median. On a DataFrame, `describe()` summarises every numeric column at once.

## Common mistakes

Calling `mean()` on text fails, because text has no average:

```python
# error
employees["city"].mean()
```

```text
TypeError: Could not convert string 'LondonLeedsLondonBristolLeedsLondonBristolLeeds' to numeric
```

Use `mode()` or `value_counts()` for text.

## Practice

Find the median and the mean age of the employees.

**Solution**

```python
print(employees["age"].median(), employees["age"].mean())
```

```text
35.0 35.0
```

The two are identical, which suggests ages have no extreme outliers.

## Key takeaways

- Mean is the average, median the middle value, mode the most common.
- Outliers drag the mean but barely move the median.
- `mode()` can return several values.
- `describe()` gives count, mean, std, min, quartiles and max in one call.
