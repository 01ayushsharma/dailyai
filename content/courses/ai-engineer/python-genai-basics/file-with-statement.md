Opening a file and then forgetting to close it is one of the easiest mistakes to make. The `with` statement solves it: Python closes the file for you the moment you are done, even if something goes wrong. Almost all real file code uses `with`.

## The idea: a self-closing door

Imagine a door that shuts itself behind you whenever you leave the room, whether you walk out calmly or trip and fall. That is `with`. You do your work in an indented block, and when the block ends the file is closed automatically.

```python
with open("prompt.txt", encoding="utf-8") as f:
    text = f.read()

print(f.closed)
print(len(text))
# True
# 64
```

Step by step: `open(...)` creates the file object. `as f` gives it the name `f`. The indented lines run while the file is open. When Python leaves the block, it closes the file. `f.closed` is `True` to prove it. The variable `text` survives because it is a normal string, not tied to the file. Take the `with` away and you must remember `f.close()` yourself.

## Safe even when errors happen

```python
try:
    with open("prompt.txt", encoding="utf-8") as f:
        print(1 / 0)
except ZeroDivisionError:
    print("caught an error")

print(f.closed)
# caught an error
# True
```

The division crashes inside the block, but the file is still closed before the error reaches `except`. With manual `open` and `close`, a crash before `close()` would leave the file open.

## Reading and writing in one block

You can open several files in one `with`, separated by a comma. This copies a prompt file in upper case:

```python
with open("prompt.txt", encoding="utf-8") as src, open("copy.txt", "w", encoding="utf-8") as dst:
    for line in src:
        dst.write(line.upper())

with open("copy.txt", encoding="utf-8") as f:
    print(f.read())
# YOU ARE A HELPFUL TUTOR.
# ANSWER IN SIMPLE WORDS.
# KEEP IT SHORT.
```

Both files close together at the end of the first block. Nesting works too: put one `with` inside another, indented, if the second file depends on something from the first.

## A peek at context managers

`with` works with any **context manager**: an object that knows how to set something up when the block starts and tidy up when it ends. Files are the most common example. Later you will see the same pattern for network connections and database sessions. For now, remember the rule: if a thing needs closing, use `with`.

| Style | Closes automatically? | Safe on errors? |
| --- | --- | --- |
| `f = open(...)` then `f.close()` | No, you must remember | No |
| `with open(...) as f:` | Yes | Yes |

## Common mistakes

```text
ValueError: I/O operation on closed file.
```

You used `f` after the `with` block ended. Do all reading inside the block, and keep the results in variables.

```python
with open("prompt.txt", encoding="utf-8") as f:
    pass
f.read()
```

That code triggers exactly the error above. Move `f.read()` inside the indented block.

Another slip is forgetting the colon after `as f`, which gives `SyntaxError: expected ':'`, or forgetting to indent the body.

## Practice

Count how many lines `prompt.txt` has, using `with`.

**Solution**

```python
with open("prompt.txt", encoding="utf-8") as f:
    count = 0
    for line in f:
        count += 1

print(count)
# 3
```

The counter starts at zero, increases once per line, and is printed after the file has closed.

## Key takeaways

- `with open(...) as f:` closes the file automatically.
- It stays safe even when an error occurs in the block.
- Use commas to open several files in one `with`.
- Do your reading inside the block; using `f` afterwards raises `ValueError`.
