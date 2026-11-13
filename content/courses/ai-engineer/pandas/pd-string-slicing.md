Text columns such as IDs, product codes and model names often hide useful parts: the first three letters might be a department, the last three digits a number. Python already lets you slice text, and pandas lets you do the same to a whole column at once.

## Slicing one string in plain Python

A string is a sequence of characters with positions starting at 0. Negative positions count from the end, and a slice `[start:stop]` excludes the stop position:

```python
code = "ENG-001"
print(code[0])
print(code[:3])
print(code[-3:])
print(code[4:])
```

```text
E
ENG
001
001
```

`code[0]` is the first character, `code[:3]` the first three, and `code[-3:]` the last three. `code[4:]` starts at position 4, after the dash. A slice never fails when it runs past the end, but a single index does:

```python
print(code[:50])
```

```text
ENG-001
```

```python
# error
print(code[50])
```

```text
IndexError: string index out of range
```

## The same on a whole column with .str

On a Series you cannot write `s[:3]`, because brackets would slice rows. Instead use `.str`, an **accessor**: a built-in toolbox attached to a Series that applies text operations to every value. Then brackets work exactly as above, element by element.

```python
import pandas as pd

staff = pd.DataFrame({
    "emp_id": ["ENG-001", "SAL-014", "ENG-007", "SUP-003", "SAL-021", "MKT-002"],
    "name": ["Asha", "Ben", "Chloe", "Dev", "Elena", "Hugo"],
})
staff["dept_code"] = staff["emp_id"].str[:3]
staff["number"] = staff["emp_id"].str[-3:]
staff["initial"] = staff["name"].str[0]
print(staff)
```

```text
    emp_id   name dept_code number initial
0  ENG-001   Asha       ENG    001       A
1  SAL-014    Ben       SAL    014       B
2  ENG-007  Chloe       ENG    007       C
3  SUP-003    Dev       SUP    003       D
4  SAL-021  Elena       SAL    021       E
5  MKT-002   Hugo       MKT    002       H
```

Each new column was built by applying the slice to every ID. `"ENG-001"[:3]` is `"ENG"`, so the whole column is cut the same way. More `.str` methods, such as searching and replacing text, come in a later chapter.

Slices are handy for filtering, since the result is a normal Series you can compare:

```python
print(staff[staff["emp_id"].str[:3] == "ENG"]["name"].tolist())
```

```text
['Asha', 'Chloe']
```

| Expression | Result for `"ENG-001"` |
| --- | --- |
| `.str[0]` | `E` |
| `.str[:3]` | `ENG` |
| `.str[-3:]` | `001` |
| `.str[4:6]` | `00` |

## What changes if you alter it

Slices on `.str` are forgiving: an index beyond the end of a value gives a missing value (`NaN`) rather than an error, and short strings simply return what they have. Compare with plain Python, where a bad single index raises `IndexError`.

```python
print(staff["name"].str[10].tolist())
```

```text
[nan, nan, nan, nan, nan, nan]
```

## Common mistakes

Forgetting `.str` slices the rows, not the text:

```python
print(staff["name"][:2].tolist())
print(staff["name"].str[:2].tolist())
```

```text
['Asha', 'Ben']
['As', 'Be', 'Ch', 'De', 'El', 'Hu']
```

The first line kept the first two rows; the second kept the first two letters of every name. And `.str` only works on text:

```python
# error
staff["number"].astype(int).str[:2]
```

```text
AttributeError: Can only use .str accessor with string values!
```

Keep the value as text, or convert it with `astype(str)` first.

## Practice

Create a column `last2` holding the last two characters of `emp_id`, and print it.

**Solution**

```python
print(staff["emp_id"].str[-2:].tolist())
```

```text
['01', '14', '07', '03', '21', '02']
```

`[-2:]` starts two characters from the end and runs to the end.

## Key takeaways

- Python strings slice with `[start:stop]`; the stop is excluded and negatives count from the end.
- On a column, use `.str[...]` so the slice applies to each value instead of the rows.
- `.str` needs text; numbers must be converted first.
- Slices combine with `==` for filtering, for example `.str[:3] == "ENG"`.
