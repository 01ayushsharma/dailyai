CSV stands for comma-separated values: a plain text file where each line is a row and commas separate the columns. Spreadsheets export it, and AI teams use it constantly for test questions and evaluation scores. Python's `csv` module reads it safely, including awkward cases that a simple `split(",")` would break.

## The idea: a spreadsheet as text

Imagine a spreadsheet with three columns. A CSV file is that spreadsheet saved as lines of text. Save this as `results.csv`; it holds the evaluation scores of three models:

```csv
model,accuracy,latency_ms
tiny-bot,0.81,120
mid-bot,0.88,340
big-bot,0.93,900
```

The first line is the **header**: the names of the columns. Every other line is a **row**.

## csv.reader: rows as lists

```python
import csv

with open("results.csv", newline="", encoding="utf-8") as f:
    reader = csv.reader(f)
    header = next(reader)
    print(header)
    for row in reader:
        print(row)
# ['model', 'accuracy', 'latency_ms']
# ['tiny-bot', '0.81', '120']
# ['mid-bot', '0.88', '340']
# ['big-bot', '0.93', '900']
```

Step by step: `open` gets the file. `csv.reader(f)` wraps it so each loop turn gives one row as a list of strings. `next(reader)` takes the first row (the header) out. The `for` loop then covers the rest. Without `next`, the header would print as a normal row.

`newline=""` stops Python rewriting line endings itself, which lets the `csv` module handle them correctly. This matters most on Windows.

## csv.DictReader: rows as dictionaries

```python
import csv

with open("results.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["model"], row["accuracy"])
# tiny-bot 0.81
# mid-bot 0.88
# big-bot 0.93
```

`DictReader` uses the header row for you, giving each row as a dictionary keyed by column name, such as `{'model': 'tiny-bot', ...}`. You write `row["accuracy"]` instead of remembering that accuracy is position 1.

| | `csv.reader` | `csv.DictReader` |
| --- | --- | --- |
| Each row is | a list | a dictionary |
| Access by | position | column name |
| Header | skip with `next()` | automatic |

## Everything is a string

CSV has no types. The number `0.81` arrives as the text `"0.81"`. Convert it before doing sums:

```python
import csv

with open("results.csv", newline="", encoding="utf-8") as f:
    total = 0
    for row in csv.DictReader(f):
        total += float(row["accuracy"])

print(round(total / 3, 2))
# 0.87
```

Each value goes through `float()` and is added up; then we divide by three rows. If you forget `float`, Python tries `0 + "0.81"` and raises `TypeError: unsupported operand type(s) for +: 'int' and 'str'`.

## Common mistakes

```text
KeyError: 'Model'
```

Column names are case-sensitive; the header says `model`. Print `reader.fieldnames` to see exact names.

```text
ValueError: could not convert string to float: 'n/a'
```

A cell is empty or holds text. Check with `if value:` or wrap the conversion in `try/except`.

Other slips: leaving out `newline=""` (stray blank rows or broken quoted cells on Windows), and reading a file with a different encoding, which raises `UnicodeDecodeError`.

## Practice

Print the names of models with latency under 500 ms.

**Solution**

```python
import csv

with open("results.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        if int(row["latency_ms"]) < 500:
            print(row["model"])
# tiny-bot
# mid-bot
```

`int()` makes the comparison numeric, not alphabetical.

## Key takeaways

- A CSV file is rows of text, split into columns by commas.
- `csv.reader` gives lists; `csv.DictReader` gives dictionaries by header name.
- Always open with `newline=""` and `encoding="utf-8"`.
- Every cell is a string; convert with `int()` or `float()`.
