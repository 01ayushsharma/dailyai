## Why this matters

A program that only reads files is half useful. The tea stall script should save today's sales so tomorrow's run can see them, and a report for the owner has to end up somewhere other than the terminal. Writing files is how a program keeps results after it stops. It is also where you can damage data by accident, so this lesson focuses on the difference between overwriting a file and adding to it.

## The idea

You choose what happens to a file with the **mode** in `open()`. Three modes cover most text work.

| Mode | Meaning | If the file exists | If it does not exist |
|---|---|---|---|
| `"r"` | read | reads it | `FileNotFoundError` |
| `"w"` | write | **erases it**, then writes | creates it |
| `"a"` | append | keeps it, adds to the end | creates it |

**Writing** with `"w"` replaces the old content, so use it only when you want a fresh file. **Appending** with `"a"` adds new content after what is already there.

The method `write(text)` puts a string into the file. It does not add a newline, so you add `"\n"` yourself.

```python
# write_sales.py - create a file with write mode
with open("sales.txt", "w", encoding="utf-8") as sales:
    sales.write("Monday: 12 cups\n")
    sales.write("Tuesday: 9 cups\n")

with open("sales.txt", "r", encoding="utf-8") as check:
    print(check.read())
```

```text
Monday: 12 cups
Tuesday: 9 cups

```

The file was created in the folder where you ran the script. Running the script again gives the same result, because `"w"` starts from an empty file each time.

### Appending

Switch to `"a"` and the old lines stay.

```python
# append_sales.py - add a line to the end
with open("sales.txt", "a", encoding="utf-8") as sales:
    sales.write("Wednesday: 15 cups\n")

with open("sales.txt", "r", encoding="utf-8") as check:
    print(check.read())
```

```text
Monday: 12 cups
Tuesday: 9 cups
Wednesday: 15 cups

```

Run it twice and Wednesday appears twice. Appending never checks what is already there. These examples leave `sales.txt` and `more_sales.txt` in your folder, so delete them when you finish.

### Writing several lines

`write()` takes one string. To save many values, loop over them and call `write()` each time. The method `writelines()` writes each string in a list but also adds no newlines. Another option is `print(..., file=handle)`, which adds the newline for you.

```python
# write_list.py - build a file from a dictionary
days = {"Thursday": 11, "Friday": 18}

with open("more_sales.txt", "w", encoding="utf-8") as out:
    for day, cups in days.items():
        out.write(f"{day}: {cups} cups\n")
    print("Saturday: 25 cups", file=out)

with open("more_sales.txt", "r", encoding="utf-8") as check:
    print(check.read().strip())
```

```text
Thursday: 11 cups
Friday: 18 cups
Saturday: 25 cups
```

## Example

A tiny visitor log: each run adds lines, and the script then reports how many lines the file holds. To keep the lesson repeatable, the script ends by removing its own file with `Path.unlink()`. A `Path` object describes a file location, and `unlink()` deletes the file; the next lesson explains `pathlib` properly.

```python
# visitor_log.py - append lines and count them
from pathlib import Path

log_file = Path("visitors.log")

for name in ["Asha", "Ravi", "Meena"]:
    with open(log_file, "a", encoding="utf-8") as log:
        log.write(f"{name} visited\n")

with open(log_file, "r", encoding="utf-8") as log:
    lines = log.readlines()

print(len(lines), "lines")
print(lines[-1].strip())

log_file.unlink()
```

```text
3 lines
Meena visited
```

Things to notice:

1. The file is opened for each name, which is wasteful but shows that `"a"` preserves earlier lines.
2. `lines[-1]` is the last line, as with any list.
3. `unlink()` removed `visitors.log`, so a second run starts again from three lines. Without that last line, the count would grow each run.

## Common mistakes

- **Losing a file because you used `"w"` instead of `"a"`.** Write mode erases the existing content the moment the file is opened, before any `write` call. Choose the mode deliberately.
- **All the text on one line.** `write()` adds no newline. End each piece with `"\n"`, or use `print(..., file=handle)`.
- **`TypeError: write() argument must be str, not int`.** You tried to write a number. Convert it with `str(cups)` or an f-string.
- **Reading a file you opened for writing.** A file opened with `"w"` or `"a"` cannot be read. Open it again with `"r"`.
- **Not seeing the file.** Relative paths are measured from the folder where you ran the script, so look there.

## Try it

Write `shopping.py` that writes the three lines `milk`, `tea leaves` and `ginger` to `shopping.txt` (one per line, with `"w"`), then appends `sugar`, then reads the file back and prints each line in upper case. Delete `shopping.txt` afterwards.

Expected result:

```text
MILK
TEA LEAVES
GINGER
SUGAR
```

## Recap

- `"w"` creates a file or erases an existing one, and `"a"` creates a file or adds to the end of an existing one.
- `write()` takes a string and adds no newline, so add `"\n"` yourself.
- Convert numbers with an f-string or `str()` before writing.
- A file opened for writing cannot be read; open it again in `"r"` mode.
- Use `with` for writing too, so the data is saved and the file is closed.
