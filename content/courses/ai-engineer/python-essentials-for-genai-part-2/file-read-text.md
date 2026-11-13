Most AI work starts with text sitting in a file: a system prompt, a chat log, a list of questions to test. Python can open such a file and hand you its contents as strings. In this lesson you will open, read and close a text file, and learn what goes wrong when the file is not where Python expects.

## The idea: opening a book

Reading a file is like borrowing a book. You open it, read some pages, and hand it back. In Python, `open()` gives you a **file object** (your bookmark into the file), you read through it, and `close()` hands it back.

Create a file called `prompt.txt` in your project folder with exactly these three lines:

```text
You are a helpful tutor.
Answer in simple words.
Keep it short.
```

## Reading everything with read()

```python
f = open("prompt.txt", encoding="utf-8")
text = f.read()
f.close()

print(repr(text))
# 'You are a helpful tutor.\nAnswer in simple words.\nKeep it short.\n'
```

Step by step: `open` finds the file and returns a file object. `read()` pulls the whole content into one string. `close()` releases the file. `repr` shows hidden characters: `\n` is the **newline**, the invisible character that ends each line. Notice it is part of the text.

## File modes and encoding

The second argument to `open` is the **mode**. The default is `"r"` (read), so we leave it out. You will meet the others later.

| Mode | Meaning |
| --- | --- |
| `"r"` | Read (default); file must exist |
| `"w"` | Write; wipes existing content |
| `"a"` | Append to the end |
| `"x"` | Create new; fails if it exists |

`encoding="utf-8"` tells Python how bytes become characters. UTF-8 is the standard that handles accents, emoji and every language. Always state it, because Windows may otherwise guess a different encoding.

## One line at a time

```python
f = open("prompt.txt", encoding="utf-8")
print(repr(f.readline()))
print(repr(f.readline()))
f.close()
# 'You are a helpful tutor.\n'
# 'Answer in simple words.\n'
```

`readline()` returns one line and remembers where it stopped, so the second call gives line two. `readlines()` returns every line as a list. Reading with `read()` twice gives an empty string the second time, because the bookmark is already at the end.

## Looping over lines

```python
f = open("prompt.txt", encoding="utf-8")
for number, line in enumerate(f, 1):
    print(number, line.strip())
f.close()
# 1 You are a helpful tutor.
# 2 Answer in simple words.
# 3 Keep it short.
```

A file object can be used directly in a `for` loop, giving one line per turn, which is memory-friendly for huge files. `strip()` removes the trailing newline (and spaces) so `print` does not add a blank line. Remove `.strip()` and your output gains a blank line between each row.

## Paths: relative or absolute

`"prompt.txt"` is a **relative path**: Python looks in the current working directory. An **absolute path** gives the full address, such as `C:\Users\you\prompt.txt` or `/home/you/prompt.txt`. On Windows write absolute paths as raw strings, `r"C:\Users\you\prompt.txt"`, so the backslashes are not treated as escapes.

## Common mistakes

```text
FileNotFoundError: [Errno 2] No such file or directory: 'prompt.txt'
```

The file is not in the folder Python is running from, or the name is mis-spelt. Check `os.getcwd()`.

```text
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9 in position 10: invalid continuation byte
```

The file was saved in a different encoding. Re-save it as UTF-8, or open it with the correct `encoding`.

Another is forgetting `close()`. Data may stay locked or unsaved. The next lesson shows a safer way.

## Practice

Print only the lines of `prompt.txt` that contain the word "simple".

**Solution**

```python
f = open("prompt.txt", encoding="utf-8")
for line in f:
    if "simple" in line:
        print(line.strip())
f.close()
# Answer in simple words.
```

The loop visits each line, the `in` test checks for the word, and only matching lines are printed.

## Key takeaways

- `open(name, encoding="utf-8")` returns a file object; `close()` finishes with it.
- `read()` gives one string, `readline()` one line, `readlines()` a list.
- A `for` loop over the file yields lines; use `strip()` to remove newlines.
- `FileNotFoundError` usually means a wrong folder or name.
