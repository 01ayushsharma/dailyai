## Why this matters

Beginners often write by hand something that Python already provides: rounding up, picking a random item, working out how many days are left until a date, counting words, joining a file path. The **standard library** is the large set of modules that ships with Python, and knowing its main parts saves hours. This lesson is a short tour of six modules you will use again and again in AI work: `math`, `random`, `datetime`, `collections`, `os` and `pathlib`. It assumes you know how to use `import` from the previous lesson.

## The idea

You do not need to memorise any of this. The goal is to know that each tool exists, so you can look it up. Use `help(module)` or the official Python documentation for details.

### math: numbers beyond the basics

```python
# tour_math.py - maths helpers
import math

print(math.sqrt(81))
print(math.ceil(4.2), math.floor(4.8))
print(math.isclose(0.1 + 0.2, 0.3))
print(round(math.log10(1000), 1))
```

```text
9.0
5 4
True
3.0
```

`math.isclose` is the tolerance check promised in the floats lesson of module 2: it compares two floats while allowing for tiny rounding noise.

### random: chance, repeatably

```python
# tour_random.py - random choices with a seed
import random

random.seed(42)
flavours = ["masala", "ginger", "lemon", "green"]
print(random.choice(flavours))
print(random.randint(1, 6))
random.shuffle(flavours)
print(len(flavours))
```

```text
masala
1
4
```

`choice` picks one item, `randint(a, b)` gives a whole number from `a` to `b` including both ends, and `shuffle` reorders a list in place. Setting `seed` makes the sequence repeatable, which is how you make experiments reproducible. The exact values depend on the seed and the Python version, so treat the numbers above as an example.

### datetime: dates and times

```python
# tour_datetime.py - working with dates
import datetime as dt

today = dt.date(2026, 6, 1)
exam = dt.date(2026, 6, 30)

print((exam - today).days)
print(today + dt.timedelta(days=7))
print(exam.strftime("%d %B %Y"))
```

```text
29
2026-06-08
30 June 2026
```

Subtracting two dates gives a `timedelta`, and `.days` is its number of days. `strftime` formats a date as text using codes such as `%d` (day), `%B` (month name) and `%Y` (year). `dt.date.today()` gives the real current date, but the example uses fixed dates so the output never changes.

### collections: counting made short

The `collections` module has `Counter`, which turns the count loop from module 4 into one line.

```python
# tour_collections.py - Counter counts for you
from collections import Counter

reviews = ["good", "slow", "good", "great", "good", "slow"]
counts = Counter(reviews)

print(counts)
print(counts.most_common(1))
```

```text
Counter({'good': 3, 'slow': 2, 'great': 1})
[('good', 3)]
```

`Counter` behaves like a dictionary of counts, and `most_common(n)` returns the top `n` as a list of pairs. Module 4 has an optional lesson on `Counter` and `defaultdict` if you want more.

### os and pathlib: files and folders

The `os` module talks to the operating system. `pathlib` describes file paths as objects, and it is the more modern choice for building and checking them.

```python
# tour_paths.py - building paths safely
import os
from pathlib import Path

folder = Path("notes") / "week1"
file_path = folder / "tea.txt"

print(file_path.name)
print(file_path.suffix)
print(file_path.parent.as_posix())
print(os.path.exists("no_such_folder"))
print(type(os.getcwd()))
```

```text
tea.txt
.txt
notes/week1
False
<class 'str'>
```

The slash operator `/` joins path parts for you, using the right separator for your system (`as_posix()` shows forward slashes on every system; without it Windows prints `notes\week1`). `os.getcwd()` returns the current working directory; its value depends on where you run the script, so the example prints only its type. Reading and writing the files themselves is the next module.

Two more modules to know exist: `json` (module 6) reads and writes JSON, and `sys` gives access to the running program, as in `sys.exit("message")` from the nested conditions lesson in module 3.

## Example

A small report that combines three modules: dates, counting and paths.

```python
# stdlib_report.py - three modules together
import datetime as dt
from collections import Counter
from pathlib import Path

orders = ["chai", "coffee", "chai", "chai", "lemon tea", "coffee"]
tally = Counter(orders)

report_date = dt.date(2026, 6, 1)
report_file = Path("reports") / f"orders-{report_date.isoformat()}.txt"

print("Saving to:", report_file.as_posix())
for drink, count in tally.most_common():
    print(f"{drink}: {count}")
```

```text
Saving to: reports/orders-2026-06-01.txt
chai: 3
coffee: 2
lemon tea: 1
```

What to notice:

1. Each module does one job, and no loops of our own are needed for counting.
2. `as_posix()` prints the path with forward slashes on every system, so the output is the same on Windows, macOS and Linux.
3. The script prints the path but does not create the file; writing files comes next.

## Common mistakes

- **`ImportError: cannot import name 'counter' from 'collections'`.** Names are case-sensitive. Use `Counter`.
- **`AttributeError: module 'datetime' has no attribute 'today'`.** `today` belongs to the `date` class inside the module: `datetime.date.today()`.
- **Building paths with `"folder" + "\\" + "file"`.** It breaks on other systems. Use `Path("folder") / "file"`.
- **Expecting the same random numbers without a seed.** Each run gives different values. Call `random.seed(some_number)` first when you need repeatability.
- **Rounding up with `round`.** `round(4.2)` gives 4, not 5. Use `math.ceil` to round up.
- **Writing your own helper that already exists.** Before you code a date or path routine, search the documentation for the module.

## Try it

Create `days_left.py`. Use `datetime` to print how many days are between `2026-01-01` and `2026-03-01`, as `Days: 59`.

Expected result:

```text
Days: 59
```

## Recap

- The standard library is a large set of modules that comes with Python and needs no installation.
- `math` offers `sqrt`, `ceil`, `floor` and `isclose`; `random` offers `choice`, `randint`, `shuffle` and `seed`.
- `datetime` handles dates, differences (`timedelta`) and formatting (`strftime`).
- `collections.Counter` counts items; `pathlib.Path` builds file paths in a portable way.
- Know what exists, then look up the details in the documentation instead of memorising them.
