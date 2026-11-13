## The brief

A retailer sends eight orders and wants three small tables for a dashboard: revenue per region, a region-by-product grid, and orders grouped by size. Each order has a region, product, units and unit price.

```python
import pandas as pd
sales = pd.DataFrame({
    "region": ["North", "North", "South", "South", "East", "East", "North", "South"],
    "product": ["Laptop", "Phone", "Laptop", "Tablet", "Phone", "Tablet", "Tablet", "Phone"],
    "units": [3, 10, 5, 8, 12, 6, 7, 11],
    "price": [1200, 500, 1200, 300, 500, 300, 300, 500],
})
```

## What your program must do

1. Add a `revenue` column (units times price).
2. Print total revenue and order count per region, highest revenue first.
3. Print a region-by-product revenue grid with totals, empty cells shown as 0.
4. Add an `order_size` column with qcut (Small, Medium, Large) and print the order count and total revenue for each size.

## Hints

- Named aggregation: `total=("revenue", "sum")`.
- For the grid, use `fill_value=0`, `margins=True` and `margins_name="Total"`.
- Group by the qcut column with `observed=True`, then `reset_index()`.

## Expected output

```text
        total  orders
region               
South   13900       3
North   10700       3
East     7800       2
product  Laptop  Phone  Tablet  Total
region                               
East          0   6000    1800   7800
North      3600   5000    2100  10700
South      6000   5500    2400  13900
Total      9600  16500    6300  32400
  order_size  count    sum
0      Small      3   6300
1     Medium      2   8600
2      Large      3  17500
```

## Solution

```python
sales["revenue"] = sales["units"] * sales["price"]
by_region = sales.groupby("region").agg(total=("revenue", "sum"), orders=("revenue", "count"))
print(by_region.sort_values("total", ascending=False))
print(sales.pivot_table(index="region", columns="product", values="revenue",
                        aggfunc="sum", fill_value=0, margins=True, margins_name="Total"))
sales["order_size"] = pd.qcut(sales["revenue"], q=3, labels=["Small", "Medium", "Large"])
print(sales.groupby("order_size", observed=True)["revenue"].agg(["count", "sum"]).reset_index())
```

Walkthrough:

1. Multiplying two columns works row by row, so every order gets its revenue.
2. groupby makes one pile per region; each pile is summed and counted, then sorted so the biggest region leads.
3. pivot_table lays the same piles out as a grid. East sold no Laptops, so its cell shows the 0 from `fill_value`. The Total row and column add up to the grand total of 32400, a quick sanity check.
4. qcut ranks the eight revenues and cuts them into three groups of similar size, so "Large" means the top third rather than a fixed amount. The last groupby summarises each band.

## Stretch goals

- Swap qcut for cut with your own edges and compare the counts.
- Add each order's share of its region total with `transform("sum")`.
- Keep only regions above 10000 revenue with `filter`.
