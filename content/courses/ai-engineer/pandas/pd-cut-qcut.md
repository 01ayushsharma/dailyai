Models, customers and orders often arrive as raw numbers, but reports speak in labels such as "low", "medium" and "high". Turning numbers into categories is called **binning**: a **bin** is a range of values (like 0 to 60) that gets one label. pandas offers cut() for ranges you choose and qcut() for ranges that hold equal numbers of rows.

## cut: you choose the edges

```python
import pandas as pd

models = pd.DataFrame({
    "model": list("ABCDEFGHIJ"),
    "score": [42, 55, 61, 68, 73, 77, 81, 86, 90, 95],
})
models["tier"] = pd.cut(models["score"], bins=[0, 60, 80, 100], labels=["Low", "Medium", "High"])
print(models["tier"].value_counts())
```

```text
tier
Medium    4
High      4
Low       2
Name: count, dtype: int64
```

The list `[0, 60, 80, 100]` holds four **edges**, which make three bins: 0 to 60, 60 to 80 and 80 to 100. By default each bin is open on the left and closed on the right, written (0, 60], so 60 itself is Low and 61 is Medium. Without `labels`, you would get interval names like `(0, 60]`.

## qcut: equal-sized groups

qcut splits by rank, so each bin gets roughly the same number of rows. These cut points are called quantiles.

```python
models["quality"] = pd.qcut(models["score"], q=3, labels=["Bottom", "Middle", "Top"])
print(models["quality"].value_counts())
```

```text
quality
Bottom    4
Middle    3
Top       3
Name: count, dtype: int64
```

Ten rows cannot split evenly into three, so one bin gets the extra row.

| | cut | qcut |
|---|---|---|
| You provide | bin edges | number of groups |
| Bin widths | as you set | vary with the data |
| Rows per bin | uneven | roughly equal |
| Best for | meaningful thresholds (pass mark, price band) | rankings (top third, quartiles) |

## Tuning cut

- `right=False` makes bins closed on the left: `[60, 80)` puts 60 into Medium.
- `include_lowest=True` includes the very first edge, which matters when a value equals it.
- The labelled result is an **ordered categorical**, so comparisons work: `models[models["tier"] >= "Medium"]` keeps eight rows.

## Common mistakes

- **Bins that miss values.** Values outside the outer edges become NaN silently: `pd.cut([42, 105], bins=[50, 80, 100])` returns `[NaN, NaN]`. Make the first edge below your minimum and the last above your maximum, or use `float("inf")`.
- **Wrong label count.** You need exactly one label per bin, so one fewer than the number of edges, or pandas raises a ValueError.
- **Using cut when you want equal groups.** If one bin ends up nearly empty, switch to qcut.

## Practice

Use cut to label `score` as "Fail" (up to 50) or "Pass" (above 50, up to 100).

**Solution**

```python
print(pd.cut(models["score"], bins=[0, 50, 100], labels=["Fail", "Pass"]).value_counts())
```

Three edges give two bins, and each gets one label.

## Key takeaways

- A bin is a numeric range with one label; cut and qcut make them.
- cut uses edges you choose, qcut uses quantiles so groups are about equal in size.
- Bins are right-closed by default; change with `right=False`.
- Values outside your edges become NaN, so check coverage.
