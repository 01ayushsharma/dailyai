Real questions are rarely "what is the total?" - they are "what is the total for each region?". The groupby() method answers that by splitting a table into groups, calculating something for each group, and combining the answers into a new table.

## The idea: split, apply, combine

Imagine a stack of sales receipts. You sort them into piles, one per region, then add up each pile. That is **split-apply-combine**. The thing you calculate for each pile is called an **aggregation**: a function such as sum or mean that turns many values into one.

```python
import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North", "East", "South", "East", "North", "South", "West"],
    "product": ["Laptop", "Phone", "Phone", "Laptop", "Laptop", "Phone", "Laptop", "Phone", "Phone"],
    "units": [5, 12, 8, 3, 7, 10, 4, 6, 9],
    "revenue": [6000, 6000, 4000, 3600, 8400, 5000, 4800, 3000, 4500],
})
print(sales.groupby("region")["revenue"].sum())
```

```text
region
East      8600
North    14800
South    17400
West      4500
Name: revenue, dtype: int64
```

Step by step: `groupby("region")` makes four piles (East, North, South, West). `["revenue"]` says which column to look at. `.sum()` adds each pile, and the group names become the index of the result. North, for example, holds 6000 + 4000 + 4800 = 14800.

## Several keys and other functions

Pass a list to group by more than one **key** (a column whose values define the groups). Each distinct combination becomes a pile.

```python
print(sales.groupby(["region", "product"])["units"].sum())
```

```text
region  product
East    Laptop      3
        Phone      10
North   Laptop      9
        Phone       8
South   Laptop      7
        Phone      18
West    Phone       9
Name: units, dtype: int64
```

West has no Laptop pile, so no row appears. Swap `sum()` for another function and only the last step changes:

| Method | Answers |
|---|---|
| `sum()` / `mean()` | total / average of the column |
| `count()` | non-missing values in the column |
| `size()` | rows in each group, missing or not |
| `nunique()` | distinct values in the column |

For example, `sales.groupby("region").size()` gives East 2, North 3, South 3, West 1 rows, and `["product"].nunique()` gives East 2, North 2, South 2, West 1 distinct products.

## Getting a normal table back

The result above has `region` as its index. Add `reset_index()` (or pass `as_index=False` to groupby) to turn it back into an ordinary column:

```python
print(sales.groupby("region")["revenue"].sum().reset_index())
```

```text
  region  revenue
0   East     8600
1  North    14800
2  South    17400
3   West     4500
```

## Common mistakes

- **Wrong column name.** Names are case-sensitive: `groupby("Region")` fails with `KeyError: 'Region'`. Check `sales.columns`.
- **Averaging text columns.** `sales.groupby("region").mean()` aggregates every column, including `product`, and fails with `TypeError: agg function failed [how->mean,dtype->object]`. Select the numeric column first, as above.
- **Forgetting reset_index().** The group labels sit in the index, so `result["region"]` raises a KeyError. Reset the index first.

## Practice

Count the orders in each region.

**Solution**

```python
print(sales.groupby("region").size())
```

`size()` counts the rows in each pile: East 2, North 3, South 3, West 1.

## Key takeaways

- groupby is split-apply-combine: pile by key, aggregate each pile, join the results.
- Choose the column to aggregate with `["column"]` before the function.
- `size()` counts rows, `count()` counts non-missing values, `nunique()` counts distinct ones.
- Use `reset_index()` or `as_index=False` when you want group labels as a normal column.
