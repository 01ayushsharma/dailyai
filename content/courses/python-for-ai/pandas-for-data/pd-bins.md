Prerequisites: the group-by lesson in this module. This lesson is optional.

## Why this matters

Exact numbers are often too detailed for a summary. A report on customers does not need 4,213 different ages. It needs "under 25", "25 to 40" and "over 40". Turning a number column into a few ordered groups, called **binning**, is how you build such groups. Pandas has two tools: `cut` when you choose the edges, and `qcut` when you want groups of equal size.

## The idea

- `pd.cut(values, bins=[0, 10, 20, 30])` puts each value in an interval defined by the edges. By default each interval **includes its right edge and excludes its left**: `(0, 10]` holds 10 but not 0. Pass `right=False` to flip that, giving `[0, 10)`.
- Add `labels=[...]` to name the bins. You need one label fewer than there are edges.
- Values outside every interval become NaN, so choose the lowest and highest edges to cover your data. Use `float("inf")` as the top edge for "and above".
- `pd.qcut(values, q=3)` cuts at **quantiles**, so each group holds roughly the same number of rows. `q=4` gives quartiles and `q=3` gives thirds.

The result is a column of the **category** type, remembering the order of the bins. Counting it with `value_counts()` sorts by size, so add `.sort_index()` to see the bins in their natural order.

## Example

```python
import pandas as pd

ages = pd.Series([19, 23, 25, 31, 38, 40, 44, 52, 61])

groups = pd.cut(
    ages,
    bins=[0, 24, 40, float("inf")],
    labels=["under 25", "25 to 40", "over 40"],
)

print(groups.tolist())
print(groups.value_counts().sort_index())
```

```text
['under 25', 'under 25', '25 to 40', '25 to 40', '25 to 40', '25 to 40', 'over 40', 'over 40', 'over 40']
under 25    2
25 to 40    4
over 40     3
Name: count, dtype: int64
```

The age 24 would be in the first bin and 25 in the second. The edge 40 is included in the middle bin because the right edge is included. Now equal-sized groups:

```python
import pandas as pd

spend = pd.Series([50, 60, 80, 90, 120, 150, 400, 900, 1200])

thirds = pd.qcut(spend, q=3, labels=["low", "middle", "high"])

print(thirds.value_counts().sort_index())
print(spend.groupby(thirds, observed=True).mean())
```

```text
low       3
middle    3
high      3
Name: count, dtype: int64
low        63.333333
middle    120.000000
high      833.333333
dtype: float64
```

`qcut` made three groups of three customers each, even though the values are very uneven. A fixed-width `cut` would have put most of these customers in one bin. The last line shows binning feeding a group-by. Passing `observed=True` tells Pandas to include only the bins that appear. Pandas 2.2 warns if you leave it out when grouping by a category column, because the default is changing in a later release.

## Common mistakes

- **`ValueError: Bin labels must be one fewer than the number of bin edges`.** Four edges make three bins, so give three labels.
- **NaN in the result.** A value fell outside all bins, for example a 0 with edges starting at 0 and the default right-closed bins. Widen the edges or use `right=False`.
- **Choosing `cut` for skewed data.** If most rows land in one bin, use `qcut`, or choose the edges by hand.
- **Reading `value_counts` in the wrong order.** It sorts by count. Add `.sort_index()` for the natural order of the bins.
- **Leaving out `observed=True` in a group-by.** You get a `FutureWarning` in Pandas 2.2 and, later, a change in behaviour.
- **Duplicate quantile edges.** `qcut` fails when many values are identical. Use `duplicates="drop"` or `cut`.

## Try it

Bin `pd.Series([5, 15, 25, 35])` with `cut` using the edges `[0, 10, 30, 50]` and the labels `["small", "medium", "large"]`, and print the labels as a list.

Expected result: `['small', 'medium', 'medium', 'large']`.

## Recap

- `cut` bins by edges you choose, `qcut` bins by quantiles so that groups have similar sizes.
- By default each `cut` bin includes its right edge, and `right=False` flips that.
- Values outside the edges become NaN, so check the lowest and highest edges.
- Use `observed=True` when grouping by a binned column in Pandas 2.2.
