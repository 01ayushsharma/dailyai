## Why this matters

In the last lesson you opened a file and had to remember to close it. Real programs forget. A script that crashes halfway through a loop never reaches its `close()` line, and the file stays open until the program ends. With files you write, unclosed data may never reach the disk. Python has a statement built for this, and it is the way almost every Python programmer opens files.

## The idea

A **context manager** is an object that does some setup when a block of code starts and some cleanup when the block ends, even if an error happens inside. File objects are context managers. You use one with the **`with` statement**.

Before running the next script, save the same `tea_notes.txt` as in the last lesson.

File `tea_notes.txt`:

```text
Masala chai needs ginger.
Add tea leaves after the water boils.
Sugar last.
```

```python
# with_read.py - open a file with a with block
with open("tea_notes.txt", "r", encoding="utf-8") as notes:
    first_line = notes.readline()
    print(first_line.strip())

print(notes.closed)
```

```text
Masala chai needs ginger.
True
```

Read it like this: `open(...) as notes` opens the file and stores the file object under the name `notes`. The indented lines are the block. When Python leaves the block, by reaching the end or because of an error, it closes the file for you. The attribute `notes.closed` is `True` afterwards, which the last line proves.

Work with the file inside the block. After the block the file is closed, so reading from `notes` raises a `ValueError`.

### What an encoding is

Computers store text as numbers. An **encoding** is the agreed table that maps characters to numbers (bytes). **UTF-8** is the standard encoding that can represent every character, including accents and symbols such as the rupee sign. If you do not name an encoding, Python picks a default that depends on your operating system, so the same script can read a file correctly on one laptop and fail on another. Always write `encoding="utf-8"` for text files.

Here is a menu file that contains a rupee sign.

File `menu.txt`:

```text
Masala chai ₹20
Filter coffee ₹30
```

```python
# read_menu.py - utf-8 reads the rupee sign correctly
with open("menu.txt", "r", encoding="utf-8") as menu:
    for line in menu:
        print(line.strip())
```

```text
Masala chai ₹20
Filter coffee ₹30
```

If you name the wrong encoding, Python cannot turn the bytes back into characters. The next block asks for the limited ASCII encoding on purpose.

```python
# This code fails on purpose.
with open("menu.txt", "r", encoding="ascii") as menu:
    text = menu.read()
```

```text
Traceback (most recent call last):
  File "bad_encoding.py", line 3, in <module>
    text = menu.read()
           ^^^^^^^^^^^
  File "...\Lib\encodings\ascii.py", line 26, in decode
    return codecs.ascii_decode(input, self.errors)[0]
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
UnicodeDecodeError: 'ascii' codec can't decode byte 0xe2 in position 12: ordinal not in range(128)
```

The last line is the useful one. `UnicodeDecodeError` means "these bytes are not valid in the encoding you asked for". Position 12 is where the rupee sign starts. The fix is to name the encoding the file was really saved in, usually `"utf-8"`.

## Example

You can open two files in one `with` statement. This script copies the first two lines of the notes into a second file. (Writing files is the next lesson; for now notice the pattern.)

```python
# copy_two.py - one with statement, two files
with open("tea_notes.txt", "r", encoding="utf-8") as source, open("short_notes.txt", "w", encoding="utf-8") as target:
    for number, line in enumerate(source):
        if number == 2:
            break
        target.write(line)

with open("short_notes.txt", "r", encoding="utf-8") as check:
    print(check.read().strip())
```

```text
Masala chai needs ginger.
Add tea leaves after the water boils.
```

Both files close at the end of the first block, even though `break` left the loop early. The new file `short_notes.txt` stays in your folder; delete it when you have finished.

## Common mistakes

- **`ValueError: I/O operation on closed file.`** You read from the file object after the `with` block ended. Move the reading into the indented block, or store the data in a variable inside it.
- **Forgetting the colon or the indent.** `with open("a.txt") as f` needs a colon at the end, and the block must be indented, like an `if`.
- **Leaving out `as name`.** Without it you have no way to refer to the file object inside the block.
- **Strange characters such as `â‚¹` in the output.** The file is UTF-8 but was read with another encoding such as `cp1252`. Name `encoding="utf-8"` explicitly.
- **Trusting the default encoding.** It works on your machine and fails on a colleague's. State the encoding every time.

## Try it

Save `menu.txt` as shown. Write `menu_total.py` that uses a `with` block to read the file. For each line, take the text after the last space, remove the rupee sign with `replace("₹", "")`, convert it with `int()` and add it to a total. Print the total.

Expected result:

```text
50
```

## Recap

- A `with` block opens a file, runs your code and closes the file even if an error occurs.
- `with open(...) as name:` stores the file object under `name`, which is only usable inside the block.
- An encoding maps characters to bytes, and UTF-8 is the safe choice for text.
- Name `encoding="utf-8"` explicitly, because the default differs between systems.
- A `UnicodeDecodeError` means the file was saved in a different encoding from the one you asked for.
