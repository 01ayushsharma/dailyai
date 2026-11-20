## Why this matters

Earlier lessons used lines such as `import math` and `import sys` and promised an explanation. Python's core is small on purpose. Square roots, dates, random numbers, file paths and thousands of other tools live in separate files that you load only when you need them. Every AI script you will read starts with a few `import` lines, so this is a skill you use in every project. By the end you will know the three forms of import, when to use an alias, and what to do when Python says it cannot find a module.

## The idea

A **module** is a Python file that contains ready-made functions and values. **Importing** a module loads that file so your script can use what is in it. A **library** or **package** is a collection of modules (the packages lesson later in this module covers how they are organised).

### import module

The simplest form loads the whole module under its own name. You reach inside with a dot.

```python
# import_basic.py - use a module with a dot
import math

print(math.sqrt(49))
print(math.pi)
print(math.floor(3.8))
```

```text
7.0
3.141592653589793
3
```

`math.sqrt` means "the `sqrt` function that lives in `math`". The prefix keeps names tidy: you always see where a tool came from, and it cannot clash with a name of your own.

### from module import name

If you use one or two tools often, you can bring them into your script directly and drop the prefix.

```python
# import_from.py - import specific names
from math import sqrt, pi

print(sqrt(49))
print(pi)
```

```text
7.0
3.141592653589793
```

This is shorter, but now `sqrt` looks like your own function. Use this form for a few clear names. Avoid `from math import *`, which imports everything and makes it impossible to see where a name came from.

### Aliases with as

`as` gives an import a different name in your script. It is used for long names, and a few aliases are agreed conventions across the community, so use those exactly.

```python
# import_alias.py - shorter names with as
import datetime as dt
from math import factorial as fact

print(dt.date(2026, 1, 31).isoformat())
print(fact(5))
```

```text
2026-01-31
120
```

Later in the course you will see `import numpy as np` and `import pandas as pd`. Everyone writes those two aliases, so code from different authors looks the same.

### How Python finds a module

When you write `import something`, Python searches a list of places, in order: the folder of the script you are running, then the places where the standard library and installed packages live. The first match wins. You can see the list in `sys.path`.

```python
# where.py - peek at the search list
import sys

print(type(sys.path))
print(sys.path[0] != "")
```

```text
<class 'list'>
True
```

The exact folders differ on every computer, so the example only shows that `sys.path` is a list of folder names. A practical consequence is that a file of your own called `math.py` hides the real `math` module, because your script's folder is searched first.

### Standard library and third-party packages

The **standard library** comes with Python, so `import math` always works. A **third-party package** is written by someone else and must be installed first, for example `python -m pip install "numpy==1.26.*"`. Environments and installing packages safely are covered in a later module. Importing a package that is not installed gives `ModuleNotFoundError`.

## Example

A short script that uses all three forms to plan a tea-stall order.

```python
# order_plan.py - three import styles in one script
import math
from random import seed, randint
import datetime as dt

seed(7)
guests = randint(10, 20)
cups_per_pot = 6
pots = math.ceil(guests * 2 / cups_per_pot)

party_day = dt.date(2026, 3, 14)
print("Guests:", guests)
print("Pots of tea:", pots)
print("Weekday:", party_day.strftime("%A"))
```

```text
Guests: 15
Pots of tea: 5
Weekday: Saturday
```

What to notice:

1. `seed(7)` makes the "random" number repeatable, so your output matches the book. Without it the guest count would change on every run.
2. `math.ceil` rounds up, so a part-filled pot still counts as a whole pot. Here 30 cups fill exactly 5 pots; with 16 guests it would be 6.
3. Each import line is at the top of the script, which is the usual place.

## Common mistakes

- **`ModuleNotFoundError: No module named 'numpy'`.** The package is not installed in the Python you are running, or the name is misspelt. Install it with `python -m pip install` and check the spelling.
- **`NameError: name 'math' is not defined`.** You used `math.sqrt` without `import math`. Add the import at the top.
- **`ImportError: cannot import name 'sqroot' from 'math'`.** The module exists but has no such name. Check the spelling in the documentation.
- **A file named after a module.** Naming your script `random.py` or `math.py` hides the real module and causes strange errors. Rename it.
- **`from module import *`.** It floods your script with unknown names. Import only what you use.
- **Imports in the middle of the code.** It works, but readers look for them at the top. Group them there.

## Try it

Create `circle.py`. Import `math` and print the area of a circle with radius 3, rounded to 2 decimal places, as `Area: 28.27`. The area is `math.pi` times radius squared.

Expected result:

```text
Area: 28.27
```

## Recap

- A module is a Python file of tools; `import` loads it so you can use them.
- `import math` keeps the prefix (`math.sqrt`), `from math import sqrt` drops it, and `as` gives a shorter name.
- Python searches the script's folder first, then the standard library and installed packages.
- Standard library modules need no installation; third-party packages are installed with `python -m pip`.
- Never name your own file after a module you want to import.
