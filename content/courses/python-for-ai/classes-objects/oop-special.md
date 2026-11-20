## Why this matters

Print one of your own objects and Python shows something like `<__main__.Cup object at 0x000001F2...>`. That tells you the class and a memory address, and nothing useful. Compare two cups with the same drink and Python says they are different. Ask for the length of your basket object and you get an error. You can fix all of this with **special methods**, which let your objects behave like Python's built-in types.

## The idea

A **special method** (also called a **dunder method**, from "double underscore") has a name with two underscores on each side, like `__init__`. You never call them directly. Python calls them when you use ordinary syntax: `print(obj)` calls `__str__`, `obj == other` calls `__eq__`, and `len(obj)` calls `__len__`.

| You write | Python calls | It should return |
|---|---|---|
| `print(obj)`, `str(obj)`, f-strings | `__str__` | readable text for users |
| `repr(obj)`, objects inside a list shown with `print` | `__repr__` | precise text for developers |
| `obj == other` | `__eq__` | `True` or `False` |
| `len(obj)` | `__len__` | a whole number |

```python
# cup_special.py - make a class print and compare naturally
class Cup:
    def __init__(self, drink, price):
        self.drink = drink
        self.price = price

    def __str__(self):
        return f"{self.drink} ({self.price} rupees)"

    def __repr__(self):
        return f"Cup({self.drink!r}, {self.price!r})"

    def __eq__(self, other):
        if not isinstance(other, Cup):
            return NotImplemented
        return self.drink == other.drink and self.price == other.price


first = Cup("chai", 20)
second = Cup("chai", 20)
print(first)
print([first, Cup("coffee", 30)])
print(repr(first))
print(first == second)
print(first is second)
```

```text
chai (20 rupees)
[Cup('chai', 20), Cup('coffee', 30)]
Cup('chai', 20)
True
False
```

Here is what each method does:

- `__str__` gives the friendly text. `print(first)` uses it.
- `__repr__` gives the developer text. Lists show their items with `repr`, which is why the list prints `Cup('chai', 20)`. A good habit is to make it look like the code that would build the object. If you define only one of the two, define `__repr__`.
- `__eq__` decides what "equal" means. Without it, `==` compares identity, so two separate cups are never equal. With it, equal contents mean equal cups, while `is` still tells you they are different objects.
- Returning `NotImplemented` (not an error) tells Python "I do not know how to compare with that type", and it falls back to a sensible answer.

### Length

`__len__` lets `len()` work on your object. It also changes truthiness: an object whose length is 0 counts as false in an `if`, just like an empty list.

```python
# basket_len.py - len() and truthiness for a custom class
class Basket:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

    def __len__(self):
        return len(self.items)


basket = Basket()
print(len(basket))
if not basket:
    print("The basket is empty")
basket.add("tea")
basket.add("sugar")
print(len(basket))
```

```text
0
The basket is empty
2
```

## Example

Putting it together, a small `Shelf` of plants shows the strings and length in everyday use. The `f"{plant}"` form uses `__str__`.

```python
# shelf.py - special methods in everyday use
class Plant:
    def __init__(self, name, days):
        self.name = name
        self.days = days

    def __str__(self):
        return f"{self.name} (every {self.days} days)"

    def __repr__(self):
        return f"Plant({self.name!r}, {self.days!r})"


class Shelf:
    def __init__(self, plants):
        self.plants = plants

    def __len__(self):
        return len(self.plants)

    def __str__(self):
        lines = [f"- {plant}" for plant in self.plants]
        return f"Shelf with {len(self)} plants:\n" + "\n".join(lines)


shelf = Shelf([Plant("Fern", 3), Plant("Cactus", 14)])
print(shelf)
print(shelf.plants)
```

```text
Shelf with 2 plants:
- Fern (every 3 days)
- Cactus (every 14 days)
[Plant('Fern', 3), Plant('Cactus', 14)]
```

Things to notice:

1. `Shelf.__str__` reuses `len(self)` and each plant's `__str__`, so the pieces fit together.
2. The final line shows `repr` in action, because a list displays its items with `repr`.
3. There is no separate `describe()` method to remember. `print(shelf)` is enough.

One more rule: when you define `__eq__`, Python stops making the object **hashable**, which means it can no longer be a dictionary key or a set member. Mutable objects should not be keys anyway. If you need that, the dataclass lesson shows a safe way.

## Common mistakes

- **`TypeError: __str__ returned non-string (type int)`.** `__str__` and `__repr__` must return a string. Wrap numbers in `str()` or use an f-string.
- **Printing still shows `<__main__.Cup object at 0x...>`.** You spelt the method wrongly, such as `__string__`, or forgot the double underscores on both sides.
- **`__eq__` crashes when compared with another type.** `Cup("chai", 20) == 5` fails if you read `other.drink` blindly. Check with `isinstance` and return `NotImplemented`.
- **Calling special methods by hand.** Write `len(basket)`, not `basket.__len__()`. Let Python call them.
- **Returning a number or `None` from `__len__`.** It must be a whole number of 0 or more, such as `len(self.items)`.

## Try it

Add a method `add(plant)` to the `Shelf` class above that appends a plant to `self.plants`. Add `Plant("Basil", 1)` to the shelf and print `len(shelf)`.

Expected result: `3`.

## Recap

- Special methods are called by Python when you use normal syntax such as `print`, `==` and `len`.
- `__str__` is for readable text, and `__repr__` is for unambiguous developer text.
- `__eq__` makes two objects with the same contents equal; `is` still checks identity.
- `__len__` makes `len()` work and lets an empty object count as false.
