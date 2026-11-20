Prerequisites: the group-by lesson in this module.

## Why this matters

A group-by on two columns gives a long list: Pune chai, Pune coffee, Delhi chai, and so on. People often prefer the grid you would draw on paper, with cities down the side, items across the top and the totals in the cells. That grid is easier to scan and easy to paste into a report. It is called a **pivot table**, and Pandas builds it in one call.

## The idea

`pd.pivot_table(df, values=..., index=..., columns=..., aggfunc=...)` builds the grid. (There is also a method form, `df.pivot_table(...)`, with the same options.)

- `index` is the column whose values become the **rows** of the grid.
- `columns` is the column whose values become the **column headings**.
- `values` is the column to summarise in the cells.
- `aggfunc` is the summary: `"sum"`, `"mean"`, `"count"` and so on. The default is the mean.
- `fill_value=0` fills the cells where a combination never occurred. Without it they are NaN.
- `margins=True` adds a row and a column of totals, labelled `All`.

A **crosstab**, `pd.crosstab(a, b)`, is a shortcut that counts how often each combination of two columns appears. Add `normalize="index"` to turn each row into shares that add up to 1.

A pivot table is a group-by with a reshaping step. You can reach the same numbers with `groupby(...).sum().unstack()`, but `pivot_table` is more readable.

## Example

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
        "revenue": [30, 20, 25, 100, 50, 20],
    }
)

grid = pd.pivot_table(
    sales,
    values="revenue",
    index="city",
    columns="item",
    aggfunc="sum",
    fill_value=0,
    margins=True,
)
print(grid)
```

```text
item     chai  coffee  All
city                      
Chennai    20       0   20
Delhi      20     100  120
Pune       80      25  105
All       120     125  245
```

Pune sold 80 rupees of chai and 25 of coffee. Chennai sold no coffee, so its cell shows 0 because of `fill_value`. The `All` row and column hold the totals. Without `fill_value=0` the empty cell would show `NaN`.

### Counting combinations

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
    }
)

print(pd.crosstab(sales["city"], sales["item"]))
print(pd.crosstab(sales["city"], sales["item"], normalize="index").round(2))
```

```text
item     chai  coffee
city                 
Chennai     1       0
Delhi       1       1
Pune        2       1
item     chai  coffee
city                 
Chennai  1.00    0.00
Delhi    0.50    0.50
Pune     0.67    0.33
```

The first table counts orders. The second divides each row by its total, so the Pune row says that two thirds of its orders were chai.

### Several summaries

```python
import pandas as pd

sales = pd.DataFrame(
    {
        "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Chennai"],
        "item": ["chai", "chai", "coffee", "coffee", "chai", "chai"],
        "revenue": [30, 20, 25, 100, 50, 20],
    }
)

both = sales.pivot_table(
    values="revenue", index="city", columns="item", aggfunc=["sum", "count"], fill_value=0
)
print(both)
```

```text
         sum        count       
item    chai coffee  chai coffee
city                            
Chennai   20      0     1      0
Delhi     20    100     1      1
Pune      80     25     2      1
```

Giving a list to `aggfunc` adds a top level to the column headings, one block per summary. That is useful but wide, so use it only when you need both.

## Common mistakes

- **Averages when you wanted totals.** The default `aggfunc` is the mean. Say `aggfunc="sum"` explicitly.
- **NaN in empty cells.** A combination with no rows has nothing to summarise. Add `fill_value=0` if zero is the right answer. For averages, zero would be misleading, so leave NaN.
- **Using the wrong column for `values`.** It must be the number you want to summarise, not one of the labels.
- **Expecting a flat table.** The result has the `index` column as its row labels. Use `.reset_index()` for ordinary columns.
- **Forgetting that `All` is a label.** With `margins=True`, the totals row is called `All`, so sorting the grid will move it around. Drop it with `grid.drop("All")` before sorting.

## Try it

Using the `sales` table with the `revenue` column, build a pivot table with `item` as rows and `city` as columns, summing revenue, with empty cells set to 0. Print the value for chai in Pune.

Expected result: `80`.

## Recap

- `pivot_table` turns a long table into a grid with chosen row labels, column headings and a summary in each cell.
- `aggfunc` picks the summary (the default is the mean), `fill_value` fills empty cells, and `margins=True` adds totals.
- `pd.crosstab` counts combinations of two columns, and `normalize="index"` turns rows into shares.
- A pivot table is a group-by reshaped into a grid, so choose it when people will read the result.
