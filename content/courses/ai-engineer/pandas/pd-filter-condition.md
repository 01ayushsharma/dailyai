Real questions rarely have one condition: "Engineers earning over 80,000", "people under 30 or over 40", "everyone outside Sales and Support". You combine masks with a few operators, and you must use pandas' own symbols rather than Python's words.

## Combining masks with & | ~

| Symbol | Meaning | Python word it replaces |
| --- | --- | --- |
| `&` | both conditions are true | `and` |
| `\|` | at least one is true | `or` |
| `~` | the opposite (NOT) | `not` |

Each condition must sit inside its own **parentheses**, because these symbols bind more tightly than comparisons. First look at how two masks combine, row by row:

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
is_eng = employees["department"] == "Engineering"
well_paid = employees["salary"] > 80000
print(pd.DataFrame({"is_eng": is_eng, "well_paid": well_paid, "both": is_eng & well_paid}))
```

```text
   is_eng  well_paid   both
0    True      False  False
1   False      False  False
2    True       True   True
3   False      False  False
4   False      False  False
5    True       True   True
6   False      False  False
7   False      False  False
```

Only rows 2 and 5 are `True` in both columns, so `&` keeps them. In one line:

```python
print(employees[(employees["department"] == "Engineering") & (employees["salary"] > 80000)])
```

```text
    name   department  salary    city  age
2  Chloe  Engineering   85000  London   41
5  Farid  Engineering   91000  London   45
```

`|` keeps a row if either side is true, and `~` flips a mask:

```python
young_or_senior = employees[(employees["age"] < 30) | (employees["age"] > 40)]
print(young_or_senior[["name", "age"]])
```

```text
    name  age
0   Asha   29
2  Chloe   41
3    Dev   26
5  Farid   45
```

## isin and between

Writing `city == "London" | city == "Leeds"` gets long. `isin` checks membership in a list, and `between` checks a range (both ends included):

```python
print(employees.loc[employees["city"].isin(["London", "Leeds"]), "name"].tolist())
print(employees.loc[employees["salary"].between(50000, 60000), "name"].tolist())
print(employees.loc[~employees["department"].isin(["Sales", "Support"]), "name"].tolist())
```

```text
['Asha', 'Ben', 'Chloe', 'Elena', 'Farid', 'Hugo']
['Elena', 'Hugo']
['Asha', 'Chloe', 'Farid', 'Hugo']
```

The last line reads: not in Sales or Support, which leaves Engineering and Marketing staff.

## Common mistakes

Using `and` instead of `&`. Python tries to turn a whole column of flags into one True or False, and refuses:

```python
# error
employees[(employees["age"] > 30) and (employees["salary"] > 50000)]
```

```text
ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all().
```

Forgetting the parentheses gives the same message, because `age > 30 & salary > 50000` is read as `age > (30 & salary) > 50000`:

```python
# error
employees[employees["age"] > 30 & employees["salary"] > 50000]
```

```text
ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all().
```

The fix for both: `&` or `|`, with each condition wrapped in parentheses.

## Practice

Find employees in London who are older than 30.

**Solution**

```python
print(employees[(employees["city"] == "London") & (employees["age"] > 30)]["name"].tolist())
```

```text
['Chloe', 'Farid']
```

Each condition is in parentheses and `&` demands both be true.

## Key takeaways

- Use `&`, `|` and `~`, never `and`, `or` or `not`, to combine masks.
- Wrap every condition in parentheses.
- `isin([...])` tests membership; `between(a, b)` tests an inclusive range.
- "The truth value of a Series is ambiguous" means you used a Python keyword or forgot parentheses.
