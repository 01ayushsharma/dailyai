## Why this matters

You keep your tea stall notes in a text file: recipes, supplier names, the price of milk. A program that cannot read that file cannot use any of it, so every script you write starts again from nothing each time it runs. Reading files is how a program gets data that lives outside the code, whether that is a list of customer reviews or a prompt template for an AI model. This lesson shows how to open a text file and get its contents into Python, line by line or all at once.

## The idea

A **file** is a named chunk of data stored on your disk. A **text file** holds plain characters that a person can read, such as a `.txt` file. To use a file in Python you **open** it, which asks the operating system for a connection to it. The `open()` function returns a **file object**, a Python value you read from.

`open()` needs two main things: the **path** (the file's name and location) and the **mode** (what you plan to do). The mode `"r"` means read. You also pass `encoding="utf-8"`, which says how characters are stored as bytes; the next lesson explains why that matters.

A relative path such as `"tea_notes.txt"` means "in the folder where you ran the script", not "next to the script file". If you run the script from another folder, Python looks in the wrong place.

Here is the text file used in this lesson. Save it as `tea_notes.txt` in your project folder.

File `tea_notes.txt`:

```text
Masala chai needs ginger.
Add tea leaves after the water boils.
Sugar last.
```

### Reading it all at once

The method `read()` returns the whole file as one string. When you finish, call `close()` to release the connection.

```python
# read_all.py - read a whole file as one string
notes = open("tea_notes.txt", "r", encoding="utf-8")
text = notes.read()
notes.close()

print(text)
print(len(text), "characters")
```

```text
Masala chai needs ginger.
Add tea leaves after the water boils.
Sugar last.

76 characters
```

The blank line appears because the file ends with a newline character and `print` adds another. A **newline** (written `\n` in code) is the invisible character that ends a line.

### Reading line by line

The method `readline()` returns one line each time you call it, including its `\n`. A file object also works directly in a `for` loop, giving one line per loop. The string method `strip()` removes the newline and any spaces at the ends.

```python
# read_lines.py - read a file one line at a time
notes = open("tea_notes.txt", "r", encoding="utf-8")

first = notes.readline()
print(repr(first))

for line in notes:
    print("-", line.strip())

notes.close()
```

```text
'Masala chai needs ginger.\n'
- Add tea leaves after the water boils.
- Sugar last.
```

Things to notice:

1. `repr(first)` shows the hidden `\n` at the end of the first line.
2. The loop continued from line 2, because the file object remembers its position. After `readline()` took line 1, the loop got the rest.
3. Looping over the file does not load everything into memory, so it also works for very large files.

### Reading into a list

`readlines()` returns every line as a list of strings. Because you already know how to loop over a list, it is handy for small files.

```python
# read_list.py - all lines as a list
notes = open("tea_notes.txt", "r", encoding="utf-8")
lines = notes.readlines()
notes.close()

print(len(lines), "lines")
print(lines[1].strip())
```

```text
3 lines
Add tea leaves after the water boils.
```

## Example

Count the lines and the words in the notes, using only what you have seen.

```python
# count_notes.py - lines and words in a text file
notes = open("tea_notes.txt", "r", encoding="utf-8")

line_count = 0
word_count = 0
for line in notes:
    line_count += 1
    word_count += len(line.split())

notes.close()
print(line_count, "lines,", word_count, "words")
```

```text
3 lines, 13 words
```

`line.split()` breaks a string at spaces into a list of words, so `len` of it is the number of words on that line.

## Common mistakes

- **`FileNotFoundError: [Errno 2] No such file or directory`.** The name is misspelt, or you ran the script from a different folder. Check the spelling and the terminal's current folder. The errors lesson later in this module shows how to handle this error in code.
- **Calling `read()` twice and getting an empty string the second time.** The file object remembers its position, and after `read()` it sits at the end. Open the file again, or read once and keep the string.
- **Forgetting `close()`.** The program may run, but the file stays open and, for files you write, data may not be saved. The next lesson shows a pattern that closes for you.
- **Extra blank lines in the output.** Each line still ends with `\n`, and `print` adds another. Use `line.strip()` or `print(line, end="")`.
- **Using a backslash path such as `"C:\notes\tea.txt"`.** In a string, `\n` and `\t` are special characters. Use forward slashes, which work on Windows too, or the path lesson's tools.

## Try it

Create `tea_notes.txt` as shown. Write `longest.py` that reads the file line by line and prints the longest line, without the newline.

Expected result:

```text
Add tea leaves after the water boils.
```

## Recap

- `open(path, "r", encoding="utf-8")` returns a file object you can read from, and `close()` releases it.
- `read()` returns one string, `readline()` returns the next line, and `readlines()` returns a list of lines.
- A `for` loop over a file object gives one line at a time, each ending with a newline that `strip()` removes.
- A relative path is measured from the folder where you run the script.
- The file object remembers where it stopped, so reading again continues from that point.
