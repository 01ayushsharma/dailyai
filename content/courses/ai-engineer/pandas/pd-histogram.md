A table of 60 response times is hard to read; a picture is not. A **histogram** shows how a set of numbers is distributed: it cuts the range into bins (the ranges you met with cut) and draws a bar whose height is the number of values in each bin.

## Your first histogram

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)
latency = pd.Series(rng.normal(800, 150, 60).round(0), name="latency_ms")

latency.plot.hist(bins=8, edgecolor="black")
plt.title("Response latency of an AI endpoint")
plt.xlabel("Latency (ms)")
plt.ylabel("Number of requests")
plt.show()
```

The random generator with seed 42 makes the 60 latencies (centred near 800 ms) the same every run. pandas draws through matplotlib, so `plt.title`, `plt.xlabel` and `plt.ylabel` label the chart, and `plt.show()` displays it. To keep the picture, call `plt.savefig("latency.png")` before `plt.show()`.

What you see: the x-axis is latency in milliseconds, running from about 507 to 1121, and the y-axis counts requests. Eight bars form a hump, tallest in the middle (about 14 requests near 850 ms) and shrinking towards both ends (1 or 2 requests). To confirm the shape in numbers, np.histogram gives the same bin counts:

```python
counts, edges = np.histogram(latency, bins=8)
print(counts)
```

```text
[ 2  3 12 12 14 12  4  1]
```

## What a histogram tells you

- **Centre:** where most values sit.
- **Spread:** how wide the values range.
- **Shape:** symmetrical, skewed, or with two humps (two different groups mixed together).
- **Outliers:** isolated bars far from the rest, such as the single request above 1044 ms.

## Choosing bins

| bins | Effect |
|---|---|
| too few (3) | bars are fat, the shape is lost: `[14 35 11]` |
| about 8 to 15 | the main shape is visible |
| too many (30) | many bars with 0 or 1 values, so the chart looks noisy |

Start near 10 and adjust. Pass `bins=[500, 700, 900, 1100, 1300]` for custom edges.

## Common mistakes

- **Plotting text.** `pd.Series(["a", "b"]).plot.hist()` raises `TypeError: no numeric data to plot`. Histograms need numbers.
- **No labels.** Without a title and axis labels nobody knows the unit. Always add them.
- **Reading a histogram as a time series.** The x-axis is the value, not the order of the rows.

## Practice

Draw a histogram of `latency` with 5 bins, a title and the label "Latency (ms)".

**Solution**

```python
latency.plot.hist(bins=5, edgecolor="black")
plt.title("Latency, 5 bins")
plt.xlabel("Latency (ms)")
plt.show()
```

`bins=5` makes five wider bars; the plt calls add the title and label.

## Key takeaways

- A histogram counts how many values fall into each numeric bin.
- Use `series.plot.hist(bins=...)` and label the title, x-axis and y-axis.
- Try a few bin counts; too few hides the shape, too many adds noise.
- Read centre, spread, shape and outliers.
