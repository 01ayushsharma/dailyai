## Why this matters

Six months from now you open a script you wrote and find `def convert(a, b)`. What is `a`? Does `b` mean "from" or "to"? Does the function return a number or text? Code is read far more often than it is written, and by people (including you) who were not there when it was written. Two small habits answer these questions without extra files: a **docstring** that says what the function does, and **type hints** that say what goes in and what comes out. Both are optional, and neither changes how your program runs, which makes them safe to add.

## The idea

### Docstrings

A **docstring** is a string placed on the first line of a function body. It describes the function for a human reader. Use three double quotes so it can span several lines.

```python
# docstring.py - describe a function
def cups_needed(guests, cups_each=2):
    """Return how many cups of tea to make for a number of guests."""
    return guests * cups_each

print(cups_needed(4))
print(cups_needed.__doc__)
help(cups_needed)
```

```text
8
Return how many cups of tea to make for a number of guests.
Help on function cups_needed in module __main__:

cups_needed(guests, cups_each=2)
    Return how many cups of tea to make for a number of guests.

```

Python stores the docstring in the function's `__doc__` attribute, and `help(...)` prints it. Editors such as VS Code show it when you hover over the function name, which is the main reason to write one.

A good one-line docstring starts with a verb ("Return...", "Count...") and says what the function gives back. For longer ones, put a summary line, a blank line, then the details:

```python
# docstring_long.py - a longer docstring
def average_rating(ratings):
    """Return the average of a list of ratings.

    ratings: a list of numbers from 1 to 5.
    Returns None when the list is empty.
    """
    if not ratings:
        return None
    return sum(ratings) / len(ratings)

print(average_rating([5, 4, 3]))
```

```text
4.0
```

There is no single required layout. Pick one simple style and use it everywhere.

### Type hints

A **type hint** is a label after a parameter (`name: str`) or after the arrow `->` that says what type is expected. Python reads these but does not enforce them.

```python
# hints.py - annotate inputs and output
def price_with_tax(price: float, tax_rate: float = 0.05) -> float:
    """Return the price including tax."""
    return price * (1 + tax_rate)

def greet_all(names: list[str]) -> None:
    for name in names:
        print("Hello,", name)

print(price_with_tax(100))
greet_all(["Asha", "Ravi"])
```

```text
105.0
Hello, Asha
Hello, Ravi
```

Read `price: float` as "price should be a float" and `-> float` as "returns a float". `-> None` says the function returns nothing. A default value goes after the hint: `tax_rate: float = 0.05`. Common hints are `int`, `float`, `str`, `bool`, and for collections `list[str]` (a list of strings) or `dict[str, int]` (a dictionary with string keys and integer values). If a value may be missing, write `str | None`.

Hints are not checks. This runs without complaint:

```python
# hints_ignored.py - Python does not enforce hints
def double(number: int) -> int:
    return number * 2

print(double("ha"))
```

```text
haha
```

Where do hints help? Editors use them for autocomplete and warnings, and separate tools called **type checkers** can scan your code for mismatches before it runs. Installing one is optional and not needed in this course.

## Example

A small function with both habits, as you would write it in a real script. A reader can use it without opening the body.

```python
# word_stats.py - a documented, annotated function
def count_long_words(text: str, min_length: int = 5) -> int:
    """Count the words in text that have at least min_length letters."""
    words = text.split()
    return sum(1 for word in words if len(word) >= min_length)

review = "The masala chai arrived quickly and tasted wonderful"
print(count_long_words(review))
print(count_long_words(review, min_length=8))
```

```text
5
1
```

What to notice:

1. The signature tells you a string and a number go in and a whole number comes out.
2. The docstring says what the function does, which the name alone could not.
3. The code is complete without either habit; both are for readers and tools.

## Common mistakes

- **Putting the docstring after the first code line.** Only a string on the very first line of the body becomes the docstring. Move it up.
- **Using single quotes or a comment instead.** A `#` comment is not stored by Python, so `help()` will not show it. Use a triple-quoted string.
- **Believing hints are enforced.** Python does not reject `double("ha")`. If you need real checking, test the value yourself.
- **`TypeError: 'type' object is not subscriptable`** on an old Python. `list[str]` needs Python 3.9 or newer; this course uses 3.11.
- **A docstring that repeats the code.** "Adds a and b" for `a + b` adds nothing. Say what the function means, not how it is written.
- **Hints that lie.** A function marked `-> int` that returns `None` on some paths misleads readers. Write `-> int | None`.

## Try it

Create `rupee_to_paise.py`. Write `to_paise(rupees: float) -> int` with a one-line docstring that returns `round(rupees * 100)`. Print `to_paise(12.5)` and then `to_paise.__doc__`.

Expected result (your docstring wording will differ):

```text
1250
Convert rupees to paise.
```

## Recap

- A docstring is a string on the first line of a function body that explains what the function does.
- `help(function)` and your editor's hover tooltip show the docstring.
- A type hint such as `name: str` or `-> int` states the expected types; Python does not enforce it.
- Use `-> None` for functions that return nothing and `X | None` for values that may be missing.
- Document the meaning and the result, not a line-by-line copy of the code.
