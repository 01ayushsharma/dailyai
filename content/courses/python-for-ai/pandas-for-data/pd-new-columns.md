Prerequisites: selecting columns, boolean masks and the NumPy `np.where` idea from the masks lesson in the NumPy module.

## Why this matters

Raw columns are rarely what you need. You have quantity and unit price, but you want the total. You have a rating, but you want the words "good" or "poor". You have a status code, but you want its name. Making new columns from old ones is a daily task, and there is a fast way and a slow way. The slow way, writing a loop over rows, works but can be a hundred times slower and is harder to read.

## The idea

There are four tools, from the simplest to the most flexible:

- **Column arithmetic**: `df["total"] = df["qty"] * df["price"]`. It works on whole columns at once, in the same vectorised way as NumPy.
- **`assign`**: `df.assign(total=df["qty"] * df["price"])` returns a new table with the extra column and leaves the original alone. It suits chains of steps.
- **Conditional values**: `np.where(condition, if_true, if_false)` picks between two values per row. The Pandas method `s.where(condition, other)` keeps the value where the condition is `True` and uses `other` elsewhere. For several categories, `np.select([cond1, cond2], [value1, value2], default=...)` tests the conditions in order.
- **`map` and `apply`**: `s.map({"a": 1, "b": 2})` replaces values using a dictionary, and `s.apply(function)` calls a Python function on each value. Use these when no vectorised form exists.

**Rule of thumb**: reach for arithmetic, `where` or `select` first. Use `apply(function, axis=1)`, which runs Python once per row, only as a last resort.

## Example

```python
import numpy as np
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag"],
        "qty": [3, 2, 5, 1],
        "price": [10, 25, 10, 5],
        "rating": [5, 3, 4, 2],
    }
)

orders["total"] = orders["qty"] * orders["price"]
orders["mood"] = np.where(orders["rating"] >= 4, "happy", "unhappy")
orders["capped_qty"] = orders["qty"].where(orders["qty"] <= 4, 4)

print(orders)
```

```text
      item  qty  price  rating  total     mood  capped_qty
0     chai    3     10       5     30    happy           3
1   coffee    2     25       3     50  unhappy           2
2     chai    5     10       4     50    happy           4
3  tea bag    1      5       2      5  unhappy           1
```

The first line is plain arithmetic. The second used `np.where` to choose a label, and the third kept each quantity up to 4 and replaced larger ones with 4. Now several categories and a lookup:

```python
import numpy as np
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag"],
        "rating": [5, 3, 4, 2],
    }
)

conditions = [orders["rating"] >= 4, orders["rating"] == 3]
labels = ["good", "fair"]
orders["review"] = np.select(conditions, labels, default="poor")

category = {"chai": "hot drink", "coffee": "hot drink", "tea bag": "packaged"}
orders["category"] = orders["item"].map(category)

print(orders)
```

```text
      item  rating review   category
0     chai       5   good  hot drink
1   coffee       3   fair  hot drink
2     chai       4   good  hot drink
3  tea bag       2   poor   packaged
```

`np.select` checked the first condition, then the second, and used `"poor"` for everything else. `map` looked each item up in the dictionary. An item missing from the dictionary would become NaN, which tells you the lookup is incomplete.

### `apply` and why to avoid the row version

```python
import pandas as pd

orders = pd.DataFrame({"qty": [3, 2, 5, 1], "price": [10, 25, 10, 5]})


def line_total(row):
    return row["qty"] * row["price"]


slow = orders.apply(line_total, axis=1)
fast = orders["qty"] * orders["price"]

print(slow.tolist())
print(fast.tolist())
print(slow.equals(fast))
```

```text
[30, 50, 50, 5]
[30, 50, 50, 5]
True
```

Both give the same numbers. `apply(axis=1)` called the Python function once for each row, which becomes slow with many rows, while the arithmetic ran in one step. With four rows you will not notice, but with a million you will.

## Common mistakes

- **Writing a `for` loop over rows to fill a column.** It is slow and long. Use arithmetic, `where` or `select` instead.
- **Forgetting `axis=1` in `df.apply(function)`.** By default `apply` passes whole columns, not rows, so your function sees something different from what you expected.
- **`and` or `or` in a condition.** Use `&` and `|` with brackets round each condition, as in the filtering lesson.
- **`np.select` with conditions that overlap.** The first matching condition wins, so put the most specific one first.
- **Missing items in a `map` dictionary.** They become NaN without any warning. Check with `isna().sum()` afterwards.
- **`SettingWithCopyWarning`.** If you add a column to a filtered table, make an explicit copy first: `subset = df[mask].copy()`.

## Try it

For the first `orders` table, add a column `big_order` that is `"yes"` when the total is 50 or more and `"no"` otherwise, then print how many orders are `"yes"`.

Expected result: `2` (chai with a total of 30 does not count; coffee 50 and chai 50 do).

## Recap

- Arithmetic between columns creates new columns for the whole table at once.
- `np.where` and `Series.where` choose between values by condition, and `np.select` handles several categories in order.
- `map` replaces values using a dictionary, and `apply` runs a function on each value.
- Avoid row loops and `apply(axis=1)` when a vectorised form exists, because they run Python code once per row.
