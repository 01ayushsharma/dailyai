## The brief

The customer success team at a small AI software company wants to send a thank-you offer to its VIP customers. A customer counts as a VIP when they have spent at least 1,000, placed at least 5 orders, are in the UK or Ireland, and are not on a free trial. Trials are excluded because they have not really committed yet. You have the account table below. Your job is to find the VIPs with a combined filter, then prove you get the same answer with `query()`.

```python
import pandas as pd

customers = pd.DataFrame({
    "name": ["Acme Labs", "Birch & Co", "Cobalt AI", "Delta Retail",
             "Echo Health", "Fjord Media", "Gamma Bank", "Helix Bio"],
    "plan": ["pro", "basic", "enterprise", "trial", "pro", "basic", "enterprise", "pro"],
    "orders": [14, 3, 22, 6, 9, 11, 17, 4],
    "total_spend": [2400, 310, 5200, 1250, 980, 1500, 7800, 1900],
    "country": ["UK", "Ireland", "UK", "UK", "UK", "Ireland", "UK", "Germany"],
})
```

## What your program must do

1. Build a mask for each rule: spend, orders, country and plan.
2. Combine the four masks into one `is_vip` mask.
3. Print how many VIPs there are, then their name, plan and total spend.
4. Repeat the filter with `query()`, using variables for the thresholds.
5. Print whether the two results are identical.

## Hints

- Combine masks with `&`, and keep each condition in its own parentheses (or store each mask in a variable first).
- `isin(["UK", "Ireland"])` handles the country rule; `~` or `!=` handles "not a trial".
- In `query()`, use `@variable` for thresholds, and `in @countries` for a list stored in a variable.
- `DataFrame.equals(other)` returns `True` when two tables hold the same values and index.

## Expected output

```text
VIP customers: 4
          name        plan  total_spend
0    Acme Labs         pro         2400
2    Cobalt AI  enterprise         5200
5  Fjord Media       basic         1500
6   Gamma Bank  enterprise         7800
Query result matches: True
```

## Solution

```python
big_spender = customers["total_spend"] >= 1000
frequent = customers["orders"] >= 5
local = customers["country"].isin(["UK", "Ireland"])
paying = customers["plan"] != "trial"

is_vip = big_spender & frequent & local & paying
vips = customers.loc[is_vip, ["name", "plan", "total_spend"]]
print("VIP customers:", len(vips))
print(vips)

min_spend = 1000
countries = ["UK", "Ireland"]
vips_q = customers.query(
    "total_spend >= @min_spend and orders >= 5 and country in @countries and plan != 'trial'"
)[["name", "plan", "total_spend"]]
print("Query result matches:", vips.equals(vips_q))
```

Walkthrough:

1. Each rule became a named mask. Naming them makes the combined line easy to read, and it avoids the parentheses mistakes that cause "truth value of a Series is ambiguous".
2. `&` kept only rows that are `True` in all four masks. Birch & Co fails on spend, Delta Retail fails on being a trial, Echo Health on spend, and Helix Bio on country and orders.
3. `loc[is_vip, [...]]` chose the VIP rows and the three columns in one step; the original labels 0, 2, 5 and 6 stay.
4. `query()` expressed the same rules as text, where `and` is allowed and `@` pulls in the Python variables. Because both results have the same rows, columns and index, `equals` gives `True`.

## Stretch goals

- Print the average `total_spend` of the VIPs with `vips["total_spend"].mean()`.
- Find "almost VIPs": customers who pass every rule except the spend limit, using `~big_spender` combined with the other masks.
- Put the thresholds in a small function `find_vips(df, min_spend, min_orders)` that returns the filtered table.
