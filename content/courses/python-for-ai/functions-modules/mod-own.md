## Why this matters

Your script has grown to 200 lines. The bill functions, the greeting functions and the code that runs them are all in one file, and scrolling to find anything takes time. Worse, a second script needs the same bill functions, and copying them creates two versions that drift apart. The answer is to move shared functions into their own file and import them, exactly as you import `math`. This lesson shows that any Python file is already a module, and how to write one so that it is safe to import.

## The idea

A **module** is any `.py` file. Its name is the file name without the extension, so `tea_tools.py` is the module `tea_tools`. Python searches the folder of the script you run first (see the import lesson), so two files in the same folder can import each other.

Create the first file, `tea_tools.py`, which holds reusable functions and no other code.

```python
# tea_tools.py - reusable tea stall functions
CUP_PRICE = 15

def bill_total(cups, price=CUP_PRICE):
    """Return the total for a number of cups."""
    return cups * price

def greeting(name):
    """Return a welcome message."""
    return f"Welcome, {name}!"
```

Then create `stall.py` in the same folder. It imports and uses the module.

```python
# stall.py - uses the tea_tools module
import tea_tools

print(tea_tools.greeting("Asha"))
print(tea_tools.bill_total(3))
print(tea_tools.CUP_PRICE)
```

```text
Welcome, Asha!
45
15
```

Run it from that folder with `python stall.py` (`python3 stall.py` on macOS or Linux). The functions and the value `CUP_PRICE` are reached with a dot, just like `math.pi`. `from tea_tools import bill_total` also works, and so does an alias.

### Code that runs on import

When Python imports a module it runs the whole file once, from top to bottom. So any `print` or test call at the top level of `tea_tools.py` would run the moment another file imports it.

```python
# noisy_tools.py - this module prints when imported
def bill_total(cups, price=15):
    return cups * price

print("Testing:", bill_total(2))
```

```python
# noisy_user.py - importing a noisy module
import noisy_tools

print("Import finished")
```

```text
Testing: 30
Import finished
```

The test line ran when `noisy_tools` was imported, which is not what a user of the module wants.

### The __name__ check

Every module has a built-in variable called `__name__`. When you run a file directly, Python sets `__name__` to `"__main__"`. When another file imports it, `__name__` is the module's own name. So you can keep test or demo code that runs only when the file is run directly.

```python
# tea_tools2.py - safe to import and runnable
def bill_total(cups, price=15):
    return cups * price

if __name__ == "__main__":
    print("Testing:", bill_total(2))
```

Run `python tea_tools2.py` and it prints `Testing: 30`. Import it from another file and nothing prints. The two underscores on each side of `__name__` and `__main__` are part of the names.

```python
# tea_user.py - no test output on import
import tea_tools2

print(tea_tools2.bill_total(4))
```

```text
60
```

## Example

A module for word statistics, with a built-in demo, and a second script that reuses it.

```python
# word_tools.py - small text helpers
def clean_words(text):
    """Return the lowercase words in text with punctuation removed."""
    return [word.strip(".,!?").lower() for word in text.split()]

def word_count(text):
    """Return how many words text contains."""
    return len(clean_words(text))

if __name__ == "__main__":
    sample = "Great chai, great service!"
    print(clean_words(sample))
    print(word_count(sample))
```

```text
['great', 'chai', 'great', 'service']
4
```

Running `python word_tools.py` prints the output above. Now another file reuses the functions:

```python
# review_report.py - reuse word_tools
from word_tools import word_count

reviews = ["Loved it!", "Too slow, but tasty.", "Great chai, great service!"]
for review in reviews:
    print(word_count(review), "words:", review)
```

```text
2 words: Loved it!
4 words: Too slow, but tasty.
4 words: Great chai, great service!
```

What to notice:

1. The functions are written once and used by two files.
2. The demo under the `__name__` check runs only when `word_tools.py` is run on its own.
3. The module keeps definitions at the top level and everything else inside the check.

## Common mistakes

- **`ModuleNotFoundError: No module named 'tea_tools'`.** The file is not in the folder you ran from, or the name is misspelt. Keep both files together and run from that folder.
- **Module names with spaces or dashes.** `tea-tools.py` cannot be imported. Use lowercase letters, digits and underscores.
- **Test code printing on import.** Put demos under `if __name__ == "__main__":`.
- **Editing the module in a notebook and seeing no change.** Python caches an imported module until the kernel restarts. Restart the kernel, or the notebook keeps the old version.
- **Importing a module that imports you.** If `a.py` and `b.py` import each other at the top, one will fail half-loaded. Move shared code into a third file.
- **Naming the file like a library.** A file called `random.py` hides the standard module. Choose a distinctive name.

## Try it

Create `greeter.py` with a function `shout(text)` that returns the text in upper case plus `!`, and a `__name__` check that prints `shout("hello")`. Then create `use_greeter.py` that imports `shout` and prints `shout("chai")`.

Expected result: running `python greeter.py` prints `HELLO!`, and running `python use_greeter.py` prints:

```text
CHAI!
```

## Recap

- Any `.py` file is a module; its name is the file name without `.py`.
- Importing a module runs it once from top to bottom, so keep top-level code to definitions.
- Files in the same folder can import each other, because the script's folder is searched first.
- `if __name__ == "__main__":` runs code only when the file is run directly, not when it is imported.
- Moving shared functions into a module gives you one copy to fix and reuse.
