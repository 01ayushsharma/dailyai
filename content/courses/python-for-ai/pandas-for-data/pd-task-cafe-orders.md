## Goal

Turn one day of messy cafe orders into answers: clean the orders, add the hour of the day, attach prices from a menu, summarise revenue and tips by hour and by category, and draw a chart of the busiest hours. You will use loading, cleaning, dates, merging, grouping and plotting together.

## Scenario

Imran runs a small cafe. His till exports every order of the day as a CSV: an order number, the time it was placed, a short item code, the quantity and the tip. The export is untidy. One order was written twice, some item codes have stray spaces or lower-case letters, one quantity says "n/a", and a few tips are blank. Prices live in a separate menu file. Imran wants to know which hours are busiest, how much each hour and each category earned, and how much customers tipped. He will use the answers to plan staff for the evening rush.

## Starter code

Save this as `cafe_orders.py`. It holds both files as text and loads them. It runs, but does nothing else yet.

```python
# cafe_orders.py - starter for the cafe orders analysis
import io

import matplotlib.pyplot as plt
import pandas as pd

orders_csv = """order_id,placed,code,qty,tip
1,2025-03-03 08:05,CH,2,0
2,2025-03-03 08:20,CF,1,5
3,2025-03-03 08:40, ch ,3,
4,2025-03-03 09:10,SM,2,0
4,2025-03-03 09:10,SM,2,0
6,2025-03-03 12:30,CF,2,10
7,2025-03-03 12:45,SW,1,0
8,2025-03-03 13:05,CH,n/a,0
9,2025-03-03 13:15,SW,2,5
10,2025-03-03 17:50,CH,4,0
11,2025-03-03 18:05,CF,1,
12,2025-03-03 18:20,SM,3,0
13,2025-03-03 18:45,CH,2,5
14,2025-03-03 18:55,CF,1,0
"""

menu_csv = """code,name,category,price
CH,Masala chai,Drinks,20
CF,Coffee,Drinks,40
SM,Samosa,Snacks,15
SW,Sandwich,Snacks,60
"""

orders = pd.read_csv(io.StringIO(orders_csv), parse_dates=["placed"])
menu = pd.read_csv(io.StringIO(menu_csv))
print(orders.shape, menu.shape)

# TODO steps 1 to 5 go below this line
```

The `placed` column is already a real date and time, because of `parse_dates`. The CSV text is held in a string so that you need no extra files. In a real project you would pass a file name instead.

## Steps

1. **Clean the orders.** Print `Duplicate rows: <count>` using `duplicated().sum()`, then drop the duplicates. Strip the spaces from `code` and make it upper case. Convert `qty` with `pd.to_numeric(..., errors="coerce")`, print `Unreadable quantities: <count>`, drop those rows, and convert `qty` to `"int64"`. Fill the missing tips with 0. Print `Rows after cleaning: <count>`.
2. **Add the hour.** Create a column `hour` from `placed` using the `.dt` accessor.
3. **Merge the menu.** Merge the menu into the orders on `code`, with `how="left"`, `validate="many_to_one"` and `indicator=True`. Print `Unmatched rows: <count>` using the `_merge` column. Add a column `revenue` equal to `qty` times `price`.
4. **Summarise.** With named aggregation, build `by_hour` with the columns `orders` (count of `order_id`), `revenue` (sum) and `tips` (sum), grouped by `hour`. Build `by_category` with `revenue` and `tips` grouped by `category`. Print both.
5. **Find and plot the busiest hour.** Print `Busiest hour: <hour>` using `idxmax()` on the `orders` column of `by_hour`. Draw a bar chart of orders per hour with a title and both axes labelled, save it as `orders_per_hour.png`, close the figure and print `Chart saved: True` if the file exists (use `pathlib.Path(...).exists()`).

## Expected output

```text
(14, 5) (4, 4)
Duplicate rows: 1
Unreadable quantities: 1
Rows after cleaning: 12
Unmatched rows: 0
      orders  revenue  tips
hour                       
8          3      140   5.0
9          1       30   0.0
12         2      140  10.0
13         1      120   5.0
17         1       80   0.0
18         4      165   5.0
          revenue  tips
category               
Drinks        420  20.0
Snacks        255   5.0
Busiest hour: 18
Chart saved: True
```

The tips are decimals because the blank tips made the column a decimal type. That is fine. The file `orders_per_hour.png` appears in the folder where you ran the script.

## Self-check

- [ ] The duplicated order 4 appears only once after cleaning, and the order with the quantity "n/a" is gone.
- [ ] Every `code` is upper case with no spaces, so the merge leaves no unmatched rows.
- [ ] `revenue` is `qty * price` for each row, and the totals of `by_hour` and `by_category` are both 675.
- [ ] You wrote no loops over rows and did not use `apply(axis=1)`.
- [ ] The chart has a title and labels on both axes, and the figure was closed after saving.

## Stretch goal

Work out tips as a share of revenue for each category (`tips / revenue`), round it to 3 decimal places and print the result.

Expected result:

```text
category
Drinks    0.048
Snacks    0.020
dtype: float64
```
