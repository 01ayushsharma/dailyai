## Why this matters

Most of the errors you meet in your first year of Python come from a short list. Once you recognise `KeyError`, `IndexError` or `TypeError` on sight, you stop reading the traceback as a wall of text and start reading it as a diagnosis. Knowing the usual causes also tells you which exceptions are worth catching in a program that handles files and JSON, and which mean a bug in your own code. This lesson tours the common ones, with the cause and the fix for each.

## The idea

Every exception has a **type** (its name, such as `KeyError`) and a **message** (the detail after the colon). The type tells you the category of the problem, and the message tells you the specifics. Here is a quick map.

| Exception | Typical cause | Usual fix |
|---|---|---|
| `ValueError` | right type, unusable value: `int("abc")` | check or clean the value, then catch it |
| `TypeError` | wrong type for an operation: `"a" + 1` | convert the type |
| `KeyError` | dictionary key not present | use `.get()` or test with `in` |
| `IndexError` | list position beyond the end | check `len()`, or loop instead of indexing |
| `AttributeError` | the object has no such method or attribute | check the type and the spelling |
| `ZeroDivisionError` | dividing by zero | test the divisor first |
| `FileNotFoundError` | the path does not exist | check the path and the working directory |

You have seen `NameError` before (a misspelt or undefined name), and the traceback lesson in module 1 covers reading any of them.

### A tour in one script

This script triggers each error on purpose and catches it, so you can see the real messages. Each `lambda` (a one-line function, from module 5) wraps one small action, and the loop runs them in turn.

```python
# error_tour.py - see the common exceptions and their messages
actions = [
    lambda: int("abc"),
    lambda: "tea" + 2,
    lambda: {"chai": 20}["coffee"],
    lambda: ["a", "b"][5],
    lambda: "tea".push(),
    lambda: 10 / 0,
    lambda: open("missing.txt", encoding="utf-8"),
]

for action in actions:
    try:
        action()
    except (ValueError, TypeError, KeyError, IndexError, AttributeError,
            ZeroDivisionError, FileNotFoundError) as error:
        print(type(error).__name__, "-", error)
```

```text
ValueError - invalid literal for int() with base 10: 'abc'
TypeError - can only concatenate str (not "int") to str
KeyError - 'coffee'
IndexError - list index out of range
AttributeError - 'str' object has no attribute 'push'
ZeroDivisionError - division by zero
FileNotFoundError - [Errno 2] No such file or directory: 'missing.txt'
```

Things to notice:

1. The `KeyError` message is only the missing key, `'coffee'`, so read it as "no key called coffee".
2. `type(error).__name__` gives the exception's name as text.
3. In a real program you would catch only the one or two errors you expect at a given spot, not all seven at once.

### Families of exceptions

Exceptions are organised in a family tree. Catching a parent also catches its children.

- `KeyError` and `IndexError` are both children of `LookupError` ("I looked something up and it was not there").
- `FileNotFoundError` is a child of `OSError`, the parent of errors that involve files and the system.
- `json.JSONDecodeError`, raised for bad JSON, is a child of `ValueError`.
- Every ordinary exception is a child of `Exception`.

```python
# families.py - parents catch children
import json

print(issubclass(KeyError, LookupError))
print(issubclass(FileNotFoundError, OSError))
print(issubclass(json.JSONDecodeError, ValueError))

try:
    json.loads("not json")
except ValueError as error:
    print("caught as ValueError:", error)
```

```text
True
True
True
caught as ValueError: Expecting value: line 1 column 1 (char 0)
```

When you write several `except` blocks, put the specific one first. Python uses the first block that matches, so a parent placed first would catch everything and the specific block below it would never run.

## Example

A settings loader that expects two different problems: no file yet, and a damaged file. The script makes its own files and removes them at the end.

```python
# load_settings.py - two specific failures, two specific responses
import json
from pathlib import Path


def load_settings(path):
    try:
        text = path.read_text(encoding="utf-8")
        return json.loads(text)
    except FileNotFoundError:
        print("no settings file, using defaults")
        return {}
    except json.JSONDecodeError as error:
        print("settings file is damaged:", error)
        return {}


settings_file = Path("scratch_settings.json")
print(load_settings(settings_file))

settings_file.write_text("{theme: dark}", encoding="utf-8")
print(load_settings(settings_file))

settings_file.write_text('{"theme": "dark"}', encoding="utf-8")
print(load_settings(settings_file))

settings_file.unlink()
```

```text
no settings file, using defaults
{}
settings file is damaged: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
{}
{'theme': 'dark'}
```

Each failure gets its own message, and anything else, such as a `PermissionError`, is not caught and so still shows up as a crash.

## Common mistakes

- **Catching `Exception` to make an error go away.** You hide the cause. Catch the specific type from the traceback's last line.
- **Treating `KeyError` as a file or data problem.** It is a dictionary lookup that failed. Print the dictionary's keys, or use `.get`.
- **Fixing `TypeError` by converting everything to `str`.** First work out which value has the wrong type and why. Often the real cause is a missing `int()` on text from a file.
- **Reading `FileNotFoundError` as "the file is empty".** It means the path does not exist, usually a typo or the wrong working directory.
- **Putting a parent `except` before a child one.** The child block can never run.

## Try it

Write `lookup.py` that has `prices = {"chai": 20, "coffee": 30}` and loops over `["chai", "juice", "coffee"]`. For each name print its price. Catch `KeyError` and print `no price for juice` for the missing one.

Expected result:

```text
chai: 20
no price for juice
coffee: 30
```

## Recap

- An exception's type names the category of the problem, and its message gives the detail.
- `ValueError`, `TypeError`, `KeyError`, `IndexError`, `AttributeError`, `ZeroDivisionError` and `FileNotFoundError` cover most beginner errors.
- Exceptions form families: `LookupError` is the parent of `KeyError` and `IndexError`, and `JSONDecodeError` is a kind of `ValueError`.
- Put specific `except` blocks before general ones.
- Catch the errors that bad data can cause, and let genuine bugs, such as `NameError`, crash.
