Do bigger AI models score higher? A **scatter chart** answers questions like this by plotting one dot per row: one number on the x-axis, another on the y-axis. The overall pattern of the dots shows whether the two numbers move together.

## Drawing it

```python
import pandas as pd
import matplotlib.pyplot as plt

bench = pd.DataFrame({
    "model": list("ABCDEFGHIJ"),
    "params_b": [1, 3, 7, 8, 13, 20, 34, 40, 70, 180],
    "score": [38, 45, 58, 61, 66, 69, 74, 77, 84, 88],
    "cost": [0.1, 0.2, 0.4, 0.4, 0.8, 1.1, 1.8, 2.0, 3.5, 9.0],
})
bench.plot.scatter(x="params_b", y="score", c="cost", colormap="viridis", s=60)
plt.title("Benchmark score vs model size")
plt.xlabel("Parameters (billions)")
plt.ylabel("Benchmark score")
plt.show()
```

Step by step: `x` and `y` name the columns for the axes, so each of the ten models becomes one dot. `c="cost"` colours each dot by a third column (purple for cheap, yellow for expensive, with a colour bar beside the chart), and `s=60` sets the dot size.

What you see: dots rise from the lower left to the upper right, so larger models tend to score higher. The rise is steep at first and flattens to the right: the 180 billion model scores only a little above the 70 billion one, yet it is the brightest (most costly) dot.

## Correlation in one number

The **correlation** measures how closely two columns move together, from -1 (opposite) through 0 (unrelated) to +1 (perfectly together).

```python
print(bench["params_b"].corr(bench["score"]).round(3))
```

```text
0.739
```

A value of 0.739 is a fairly strong positive link. It is below 1 because the curve flattens, so the dots do not sit on one straight line. Correlation is not causation: size and score moving together does not prove size alone causes the score, since better training data or design may be involved.

## Common mistakes

- **Missing y.** `bench.plot.scatter(x="params_b")` raises `TypeError: PlotAccessor.scatter() missing 1 required positional argument: 'y'`.
- **Misspelt column.** `x="params"` gives `KeyError: 'params'`; check `bench.columns`.
- **Reading cause from correlation.** A pattern is a clue, not a proof.
- **Overlapping dots.** With thousands of rows, use a smaller `s` or a histogram.

## Practice

Scatter `cost` (x) against `score` (y) with axis labels.

**Solution**

```python
bench.plot.scatter(x="cost", y="score")
plt.xlabel("Cost per 1M tokens")
plt.ylabel("Benchmark score")
plt.show()
```

Each model is a dot placed by its cost and score; the labels tell the reader what each axis means.

## Key takeaways

- A scatter chart plots one dot per row to show how two numbers relate.
- Use `plot.scatter(x=, y=)`; add `c=` to colour by a third column.
- `corr()` summarises the strength of the link, but correlation is not causation.
- Save a chart to a file with `plt.savefig("name.png")` before `plt.show()`.
