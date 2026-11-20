Prerequisites: the string methods lesson from the strings module, and the filtering lesson in this module.

## Why this matters

Text columns are where data gets messy. People type names in capitals, add spaces at the end, write phone numbers in five formats, and put "Pune" in one row and "pune " in the next. A group-by would treat those as two cities. Pandas lets you clean a whole column at once with the **`.str` accessor**, which gives a Series the same string methods you already know from Python.

## The idea

`s.str.method()` applies a string method to every value in the column and returns a new Series. Missing values stay missing instead of causing an error.

The methods you will use most:

- Case and spaces: `str.strip()`, `str.lower()`, `str.upper()`, `str.title()`.
- Replacing: `str.replace(old, new)`. In Pandas 2.x, `old` is treated as plain text by default. Pass `regex=True` only when you want a pattern.
- Splitting: `str.split(" ", expand=True)` returns a DataFrame with one column per part, while `str.split(" ")` returns a list in each row.
- Testing: `str.contains("x")`, `str.startswith("x")` and `str.len()` return `True`/`False` or numbers, which you can use as filter masks.
- Slicing: `str[:3]` takes the first three characters of each value.
- Extracting: `str.extract(pattern)` pulls out the part that matches the first bracketed group of a pattern. A **pattern** (regular expression) describes text: `\d+` means "one or more digits", so `(\d+)` captures a run of digits.

Methods chain from left to right: `s.str.strip().str.lower()`. Each step works on the result of the one before.

## Example

```python
import pandas as pd

people = pd.DataFrame(
    {
        "name": ["  aRUN kumar ", "MEERA  iyer", "ravi shah"],
        "email": ["ARUN@Mail.com", "meera@mail.com ", "Ravi@mail.COM"],
        "city": ["pune", "Pune ", "DELHI"],
    }
)

people["name"] = people["name"].str.strip().str.title()
people["email"] = people["email"].str.strip().str.lower()
people["city"] = people["city"].str.strip().str.title()

print(people)
print(people["city"].value_counts())
```

```text
          name           email   city
0   Arun Kumar   arun@mail.com   Pune
1  Meera  Iyer  meera@mail.com   Pune
2    Ravi Shah   ravi@mail.com  Delhi
city
Pune     2
Delhi    1
Name: count, dtype: int64
```

After cleaning, the three spellings of Pune became one, so `value_counts` is now correct. Notice that `MEERA  iyer` still has two spaces inside the name. `strip` only removes spaces at the ends. A replace fixes the inside:

```python
import pandas as pd

names = pd.Series(["Arun Kumar", "Meera  Iyer", "Ravi Shah"])

tidy = names.str.replace("  ", " ", regex=False)
parts = tidy.str.split(" ", expand=True)
parts.columns = ["first", "last"]

print(parts)
print(tidy.str.len().tolist())
print(tidy.str[:3].tolist())
```

```text
   first   last
0   Arun  Kumar
1  Meera   Iyer
2   Ravi   Shah
[10, 10, 9]
['Aru', 'Mee', 'Rav']
```

`split(expand=True)` made two columns that we then named. Next, testing and extracting:

```python
import pandas as pd

contacts = pd.DataFrame(
    {
        "email": ["arun@mail.com", "meera@work.org", "ravi@mail.com"],
        "phone": ["98-765 43210", "91234 56789", None],
    }
)

is_mail = contacts["email"].str.endswith("mail.com")
print(contacts[is_mail])

digits = contacts["phone"].str.replace(r"\D", "", regex=True)
print(digits.tolist())

contacts["user"] = contacts["email"].str.extract(r"^(\w+)@")
print(contacts["user"].tolist())
```

```text
           email         phone
0  arun@mail.com  98-765 43210
2  ravi@mail.com          None
['9876543210', '9123456789', None]
['arun', 'meera', 'ravi']
```

`endswith` made a mask for filtering. The pattern `\D` means "any character that is not a digit", so replacing it with nothing keeps only digits, and the missing phone stayed missing. The `extract` pattern `^(\w+)@` means "from the start, take the letters before the at sign".

## Common mistakes

- **`AttributeError: Can only use .str accessor with string values!`.** The column is not text, perhaps numbers or dates. Convert it first with `astype(str)`, or check `dtypes`.
- **Forgetting `.str` and writing `df["city"].strip()`.** A Series has no `strip`. Write `df["city"].str.strip()`.
- **Not assigning the result.** `df["city"].str.title()` creates a new Series and leaves the table unchanged. Assign it back to the column.
- **Treating the replace text as a pattern.** In older tutorials `str.replace(".", "")` removes every character, because `.` was a pattern. In Pandas 2.x the default is plain text, but pass `regex=False` to be clear.
- **Expecting `contains` to ignore missing values in a mask.** A missing value gives NaN, which cannot be used to filter. Add `na=False`: `str.contains("x", na=False)`.

## Try it

Clean this Series so that all values are lower case without spaces at the ends, then print the number of distinct values: `pd.Series([" Chai", "chai ", "COFFEE", "coffee"])`.

Expected result: `2`.

## Recap

- The `.str` accessor applies string methods to every value in a column and leaves missing values alone.
- Chain `strip`, `lower` or `title`, and `replace` to standardise text before counting or grouping.
- `split(expand=True)` makes columns from parts, and `contains`, `startswith` and `endswith` make masks for filtering.
- `extract` and `replace(regex=True)` use simple patterns, and results must be assigned back to the table.
