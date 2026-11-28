A **module** is simply a Python file full of ready-made tools, such as functions and values. Importing a module lets you borrow those tools instead of writing them yourself. Python ships with hundreds of modules, and AI projects rely on them constantly.

## The idea: a toolbox you borrow

Think of a library. You do not copy every book into your house; you borrow the one you need. `import` is how you borrow a module.

```python
import math

print(math.sqrt(16))
print(math.pi)
# 4.0
# 3.141592653589793
```

Step by step: `import math` finds the module and loads it. Python then makes a name `math` available. `math.sqrt(16)` means "inside `math`, use `sqrt`". The dot reaches inside the module. Change `16` to `25` and you get `5.0`.

## Importing just what you need

`from ... import ...` brings individual names in, so you drop the prefix.

```python
from math import floor
from random import choice, randint, seed

seed(7)
print(floor(3.7))
print(randint(1, 6))
print(choice(["a", "b", "c"]))
# 3
# 3
# a
```

`seed(7)` makes the random numbers repeatable, which is handy when testing a model pipeline. Without it, your numbers differ on every run.

## Aliases

`as` gives a module a shorter name.

```python
import datetime as dt

d = dt.date(2025, 1, 31)
print(d.strftime("%d %B %Y"))
print(dt.date(2025, 3, 1) - d)
# 31 January 2025
# 29 days, 0:00:00
```

`dt` is now your nickname for `datetime`. Aliases are popular for long names, but pick clear ones.

## Standard library vs third-party packages

The **standard library** is the set of modules that comes with Python, like `math`, `os`, `json` and `csv`. A **third-party package** is written by someone else and must be installed first with pip, for example `pip install requests`. Later in this course you will install AI libraries this way.

## Your own module

Any `.py` file is a module. Save this as `greetings.py`:

```python
def greet(name):
    return f"Hello, {name}!"

if __name__ == "__main__":
    print(greet("test"))
```

In another file in the same folder:

```python
import greetings

print(greetings.greet("Ada"))
# Hello, Ada!
```

`__name__` is a built-in variable. When you run a file directly it equals `"__main__"`; when the file is imported it equals the module name. So the `if` block runs only when you run `greetings.py` itself, never on import. It is a neat place for quick tests.

## Where Python looks

Python searches the current folder first, then installed locations, listed in `sys.path`. That is why your own module must sit beside the file importing it. Naming your file `random.py` is a classic trap: it hides the real `random` module.

## Common mistakes

```text
ModuleNotFoundError: No module named 'requests'
```

The package is not installed in the active environment. Activate your venv and run `pip install requests`. Check spelling too: `import Math` fails because names are case-sensitive.

## Practice

Print a random number between 1 and 100 and the square root of 144, using an alias for math.

**Solution**

```python
import math as m
from random import randint

print(randint(1, 100))
print(m.sqrt(144))
# (random number)
# 12.0
```

`randint` was imported by name, so no prefix is needed; `m.sqrt` uses the alias.

## Key takeaways

- A module is a `.py` file; `import` lets you use it.
- Use `import x`, `from x import y` or `import x as z`.
- Standard library modules come with Python; third-party ones need pip.
- `__name__ == "__main__"` runs code only when the file is run directly.
