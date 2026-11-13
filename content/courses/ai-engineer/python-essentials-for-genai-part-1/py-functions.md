A function is a named recipe: write the steps once, then ask Python to follow them whenever you like. Functions stop repetition, give ideas readable names and let you test small pieces alone.

## Defining and calling

Think of a coffee machine: one button runs the whole routine. In Python you build the button with `def` (short for "define").

```python
def greet(name):
    print("Hello,", name)

greet("Asha")
greet("Ben")
# Hello, Asha
# Hello, Ben
```

1. Python reads the `def` line and remembers the name `greet`. Nothing is printed yet.
2. At `greet("Asha")` it jumps into the indented body, runs it, then returns to the next line.

A **parameter** is the placeholder in the definition (`name`). An **argument** is the real value you pass in.

| Call | Parameter | Argument |
|---|---|---|
| `greet("Asha")` | `name` | `"Asha"` |
| `greet("Ben")` | `name` | `"Ben"` |

Change the argument and the output changes. Never call the function and the body never runs.

## Defaults, docstrings and hints

A **default value** is used when the caller omits that argument. A **docstring** is a string on the first body line that explains the function. A **type hint** (`: str`, `-> float`) states what you expect; Python does not enforce it, but readers and editors love it.

```python
def token_cost(tokens: int, price_per_1k: float = 0.002) -> float:
    """Return the cost in dollars for a number of tokens."""
    return tokens / 1000 * price_per_1k

print(token_cost(5000), token_cost(5000, 0.01))
# 0.01 0.05
```

The first call uses the default 0.002; in the second, 0.01 replaces it. Parameters with defaults go after those without.

## Scope and functions calling functions

Variables made inside a function are **local**: they vanish when it ends. This is called **scope**.

```python
def add_tax(price):
    total = price * 1.2
    return total

print(add_tax(10))
print(total)
# 12.0
# NameError: name 'total' is not defined
```

`total` lived only inside `add_tax`. Return the value and store it instead. Functions can also call each other, so small pieces build bigger ones:

```python
def add_tax(price):
    return price * 1.2

def basket(prices):
    return sum([add_tax(p) for p in prices])

print(round(basket([10, 20]), 2))
# 36.0
```

## Common mistakes

| Mistake | Error | Fix |
|---|---|---|
| Missing argument | `TypeError: greet() missing 1 required positional argument: 'name'` | Pass every required value |
| Extra argument | `TypeError: greet() takes 1 positional argument but 2 were given` | Remove the extra |
| Local name used outside | `NameError: name 'total' is not defined` | Return it |

The sneakiest is the **mutable default**: a default list is created once and shared by every call.

```python
def add_item(item, items=[]):
    items.append(item)
    return items

add_item("a")
print(add_item("b"))
# ['a', 'b']
```

Fix it by defaulting to `None` and building a fresh list inside: `if items is None: items = []`.

## Practice

Write `area(width, height)` that prints a rectangle's area, and call it with 3 and 4.

**Solution**

```python
def area(width, height):
    print(width * height)

area(3, 4)
# 12
```

`width` receives 3, `height` receives 4, and the body multiplies them.

## Key takeaways

- `def` defines a function; calling it runs the body.
- Parameters are placeholders; arguments are real values.
- Defaults fill gaps, but never use a list or dict as one.
- Names made inside a function are local to it.
