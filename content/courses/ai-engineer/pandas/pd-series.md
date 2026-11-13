Pandas is the Python library for working with tables of data, and almost every data job in AI starts with it: benchmark results, token logs, support tickets. Its smallest building block is the **Series**. Think of a Series as one column from a spreadsheet, where every value also carries a label.

## Your first Series

A Series holds a list of values plus an **index**, the labels that name each value. Here are accuracy scores for four models:

```python
import pandas as pd

scores = pd.Series(
    [82.5, 77.0, 91.2, 68.4],
    index=["model-a", "model-b", "model-c", "model-d"],
    name="accuracy",
)
print(scores)
```

```text
model-a    82.5
model-b    77.0
model-c    91.2
model-d    68.4
Name: accuracy, dtype: float64
```

What pandas did: the left column is the index (the labels), the right column is the values. The last line shows the Series `name` and its **dtype** (data type), here `float64`, meaning 64-bit decimal numbers. Without `index=`, pandas labels the rows `0, 1, 2, ...`.

You can also build a Series from a dict, where the keys become the index: `pd.Series({"req-1": 420, "req-2": 1310})` gives an `int64` Series labelled `req-1` and `req-2`.

## Looking inside

| Attribute | What it gives you |
| --- | --- |
| `.index` | the labels |
| `.values` | the data as a NumPy array |
| `.dtype` | the data type |
| `.name` | the Series name |

## Picking values and doing arithmetic

Use a label in square brackets to get one value, or `.iloc[0]` to pick by position (the first item is 0).

```python
print(scores["model-c"])
print(scores.iloc[0])
```

```text
91.2
82.5
```

Arithmetic is **vectorised**: one operation is applied to every value, with no loop needed:

```python
print((scores + 5).tolist())
print(scores.describe())
```

```text
[87.5, 82.0, 96.2, 73.4]
count     4.000000
mean     79.775000
std       9.575098
min      68.400000
25%      74.850000
50%      79.750000
75%      84.675000
max      91.200000
Name: accuracy, dtype: float64
```

`describe()` is a one-call summary: how many values, the average, spread (`std`), smallest, quartiles and largest. A **quartile** marks the point below which 25%, 50% or 75% of the values fall.

## Common mistakes

Asking for a label that does not exist raises a `KeyError`:

```python
# error
print(scores["model-z"])
```

```text
KeyError: 'model-z'
```

Check `scores.index` for the exact spelling.

## Practice

Create a Series of three prices, `[4.5, 12.0, 7.25]`, labelled `"a"`, `"b"`, `"c"`, and double each.

**Solution**

```python
prices = pd.Series([4.5, 12.0, 7.25], index=["a", "b", "c"])
print((prices * 2).tolist())
```

```text
[9.0, 24.0, 14.5]
```

Multiplying the Series applies the factor to every value and keeps the labels.

## Key takeaways

- A Series is one labelled column: values plus an index, a name and a dtype.
- Select by label with `s["x"]` and by position with `s.iloc[0]`.
- Arithmetic is vectorised, so no loops are needed.
- `describe()` summarises a numeric Series in one call. Next you will stack Series side by side into a DataFrame.
