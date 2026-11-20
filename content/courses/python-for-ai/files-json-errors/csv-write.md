## Why this matters

After you have cleaned or summed some data, someone usually wants it back as a spreadsheet: a daily sales summary for the stall owner, or a list of reviews with a score column added. A CSV file opens in Excel, Google Sheets and every data tool. Writing it by hand with `write(f"{a},{b}\n")` works until a value contains a comma or a quote, and then the columns shift and the file is quietly wrong. The `csv` module writes correct files every time.

## The idea

Writing mirrors reading from the previous lesson. You open the file in write mode with `newline=""`, wrap it in a writer, and give the writer rows.

`csv.writer(file)` takes **lists**. Its method `writerow(row)` writes one row, and `writerows(rows)` writes many.

```python
# write_rows.py - write lists to a CSV file
import csv

rows = [
    ["customer", "drink", "cups"],
    ["Asha", "masala chai", 2],
    ["Dev", "chai, extra ginger", 1],
]

with open("summary.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.writer(file)
    writer.writerows(rows)

with open("summary.csv", "r", encoding="utf-8", newline="") as file:
    print(file.read())
```

```text
customer,drink,cups
Asha,masala chai,2
Dev,"chai, extra ginger",1

```

Things to notice:

1. The numbers (`2`, `1`) were written as text without you converting them. The writer turns each value into a string.
2. The value containing a comma was wrapped in quotes automatically. This is called **quoting**, and it keeps the field as one cell.
3. `newline=""` matters here as well. Without it, Windows can write a blank line after every row.

### csv.DictWriter: rows from dictionaries

If your data is a list of dictionaries, as it often is after reading JSON, use `csv.DictWriter`. You list the column names in `fieldnames`, call `writeheader()` once, then write dictionaries.

```python
# write_dicts.py - write dictionaries to a CSV file
import csv

orders = [
    {"customer": "Asha", "cups": 2, "total": 40},
    {"customer": "Ravi", "cups": 1, "total": 30},
]

with open("orders_out.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=["customer", "cups", "total"])
    writer.writeheader()
    writer.writerows(orders)

with open("orders_out.csv", "r", encoding="utf-8", newline="") as file:
    print(file.read())
```

```text
customer,cups,total
Asha,2,40
Ravi,1,30

```

The `fieldnames` list sets the column order. If a dictionary has a key that is not in `fieldnames`, the writer raises a `ValueError`. If a dictionary lacks a listed key, the cell is left empty.

## Example

Read a CSV, add a column and write a new file. This is the usual shape of a small data job: read, change, write. The script creates its input first and removes both files at the end.

```python
# add_total.py - read orders.csv, add a total column, write a new file
import csv
from pathlib import Path

with open("orders.csv", "w", encoding="utf-8", newline="") as file:
    file.write("customer,cups,price\nAsha,2,20\nRavi,1,30\n")

with open("orders.csv", "r", encoding="utf-8", newline="") as source:
    rows = list(csv.DictReader(source))

for row in rows:
    row["total"] = int(row["cups"]) * int(row["price"])

with open("orders_with_total.csv", "w", encoding="utf-8", newline="") as target:
    writer = csv.DictWriter(target, fieldnames=["customer", "cups", "price", "total"])
    writer.writeheader()
    writer.writerows(rows)

print(Path("orders_with_total.csv").read_text(encoding="utf-8"))

for name in ["orders.csv", "orders_with_total.csv"]:
    Path(name).unlink()
```

```text
customer,cups,price,total
Asha,2,20,40
Ravi,1,30,30

```

The script reads the whole file into a list with `list(csv.DictReader(source))`, closes the input, changes each dictionary, then opens a different file for output. Do not open the same file for reading and writing at once: `"w"` erases it before you have read it.

## Common mistakes

- **A blank line after every row on Windows.** You left out `newline=""` when opening the file. Add it.
- **Writing the data by hand with commas.** A name such as `Dev, Jr.` or a quote character corrupts the columns. Use `writer.writerow`.
- **No header row.** `DictWriter` does not write one on its own. Call `writeheader()` before the rows.
- **`ValueError: dict contains fields not in fieldnames`.** A dictionary has a key you did not list. Add it to `fieldnames`, or clean the dictionary first.
- **Overwriting the source file.** Opening `orders.csv` with `"w"` to save results erases the original. Write to a new name.
- **Numbers that Excel reformats, such as leading zeros disappearing.** CSV carries no types, so the spreadsheet guesses. Check the data in a text editor, not only in a spreadsheet.

## Try it

Write `shelf_csv.py` that writes this list of dictionaries to `plants.csv` with the columns `name` and `litres`, reads the file back with `DictReader` and prints the sum of `litres` as an integer. Remove `plants.csv` at the end.

```python
plants = [{"name": "Tulsi", "litres": 2}, {"name": "Aloe", "litres": 1}, {"name": "Mint", "litres": 3}]
```

Expected result:

```text
6
```

## Recap

- `csv.writer` writes lists with `writerow` and `writerows`, and `csv.DictWriter` writes dictionaries after you give it `fieldnames`.
- Open the output with `"w"`, `encoding="utf-8"` and `newline=""`.
- `DictWriter` writes the header only when you call `writeheader()`.
- The module quotes values that contain commas, so the file stays correct.
- Write results to a new file and keep the original untouched.
