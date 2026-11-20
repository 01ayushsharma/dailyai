## Why this matters

"Which three teas are rated highest?" "List the orders by date, newest first." "Who came second?" All of these depend on order. A table arrives in the order the file was written, which is rarely the order you want. Sorting puts rows in a useful sequence, `nlargest` pulls out the top few, and **ranking** gives each row a position number without moving anything.

## The idea

- `df.sort_values("col")` returns a new table sorted by that column, smallest first. `ascending=False` reverses it.
- To sort by several columns, pass a list: `sort_values(["a", "b"])`. Rows tie-break on the next column. A matching list, `ascending=[True, False]`, sets the direction for each.
- Missing values go to the end by default. `na_position="first"` moves them to the top.
- `df.nlargest(n, "col")` and `df.nsmallest(n, "col")` return the top or bottom `n` rows, in order. They are shorter than sorting and slicing.
- `s.rank()` gives each value its position in the sort order, but keeps the rows where they are. Ties get the average position by default. With `method="min"`, tied values share the lowest position, and `ascending=False` ranks the largest as 1.
- `df.sort_index()` sorts by the index labels instead of a column.
- Sorting never changes the table you call it on. It returns a new one, so store the result: `df = df.sort_values(...)`.

## Example

```python
import pandas as pd

teas = pd.DataFrame(
    {
        "tea": ["assam", "darjeeling", "nilgiri", "masala", "green"],
        "rating": [4.5, 4.8, 4.5, 4.1, 3.9],
        "price": [45, 80, 30, 25, 60],
    }
)

print(teas.sort_values("rating", ascending=False))
print(teas.sort_values(["rating", "price"], ascending=[False, True]))
```

```text
          tea  rating  price
1  darjeeling     4.8     80
0       assam     4.5     45
2     nilgiri     4.5     30
3      masala     4.1     25
4       green     3.9     60
          tea  rating  price
1  darjeeling     4.8     80
2     nilgiri     4.5     30
0       assam     4.5     45
3      masala     4.1     25
4       green     3.9     60
```

In the first result, assam and nilgiri tie at 4.5, so they keep their original order. In the second, the tie is broken by price, with the cheaper tea first. The index shows the original row numbers. Add `ignore_index=True` to renumber from 0.

```python
import pandas as pd

teas = pd.DataFrame(
    {
        "tea": ["assam", "darjeeling", "nilgiri", "masala", "green"],
        "rating": [4.5, 4.8, 4.5, 4.1, 3.9],
        "price": [45, 80, 30, 25, 60],
    }
)

print(teas.nlargest(2, "rating"))
print(teas.nsmallest(2, "price")["tea"].tolist())
```

```text
          tea  rating  price
1  darjeeling     4.8     80
0       assam     4.5     45
['masala', 'nilgiri']
```

`nlargest` and `nsmallest` give the top rows directly. Now ranking, which adds information without reordering:

```python
import pandas as pd

teas = pd.DataFrame(
    {
        "tea": ["assam", "darjeeling", "nilgiri", "masala", "green"],
        "rating": [4.5, 4.8, 4.5, 4.1, 3.9],
        "price": [45, 80, 30, 25, 60],
    }
)

teas["average_rank"] = teas["rating"].rank(ascending=False)
teas["min_rank"] = teas["rating"].rank(ascending=False, method="min")

print(teas)
```

```text
          tea  rating  price  average_rank  min_rank
0       assam     4.5     45           2.5       2.0
1  darjeeling     4.8     80           1.0       1.0
2     nilgiri     4.5     30           2.5       2.0
3      masala     4.1     25           4.0       4.0
4       green     3.9     60           5.0       5.0
```

Darjeeling is first. The tied teas get 2.5 with the default method (the average of positions 2 and 3), or 2 with `method="min"`. "Joint second" is usually what people expect, so `"min"` is often the clearer choice.

## Common mistakes

- **Nothing seems to change after `df.sort_values(...)`.** It returns a new table. Write `df = df.sort_values(...)`, or print the result directly.
- **Sorting text numbers.** If `price` was loaded as text, `"100"` sorts before `"60"`. Check `dtypes` first, and fix the type as shown in a later lesson.
- **Using `ascending` with the wrong length.** For several columns, the list in `ascending=[...]` needs one value per column.
- **Expecting `rank` to sort.** It adds numbers and leaves the order alone. Sort afterwards if you want both.
- **Confusing `sort_values` and `sort_index`.** The first sorts by a column, the second by the row labels.

## Try it

From the `teas` table, print the names of the two cheapest teas, cheapest first, as a list.

Expected result: `['masala', 'nilgiri']`.

## Recap

- `sort_values` sorts by one or more columns, and `ascending=False` puts the largest first.
- Ties are broken by the next column in the list, and missing values go last unless you say otherwise.
- `nlargest` and `nsmallest` return the top or bottom rows in one call.
- `rank` numbers the rows without moving them, and `method="min"` gives tied rows the same lowest position.
