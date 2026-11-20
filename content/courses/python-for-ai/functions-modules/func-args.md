## Why this matters

Suppose `make_order(drink, cups, sugar, takeaway)` is called as `make_order("chai", 2, True, False)`. Two weeks later you read that line and cannot tell which value means what. Worse, if you swap two arguments by mistake, Python will not complain. Python lets you pass arguments in three clear ways and lets a function fill in missing values with defaults. This lesson shows when to use each, and one famous trap with defaults.

## The idea

### Positional arguments

A **positional argument** is matched to a parameter by its place in the call: first value to the first parameter, second to the second. This is what you used in the first lesson.

```python
# positional.py - order matters
def make_order(drink, cups):
    print(cups, "cups of", drink)

make_order("masala chai", 2)
make_order(2, "masala chai")
```

```text
2 cups of masala chai
masala chai cups of 2
```

The second call runs without an error but gives nonsense, because the values are in the wrong places.

### Keyword arguments

A **keyword argument** names the parameter in the call, as `cups=2`. Because the name travels with the value, the order no longer matters, and the call explains itself.

```python
# keyword.py - name the arguments
def make_order(drink, cups):
    print(cups, "cups of", drink)

make_order(cups=2, drink="masala chai")
make_order("green tea", cups=1)
```

```text
2 cups of masala chai
1 cups of green tea
```

You can mix both styles, but every positional argument must come first. The first call above uses names only; the second passes `drink` by position and `cups` by name.

### Default values

A **default value** is written in the definition as `parameter=value`. If the caller leaves that argument out, the default is used.

```python
# defaults.py - parameters with default values
def make_order(drink, cups=1, sugar=True):
    sweet = "with sugar" if sugar else "no sugar"
    print(cups, "x", drink, sweet)

make_order("masala chai")
make_order("masala chai", 3)
make_order("green tea", sugar=False)
```

```text
1 x masala chai with sugar
3 x masala chai with sugar
1 x green tea no sugar
```

Parameters with defaults must come after the ones without. Writing `def make_order(cups=1, drink)` is a `SyntaxError`. Defaults suit settings that usually stay the same, such as `sugar=True`. The third call skips `cups` and sets only `sugar`, which is something keyword arguments make possible.

## Example

A function that builds a delivery message, used in several ways. Notice how the keyword calls document themselves.

```python
# delivery.py - defaults and keywords together
def delivery_message(name, items, city="Pune", express=False):
    speed = "express" if express else "standard"
    return f"{name}: {items} item(s) to {city} by {speed} delivery"

print(delivery_message("Asha", 3))
print(delivery_message("Ravi", 1, "Delhi"))
print(delivery_message("Meena", 2, express=True))
print(delivery_message(name="Kabir", items=5, city="Goa", express=True))
```

```text
Asha: 3 item(s) to Pune by standard delivery
Ravi: 1 item(s) to Delhi by standard delivery
Meena: 2 item(s) to Pune by express delivery
Kabir: 5 item(s) to Goa by express delivery
```

What to notice:

1. Only `name` and `items` are required. The other two have sensible defaults.
2. `express=True` reads better than a bare `True`, so keyword arguments are best for flags.
3. The last call names every argument, so its order is free.

### The mutable default trap

A default value is created once, when the `def` line runs, not every time the function is called. If the default is a list, every call that uses it shares the same list.

```python
# default_trap.py - a shared default list
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("tea"))
print(add_item("sugar"))
```

```text
['tea']
['tea', 'sugar']
```

The second call did not ask for the earlier tea, yet it appears. The fix is to use `None` as the default and make a fresh list inside the function.

```python
# default_fix.py - a fresh list for every call
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("tea"))
print(add_item("sugar"))
```

```text
['tea']
['sugar']
```

This is the same sharing problem you met with lists in module 4: one list, two names. Use immutable defaults (numbers, strings, `None`, `True`) and build lists or dictionaries inside the function.

## Common mistakes

- **`SyntaxError: non-default argument follows default argument`.** A parameter without a default comes after one with a default. Reorder so the required ones come first.
- **`SyntaxError: positional argument follows keyword argument`.** In a call, a plain value came after `name=value`. Put positional arguments first.
- **`TypeError: make_order() got an unexpected keyword argument 'cup'`.** The keyword is misspelt. It must match a parameter name exactly.
- **`TypeError: make_order() got multiple values for argument 'drink'`.** You passed the same parameter by position and by name. Pass it once.
- **A list or dictionary default that remembers old data.** The default is shared between calls. Use `None` and create the object inside the function.
- **Swapped positional values with no error.** Python cannot know your intent. Use keyword arguments for calls with several values of the same type.

## Try it

Create `price_tag.py`. Write `price_tag(item, price, currency="rupees")` that returns text such as `tea: 15 rupees`. Print `price_tag("tea", 15)` and `price_tag("coffee", 3, currency="dollars")`.

Expected result:

```text
tea: 15 rupees
coffee: 3 dollars
```

## Recap

- Positional arguments are matched by place; keyword arguments are matched by name and can come in any order.
- In a call, positional arguments must come before keyword arguments.
- A default value (`cups=1`) makes an argument optional; required parameters must be listed first.
- Use keyword arguments for flags and for calls with many values, so each call explains itself.
- Never use a list or dictionary as a default; use `None` and create it inside the function.
