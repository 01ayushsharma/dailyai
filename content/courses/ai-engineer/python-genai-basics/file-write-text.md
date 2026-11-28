Reading is only half the job. AI programs also write files: saved answers, logs of every chat message, results of an experiment. This lesson covers the three ways to write text, and the one mistake that can wipe a file in a split second.

## The idea: a notebook

Picture a notebook. You can erase it and start fresh, add a new page at the end, or refuse to touch it if it already exists. Those three choices are the modes `"w"`, `"a"` and `"x"`.

| Mode | Behaviour | If the file exists | If it does not |
| --- | --- | --- | --- |
| `"w"` | Write from the start | Erases everything first | Creates it |
| `"a"` | Append at the end | Keeps content, adds more | Creates it |
| `"x"` | Exclusive create | Raises `FileExistsError` | Creates it |

## Writing with "w"

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Line one\n")
    f.write("Line two")

with open("notes.txt", encoding="utf-8") as f:
    print(repr(f.read()))
# 'Line one\nLine two'
```

Step by step: mode `"w"` creates `notes.txt` (or empties it). Each `write()` adds exactly the text you give, nothing more. `write` does **not** add a newline, so you add `\n` yourself. The second block reads the file back to prove what was saved. Delete the `\n` after "Line one" and you would get `'Line oneLine two'`.

## Appending with "a"

```python
with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("\nLine three\n")

with open("notes.txt", encoding="utf-8") as f:
    print(repr(f.read()))
# 'Line one\nLine two\nLine three\n'
```

Append mode keeps what is there and writes after it. This is perfect for a **log**, a file that records events over time, such as chat messages:

```python
with open("chat.log", "a", encoding="utf-8") as log:
    log.write("user: hi\n")
with open("chat.log", "a", encoding="utf-8") as log:
    log.write("bot: hello\n")
```

Run it twice and the log keeps growing, because each open adds to the end.

## write(), writelines() and print()

`writelines()` accepts a list of strings, but it also adds no newlines. `print(..., file=f)` writes like `print` does, including a newline.

```python
items = ["a", "b"]
with open("items.txt", "w", encoding="utf-8") as f:
    f.writelines([x + "\n" for x in items])
    print("Total:", len(items), file=f)

with open("items.txt", encoding="utf-8") as f:
    print(repr(f.read()))
# 'a\nb\nTotal: 2\n'
```

If you passed `items` straight to `writelines`, the file would contain `ab` on one line. The list comprehension adds a newline to each item first. Also note that `write()` only accepts strings: `f.write(42)` fails with `TypeError: write() argument must be str, not int`; use `str(42)` or an f-string.

## The danger of "w"

Opening an existing file with `"w"` erases it the instant `open` runs, before you write anything. A typo such as `open("results.txt", "w")` instead of `"r"` or `"a"` destroys your data with no warning and no undo. Use `"x"` when you must never overwrite:

```text
FileExistsError: [Errno 17] File exists: 'chat.log'
```

That is the safe failure you get from `open("chat.log", "x")`.

## Common mistakes

- Forgetting `\n`, so everything lands on one line.
- Using `"w"` in a loop, so only the last item survives. Open once outside the loop, or use `"a"`.
- Writing a number or list directly instead of a string.
- Forgetting `encoding="utf-8"` and getting odd characters on Windows.

## Practice

Write three questions to `questions.txt`, one per line, then append a fourth.

**Solution**

```python
questions = ["What is a token?", "What is a prompt?", "What is an API?"]

with open("questions.txt", "w", encoding="utf-8") as f:
    for q in questions:
        f.write(q + "\n")

with open("questions.txt", "a", encoding="utf-8") as f:
    f.write("What is a model?\n")
```

The first block creates the file fresh; the second adds the last line without losing the first three.

## Key takeaways

- `"w"` wipes then writes, `"a"` adds to the end, `"x"` refuses to overwrite.
- `write()` and `writelines()` add no newlines; add `\n` yourself.
- `print(..., file=f)` is a handy way to write lines.
- Double-check the mode before running; `"w"` has no undo.
