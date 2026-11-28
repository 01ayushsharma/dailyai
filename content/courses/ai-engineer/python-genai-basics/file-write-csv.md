After an experiment you usually want to save the results somewhere a spreadsheet can open. Writing CSV from Python is the reverse of reading it: you hand rows to a writer, and it takes care of commas, quotes and line endings. This lesson covers `csv.writer`, `csv.DictWriter` and the `newline=""` rule.

## The idea: filling in a spreadsheet row by row

A writer is like a person typing rows into a spreadsheet. You give each row as a list, and the writer turns it into one line of text with commas between the cells.

## csv.writer

```python
import csv

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["prompt", "score"])
    writer.writerow(["Say hi", 5])
    writer.writerows([["Hello, world", 4], ["Say \"yes\"", 3]])

with open("scores.csv", encoding="utf-8") as f:
    print(f.read())
# prompt,score
# Say hi,5
# "Hello, world",4
# "Say ""yes""",3
```

Step by step: mode `"w"` creates the file (and wipes an old one). `csv.writer(f)` wraps the file. `writerow` writes one row from a list; numbers are converted to text for you. `writerows` writes many rows from a list of lists in one go.

Look at the last two lines. `Hello, world` contains a comma, so the writer wraps it in double quotes, otherwise a reader would think it was two cells. A quote inside a cell is **escaped** by doubling it: `""`. You do none of this yourself, which is the main reason to use the module rather than `f.write(",".join(...))`.

## csv.DictWriter

When your data is a list of dictionaries, `DictWriter` is tidier.

```python
import csv

rows = [
    {"model": "tiny-bot", "accuracy": 0.81},
    {"model": "big-bot", "accuracy": 0.93},
]

with open("acc.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["model", "accuracy"])
    writer.writeheader()
    writer.writerows(rows)

with open("acc.csv", encoding="utf-8") as f:
    print(f.read())
# model,accuracy
# tiny-bot,0.81
# big-bot,0.93
```

`fieldnames` lists the columns and their order. `writeheader()` writes that list as the first line. `writerows` then writes each dictionary, placing values under the matching column. To add a row later, open with `"a"` (append) and call `writerow` without `writeheader`, or you will get a second header line in the middle.

| Tool | Row given as | Header |
| --- | --- | --- |
| `csv.writer` | list | you write it yourself with `writerow` |
| `csv.DictWriter` | dictionary | `writeheader()` |

## Why newline=""

The writer ends each line with `\r\n`. On Windows, a file opened without `newline=""` converts `\n` again, producing `\r\r\n`, which shows up as an empty line between every row in Excel. Always include `newline=""` when writing or reading CSV; it is harmless on Mac and Linux.

## Common mistakes

```text
ValueError: dict contains fields not in fieldnames: 'b'
```

A dictionary has a key that is not in `fieldnames`. Add the key to the list or remove it from the data.

- Opening with `"w"` when you meant `"a"`, wiping earlier results.
- Forgetting `newline=""` and getting blank rows on Windows.
- Calling `writeheader()` every time you append, creating repeated header lines.
- Building lines by hand with `",".join(...)`, which breaks on text containing commas.

## Practice

Save two prompt results (`"Say hi"` scored 5, `"Say bye"` scored 4) using `DictWriter`.

**Solution**

```python
import csv

results = [{"prompt": "Say hi", "score": 5}, {"prompt": "Say bye", "score": 4}]

with open("prompts.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["prompt", "score"])
    writer.writeheader()
    writer.writerows(results)
```

The file ends up as a header line followed by two data lines.

## Key takeaways

- `csv.writer` takes lists; `csv.DictWriter` takes dictionaries and needs `fieldnames`.
- `writerow` writes one row and `writerows` writes many.
- The module quotes commas and escapes quotes for you.
- Open with `newline=""`, and use `"a"` to add rows without wiping.
