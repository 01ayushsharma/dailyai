## Why this matters

A project with fifteen files in one folder is hard to navigate. Bill helpers, text helpers and file helpers mix together, and file names start to clash. Folders solve this the same way they do for documents: group related files together. In Python a folder of modules is called a package. This lesson shows how to build one, how files inside it import each other, and a tidy layout for a small project. It assumes you can write a module and use `if __name__ == "__main__"`.

## The idea

A **package** is a folder that contains modules and groups them under one name. Historically a package folder holds a file called `__init__.py`, which marks the folder as a package and may be empty. Python also accepts folders without it, but adding the file is the clear, safe habit for beginners.

Here is a small project layout:

```text
tea_project/
    main.py
    shop/
        __init__.py
        prices.py
        messages.py
```

The folder `shop` is the package, and `prices` and `messages` are modules inside it. You refer to them with dots: `shop.prices`.

Create `shop/prices.py`:

```python
# shop/prices.py - price calculations
CUP_PRICE = 15

def bill_total(cups):
    """Return the total for a number of cups."""
    return cups * CUP_PRICE
```

Create `shop/messages.py`, which needs a price from its neighbour:

```python
# shop/messages.py - text for customers
from .prices import bill_total

def receipt(name, cups):
    """Return a one-line receipt."""
    return f"{name}: {cups} cups = {bill_total(cups)} rupees"
```

Leave `shop/__init__.py` empty. Now `main.py` at the top of the project uses the package:

```python
# main.py - the entry point of the project
from shop.messages import receipt
from shop import prices

print(receipt("Asha", 3))
print(prices.CUP_PRICE)
```

```text
Asha: 3 cups = 45 rupees
15
```

Run it from inside `tea_project` with `python main.py`. Python can find `shop` because `main.py`'s folder is searched first.

### Absolute and relative imports

Inside `messages.py`, the line `from .prices import bill_total` is a **relative import**. The single dot means "from the same package as this file". Two dots (`..`) mean the parent package. An **absolute import** spells out the full path from the top: `from shop.prices import bill_total`. Both work for files inside a package.

Absolute imports are easier to read, so many teams prefer them. Relative imports keep working if the package is renamed. Pick one style for a project and keep it.

A relative import works only when the file is imported as part of a package. Running `python shop/messages.py` directly fails, because that file then has no package around it. Run the entry point (`main.py`) instead.

### What __init__.py can do

An empty `__init__.py` is fine. It can also import names to give users a shorter path. If `shop/__init__.py` contains `from .prices import bill_total`, then users can write `from shop import bill_total` instead of the longer form. Keep it simple until you need this.

### A tidy project layout

For a project that has code and tests, one common shape is:

```text
tea_project/
    README.md
    requirements.txt
    main.py
    shop/
        __init__.py
        prices.py
        messages.py
    tests/
        test_prices.py
```

Keep a short `README.md` that says what the project does and how to run it. Put dependencies in `requirements.txt` (a later module explains that file). Keep runnable scripts at the top, reusable code in packages, and tests in their own folder.

## Example

Starting from the layout above, add a second module and use it from `main.py`.

```python
# shop/stock.py - tracks cups left
def cups_left(total_cups, sold):
    """Return how many cups remain, never below zero."""
    return max(total_cups - sold, 0)
```

```python
# main.py - uses two modules of the package
from shop.messages import receipt
from shop.stock import cups_left

print(receipt("Ravi", 2))
print("Cups left:", cups_left(100, 2))
```

```text
Ravi: 2 cups = 30 rupees
Cups left: 98
```

What to notice:

1. `main.py` imports from two modules of the same package with dots.
2. Each module has one job: prices, messages, stock.
3. `stock.py` needed no import at all, so it also runs on its own.

## Common mistakes

- **`ModuleNotFoundError: No module named 'shop'`.** You ran the script from a different folder, or the folder is misspelt. Run `python main.py` from `tea_project`.
- **`ImportError: attempted relative import with no known parent package`.** You ran a file that uses a relative import directly. Run the entry point that imports it instead.
- **Forgetting `__init__.py`.** Python often copes, but tools and older code may not. Add an empty one.
- **A folder name with a dash or space.** `my-shop` cannot be imported. Use `my_shop`.
- **Circular imports.** Two modules importing each other cause an `ImportError` about a partly loaded module. Move shared code to a third module.
- **A package named like a standard module.** A folder called `random` or `test` can shadow real modules. Choose a distinctive name.

## Try it

Create the `tea_project` layout above with `shop/__init__.py` (empty), `shop/prices.py` and `main.py` that prints `prices.bill_total(4)`. Run `python main.py` from the `tea_project` folder.

Expected result:

```text
60
```

## Recap

- A package is a folder of modules; a file called `__init__.py` marks it and may be empty.
- Reach into a package with dots: `from shop.prices import bill_total`.
- A relative import (`from .prices import ...`) starts with a dot and works only inside a package.
- Run the top-level script (`main.py`), not a file inside the package that uses relative imports.
- Group related code into packages and keep scripts, packages, tests and a README in a predictable layout.
