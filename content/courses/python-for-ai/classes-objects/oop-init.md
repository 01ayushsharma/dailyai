## Why this matters

In the last lesson you made a `Cup` and then set its attributes one by one. That is tiring and easy to get wrong: forget `price` on one cup and the program fails later, far from the cause. What you want is for every new object to arrive with its data already filled in. Python gives you a special method for that, called `__init__`, and a name, `self`, that lets the method talk about the object being built.

## The idea

The **constructor** is the code that runs when you create an object. In Python it is a method named `__init__` (two underscores on each side). Python calls it automatically every time you write `ClassName(...)`, and the values in the brackets are passed to it.

```python
# cup_init.py - a constructor sets up each new object
class Cup:
    def __init__(self, drink, price):
        self.drink = drink
        self.price = price


cup = Cup("masala chai", 20)
print(cup.drink, cup.price)
```

```text
masala chai 20
```

Look at the pieces:

- `def __init__(self, drink, price)` defines the constructor. It has three parameters, but you pass only two arguments when you call `Cup("masala chai", 20)`.
- **`self`** is the first parameter of every method. Python fills it in for you with the object being used. Inside the method, `self` means "this particular object".
- `self.drink = drink` stores the value on the object. The name before the dot is the object, the name after the dot is the attribute, and the name on the right is the parameter.

The name `self` is a convention, not a keyword, but every Python programmer uses it, so you should too.

### Default values

A parameter can have a **default value**, written `name=value`, used when the caller does not supply one. This works exactly as in module 5 and lets a constructor accept fewer arguments.

```python
# cup_defaults.py - defaults for optional data
class Cup:
    def __init__(self, drink, price=20, sugar=True):
        self.drink = drink
        self.price = price
        self.sugar = sugar


plain = Cup("chai")
special = Cup("coffee", 30, sugar=False)
print(plain.drink, plain.price, plain.sugar)
print(special.drink, special.price, special.sugar)
```

```text
chai 20 True
coffee 30 False
```

Parameters without defaults come first, then those with defaults, as in any function. The constructor never returns a value: it only sets the object up, and Python gives you the finished object.

## Example

A constructor can also choose starting values itself, so the object begins in a sensible state. Here every plant starts with no days since watering, and gets a notes list of its own.

```python
# plant_init.py - a constructor with a computed start state
class Plant:
    def __init__(self, name, water_every=7, notes=None):
        self.name = name
        self.water_every = water_every
        self.days_since_water = 0
        if notes is None:
            notes = []
        self.notes = notes


fern = Plant("Fern", 3)
cactus = Plant("Cactus", 14)
fern.notes.append("likes shade")
print(fern.notes)
print(cactus.notes)
print(cactus.days_since_water)
```

```text
['likes shade']
[]
0
```

Things to notice:

1. `days_since_water` is not a parameter. Every new plant starts at 0, so the caller does not pass it.
2. The default for `notes` is `None`, not `[]`. This is the mutable-default trap from module 5: one shared list would be reused by every plant. The `if notes is None` line gives each plant its own list.
3. `fern.notes` changed, but `cactus.notes` stayed empty.

## Common mistakes

- **`TypeError: Cup.__init__() takes 3 positional arguments but 4 were given`.** You passed more arguments than the constructor accepts. Count them: `self` plus your parameters, and remember that Python supplies `self`.
- **`TypeError: Cup.__init__() missing 1 required positional argument: 'price'`.** You called `Cup("chai")` but `price` has no default. Pass it, or give the parameter a default.
- **`NameError: name 'drink' is not defined` in another method.** A plain parameter exists only inside the constructor. To keep a value, store it with `self.drink = drink` and read it back as `self.drink`.
- **Forgetting `self.` when assigning.** `drink = drink` inside `__init__` changes a local variable and the object gets no attribute. Write `self.drink = drink`.
- **Misspelling `__init__`.** `_init_` is an ordinary method, so nothing runs when you create the object. Use two underscores on each side and check the spelling.

## Try it

Write a class `Order` whose constructor takes `drink` and `cups=1`. Create `Order("chai")` and `Order("coffee", 3)`, and print each one's `drink` and `cups`.

Expected result: `chai 1` on one line and `coffee 3` on the next.

## Recap

- `__init__` is the constructor: Python runs it each time you create an object, passing in your arguments.
- `self` is the first parameter of every method and stands for the object being used.
- Store data with `self.name = value` so it lives on the object.
- Defaults work as in functions; use `None` for a list or dictionary default and create it inside.
