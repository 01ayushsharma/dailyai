To see how something changes over time, such as daily token usage, draw a **line chart**: time runs along the x-axis, the measurement along the y-axis, and a line joins the points in order. pandas does this in one call when the DataFrame has a datetime index.

## A line per column

```python
import pandas as pd
import matplotlib.pyplot as plt

tokens = pd.DataFrame(
    {
        "model_a": [120, 135, 150, 140, 170, 190, 185, 210],
        "model_b": [80, 95, 90, 120, 150, 160, 200, 260],
    },
    index=pd.date_range("2024-03-01", periods=8, freq="D"),
)
tokens.plot.line(marker="o")
plt.title("Daily tokens used (thousands)")
plt.xlabel("Date")
plt.ylabel("Tokens (thousands)")
plt.legend(title="Model")
plt.show()
```

Step by step: the index (dates) becomes the x-axis, and each column becomes one line, so two models give two lines. `marker="o"` puts a dot on every day so you can see the individual data points. The **legend** is the key that says which colour is which model.

What you see: both lines climb from left to right. Model A starts higher (120 against 80) and rises steadily, while Model B is flatter at first and then climbs steeply. They cross between 6 and 7 March, when Model B overtakes with 260 against 210 on the last day.

## Choosing the chart

| Chart | Best for | Example |
|---|---|---|
| line | change over time | daily token use |
| histogram | distribution of one number | latency spread |
| scatter | relationship between two numbers | size against score |

## Variations

- One line only: `tokens["model_a"].plot()` (the default kind is a line).
- Fewer points: weekly totals come from `tokens.resample("W").sum()`, which adds the days in each week and gives a smoother chart.
- Dates as a normal column: pass `x="day", y="model_a"` to `plot.line`.

## Common mistakes

- **Dates not sorted or not datetime.** If the date column is text, the axis shows strings in table order. Convert with `pd.to_datetime` and sort by date first.
- **Date left as a column.** With the dates in a column, the x-axis becomes 0, 1, 2 unless you pass `x="date"`.
- **Mixing scales.** Putting tokens (thousands) and cost (pennies) on one axis flattens the smaller line; plot them separately.

## Practice

Plot only `model_b` as a line with a title "Model B tokens".

**Solution**

```python
tokens["model_b"].plot.line(marker="o")
plt.title("Model B tokens")
plt.show()
```

Selecting one column gives a Series, which draws a single line against the datetime index.

## Key takeaways

- A line chart shows change over time; use a datetime index for the x-axis.
- Each DataFrame column becomes its own line, with a legend to tell them apart.
- Sort by date, and use `resample` to summarise over weeks or months.
- Always label the title, axes and legend.
