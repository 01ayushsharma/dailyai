`query()` lets you write a filter as a short piece of text, almost like an English sentence. It is a tidier alternative to boolean masks when conditions pile up, because you name each column once and skip the repeated `df[...]` and parentheses.

## A filter written as a string

The text inside `query()` is evaluated against the table's columns. You can use `and`, `or` and `not` here, which are not allowed in masks:

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
print(employees.query("salary > 50000 and city == 'London'"))
```

```text
    name   department  salary    city  age
0   Asha  Engineering   72000  London   29
2  Chloe  Engineering   85000  London   41
5  Farid  Engineering   91000  London   45
```

This is the same as `employees[(employees["salary"] > 50000) & (employees["city"] == "London")]`. Use single quotes for text values inside a double-quoted query string (or the other way round), so the quotes do not clash. Membership works with `in`:

```python
print(employees.query("department in ['Sales', 'Support']")["name"].tolist())
```

```text
['Ben', 'Dev', 'Elena', 'Grace']
```

## Using Python variables with @

A plain name inside the string is read as a column. To use a variable from your own code, put `@` in front of it:

```python
limit = 50000
print(employees.query("salary > @limit")[["name", "salary"]])
```

```text
    name  salary
0   Asha   72000
2  Chloe   85000
4  Elena   52000
5  Farid   91000
7   Hugo   56000
```

Pandas looks up `limit` in your program and substitutes 50000, so you can change thresholds without rewriting the string.

## Column names with spaces

Column names that contain spaces or symbols need backticks around them:

```python
renamed = employees.rename(columns={"salary": "annual salary"})
print(renamed.query("`annual salary` > 80000")[["name", "annual salary"]])
```

```text
    name  annual salary
2  Chloe          85000
5  Farid          91000
```

## Query or mask?

| Prefer `query()` when | Prefer a boolean mask when |
| --- | --- |
| several conditions read more clearly as text | you build the condition in steps or reuse it |
| you like short, SQL-like filters | you need functions such as `isin` with computed lists, or string methods |
| thresholds live in variables (`@x`) | your editor's help and error checking matter more |

Both give the same rows; the choice is about readability.

## Common mistakes

Forgetting the `@` makes pandas look for a column with that name:

```python
# error
employees.query("salary > limit")
```

```text
UndefinedVariableError: name 'limit' is not defined
```

Write `@limit`. Also remember that `query()` returns a new DataFrame and never edits the original, and that a typo in a column name raises the same kind of error.

## Practice

Use `query()` to find employees younger than 35 who earn at least 50,000.

**Solution**

```python
print(employees.query("age < 35 and salary >= 50000")["name"].tolist())
```

```text
['Asha']
```

Only Asha (29, 72,000) passes both tests; Ben is 34 but earns 48,000.

## Key takeaways

- `df.query("condition")` filters with a text expression and allows `and`, `or`, `not`.
- Use `@name` to bring in a Python variable and backticks for awkward column names.
- Masks and `query()` return the same rows; choose the one that reads best.
- `UndefinedVariableError` usually means a missing `@` or a mistyped column.
