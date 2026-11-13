Sometimes you do not want to drop rows, you want to fix values: cap an outlier, hide a negative number, or blank out unreliable readings. The where() and mask() methods replace values based on a condition while keeping the table's shape.

## where keeps what is True

`where(condition, other)` keeps a value where the condition is True and replaces it with `other` where it is False. The default `other` is NaN. Here token counts per request are capped at 2000:

```python
import pandas as pd

usage = pd.DataFrame({
    "model": ["small", "small", "medium", "medium", "large", "large"],
    "tokens": [420, 1800, 950, 2600, 700, 5200],
})
usage["capped"] = usage["tokens"].where(usage["tokens"] <= 2000, other=2000)
print(usage)
```

```text
    model  tokens  capped
0   small     420     420
1   small    1800    1800
2  medium     950     950
3  medium    2600    2000
4   large     700     700
5   large    5200    2000
```

Step by step: `usage["tokens"] <= 2000` makes a True/False series. For each row where it is True, the original value stays. Where it is False (2600 and 5200), the `other` value 2000 is used. No rows are removed.

## mask is the mirror image

`mask(condition)` replaces values where the condition is True. It is where() with the test flipped:

```python
print(usage["tokens"].mask(usage["tokens"] > 2000))
```

```text
0     420.0
1    1800.0
2     950.0
3       NaN
4     700.0
5       NaN
Name: tokens, dtype: float64
```

The two large values became NaN, and the series turned into floats because NaN is a float. You can then use fillna from the missing-data lessons.

## Whole DataFrames

where works on every cell of a DataFrame. This turns negative scores into zero:

```python
scores = pd.DataFrame({"a": [0.9, -0.2, 0.5], "b": [-1.0, 0.7, 0.3]})
print(scores.where(scores >= 0, 0))
```

```text
     a    b
0  0.9  0.0
1  0.0  0.7
2  0.5  0.3
```

| Tool | Keeps | Replaces | Row count |
|---|---|---|---|
| `df[condition]` | rows where True | drops others | shrinks |
| `where(cond, other)` | values where True | the rest with `other` | same |
| `mask(cond, other)` | values where False | the True ones with `other` | same |

For text labels, `np.where(condition, "high", "ok")` is a common one-line alternative.

## Common mistakes

- **Thinking where filters rows.** `usage["tokens"].where(usage["tokens"] > 2000)` keeps all six rows and fills the other four with NaN. To drop rows, use `usage[usage["tokens"] > 2000]`, which gives a (2, 4) shape.
- **Reversing the condition.** where keeps True values, so describe what to keep. If you think in terms of what to replace, use mask.
- **Surprise floats.** Any NaN turns an integer column into floats; apply `astype(int)` after filling.

## Practice

Replace `tokens` values below 500 with 500 (a minimum charge), without removing rows.

**Solution**

```python
print(usage["tokens"].where(usage["tokens"] >= 500, other=500))
```

Values of 500 or more are kept; 420 fails the test and becomes 500.

## Key takeaways

- where keeps values that meet the condition and replaces the rest with `other` (NaN by default).
- mask does the opposite: it replaces values where the condition is True.
- Both keep the original shape, unlike boolean filtering.
- Define what to keep for where, and what to replace for mask.
