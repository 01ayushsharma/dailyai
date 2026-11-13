## The brief

Finance has two months of order lines and a product catalogue, and the numbers disagree. Reconcile them: combine the months, find sales whose product code is missing from the catalogue, find products that never sold, and report revenue by category.

```python
import pandas as pd
catalog = pd.DataFrame({"sku": ["A1", "B1", "B2", "C1"], "name": ["Tea", "Mug", "Kettle", "Pen"],
                        "category": ["Drinks", "Kitchen", "Kitchen", "Stationery"], "price": [3.5, 6.0, 25.0, 1.2]})
jan = pd.DataFrame({"order_id": [1, 2, 3], "sku": ["A1", "B1", "Z9"], "qty": [4, 2, 1]})
feb = pd.DataFrame({"order_id": [4, 5, 6], "sku": ["A1", "Y7", "C1"], "qty": [6, 2, 10]})
```

## What your program must do

1. Stack `jan` and `feb` into one `sales` table with a fresh index and a `month` column.
2. Left-merge sales with the catalogue (`validate="many_to_one"`, `indicator=True`) and print the sales with no catalogue entry.
3. Print the catalogue products that never sold, using a left join from the catalogue with `indicator=True`.
4. For matched sales only, print revenue (qty times price) by category, highest first.

## Hints

- Tag each month before stacking: `jan.assign(month="Jan")`.
- Filter the `_merge` column with `== "left_only"` or `== "both"`.
- For never-sold products, merge in only `sales[["sku"]].drop_duplicates()`, so a sold product is not repeated.
- Use `.copy()` after filtering before adding a column.

## Expected output

```text
   order_id sku
2         3  Z9
4         5  Y7
  sku    name
2  B2  Kettle
category
Drinks        35.0
Kitchen       12.0
Stationery    12.0
Name: revenue, dtype: float64
```

## Solution

```python
sales = pd.concat([jan.assign(month="Jan"), feb.assign(month="Feb")], ignore_index=True)
checked = sales.merge(catalog, on="sku", how="left", validate="many_to_one", indicator=True)
print(checked.loc[checked["_merge"] == "left_only", ["order_id", "sku"]])
coverage = catalog.merge(sales[["sku"]].drop_duplicates(), on="sku", how="left", indicator=True)
print(coverage.loc[coverage["_merge"] == "left_only", ["sku", "name"]])
matched = checked[checked["_merge"] == "both"].copy()
matched["revenue"] = matched["qty"] * matched["price"]
print(matched.groupby("category")["revenue"].sum().sort_values(ascending=False))
```

Walkthrough:

1. concat stacks the months; `assign` records the month first, and `ignore_index=True` gives labels 0 to 5.
2. The left merge keeps all six sales lines. Z9 and Y7 find no catalogue row, so their catalogue columns are NaN and `_merge` says `left_only`. `validate` would stop the merge if the catalogue held a duplicate sku, which would quietly multiply revenue.
3. Starting from the catalogue flips the question. Kettle (B2) has no matching sale, so it is `left_only` there.
4. Revenue only makes sense for matched rows, so filter `_merge == "both"` first. Drinks is 10 Tea at 3.5 = 35.

## Stretch goals

- Do it in one outer merge and count each `_merge` value with `value_counts()`.
- Add a month-by-category grid with `pivot_table`.
- Raise an error listing the order ids if any unknown skus exist.
