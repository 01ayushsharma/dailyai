## Why this matters

Your script works on your laptop, then a friend runs it and gets `FileNotFoundError`. The cause is often the path: you typed `"data\\notes.txt"` with Windows backslashes, or you ran the script from a different folder than usual. Paths are strings only on the surface. Python has a module, `pathlib`, that treats a path as an object, joins parts correctly on every system and can answer questions such as "does this file exist?" and "which files are in this folder?". This lesson builds on the `Path` basics from the standard library lesson in module 5.

## The idea

A **path** is the text that says where a file or folder lives. An **absolute path** starts at the top of the disk, for example `C:/Users/asha/tea/notes.txt`. A **relative path** starts from the **current working directory**, the folder your terminal was in when you ran the script. `Path("notes.txt")` creates a path object, and the slash operator `/` joins parts, as you saw in module 5.

These questions are the ones you ask most often:

| Question | Code |
|---|---|
| Does it exist? | `path.exists()` |
| Is it a file? A folder? | `path.is_file()`, `path.is_dir()` |
| Make a folder | `path.mkdir(exist_ok=True)` |
| Read or write a small text file in one step | `path.read_text(encoding="utf-8")`, `path.write_text(text, encoding="utf-8")` |
| List matching files | `path.glob("*.txt")` |
| Delete a file or an empty folder | `path.unlink()`, `path.rmdir()` |

`exist_ok=True` means "do not complain if the folder is already there". Without it, `mkdir` raises `FileExistsError` on a second run.

### A scratch folder example

This script builds a small folder, lists it and then removes everything it created, so you can run it again and again.

```python
# paths_demo.py - create, check, list and clean up
from pathlib import Path

folder = Path("scratch_notes")
folder.mkdir(exist_ok=True)

(folder / "chai.txt").write_text("ginger, cardamom\n", encoding="utf-8")
(folder / "coffee.txt").write_text("filter, chicory\n", encoding="utf-8")
(folder / "readme.md").write_text("notes\n", encoding="utf-8")

print(folder.exists(), folder.is_dir())
print((folder / "chai.txt").is_file())
print((folder / "tea.txt").exists())

for file in sorted(folder.glob("*.txt")):
    print(file.stem, "->", file.read_text(encoding="utf-8").strip())

for file in folder.iterdir():
    file.unlink()
folder.rmdir()
print(folder.exists())
```

```text
True True
True
False
chai -> ginger, cardamom
coffee -> filter, chicory
False
```

Things to notice:

1. `glob("*.txt")` matches names by pattern, where `*` means "anything". The `readme.md` file is skipped.
2. `glob` returns files in no promised order, so `sorted(...)` makes the output the same every run.
3. `iterdir()` lists everything in the folder. A folder must be empty before `rmdir()` works, so the loop deletes the files first.
4. `file.stem` is the name without the extension, and `read_text` opens, reads and closes in one call.

### Paths that do not depend on where you run

Lesson 1 warned that a relative path is measured from the working directory, not from the script. When the data file sits next to the script, build the path from the script's own location. `__file__` is a special variable holding the path of the running script, and `.parent` gives its folder.

```python
# script_folder.py - find a file next to this script
from pathlib import Path

base = Path(__file__).parent
data_file = base / "tea_notes.txt"

print(data_file.name)
print(data_file.parent == base)
```

```text
tea_notes.txt
True
```

Now the script can be run from any folder and still find `tea_notes.txt`. `__file__` exists only in scripts, not in the interactive prompt or notebooks (where you would use a plain relative path).

## Example

Count the lines in every `.txt` file in a folder. The script creates its own two files first, so it runs anywhere, and cleans up at the end.

```python
# count_lines.py - summarise all text files in a folder
from pathlib import Path

folder = Path("scratch_counts")
folder.mkdir(exist_ok=True)
(folder / "a.txt").write_text("one\ntwo\nthree\n", encoding="utf-8")
(folder / "b.txt").write_text("alpha\nbeta\n", encoding="utf-8")

total = 0
for file in sorted(folder.glob("*.txt")):
    lines = file.read_text(encoding="utf-8").splitlines()
    print(file.name, len(lines))
    total += len(lines)
print("total", total)

for file in folder.iterdir():
    file.unlink()
folder.rmdir()
```

```text
a.txt 3
b.txt 2
total 5
```

`splitlines()` breaks a string into lines and drops the newlines, which is tidier than counting `\n` yourself.

## Common mistakes

- **Building paths with `+` and backslashes.** `"data" + "\\" + "notes.txt"` breaks on macOS and Linux. Use `Path("data") / "notes.txt"`.
- **`FileExistsError` from `mkdir`.** The folder is already there. Pass `exist_ok=True`.
- **`OSError: Directory not empty` from `rmdir()`.** `rmdir` only removes empty folders. Delete the files inside first.
- **`NameError: name '__file__' is not defined`.** You ran the line in an interactive prompt or notebook. Use a relative path there, or save the code as a script.
- **Assuming `glob` returns sorted names.** The order depends on the system. Wrap it in `sorted(...)`.
- **Deleting something you did not mean to.** `unlink()` has no undo and no recycle bin. Print the path first when you are unsure.

## Try it

Write `list_py.py` that builds a folder `scratch_py` with two files `a.py` and `b.txt` (any content), then prints the names of the files in it that end in `.py`, using `glob`. Remove the files and the folder at the end.

Expected result:

```text
a.py
```

## Recap

- `pathlib.Path` represents a location, and `/` joins parts in a way that works on every system.
- `exists()`, `is_file()` and `is_dir()` answer questions about a path without opening it.
- `mkdir(exist_ok=True)` makes a folder safely, and `glob("*.txt")` finds files by pattern (wrap it in `sorted`).
- `read_text` and `write_text` handle small text files in one step.
- `Path(__file__).parent` builds paths relative to the script itself, not the working directory.
