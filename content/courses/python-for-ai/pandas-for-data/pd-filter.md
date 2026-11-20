## Why this matters

"Show me only the orders of three or more cups." "Which plants cost between 40 and 55 rupees?" "How many deliveries were late?" Asking questions like these is the most common thing you do with a table. If you read the NumPy module, you have seen the idea already: a comparison gives one `True` or `False` per item, and that **boolean mask** picks the rows. Pandas uses the same idea on columns, with a few extra helpers.

## The idea

A comparison on a column, such as `df["qty"] >= 3`, gives a Series of `True` and `False` with the same index as the table. Putting that mask inside brackets keeps the rows that are `True`: `df[mask]`.

To combine conditions, use `&` (and), `|` (or) and `~` (not), with **each condition in its own brackets**. The Python words `and`, `or` and `not` do not work on whole columns.

Two helpers save typing:

- `s.isin([a, b, c])` is `True` where the value is in the list. It replaces a long chain of `==` joined by `|`.
- `s.between(low, high)` is `True` where the value is from low to high, **including both ends** by default.

Because `True` counts as 1, `mask.sum()` is the number of matching rows and `mask.mean()` is the share. To read or change one column of the matching rows, use `df.loc[mask, "column"]`.

## Example

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag", "coffee"],
        "qty": [3, 2, 5, 1, 4],
        "price": [10, 25, 10, 5, 25],
    }
)

big = orders["qty"] >= 3
print(big)
print(orders[big])
print(big.sum())
```

```text
0     True
1    False
2     True
3    False
4     True
Name: qty, dtype: bool
     item  qty  price
0    chai    3     10
2    chai    5     10
4  coffee    4     25
3
```

The index of the result keeps the original row numbers (0, 2 and 4), which shows where each row came from. Now combining conditions:

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag", "coffee"],
        "qty": [3, 2, 5, 1, 4],
        "price": [10, 25, 10, 5, 25],
    }
)

chai_big = orders[(orders["item"] == "chai") & (orders["qty"] >= 4)]
cheap_or_small = orders[(orders["price"] < 10) | (orders["qty"] < 3)]
not_coffee = orders[~(orders["item"] == "coffee")]
hot_drinks = orders[orders["item"].isin(["chai", "coffee"])]
mid_qty = orders[orders["qty"].between(2, 4)]

print(chai_big)
print(cheap_or_small)
print(len(not_coffee), len(hot_drinks), len(mid_qty))
```

```text
   item  qty  price
2  chai    5     10
      item  qty  price
1   coffee    2     25
3  tea bag    1      5
3 4 3
```

### Reading and changing matching rows

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag", "coffee"],
        "qty": [3, 2, 5, 1, 4],
        "price": [10, 25, 10, 5, 25],
    }
)

coffee = orders["item"] == "coffee"
print(orders.loc[coffee, "qty"].sum())

orders.loc[coffee, "price"] = 30
print(orders)
```

```text
6
      item  qty  price
0     chai    3     10
1   coffee    2     30
2     chai    5     10
3  tea bag    1      5
4   coffee    4     30
```

`loc` with a mask and a column name is the safe way to change values only where a condition holds. The mask and the column go inside one pair of brackets.

### Using `and` by mistake

```python
# This code fails on purpose.
import pandas as pd

orders = pd.DataFrame({"qty": [3, 2, 5], "price": [10, 25, 10]})
print(orders[(orders["qty"] > 2) and (orders["price"] < 20)])
```

```text
Traceback (most recent call last):
  File "demo.py", line 5, in <module>
    print(orders[(orders["qty"] > 2) and (orders["price"] < 20)])
  ... (lines inside Pandas left out)
ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all().
```

Python's `and` wants one `True` or `False`, but a column holds many. Use `&`, with brackets round each condition.

## Common mistakes

- **`ValueError: The truth value of a Series is ambiguous.`** You used `and`, `or`, `not` or `if` on a column. Use `&`, `|` and `~`, or `.any()` and `.all()` to ask whether at least one or all values are true.
- **Missing brackets in `df["a"] > 1 & df["b"] < 5`.** The `&` binds more tightly than the comparisons, which gives a confusing error. Write `(df["a"] > 1) & (df["b"] < 5)`.
- **Using `==` with a list.** `df["item"] == ["chai", "coffee"]` does not mean "either of these". Use `isin`.
- **Expecting a new numbering.** A filtered table keeps the old index. Add `.reset_index(drop=True)` when you want rows numbered from 0 again.
- **Changing a filtered copy.** `orders[mask]["price"] = 30` may not change the original. Use `orders.loc[mask, "price"] = 30`.

## Try it

From the `orders` table above, print how many rows are for `tea bag` or have a quantity above 4.

Expected result: `2` (the tea bag row and the row with a quantity of 5).

## Recap

- A comparison on a column gives a boolean mask, and `df[mask]` keeps the rows where it is `True`.
- Combine conditions with `&`, `|` and `~`, with brackets round each one.
- `isin` tests membership in a list, and `between` tests a range including both ends.
- `mask.sum()` counts matches, and `df.loc[mask, "col"]` reads or changes a column on the matching rows.
