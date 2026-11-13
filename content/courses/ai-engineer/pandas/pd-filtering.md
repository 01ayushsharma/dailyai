Filtering means keeping only the rows that meet a condition: staff earning over 50,000, requests that used too many tokens, tickets marked urgent. In pandas you do it in two steps: build a True/False **mask** (one flag per row), then use the mask to pick rows.

## Step 1: the mask

A comparison on a column does not give one answer; it tests every row and returns a Series of booleans, the **mask**.

```python
import pandas as pd

employees = pd.DataFrame({
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hugo"],
    "department": ["Engineering", "Sales", "Engineering", "Support", "Sales", "Engineering", "Support", "Marketing"],
    "salary": [72000, 48000, 85000, 39000, 52000, 91000, 41000, 56000],
    "city": ["London", "Leeds", "London", "Bristol", "Leeds", "London", "Bristol", "Leeds"],
    "age": [29, 34, 41, 26, 38, 45, 31, 36],
})
mask = employees["salary"] > 50000
print(mask)
```

```text
0     True
1    False
2     True
3    False
4     True
5     True
6    False
7     True
Name: salary, dtype: bool
```

Each flag answers "is this row's salary above 50,000?". Ben (48,000) and Dev (39,000) are `False`, and so on. The mask shares the DataFrame's index, so flags line up with rows.

## Step 2: apply the mask

Put the mask inside square brackets. Pandas keeps the rows where the flag is `True`:

```python
print(employees[mask])
```

```text
    name   department  salary    city  age
0   Asha  Engineering   72000  London   29
2  Chloe  Engineering   85000  London   41
4  Elena        Sales   52000   Leeds   38
5  Farid  Engineering   91000  London   45
7   Hugo    Marketing   56000   Leeds   36
```

Rows 1, 3 and 6 are gone, and the original index labels (0, 2, 4, 5, 7) are kept. Usually you write both steps in one line:

```python
london = employees[employees["city"] == "London"]
print(london[["name", "city"]])
```

```text
    name    city
0   Asha  London
2  Chloe  London
5  Farid  London
```

Use `==` to test equality; a single `=` assigns a value instead.

| Operator | Meaning |
| --- | --- |
| `==` / `!=` | equal / not equal |
| `>` / `>=` | greater / greater or equal |
| `<` / `<=` | less / less or equal |

## What changes if you alter it

Change `> 50000` to `>= 52000` and Elena stays; change it to `< 50000` and you get exactly the three rows that were dropped. Because a mask is just booleans, `mask.sum()` counts the matches (`True` counts as 1) and `mask.mean()` gives the share:

```python
print(mask.sum(), mask.mean())
```

```text
5 0.625
```

## Common mistakes

Comparing a column with a value of the wrong type:

```python
# error
employees[employees["city"] > 50000]
```

```text
TypeError: '>' not supported between instances of 'str' and 'int'
```

`city` holds text, so it cannot be compared with a number. Another slip is forgetting that the filter returns a **new** table: `employees[mask]` on its own does not change `employees`. Assign the result to a name if you want to keep it.

## Practice

Keep only employees younger than 30.

**Solution**

```python
print(employees[employees["age"] < 30])
```

```text
   name   department  salary     city  age
0  Asha  Engineering   72000   London   29
3   Dev      Support   39000  Bristol   26
```

The comparison builds a mask on `age`, and the brackets keep the rows flagged `True`.

## Key takeaways

- A comparison on a column returns a True/False mask, one flag per row.
- `df[mask]` keeps the rows where the mask is `True` and leaves the original untouched.
- Use `==` for equality, never `=`.
- `mask.sum()` counts matches. Next: `loc` and `iloc` for more precise selection.
