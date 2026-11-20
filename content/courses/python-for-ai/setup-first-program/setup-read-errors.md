## Why this matters

Your code will fail. Not sometimes: every day, for everyone, including people who have written Python for twenty years. The difference between a beginner and an experienced engineer is not fewer errors; it is how fast they get from the red text to the fix. Python's error reports are detailed and usually point straight at the problem. Once you know where to look, most errors take seconds to fix instead of an anxious half hour.

## The idea

When Python cannot carry on, it stops and prints an error report. There are two families:

- A **syntax error** means Python could not even read your file, like a sentence with a missing bracket. **Nothing runs**, not even the lines before the mistake. The report starts with `File ...` and ends with `SyntaxError` (or `IndentationError`, a kind of syntax error about spacing).
- A **runtime error** (Python calls it an **exception**) happens while the file is running. Everything above the broken line has already run, so you may see some normal output first. The report starts with `Traceback (most recent call last):`.

A **traceback** is the report of where Python was when the exception happened. Read it **from the bottom up**:

<figure class="diagram">
<svg viewBox="0 0 760 230" role="img" aria-labelledby="sfp-tb-t sfp-tb-d">
<title id="sfp-tb-t">How to read a traceback</title><desc id="sfp-tb-d">A traceback has four parts, read from the bottom up. Last line: the error type and message, read first. Above it: the line of code that failed, with markers under the exact part. Above that: the file name and line number. At the top: the header "Traceback (most recent call last)", read last.</desc>
<defs><marker id="ah-sfp-tb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="20" width="520" height="40" rx="8"/><text class="d-txt" x="290" y="45">Traceback (most recent call last):</text>
<rect class="d-box" x="30" y="70" width="520" height="40" rx="8"/><text class="d-txt" x="290" y="95">File "shop.py", line 3, in &lt;module&gt;</text>
<rect class="d-box" x="30" y="120" width="520" height="40" rx="8"/><text class="d-txt" x="290" y="145">print("Price: " + price)   with ~~~^~~~ markers</text>
<rect class="d-box warn" x="30" y="170" width="520" height="40" rx="8"/><text class="d-txt" x="290" y="195">TypeError: can only concatenate str ...</text>
<text class="d-sub" x="660" y="195">1. What went wrong</text><text class="d-sub" x="660" y="145">2. The exact code</text><text class="d-sub" x="660" y="95">3. Which file and line</text><text class="d-sub" x="660" y="45">4. Header, read last</text>
<path class="d-line" d="M720 175V60" marker-end="url(#ah-sfp-tb)"/>
</svg>
</figure>

Then ask three questions, in this order:

1. **What?** What is the error type, and what does the message say in plain words? `NameError` means "I do not know that name". `TypeError` means "these kinds of values cannot do that together". `ValueError` means "right kind of value, but this particular value makes no sense here".
2. **Where?** Which line of **my** file is named? Go to that line in your editor.
3. **Why?** What did Python actually have on that line, compared with what you expected? A misspelt name, a number where you expected text, a missing quote.

## Example

Each block below **fails on purpose**. The first line says so, and the error report you will see follows it. In your terminal the `File` line shows the full folder path; here it is shortened.

**A syntax error: nothing runs.**

```python
# This code fails on purpose.
print("Shopping list"
print("- rice")
```

```text
  File "shop.py", line 2
    print("Shopping list"
         ^
SyntaxError: '(' was never closed
```

What: a bracket was opened and never closed. Where: line 2 (line 1 is the comment), and the `^` points at the opening bracket. Why: the `)` is missing at the end of line 2. Notice that `Shopping list` was not printed: with a syntax error, nothing runs.

**A runtime error: some output, then a stop.**

```python
# This code fails on purpose.
item_count = 3
print("Items:", item_count)
print("Total items:", item_cont)
```

```text
Items: 3
Traceback (most recent call last):
  File "shop.py", line 4, in <module>
    print("Total items:", item_cont)
                          ^^^^^^^^^
NameError: name 'item_cont' is not defined. Did you mean: 'item_count'?
```

Line 3 ran and printed `Items: 3` before line 4 failed. The `^^^^^^^^^` markers sit under the unknown name, and Python even suggests the fix.

**Mixing text and a number.**

```python
# This code fails on purpose.
price = 40
print("Price: " + price + " rupees")
```

```text
Traceback (most recent call last):
  File "shop.py", line 3, in <module>
    print("Price: " + price + " rupees")
          ~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "int") to str
```

`+` can join text to text, but not text to a number. One fix uses commas, which `print()` happily mixes:

```python
price = 40
print("Price:", price, "rupees")
# Price: 40 rupees
```

**A longer traceback.** When your code calls code from a library, the traceback lists every step, and the last `File` lines may point inside Python's own files. Find the **last `File` line that names your file**: that is usually where the fix goes.

```python
# This code fails on purpose.
import json

settings = json.loads("{'theme': 'dark'}")
```

```text
Traceback (most recent call last):
  File "settings.py", line 4, in <module>
    settings = json.loads("{'theme': 'dark'}")
               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\__init__.py", line 346, in loads
    return _default_decoder.decode(s)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\decoder.py", line 337, in decode
    obj, end = self.raw_decode(s, idx=_w(s, 0).end())
               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\decoder.py", line 353, in raw_decode
    obj, end = self.scan_once(s, idx)
               ^^^^^^^^^^^^^^^^^^^^^^
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
```

The bug is not in Python's `json` files; it is the single quotes in line 4 of `settings.py` (module 6 explains JSON). Your file is named once, at the top.

## Common mistakes

- **Reading from the top and giving up.** The answer is at the bottom. Start there.
- **Only looking at the named line for a syntax error.** Python reports where it noticed the problem, which can be just after the real slip. Check the line named and the line above it.
- **Ignoring "Did you mean".** Python's suggestions are often exactly right.
- **Changing several things at once.** Fix one thing, run again, read the new message. A new error usually means progress.
- **Pasting the whole traceback into a search engine.** Search the last line without your own names and paths, for example `can only concatenate str (not "int") to str`.

## Try it

This script fails. Before running it, predict the error type and the line number, then run it and fix it.

```python
# This code fails on purpose.
cups = 2
print("Cups of tea today:", cups)
print("Cups of tea this week:" + cups * 7)
```

Expected result: `Cups of tea today: 2` prints, then `TypeError: can only concatenate str (not "int") to str` on line 4. After changing the `+` to a comma, the script prints `Cups of tea this week: 14` as its second line.

## Recap

- Syntax errors stop the file before anything runs; runtime errors stop it partway, after earlier lines have run.
- Read a traceback from the bottom: error type and message, the failing code, then the file and line.
- Ask What, Where and Why, in that order.
- In long tracebacks, find the last `File` line that names your own file.
- Fix one thing at a time and rerun.
