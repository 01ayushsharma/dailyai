## Why this matters

A table of numbers hides the story. Sales may be rising, one drink may dominate, or one delivery time may be wildly different from the rest, and you will see it in a chart long before you see it in a list. Pandas can draw the common charts with one method call. It uses a plotting library called **Matplotlib** underneath, so you also get Matplotlib's controls for titles, labels and saving files.

## The idea

Install Matplotlib once (the pinned version matches the other lessons):

```bash
python -m pip install "matplotlib==3.10.*"
```

Every Pandas table or column has a `.plot` accessor:

- `df.plot(kind="line")` draws one line per column, with the index along the bottom. It suits values that change over time.
- `df.plot(kind="bar")` draws bars, one per index label. It suits comparing a few categories.
- `s.plot(kind="hist", bins=10)` draws a **histogram**: it cuts the numbers into ranges and shows how many values fall in each. It shows the shape of one column.
- `df.plot(kind="scatter", x="a", y="b")` draws one dot per row to show whether two columns move together.

Each call returns an **axes** object, usually called `ax`, which is the drawing area. Use it to add details: `ax.set_title(...)`, `ax.set_xlabel(...)` and `ax.set_ylabel(...)`. Always label axes and say what the numbers mean.

To keep a chart, call `plt.savefig("name.png")` before closing it, where `plt` is `matplotlib.pyplot`. In a normal script, `plt.show()` opens a window instead. On a computer or server with no screen, saving to a file is the way to go. Call `plt.close()` after each chart so that charts do not pile up on top of each other.

## Example

### A line chart and a bar chart

```python
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd

cups = pd.DataFrame(
    {
        "chai": [30, 28, 35, 40, 52, 61, 58],
        "coffee": [12, 15, 14, 18, 25, 30, 27],
    },
    index=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
)

ax = cups.plot(kind="line", marker="o", title="Cups sold per day")
ax.set_xlabel("Day")
ax.set_ylabel("Cups")
plt.savefig("cups_line.png", dpi=120, bbox_inches="tight")
plt.close()

ax = cups.sum().plot(kind="bar", title="Cups sold in the week", color="#4c72b0")
ax.set_ylabel("Cups")
plt.savefig("cups_bar.png", dpi=120, bbox_inches="tight")
plt.close()

print(Path("cups_line.png").exists(), Path("cups_bar.png").exists())
```

```text
True True
```

Two image files appeared in the folder where you ran the script. Open them with any image viewer. The line chart has two lines because the table has two columns, and the bar chart has two bars because `cups.sum()` is a Series with two labels.

### A histogram and a scatter plot side by side

```python
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd

deliveries = pd.DataFrame(
    {
        "minutes": [22, 25, 31, 28, 45, 19, 35, 27, 52, 24, 30, 38],
        "rating": [5, 5, 4, 4, 2, 5, 3, 4, 2, 5, 4, 3],
    }
)

fig, (left, right) = plt.subplots(1, 2, figsize=(8, 3))

deliveries["minutes"].plot(kind="hist", bins=5, ax=left, title="Delivery time")
left.set_xlabel("Minutes")

deliveries.plot(kind="scatter", x="minutes", y="rating", ax=right, title="Time and rating")
right.set_xlabel("Minutes")
right.set_ylabel("Rating")

fig.tight_layout()
fig.savefig("deliveries.png", dpi=120)
plt.close(fig)

print(Path("deliveries.png").exists())
print(deliveries["minutes"].corr(deliveries["rating"]).round(2))
```

```text
True
-0.96
```

`plt.subplots(1, 2)` made one figure with two axes. We passed each one to a plot through `ax=`. The histogram shows that most deliveries took 20 to 35 minutes, with a few slow ones. The scatter plot shows the slow ones getting low ratings, and the correlation of about minus 0.96 (a number from -1 to 1 that measures how two columns move together) agrees. A strong link is a clue, not proof that one causes the other.

## Common mistakes

- **Nothing appears, or the window flashes shut.** In a script, `plt.show()` is needed to open a window, and `plt.savefig` is needed to keep a file. Save before you call `show`, because showing can clear the figure.
- **Charts drawn on top of each other.** You forgot `plt.close()`, so the next plot reuses the same figure. Close each chart after saving it.
- **A line chart with a messy bottom axis.** The index is not sorted or is not dates. Sort first, or use a bar chart for categories.
- **Unlabelled axes.** A chart without a title and axis labels forces the reader to guess. Always add them.
- **`ModuleNotFoundError: No module named 'matplotlib'`.** Install it with the pinned command in this lesson, in the same Python you use to run the script.
- **Too many bars or categories.** More than about ten bars becomes unreadable. Group or take the top few with `nlargest`.

## Try it

Using the `cups` table, draw a bar chart of the weekly total for `coffee` only by plotting `cups["coffee"]` against the days. Give it a title and a y-axis label, save it as `coffee_bar.png` and print whether the file exists.

Expected result: the line `True`, and a bar chart with seven bars, with the highest on Saturday.

## Recap

- `df.plot(kind=...)` draws line, bar, histogram and scatter charts from a table or column.
- Use line charts for change over time, bars for categories, histograms for the shape of one column and scatter plots for two columns.
- The returned `ax` lets you set the title and axis labels, which every chart needs.
- Save with `plt.savefig`, close with `plt.close()`, and pass `ax=` to place several charts in one figure.
