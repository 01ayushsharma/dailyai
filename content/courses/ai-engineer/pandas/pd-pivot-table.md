A groupby result with two keys is a long list. Often you would rather see a grid, with regions down the side and products across the top. That grid is a **pivot table**: a summary where the values of one column become the rows, the values of another become the columns, and each cell holds an aggregation.

## Building a pivot table

```python
import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North", "East", "South", "East", "North", "South", "West"],
    "product": ["Laptop", "Phone", "Phone", "Laptop", "Laptop", "Phone", "Laptop", "Phone", "Phone"],
    "units": [5, 12, 8, 3, 7, 10, 4, 6, 9],
    "revenue": [6000, 6000, 4000, 3600, 8400, 5000, 4800, 3000, 4500],
})
print(sales.pivot_table(index="region", columns="product", values="revenue", aggfunc="sum"))
```

```text
product   Laptop   Phone
region                  
East      3600.0  5000.0
North    10800.0  4000.0
South     8400.0  9000.0
West         NaN  4500.0
```

The four arguments are:

| Argument | Meaning |
|---|---|
| `index` | column whose values become the rows |
| `columns` | column whose values become the headings |
| `values` | column to aggregate in each cell |
| `aggfunc` | how to combine (default is the mean) |

For each region and product pair, pandas collects the matching rows (a pile, like groupby) and sums their revenue. North Laptop is 6000 + 4800 = 10800. West never sold a Laptop, so that cell is `NaN`, which also turns the numbers into floats.

## Filling gaps and adding totals

`fill_value` replaces empty cells, and `margins=True` adds a row and column of totals:

```python
print(sales.pivot_table(index="region", columns="product", values="revenue",
                        aggfunc="sum", fill_value=0, margins=True, margins_name="Total"))
```

```text
product  Laptop  Phone  Total
region                       
East       3600   5000   8600
North     10800   4000  14800
South      8400   9000  17400
West          0   4500   4500
Total     22800  22500  45300
```

## Pivot table or groupby?

They are two views of one calculation. `groupby(["region", "product"])["revenue"].sum().unstack()` produces the same grid, but `pivot_table` states the layout directly and offers `fill_value` and `margins`. Use groupby for long lists and further processing, and pivot_table for a grid people will read.

If you change `aggfunc="sum"` to `"mean"` or `"count"`, the layout stays and the cell values change. Pass a list such as `values=["units", "revenue"]` for a block of columns per value.

## Common mistakes

- **Forgetting aggfunc.** The default is the mean, so cells silently show averages instead of totals.
- **Unknown column.** `values="price"` raises `KeyError: 'price'` because the table has no such column.
- **Too many categories.** Putting a high-cardinality column (such as customer id) in `columns` makes an unreadable wide table.

## Practice

Build a grid of total `units` per region (rows) and product (columns), with empty cells as 0.

**Solution**

```python
print(sales.pivot_table(index="region", columns="product", values="units",
                        aggfunc="sum", fill_value=0))
```

Same layout as before, but `values="units"` is summed and `fill_value=0` fills West's missing Laptop cell.

## Key takeaways

- A pivot table is a grid: `index` for rows, `columns` for headings, `values` for what to summarise.
- `aggfunc` defaults to the mean, so set it deliberately.
- `fill_value` fills empty combinations and `margins=True` adds totals.
- It is groupby plus a reshape; use whichever reads best.
