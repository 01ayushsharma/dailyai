Orders say which product code was bought, while a catalogue says what each code is called and costs. To see both together, you look each code up in the other table, as if checking a name in two address books. The merge() method does this lookup for every row, joining two tables on a shared column.

## Matching rows on a key

A **key** is the column used to match rows between tables. A **join** is the act of combining tables on a key.

```python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "sku": ["A1", "B2", "A1", "Z9"],
    "qty": [2, 1, 3, 5],
})
catalog = pd.DataFrame({
    "sku": ["A1", "B2", "C3"],
    "name": ["Tea", "Mug", "Kettle"],
    "price": [3.5, 6.0, 25.0],
})
print(orders.merge(catalog, on="sku"))
```

```text
   order_id sku  qty name  price
0         1  A1    2  Tea    3.5
1         2  B2    1  Mug    6.0
2         3  A1    3  Tea    3.5
```

For each order, pandas looks up its `sku` in the catalogue and copies the name and price across. Order 4 (code Z9) has no catalogue match and the catalogue's C3 (Kettle) has no order, so both vanish. That is the default `how="inner"`: keep only keys found in both tables.

## The four join types

The `how` argument decides what happens to unmatched rows:

| how | Keeps | Order 4 (Z9) | Kettle (C3) |
|---|---|---|---|
| `inner` | keys in both tables | dropped | dropped |
| `left` | every row of the left table | kept, name and price NaN | dropped |
| `right` | every row of the right table | dropped | kept, order columns NaN |
| `outer` | every row of both | kept | kept |

The left table is the one before `.merge`, the right table is the one inside it. A left join is the usual choice, such as "all my orders, with catalogue details when available":

```python
print(orders.merge(catalog, on="sku", how="left"))
```

```text
   order_id sku  qty name  price
0         1  A1    2  Tea    3.5
1         2  B2    1  Mug    6.0
2         3  A1    3  Tea    3.5
3         4  Z9    5  NaN    NaN
```

Add `indicator=True` to a merge to get a `_merge` column saying `both`, `left_only` or `right_only`, which is handy for finding unmatched rows. When the key columns have different names, use `left_on="sku", right_on="product_code"`. To match on an index, use `left_index=True` or `right_index=True`.

If both tables have a column with the same name (not the key), pandas keeps both and adds the suffixes `_x` and `_y`. Choose clearer ones with `suffixes=("_old", "_new")`.

## Common mistakes

- **Duplicate keys multiply rows.** If the catalogue lists A1 twice, each A1 order matches both and the result grows from 3 rows to 5. Guard against this with `validate="many_to_one"`, which raises `MergeError: Merge keys are not unique in right dataset; not a many-to-one merge`.
- **Mismatched key types.** Joining text codes to integers raises `ValueError: You are trying to merge on object and int64 columns for key 'sku'`. Convert one side with `astype`.
- **Wrong how.** Using inner when you wanted left silently drops unmatched orders. Compare row counts before and after.
- **Misspelt key.** `on="SKU"` gives `KeyError: 'SKU'`.

## Practice

Keep every catalogue product, with its order details where they exist, and show which rows had no order.

**Solution**

```python
print(orders.merge(catalog, on="sku", how="right", indicator=True))
```

A right join keeps all catalogue rows; `_merge` shows `right_only` for Kettle (never ordered).

## Key takeaways

- merge matches rows by a key, like looking names up in two address books.
- `how` controls unmatched rows: inner (both), left, right, or outer (everything).
- Use `indicator=True` to find unmatched rows and `validate=` to catch duplicate keys.
- Duplicate keys multiply rows, and key dtypes must match.
