## The challenge

A request log records which model served each of ten requests. Find the most frequently used model, how many requests it handled, and its share of all requests as a percentage.

```python
import pandas as pd

requests = pd.DataFrame({
    "request_id": range(1, 11),
    "model": ["gpt-small", "gpt-large", "gpt-small", "embed", "gpt-small",
              "embed", "gpt-large", "gpt-small", "embed", "gpt-large"],
})
```

Goal: print `gpt-small 4 40%` using the data, not by counting by eye.

## Hints

- `value_counts()` already sorts from most to least common, so the winner is first.
- The index of that result holds the model names; `.iloc[0]` reads the first count.
- A share is a count divided by `len(requests)`; format it with `:.0%` inside an f-string.

## Solution

```python
counts = requests["model"].value_counts()
top_model = counts.index[0]
top_count = counts.iloc[0]
share = top_count / len(requests)
print(top_model, top_count, f"{share:.0%}")
```

```text
gpt-small 4 40%
```

Step by step:

1. `value_counts()` produced a Series: `gpt-small` 4, then `embed` 3 and `gpt-large` 3.
2. `counts.index[0]` is the first label, the model name, and `counts.iloc[0]` is the first count.
3. Dividing 4 by 10 rows gives 0.4, and `:.0%` prints it as `40%`.

If you only needed the name, `mode()` is shorter, but it returns every tied value:

```python
print(requests["model"].mode().tolist())
```

```text
['gpt-small']
```

## Why this works

A Series from `value_counts()` stores values in its index and counts in its data, so position 0 is always the leader. Use `mode()` when ties matter, and `value_counts()` when you need the numbers as well. Had `embed` and `gpt-small` tied at four, `mode()` would have listed both.

## Key takeaways

- `value_counts().index[0]` is the most frequent value; `.iloc[0]` is its count.
- Divide a count by `len(df)` for a share.
- `mode()` is the compact option and handles ties.
