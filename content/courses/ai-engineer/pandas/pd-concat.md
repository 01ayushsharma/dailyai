Data rarely arrives in one piece: January orders in one file, February in another. The concat() function glues DataFrames together, like stacking two sheets of paper on top of each other (adding rows) or placing them side by side (adding columns).

## Stacking rows

```python
import pandas as pd

jan = pd.DataFrame({"order_id": [101, 102, 103], "product": ["Tea", "Mug", "Tea"], "qty": [2, 1, 5]})
feb = pd.DataFrame({"order_id": [201, 202], "product": ["Kettle", "Mug"], "qty": [1, 4]})
print(pd.concat([jan, feb]))
```

```text
   order_id product  qty
0       101     Tea    2
1       102     Mug    1
2       103     Tea    5
0       201  Kettle    1
1       202     Mug    4
```

By default concat joins along `axis=0`, meaning down the rows. It lines up columns by name and keeps each table's original index, so labels 0 and 1 now appear twice. Add `ignore_index=True` to renumber from 0 to 4. To remember where rows came from, use `keys`:

```python
named = pd.concat([jan, feb], keys=["jan", "feb"])
print(named.loc["feb"])
```

```text
   order_id product  qty
0       201  Kettle    1
1       202     Mug    4
```

The keys add an outer index level, so `loc["feb"]` returns just February.

## Mismatched columns

When tables have different columns, concat keeps them all and fills the gaps with NaN:

```python
feb2 = feb.assign(coupon=["SAVE5", "NONE"])
print(pd.concat([jan, feb2], ignore_index=True))
```

```text
   order_id product  qty coupon
0       101     Tea    2    NaN
1       102     Mug    1    NaN
2       103     Tea    5    NaN
3       201  Kettle    1  SAVE5
4       202     Mug    4   NONE
```

January has no `coupon` column, so its rows get NaN. Use `join="inner"` to keep only the columns both tables share, which here drops `coupon`.

## Side by side

| Argument | Meaning |
|---|---|
| `axis=0` (default) | stack rows, align columns by name |
| `axis=1` | place side by side, align rows by index |
| `ignore_index=True` | renumber the result 0, 1, 2 ... |
| `keys=[...]` | label each source table |
| `join="inner"` | keep only shared labels |

## Common mistakes

- **Duplicate index labels.** Without `ignore_index=True`, `both.loc[0]` returns two rows (orders 101 and 201), not one.
- **Wrong axis.** `pd.concat([jan, feb], axis=1)` lines rows up by index, not by meaning. The result has duplicate column names and NaN where February is shorter. Use axis=1 only for tables describing the same rows.
- **Using concat to look things up.** If you need to match rows by a key, such as sku, use merge (next lesson).

## Practice

Combine `jan` and `feb` into one table with a fresh index and a column `month` saying which table each row came from.

**Solution**

```python
both = pd.concat([jan.assign(month="Jan"), feb.assign(month="Feb")], ignore_index=True)
print(both)
```

`assign` adds the month label to each table before stacking, and `ignore_index=True` removes the duplicate index.

## Key takeaways

- concat stacks DataFrames: rows by default (`axis=0`), columns with `axis=1`.
- Use `ignore_index=True` to avoid duplicate row labels, or `keys` to label sources.
- Columns missing from one table become NaN; `join="inner"` keeps only shared columns.
- concat glues by position and name; to match by a key, use merge.
