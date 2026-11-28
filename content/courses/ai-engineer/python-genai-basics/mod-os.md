The `os` module lets your program talk to the operating system: find out which folder it is in, list files, create folders and read settings such as API keys. It is part of the standard library, so there is nothing to install. File handling in the next lessons builds directly on it.

## Where am I, and what is here?

Every running program has a **current working directory** (cwd): the folder it treats as "here". Relative file names are looked up from there.

```python
import os

print(os.getcwd())
os.makedirs("data/logs", exist_ok=True)
with open("data/notes.txt", "w") as f:
    f.write("hi")
print(sorted(os.listdir("data")))
# C:\work\ai-practice   (yours will differ)
# ['logs', 'notes.txt']
```

Step by step: `getcwd()` returns the folder as text. `makedirs` creates `data` and `data/logs`; `exist_ok=True` means "no error if it already exists". The `with open` lines simply make a small file (the next lessons explain them). `listdir` returns a list of names inside `data`, in no guaranteed order, so we wrap it in `sorted`. Remove `exist_ok=True` and a second run raises `FileExistsError`.

## Building and checking paths

Windows writes paths with backslashes and Mac or Linux with forward slashes. `os.path.join` picks the right one for you.

```python
import os

p = os.path.join("data", "notes.txt")
print(p)
print(os.path.exists(p), os.path.isfile(p), os.path.isdir("data"))
print(os.path.splitext(p))
print(os.path.basename(p))
# data/notes.txt   (data\notes.txt on Windows)
# True True True
# ('data/notes', '.txt')
# notes.txt
```

| Function | What it answers |
| --- | --- |
| `os.path.exists(p)` | Is there anything at this path? |
| `os.path.isfile(p)` | Is it a file? |
| `os.path.isdir(p)` | Is it a folder? |
| `os.path.splitext(p)` | Split into name and extension |
| `os.path.basename(p)` | Just the final file name |

## Renaming and deleting

```python
import os

os.rename("data/notes.txt", "data/old.txt")
os.remove("data/old.txt")
print(os.listdir("data"))
# ['logs']
```

`rename` changes a name (it can also move a file), and `remove` deletes a file for good with no recycle bin. A good habit is to check `os.path.exists` first, because removing something missing raises `FileNotFoundError`.

## Environment variables and API keys

An **environment variable** is a named setting that lives outside your code, in your operating system or terminal session.

```python
import os

key = os.environ.get("OPENAI_API_KEY")
print(key)
print(os.environ.get("MODEL_NAME", "default-model"))
# None
# default-model
```

`os.environ` behaves like a dictionary. `.get` returns `None` (or your fallback) instead of crashing when the name is missing. API keys belong here, never typed into your code, because code gets shared, uploaded and screenshotted, and a leaked key can be used by strangers on your bill. Set one in your terminal first, for example `export OPENAI_API_KEY=...` on Mac/Linux or `$env:OPENAI_API_KEY="..."` in PowerShell.

## A modern alternative

The `pathlib` module treats paths as objects, for example `Path("data") / "notes.txt"`. It is a nice option once you are comfortable; `os.path` is still everywhere in existing code, so it is worth knowing.

## Common mistakes

```text
FileNotFoundError: [Errno 2] No such file or directory: 'data/old.txt'
```

The file does not exist from the current folder. Print `os.getcwd()` and `os.listdir()` to see where Python really is.

Also, `os.environ["KEY"]` with square brackets raises `KeyError` if the variable is not set; prefer `.get`.

## Practice

Create a folder `output`, then print whether `output/report.txt` exists.

**Solution**

```python
import os

os.makedirs("output", exist_ok=True)
print(os.path.exists(os.path.join("output", "report.txt")))
# False
```

The folder is created safely, and since no report was written, the check returns `False`.

## Key takeaways

- `os.getcwd()` and `os.listdir()` show where you are and what is there.
- Build paths with `os.path.join` and test them with `exists`, `isfile`, `isdir`.
- `os.makedirs(..., exist_ok=True)` creates folders safely.
- Keep API keys in environment variables and read them with `os.environ.get`.
