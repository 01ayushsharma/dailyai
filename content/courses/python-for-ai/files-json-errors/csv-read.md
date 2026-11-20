## Why this matters

Spreadsheets are everywhere: a list of orders, a column of review scores, an export from a shop's billing software. When you save a spreadsheet as a **CSV file** (comma-separated values), you get plain text that any program can read. It looks simple enough to read with `line.split(",")`, until a value such as `"chai, extra ginger"` contains a comma of its own. Python's `csv` module handles those details for you, and it is the first step towards data analysis with Pandas later in the course.

## The idea

A CSV file stores a table as text. Each line is a **row**, and commas separate the **fields** (the cells). The first row usually holds the **header**, the names of the columns. Save this file as `orders.csv`.

File `orders.csv`:

```text
customer,drink,cups,price
Asha,masala chai,2,20
Ravi,filter coffee,1,30
Dev,"chai, extra ginger",1,25
Meena,masala chai,3,20
```

The third data row has a comma inside quotes. Quotes tell a CSV reader "this comma belongs to the field". The `csv` module is part of the standard library, so you import it with `import csv`.

### csv.reader: rows as lists

`csv.reader(file)` wraps an open file and gives one list of strings per row. Open the file with `newline=""`, which stops Python from changing line endings before the `csv` module sees them (the module expects to handle them itself).

```python
# read_rows.py - rows as lists of strings
import csv

with open("orders.csv", "r", encoding="utf-8", newline="") as file:
    reader = csv.reader(file)
    header = next(reader)
    print(header)
    for row in reader:
        print(row)
```

```text
['customer', 'drink', 'cups', 'price']
['Asha', 'masala chai', '2', '20']
['Ravi', 'filter coffee', '1', '30']
['Dev', 'chai, extra ginger', '1', '25']
['Meena', 'masala chai', '3', '20']
```

Things to notice:

1. `next(reader)` takes the next row, so the first call removes the header row from the loop.
2. The row with the quoted comma came back as four fields, not five.
3. Every field is a string, including `'2'` and `'20'`. CSV files hold only text. You convert the values you need with `int()` or `float()`.

### csv.DictReader: rows as dictionaries

Position numbers such as `row[2]` are error-prone. `csv.DictReader` uses the header row as keys, so each row is a dictionary and you read `row["cups"]`.

```python
# read_dicts.py - rows as dictionaries
import csv

with open("orders.csv", "r", encoding="utf-8", newline="") as file:
    for row in csv.DictReader(file):
        total = int(row["cups"]) * int(row["price"])
        print(row["customer"], total)
```

```text
Asha 40
Ravi 30
Dev 25
Meena 60
```

Reading by column name makes the code say what it means, and it keeps working if someone adds a column in the middle of the file.

## Example

Total the money per drink. This combines `DictReader` with a dictionary of totals, as in the collections module.

```python
# drink_totals.py - sum sales per drink
import csv

totals = {}
with open("orders.csv", "r", encoding="utf-8", newline="") as file:
    for row in csv.DictReader(file):
        amount = int(row["cups"]) * int(row["price"])
        drink = row["drink"]
        totals[drink] = totals.get(drink, 0) + amount

for drink, amount in sorted(totals.items()):
    print(f"{drink}: {amount} rupees")
```

```text
chai, extra ginger: 25 rupees
filter coffee: 30 rupees
masala chai: 100 rupees
```

If your file used semicolons instead of commas, which some European spreadsheet settings produce, pass `delimiter=";"` to the reader. The **delimiter** is the character that separates fields.

## Common mistakes

- **`TypeError: can't multiply sequence by non-int of type 'str'`.** You multiplied two strings from the file, such as `"2" * "20"`. Convert each with `int()` or `float()` first.
- **The header row appears as data.** `csv.reader` does not skip it. Call `next(reader)`, or use `DictReader`, which consumes the header itself.
- **Splitting with `line.split(",")`.** It breaks on quoted commas. Use the `csv` module.
- **`KeyError: 'Cups'`.** Header names are case-sensitive and may contain stray spaces. Print `reader.fieldnames` (on a `DictReader`) to see the exact names.
- **`ValueError: invalid literal for int() with base 10: ''`.** A missing field is an empty string, and `int("")` fails. Check for an empty value before converting; the error lessons later in this module show how.
- **Forgetting `newline=""`.** It often works anyway, but on some systems it produces extra blank rows or splits quoted fields that contain line breaks.

## Try it

Save `orders.csv` as shown. Write `big_orders.py` that uses `DictReader` and prints the customer name of every order where `cups` is 2 or more.

Expected result:

```text
Asha
Meena
```

## Recap

- A CSV file is text: one row per line, fields separated by commas, usually with a header row first.
- `csv.reader` yields each row as a list of strings, and `csv.DictReader` yields dictionaries keyed by the header names.
- Open CSV files with `newline=""` and an explicit `encoding`.
- Every field is a string, so convert numbers with `int()` or `float()` before calculating.
- Use the `csv` module rather than `split(",")`, because fields can contain quoted commas.
