One aggregation is rarely enough. A manager wants the total, the average and the order count side by side, and perhaps each row's share of its group. This lesson covers agg(), transform() and filter(), which let groupby do all of that.

## Several results at once with agg

Pass a list of function names to `agg()` to get one column per function. For clearer headings, use **named aggregation**: `new_name=("column", "function")`, which also lets each column use a different function.

```python
import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North", "East", "South", "East", "North", "South", "West"],
    "product": ["Laptop", "Phone", "Phone", "Laptop", "Laptop", "Phone", "Laptop", "Phone", "Phone"],
    "units": [5, 12, 8, 3, 7, 10, 4, 6, 9],
    "revenue": [6000, 6000, 4000, 3600, 8400, 5000, 4800, 3000, 4500],
})
summary = sales.groupby("region").agg(
    total_revenue=("revenue", "sum"),
    avg_units=("units", "mean"),
    orders=("product", "count"),
)
print(summary)
```

```text
        total_revenue  avg_units  orders
region                                  
East             8600   6.500000       2
North           14800   5.666667       3
South           17400   8.333333       3
West             4500   9.000000       1
```

Each keyword becomes a result column. The tuple says which column to read and which function to apply. Use `sales.groupby("region")["revenue"].agg(["sum", "mean"])` if you only need several functions on one column.

To rank the result, sort it afterwards with `summary.sort_values("total_revenue", ascending=False)`, which puts South (17400) first and West (4500) last.

## transform: keep every row

`agg` shrinks each pile to one row. **transform** calculates per group but returns a value for every original row, so the answer lines up with the source table. That is perfect for "share of group total".

```python
sales["share"] = sales["revenue"] / sales.groupby("region")["revenue"].transform("sum")
print(sales[["region", "revenue", "share"]].round(2).head(4))
```

```text
  region  revenue  share
0  North     6000   0.41
1  South     6000   0.34
2  North     4000   0.27
3   East     3600   0.42
```

Row 0 is North's 6000 divided by North's total of 14800, which is 0.41. West has one row, so its share is 1.00.

## filter: keep or drop whole groups

`filter()` takes a function that returns True or False for each group, and keeps the rows of groups that pass:

```python
big = sales.groupby("region").filter(lambda g: g["revenue"].sum() > 10000)
print(big["region"].unique())
```

```text
['North' 'South']
```

East and West total under 10000, so all their rows disappear.

## Common mistakes

| Method | Rows returned | Use it for |
|---|---|---|
| `agg` | one per group | summary tables |
| `transform` | same as original | per-row group statistics |
| `filter` | whole groups kept | dropping small groups |

- **Misspelt function.** `agg(total=("revenue", "total"))` raises `AttributeError: 'SeriesGroupBy' object has no attribute 'total'`. Use real names like `"sum"`.
- **Using agg when you need transform.** Assigning an `agg` result back to the table misaligns rows; use `transform`.
- **Quoting the tuple wrongly.** Write `name=("column", "func")`, not `name="column"`.

## Practice

Rank the regions by `avg_units`, highest first.

**Solution**

```python
print(summary.sort_values("avg_units", ascending=False))
```

`sort_values` works on the summary like any DataFrame; West (9.0) comes first.

## Key takeaways

- Named aggregation gives readable column names and different functions per column.
- `transform` returns one value per original row, ideal for shares and group-relative scores.
- `filter` keeps or drops entire groups by a rule.
- Finish with `sort_values` to rank group results.
