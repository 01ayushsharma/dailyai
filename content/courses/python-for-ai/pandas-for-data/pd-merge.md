Prerequisites: the group-by lesson in this module, and a working idea of keys (a column that identifies a row, like an order number).

## Why this matters

Data usually lives in more than one table. Orders are in one file and the prices are in a menu. Customers are in one file and their cities are in another. To answer a question that needs both, you must combine them. Pandas does two kinds of combining. **Stacking** puts tables with the same columns on top of each other (this month's orders under last month's). **Merging** puts tables side by side by matching a key, as a lookup does. A wrong merge is quiet, because it gives rows that look plausible, so this lesson also shows how to check the result.

## The idea

**Stacking:** `pd.concat([a, b], ignore_index=True)` appends the rows of `b` below `a`. Columns are matched by name, and `ignore_index=True` renumbers the rows from 0.

**Merging:** `left.merge(right, on="key", how="inner")` matches rows where the key columns are equal. The `how` option decides what happens to rows without a match:

- `"inner"` (default) keeps only rows whose key appears in **both** tables.
- `"left"` keeps every row of the left table and fills NaN where the right table has no match.
- `"right"` does the same for the right table.
- `"outer"` keeps every row of both.

If the key columns have different names, use `left_on="code", right_on="item_code"`. If both tables have a column with the same non-key name, Pandas adds the suffixes `_x` and `_y`; change them with `suffixes=(...)`.

Two options help you check the result:

- `validate="many_to_one"` stops with an error if the key is not unique in the right table. Other values are `"one_to_one"` and `"one_to_many"`.
- `indicator=True` adds a column `_merge` showing whether each row came from `left_only`, `right_only` or `both`.

## Example

```python
import pandas as pd

jan = pd.DataFrame({"order": [1, 2], "item": ["chai", "coffee"]})
feb = pd.DataFrame({"order": [3, 4], "item": ["chai", "tea bag"]})

both = pd.concat([jan, feb], ignore_index=True)
print(both)
```

```text
   order     item
0      1     chai
1      2   coffee
2      3     chai
3      4  tea bag
```

Now a merge with a menu, where a lookup does not match every row:

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "order": [1, 2, 3, 4],
        "item": ["chai", "coffee", "chai", "samosa"],
        "qty": [3, 2, 5, 1],
    }
)
menu = pd.DataFrame(
    {
        "item": ["chai", "coffee", "tea bag"],
        "price": [10, 25, 5],
    }
)

inner = orders.merge(menu, on="item", how="inner")
left = orders.merge(menu, on="item", how="left")

print(inner)
print(left)
```

```text
   order    item  qty  price
0      1    chai    3     10
1      2  coffee    2     25
2      3    chai    5     10
   order    item  qty  price
0      1    chai    3   10.0
1      2  coffee    2   25.0
2      3    chai    5   10.0
3      4  samosa    1    NaN
```

The inner merge quietly lost order 4, because `samosa` is not on the menu. The left merge kept it, with a missing price. Which one is right depends on your question, but you should know the difference. Next, checking:

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "order": [1, 2, 3, 4],
        "item": ["chai", "coffee", "chai", "samosa"],
        "qty": [3, 2, 5, 1],
    }
)
menu = pd.DataFrame(
    {
        "item": ["chai", "coffee", "tea bag"],
        "price": [10, 25, 5],
    }
)

checked = orders.merge(menu, on="item", how="left", validate="many_to_one", indicator=True)
print(checked["_merge"].value_counts())
print(len(orders), len(checked))
print(checked[checked["_merge"] == "left_only"])
```

```text
_merge
both          3
left_only     1
right_only    0
Name: count, dtype: int64
4 4
   order    item  qty  price     _merge
3      4  samosa    1    NaN  left_only
```

`indicator` showed that three rows matched and one did not, and the row count stayed at 4, which is what we expect when each order has one menu entry. The last line lists the unmatched row so you can decide what to do.

### When a key repeats

```python
import pandas as pd

orders = pd.DataFrame({"order": [1, 2], "item": ["chai", "chai"]})
menu = pd.DataFrame({"item": ["chai", "chai"], "price": [10, 12]})

print(len(orders.merge(menu, on="item")))
```

```text
4
```

The menu lists chai twice, so every chai order matched both rows and the result grew from 2 rows to 4. Adding `validate="many_to_one"` would have stopped with a `MergeError` and told you.

## Common mistakes

- **More rows than you started with.** Duplicate keys on the right side multiply rows. Check `len` before and after, or use `validate`.
- **Fewer rows than you expected.** The default inner merge drops rows without a match. Use `how="left"` if you want to keep all rows of the main table.
- **Keys that look equal but are not.** `"Chai "` and `"chai"` do not match. Clean the key columns first with the `.str` methods, and make sure both sides have the same type (a number on one side and text on the other gives no matches or an error).
- **Columns ending in `_x` and `_y`.** Both tables had a column with the same name. Rename one first, or pass `suffixes`.
- **Stacking tables with different column names.** `concat` matches by name, so differently named columns create NaN-filled columns. Rename first.

## Try it

Merge the `orders` and `menu` tables above with a left merge, and print the total revenue (quantity times price) using the `sum` of the resulting column. Missing prices should count as nothing.

Expected result: `130.0` (3 times 10, plus 2 times 25, plus 5 times 10, with the samosa ignored).

## Recap

- `concat` stacks tables with the same columns, and `merge` matches rows on a key.
- `how` decides what happens to unmatched rows: `inner` drops them, `left` keeps the left table's rows with NaN, `outer` keeps all.
- Always compare row counts before and after a merge, and use `validate=` and `indicator=True` to check it.
- Clean and match the key columns first, since text differences and duplicate keys cause the quiet errors.
