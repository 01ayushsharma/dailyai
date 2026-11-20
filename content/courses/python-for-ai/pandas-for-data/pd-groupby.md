Prerequisites: selecting columns and the summary methods from the first chapter of this module.

## Why this matters

"What were the total sales in each city?" "Which item has the highest average order?" "How many orders did each rider deliver?" Each question takes one big table and asks for one answer per group. Doing this with loops and dictionaries is long and easy to get wrong. A **group-by** answers it in one line, and it is probably the single most useful Pandas operation for analysis.

## The idea

`df.groupby("column")` follows the pattern **split, apply, combine**:

1. **Split** the rows into groups that share a value in the column (one group per city, say).
2. **Apply** a summary to each group, such as a sum, an average or a count.
3. **Combine** the results into a new table with one row per group.

The group-by on its own does nothing visible. You must pick the column to summarise and the summary to apply: `df.groupby("city")["revenue"].sum()`.

For several summaries at once, use `agg`:

- A list of names: `agg(["sum", "mean", "count"])` gives one column per summary.
- **Named aggregation**: `agg(total=("revenue", "sum"), orders=("revenue", "count"))`. Each keyword becomes a column in the result, built from a pair of (input column, summary). This is the clearest form, because you choose the output names.

Group by a list of columns to get one group per combination: `groupby(["city", "item"])`. The group labels become the index of the result. Add `.reset_index()` (or `as_index=False`) to turn them back into ordinary columns.

`size()` counts the rows in each group, including rows with missing values, while `count()` counts only the known values in a column.

## Example

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
        "qty": [3, 2, 1, 4, 5, 2],
        "revenue": [30, 20, 25, 100, 50, 20],
    }
)

print(sales.groupby("city")["revenue"].sum())
print(sales.groupby("city")["revenue"].agg(["sum", "mean", "count"]))
```

```text
city
Chennai     20
Delhi      120
Pune       105
Name: revenue, dtype: int64
         sum  mean  count
city                     
Chennai   20  20.0      1
Delhi    120  60.0      2
Pune     105  35.0      3
```

Groups are sorted by their label. Pune has three orders totalling 105 rupees, so its mean is 35. Now named results:

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
        "qty": [3, 2, 1, 4, 5, 2],
        "revenue": [30, 20, 25, 100, 50, 20],
    }
)

summary = sales.groupby("city").agg(
    orders=("revenue", "count"),
    total=("revenue", "sum"),
    avg_qty=("qty", "mean"),
)
print(summary)
print(summary.sort_values("total", ascending=False).head(1))
```

```text
         orders  total  avg_qty
city                           
Chennai       1     20      2.0
Delhi         2    120      3.0
Pune          3    105      3.0
       orders  total  avg_qty
city                         
Delhi       2    120      3.0
```

Notice three things:

1. The result is an ordinary DataFrame whose index is the city names, so everything from earlier lessons (sorting, filtering, `loc`) works on it.
2. Each output column has the name you gave it, with no guessing.
3. Combining this with `sort_values` answers "which city earned most?" in two lines.

### Two keys and a flat table

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
        "revenue": [30, 20, 25, 100, 50, 20],
    }
)

by_two = sales.groupby(["city", "item"])["revenue"].sum()
print(by_two)

flat = sales.groupby(["city", "item"], as_index=False)["revenue"].sum()
print(flat)
```

```text
city     item  
Chennai  chai       20
Delhi    chai       20
         coffee    100
Pune     chai       80
         coffee     25
Name: revenue, dtype: int64
      city    item  revenue
0  Chennai    chai       20
1    Delhi    chai       20
2    Delhi  coffee      100
3     Pune    chai       80
4     Pune  coffee       25
```

The first result has a two-level index (city and item), which is hard to filter. The flat version has ordinary columns, and is usually what you want for the next step.

## Common mistakes

- **Printing `<pandas...DataFrameGroupBy object at ...>`.** A group-by needs a summary after it. Add `.sum()`, `.mean()`, `.count()` or `.agg(...)`.
- **A `TypeError` when taking the mean of everything.** If the table has text columns, `groupby("city").mean()` tries to average them. Pick the columns you want first: `groupby("city")[["qty", "revenue"]].mean()`.
- **Rows with a missing key vanish.** Rows whose group column is NaN are dropped silently. Pass `dropna=False` to keep them as their own group.
- **Confusing `size()` and `count()`.** `size()` counts rows; `count()` counts non-missing values in each column, so the two differ when there are gaps.
- **Trying to filter the result by column.** After a plain `groupby("city")[...].sum()`, `city` is the index, not a column. Use `reset_index()` or `as_index=False` first.

## Try it

From the `sales` table above, find the total quantity of chai and coffee: group by `item`, and sum `qty`.

Expected result: `chai 12` and `coffee 5`, in a Series sorted by item name.

## Recap

- `groupby` splits the rows into groups, applies a summary to each group and combines the results.
- A summary such as `sum`, `mean` or `count` must follow the group-by.
- Named aggregation, `agg(name=("column", "summary"))`, builds clearly labelled result columns.
- Group by a list for several keys, and use `reset_index()` or `as_index=False` to get plain columns back.
