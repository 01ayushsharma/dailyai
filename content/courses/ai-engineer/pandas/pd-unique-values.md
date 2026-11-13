A first question about any column is: what different values does it contain, and how often does each appear? Which departments exist? How many cities? Which model name shows up most in a log? Pandas has four tools for this, and you will reach for them constantly.

## unique and nunique

`unique()` lists each distinct value once, in the order it first appears. `nunique()` counts them.

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
print(employees["department"].unique())
print(employees["department"].nunique())
```

```text
['Engineering' 'Sales' 'Support' 'Marketing']
4
```

Eight rows, but only four different departments. The first result is a NumPy array (pandas' underlying number-crunching container), which is why there are no commas.

## value_counts

`value_counts()` goes further and counts how many rows have each value, sorted from most to least common:

```python
print(employees["department"].value_counts())
```

```text
department
Engineering    3
Sales          2
Support        2
Marketing      1
Name: count, dtype: int64
```

Walkthrough: pandas groups identical values, counts each group, then sorts the counts in descending order. The result is itself a Series whose index is the distinct values. Add `normalize=True` to get each share of the total instead of a count:

```python
print(employees["department"].value_counts(normalize=True))
```

```text
department
Engineering    0.375
Sales          0.250
Support        0.250
Marketing      0.125
Name: proportion, dtype: float64
```

Three out of eight is 0.375, so Engineering is 37.5% of staff. Multiply by 100 for percentages.

## drop_duplicates

`drop_duplicates()` removes repeated rows, keeping the first one. On a DataFrame it compares the columns you select:

```python
print(employees[["department", "city"]].drop_duplicates())
```

```text
    department     city
0  Engineering   London
1        Sales    Leeds
3      Support  Bristol
7    Marketing    Leeds
```

Rows 2, 4, 5 and 6 repeat a department-and-city pair already seen, so they vanish. Notice that the index keeps the original labels `0, 1, 3, 7`; it does not renumber.

| Tool | Returns |
| --- | --- |
| `unique()` | the distinct values |
| `nunique()` | how many distinct values |
| `value_counts()` | each value with its count |
| `drop_duplicates()` | the table without repeated rows |

## Common mistakes

`unique()` and `value_counts()` belong to a Series. On a whole DataFrame you get an error:

```python
# error
employees.unique()
```

```text
AttributeError: 'DataFrame' object has no attribute 'unique'
```

Select a column first: `employees["city"].unique()`. Also remember `unique()` gives an array, so `len(...)` works but `.head()` does not.

## Practice

How many employees work in each city, and how many cities are there?

**Solution**

```python
print(employees["city"].value_counts())
print(employees["city"].nunique())
```

```text
city
London     3
Leeds      3
Bristol    2
Name: count, dtype: int64
3
```

`value_counts` gives the headcount per city and `nunique` counts the cities.

## Key takeaways

- `unique()` lists distinct values; `nunique()` counts them.
- `value_counts()` shows frequency, most common first; `normalize=True` gives proportions.
- `drop_duplicates()` keeps the first of each repeated row and does not renumber the index.
- These are Series methods, so pick a column first.
