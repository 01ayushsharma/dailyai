You do not always have a file to load. Often the data comes from an API response, a loop or a list you typed by hand, and you need to turn it into a DataFrame yourself. Pandas accepts several shapes of Python data, and which one you pick mostly depends on how your data is arranged.

## From a dict of lists (column by column)

Each key is a column name and each list holds that whole column. This is the shape we have used so far:

```python
import pandas as pd

runs = {
    "model": ["small", "medium", "large"],
    "tokens": [350, 820, 1500],
}
df = pd.DataFrame(runs)
print(df)
```

```text
    model  tokens
0   small     350
1  medium     820
2   large    1500
```

Every list must have the same length, because each row needs one value per column.

## From a list of dicts (row by row)

JSON from an API usually looks like this: one dict per record. Each dict becomes a row, and the keys become columns.

```python
tickets = [
    {"ticket": 101, "priority": "high"},
    {"ticket": 102, "priority": "low", "owner": "Ana"},
]
print(pd.DataFrame(tickets))
```

```text
   ticket priority owner
0     101     high   NaN
1     102      low   Ana
```

The first record had no `owner`, so pandas filled the gap with `NaN` (short for "not a number", pandas' marker for a missing value). Handling missing data comes later in this course.

## From a list of lists

When rows are plain lists, you must name the columns yourself with `columns=`, in the same order as the values:

```python
rows = [
    ["Asha", "Engineering", 72000],
    ["Ben", "Sales", 48000],
]
print(pd.DataFrame(rows, columns=["name", "department", "salary"]))
```

```text
   name   department  salary
0  Asha  Engineering   72000
1   Ben        Sales   48000
```

## Choosing your own index

By default the index is `0, 1, 2, ...`. Pass `index=` to use meaningful labels instead:

```python
df = pd.DataFrame(runs, index=["run-a", "run-b", "run-c"])
print(df)
```

```text
        model  tokens
run-a   small     350
run-b  medium     820
run-c   large    1500
```

You can now look rows up by label with `df.loc["run-b"]`; we cover `loc` properly in the next chapter.

## Common mistakes

Lists of different lengths cannot form a table: `pd.DataFrame({"model": ["small", "large"], "tokens": [350]})` raises `ValueError: All arrays must be of the same length`. Make every column the same length. Passing only single values fails with `If using all scalar values, you must pass an index`; wrap each value in a list, such as `{"model": ["small"]}`.

## Practice

Build a DataFrame from a list of two dicts with keys `city` and `temp`: London 14, Leeds 12.

**Solution**

```python
weather = [{"city": "London", "temp": 14}, {"city": "Leeds", "temp": 12}]
print(pd.DataFrame(weather).shape)
```

```text
(2, 2)
```

Each dict is a row and the shared keys are the columns.

## Key takeaways

- Dict of lists is column-wise; list of dicts is row-wise.
- A list of lists needs `columns=` to name the columns.
- Missing keys in a list of dicts become `NaN`.
- Use `index=` for meaningful row labels.
