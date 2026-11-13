## The brief

A sales team exported its contact list from three different tools, and it is a mess: names in random case with extra spaces, emails with capitals and trailing spaces, phone numbers in four formats, and one person listed twice. Clean it before it goes into a CRM.

The raw data has three columns:

| name | email | phone |
|---|---|---|
| `"  ada LOVELACE"` | `"ADA@Lab.AI "` | `"(555) 123-4567"` |
| `"Alan  turing"` | `"alan@lab.ai"` | `"555.987.6543"` |
| `"GRACE hopper "` | `" Grace@Navy.org"` | `"555 222 3333"` |
| `"ada lovelace"` | `"ada@lab.ai"` | `"555-123-4567"` |
| `"Linus Torvalds"` | `"linus@KERNEL.org"` | `"5554441212"` |

## What your program must do

1. Build the raw DataFrame from the table above.
2. Tidy each name: collapse extra spaces and apply title case.
3. Split the name into `first` and `last` columns.
4. Strip and lower-case the emails.
5. Reduce each phone number to digits, then format it as `555-123-4567`.
6. Remove duplicate contacts (same email) and print the cleaned `first`, `last`, `email` and `phone` columns plus how many rows were removed.

## Hints

- `str.split()` with no argument followed by `str.join(" ")` collapses repeated spaces.
- `str.replace(r"\D", "", regex=True)` keeps only digits; slices such as `digits.str[:3]` pick the pieces.
- Duplicates are only visible once the emails are cleaned, so clean first.
- `df.drop_duplicates(subset="email")` keeps the first row for each email.

## Expected output

```text
   first      last             email         phone
0    Ada  Lovelace        ada@lab.ai  555-123-4567
1   Alan    Turing       alan@lab.ai  555-987-6543
2  Grace    Hopper    grace@navy.org  555-222-3333
3  Linus  Torvalds  linus@kernel.org  555-444-1212
removed 1 duplicate row(s)
```

## Solution

```python
import pandas as pd

raw = pd.DataFrame({
    "name": ["  ada LOVELACE", "Alan  turing", "GRACE hopper ", "ada lovelace", "Linus Torvalds"],
    "email": ["ADA@Lab.AI ", "alan@lab.ai", " Grace@Navy.org", "ada@lab.ai", "linus@KERNEL.org"],
    "phone": ["(555) 123-4567", "555.987.6543", "555 222 3333", "555-123-4567", "5554441212"],
})

df = raw.copy()
df["name"] = df["name"].str.split().str.join(" ").str.title()
df[["first", "last"]] = df["name"].str.split(" ", n=1, expand=True)
df["email"] = df["email"].str.strip().str.lower()
digits = df["phone"].str.replace(r"\D", "", regex=True)
df["phone"] = digits.str[:3] + "-" + digits.str[3:6] + "-" + digits.str[6:]
before = len(df)
df = df.drop_duplicates(subset="email").reset_index(drop=True)
print(df[["first", "last", "email", "phone"]])
print("removed", before - len(df), "duplicate row(s)")
```

Walkthrough:

1. `raw.copy()` keeps the original untouched so you can compare later.
2. Names: `split()` cuts on any run of spaces and drops the empty edge pieces, `join(" ")` rebuilds them with single spaces, and `title()` fixes the case. `"  ada LOVELACE"` becomes `"Ada Lovelace"`.
3. `split(" ", n=1, expand=True)` gives two columns, assigned to `first` and `last`.
4. Emails: `strip()` removes the spaces and `lower()` makes `"ADA@Lab.AI "` into `"ada@lab.ai"`.
5. Phones: `\D` removes every non-digit, so `"(555) 123-4567"` becomes `"5551234567"`. Slicing `[:3]`, `[3:6]` and `[6:]` takes the three groups, and `+` joins them with hyphens.
6. After cleaning, row 3 has the same email as row 0, so `drop_duplicates(subset="email")` removes it. `reset_index(drop=True)` renumbers the rows 0 to 3, and comparing lengths gives the count removed.

## Stretch goals

- Add a `domain` column using `df["email"].str.split("@").str[1]` and print `value_counts()` of it.
- Flag rows whose phone number does not have exactly 10 digits instead of formatting them.
- Add a column that holds initials, such as `"AL"`, using `str[0]` on the first and last names.
