## The brief

The shop owner wants a one-page visual report for May 2024. You will build 30 days of visits, orders and revenue (fixed seed, so your numbers match), then save three charts as PNG files: how revenue is distributed, how it moves over time, and how it relates to visits.

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
rng = np.random.default_rng(42)
visits = rng.integers(40, 120, size=30)
sales = pd.DataFrame({"visits": visits}, index=pd.date_range("2024-05-01", periods=30, freq="D"))
sales["orders"] = (visits * rng.uniform(0.15, 0.35, size=30)).round().astype(int)
sales["revenue"] = sales["orders"] * rng.integers(20, 60, size=30)
```

## What your program must do

1. Save `revenue_hist.png`: a histogram of daily revenue with 6 bins, a title and both axis labels.
2. Save `revenue_line.png`: a line chart of revenue by date, with markers, title and labels.
3. Save `revenue_scatter.png`: visits (x) against revenue (y), coloured by orders, with title and labels.
4. Print the visits-revenue correlation and the best day with its revenue.

## Hints

- Call `plt.savefig("file.png")` before `plt.close()`; saving after closing gives a blank image.
- `plt.close()` after each chart stops the next one drawing on top.
- The dates are already the index, so `plot.line` uses them for the x-axis.
- `idxmax()` returns the index label (the date) of the largest value.

## Expected output

```text
corr 0.54
best day: 2024-05-08 1551
```

## Solution

```python
sales["revenue"].plot.hist(bins=6, edgecolor="black")
plt.title("Distribution of daily revenue")
plt.xlabel("Revenue per day")
plt.ylabel("Number of days")
plt.savefig("revenue_hist.png")
plt.close()
sales["revenue"].plot.line(marker="o")
plt.title("Daily revenue, May 2024")
plt.xlabel("Date")
plt.ylabel("Revenue")
plt.savefig("revenue_line.png")
plt.close()
sales.plot.scatter(x="visits", y="revenue", c="orders", colormap="viridis")
plt.title("Revenue vs site visits")
plt.xlabel("Site visits")
plt.ylabel("Revenue")
plt.savefig("revenue_scatter.png")
plt.close()
print("corr", round(sales["visits"].corr(sales["revenue"]), 2))
print("best day:", sales["revenue"].idxmax().date(), sales["revenue"].max())
```

What each chart shows:

1. **Histogram:** revenue per day runs from 290 to 1551. The tallest bar covers about 710 to 920 (10 days), and a right-hand tail of about five days passes 1340. Most days are modest, a few are big.
2. **Line chart:** revenue jumps up and down from day to day with no steady trend. The highest point is 8 May. A dot marks each day.
3. **Scatter chart:** one dot per day. The dots drift upwards to the right but loosely, matching the correlation of 0.54: busier days tend to earn more, but visits are far from the whole story. The dot colour shows orders.

## Stretch goals

- Print weekly totals with `sales["revenue"].resample("W").sum()` and chart them.
- Add a 7-day average line with `sales["revenue"].rolling(7).mean().plot.line()`.
- Put all three charts on one figure with `plt.subplots(1, 3, figsize=(15, 4))`.
