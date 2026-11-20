Prerequisites: boolean masks from the previous lesson, and f-strings from the strings module.

## Why this matters

A filter with several conditions in masks, such as `df[(df["qty"] >= 3) & (df["item"] == "chai")]`, repeats the table name over and over and needs brackets everywhere. When a condition has four parts, it is hard to read and easy to get wrong. The `query()` method lets you write the same filter as a short piece of text that reads almost like a sentence.

## The idea

`df.query("expression")` takes a string and returns the matching rows. Inside the string:

- Column names are used directly, without `df[...]`.
- You can write `and`, `or` and `not` (or `&`, `|`, `~`). Brackets are only needed to change the order.
- Text values need quotes inside the string, so use the other kind of quote outside: `"item == 'chai'"`.
- `column in ["a", "b"]` tests membership, and chained comparisons such as `2 <= qty <= 4` work.
- To use a Python variable, put `@` in front of its name: `qty >= @minimum`.
- A column name with spaces or symbols goes in backticks: `` `unit price` > 10 ``.

`query` returns a new table and does not change the original. It gives the same rows as a mask filter; the choice is about readability. Masks stay better when a condition needs a method such as `str.contains`, or when you want a mask to count or assign with `loc`.

## Example

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag", "coffee"],
        "qty": [3, 2, 5, 1, 4],
        "unit price": [10, 25, 10, 5, 25],
    }
)

print(orders.query("qty >= 3 and item == 'chai'"))
print(orders.query("item in ['coffee', 'tea bag'] and qty < 3"))
print(orders.query("2 <= qty <= 4"))
```

```text
   item  qty  unit price
0  chai    3          10
2  chai    5          10
      item  qty  unit price
1   coffee    2          25
3  tea bag    1           5
     item  qty  unit price
0    chai    3          10
1  coffee    2          25
4  coffee    4          25
```

Each line would need two or three bracketed conditions with masks. Now variables and awkward column names:

```python
import pandas as pd

orders = pd.DataFrame(
    {
        "item": ["chai", "coffee", "chai", "tea bag", "coffee"],
        "qty": [3, 2, 5, 1, 4],
        "unit price": [10, 25, 10, 5, 25],
    }
)

minimum = 3
wanted = "coffee"

print(orders.query("qty >= @minimum"))
print(orders.query("item == @wanted and `unit price` > 20"))
```

```text
     item  qty  unit price
0    chai    3          10
2    chai    5          10
4  coffee    4          25
     item  qty  unit price
1  coffee    2          25
4  coffee    4          25
```

`@minimum` reads the variable from your Python code, so the string does not have to be rebuilt each time the number changes. Do not build the query text with an f-string that includes user input; `@` is cleaner and safer.

### Forgetting the `@`

```python
# This code fails on purpose.
import pandas as pd

orders = pd.DataFrame({"qty": [3, 2, 5]})
minimum = 3
print(orders.query("qty >= minimum"))
```

```text
Traceback (most recent call last):
  File "demo.py", line 6, in <module>
    print(orders.query("qty >= minimum"))
  ... (lines inside Pandas left out)
pandas.errors.UndefinedVariableError: name 'minimum' is not defined
```

Without `@`, Pandas looks for a column called `minimum`, finds none and reports an undefined name. The middle lines of this traceback, inside Pandas, are left out.

## Common mistakes

- **`UndefinedVariableError: name 'minimum' is not defined`.** A Python variable needs `@` inside the query string.
- **Unquoted text.** `query("item == chai")` looks for a column named `chai`. Write `"item == 'chai'"`.
- **Mismatched quotes.** The string and the text inside it need different quote marks, such as `"item == 'chai'"`, or a backslash escape.
- **Column names with spaces.** `unit price > 10` fails. Put the name in backticks, or rename the column with underscores.
- **Calling string methods inside `query`.** Tests such as `str.contains` need extra options and are awkward to write in a query string. For those, use a mask.

## Try it

On the `orders` table above, write one `query` that keeps coffee orders with a quantity of 3 or more, using a variable for the minimum.

Expected result: one row, the coffee order with a quantity of 4 (row 4).

## Recap

- `df.query("condition")` filters rows using a short expression with column names written directly.
- Use `and`, `or`, `in` and chained comparisons, and quote text values inside the string.
- `@name` brings in a Python variable, and backticks protect awkward column names.
- It returns the same rows as a mask filter; use whichever is easier to read.
