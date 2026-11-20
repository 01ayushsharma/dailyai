## Why this matters

Your tea stall sells plain drinks and iced drinks. Both have a name and a price, and both can describe themselves in a sentence. An iced drink only differs in a few details, such as adding a note about ice. Writing a second full class would copy code, and every later fix would have to be made twice. **Inheritance** lets a new class start from an existing one and change only what differs.

## The idea

A **subclass** (or child class) is a class that builds on another class, called the **parent class** or base class. You name the parent in brackets after the subclass name. The subclass gets every attribute and method of the parent for free.

```python
# drinks.py - a subclass inherits from a parent class
class Drink:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def describe(self):
        return f"{self.name} for {self.price} rupees"


class IcedDrink(Drink):
    pass


iced_tea = IcedDrink("lemon iced tea", 40)
print(iced_tea.describe())
print(isinstance(iced_tea, Drink))
print(issubclass(IcedDrink, Drink))
```

```text
lemon iced tea for 40 rupees
True
True
```

`IcedDrink` has no code of its own, yet it works, because Python looks in `IcedDrink` first and then in `Drink`. An iced tea **is a** drink, so `isinstance` reports `True`. This "is-a" relationship is the test for when inheritance fits.

### Overriding and super()

A subclass can **override** a method: define one with the same name, and Python uses the subclass version for its objects. To reuse the parent's version while adding to it, call `super()`, which gives access to the parent class.

```python
# iced_drink.py - override a method and extend the constructor
class Drink:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def describe(self):
        return f"{self.name} for {self.price} rupees"


class IcedDrink(Drink):
    def __init__(self, name, price, ice_cubes=4):
        super().__init__(name, price)
        self.ice_cubes = ice_cubes

    def describe(self):
        base = super().describe()
        return f"{base}, served with {self.ice_cubes} ice cubes"


chai = Drink("masala chai", 20)
iced = IcedDrink("lemon iced tea", 40)
print(chai.describe())
print(iced.describe())
```

```text
masala chai for 20 rupees
lemon iced tea for 40 rupees, served with 4 ice cubes
```

`super().__init__(name, price)` runs the parent constructor, so `name` and `price` are set up without copying that code. Then the subclass adds its own attribute. In `describe`, `super().describe()` fetches the parent's sentence, and the subclass adds to it.

If a subclass defines its own `__init__` and forgets `super().__init__(...)`, the parent's setup never runs and the inherited attributes do not exist.

## Example

You already used inheritance in module 6. `class UnknownDrinkError(MenuError)` made a new exception type from an existing one, and `MenuError(Exception)` built on Python's own `Exception`. Exceptions are classes, so you can give them extra data with the same pattern.

```python
# sold_out.py - a custom exception built by inheritance
class MenuError(Exception):
    """Base class for menu problems."""


class SoldOutError(MenuError):
    def __init__(self, drink, left):
        super().__init__(f"{drink} is sold out ({left} left)")
        self.drink = drink
        self.left = left


try:
    raise SoldOutError("chai", 0)
except MenuError as error:
    print("Caught:", error)
    print(error.drink, error.left)
print(issubclass(SoldOutError, Exception))
```

```text
Caught: chai is sold out (0 left)
chai 0
True
```

Things to notice:

1. `except MenuError` caught a `SoldOutError`, because a subclass object is also an instance of its parent. This is why a base exception class is useful.
2. `super().__init__(...)` passes the message up to `Exception`, which stores it for printing.
3. The extra attributes `drink` and `left` let the handler react to details, not only print text.

Keep inheritance chains short. One or two levels is plenty for most programs, and this course does not cover multiple parents.

## Common mistakes

- **`AttributeError: 'IcedDrink' object has no attribute 'name'`.** The subclass wrote its own `__init__` but never called `super().__init__(...)`, so the parent's attributes were never set.
- **`TypeError: Drink.__init__() missing 2 required positional arguments`.** You called `super().__init__()` without the arguments the parent needs. Pass them.
- **Using inheritance for "has-a".** A `Menu` does not inherit from `list` just because it holds drinks. If you cannot say "an X is a Y", use composition, covered later in this module.
- **Overriding with a different meaning.** If `describe` returns a sentence in the parent but a number in the child, callers break. Keep the same inputs and outputs.
- **Writing `super.__init__(...)` without brackets.** `super` needs brackets: `super().__init__(...)`.

## Try it

Add a class `HotDrink(Drink)` with a `temperature` attribute (default 80) and a `describe` method that returns the parent sentence followed by `", at 80 degrees"` using its attribute. Create `HotDrink("filter coffee", 30)` and print its `describe()`.

Expected result: `filter coffee for 30 rupees, at 80 degrees`.

## Recap

- A subclass is written `class Child(Parent):` and inherits all of the parent's attributes and methods.
- Define a method with the same name to override it; call `super()` to reuse the parent's version.
- Call `super().__init__(...)` in a subclass constructor so the parent sets up its data.
- Use inheritance only when an object truly "is a" kind of its parent; custom exceptions are a common, safe case.
