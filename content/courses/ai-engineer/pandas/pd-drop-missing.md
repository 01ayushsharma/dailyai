Sometimes the simplest way to deal with missing data is to throw away the rows or columns that contain it. The method is `dropna()`, but used carelessly it can delete most of your data, so it is worth learning its settings.

## The default: drop any row with a gap

Think of `dropna()` as a strict inspector: by default, one empty cell in a row and the whole row is rejected. We will use a sensor log again.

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
print(df.dropna())
```

```text
  sensor   site  temp  humidity status
0     s1  north  21.5      40.0     ok
4     s5   east  22.1      38.0     ok
5     s6   east  20.4      41.0     ok
```

Step by step: rows 1, 2 and 3 each had at least one NaN, so they were removed. Only half the data is left, and the index keeps its original labels (0, 4, 5) because rows were filtered, not renumbered. Add `.reset_index(drop=True)` for a fresh 0, 1, 2.

## Controlling what gets dropped

| Parameter | Meaning | Example on this data |
|---|---|---|
| `how="any"` (default) | drop if any value is missing | removes 3 rows |
| `how="all"` | drop only if every value is missing | removes none |
| `subset=[...]` | look only at these columns | `subset=["temp"]` removes 2 rows |
| `thresh=n` | keep rows with at least n real values | `thresh=4` removes only s4 |
| `axis=1` | work on columns instead of rows | drops columns that have gaps |

The most useful setting is `subset`. It says "I only care about missing values in these columns":

```python
print(df.dropna(subset=["temp"])["sensor"].tolist())
print(df.dropna(thresh=4)["sensor"].tolist())
```

```text
['s1', 's3', 's5', 's6']
['s1', 's2', 's3', 's5', 's6']
```

With `subset=["temp"]`, s3 survives even though its humidity is missing, because only `temp` is checked. With `thresh=4`, a row needs four real values out of five; s4 has only two (sensor and site), so only s4 goes. `df.dropna(axis=1)` would drop whole columns instead and keep just `sensor` and `site`.

## Is dropping a good idea?

Dropping is fine when few rows are affected and the gaps look random. It is risky when many rows are lost, or when the missing values mean something (for example, sensors that fail in the cold). Always compare `len(df)` before and after so you know what you gave up.

## Common mistakes

- Calling `df.dropna()` and expecting `df` to change. It returns a new DataFrame; the original still has 6 rows. Assign it: `df = df.dropna()`.
- Using plain `dropna()` on a wide table. One missing value in any column deletes the row; use `subset` to name the columns that matter.
- Confusing `how="all"` with `how="any"`. `all` is far more lenient.
- Forgetting that `axis=1` removes columns, often more than you expected.

## Practice

Keep only rows that have both `temp` and `humidity`, and renumber them.

**Solution**

```python
clean = df.dropna(subset=["temp", "humidity"]).reset_index(drop=True)
print(clean["sensor"].tolist(), clean.index.tolist())
```

```text
['s1', 's5', 's6'] [0, 1, 2]
```

`subset` limits the check to the two readings, and `reset_index(drop=True)` renumbers the survivors from 0.

## Key takeaways

- `dropna()` returns a new object and removes any row with a gap by default.
- Use `subset` to check only the columns that matter, and `thresh` to set a minimum number of real values.
- `how="all"` drops only fully empty rows; `axis=1` drops columns.
- Compare row counts before and after dropping.
