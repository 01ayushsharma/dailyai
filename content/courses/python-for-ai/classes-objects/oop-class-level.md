## Why this matters

You keep a plant tracker. Every plant has its own name and watering interval, but some facts belong to all plants: how many plants you own, or the rule that a watering interval must be at least one day. Storing a copy of those facts in every object wastes space and invites mistakes. Python lets you attach data and helper methods to the class itself instead. This lesson separates what belongs to each object from what belongs to the class.

## The idea

There are two places to keep data and three kinds of method.

A **class attribute** is a variable written directly in the class body. It is shared: all instances read the same value. An **instance attribute** is set through `self`, and each object has its own.

```python
# plant_count.py - shared class data and per-object data
class Plant:
    total_plants = 0

    def __init__(self, name):
        self.name = name
        Plant.total_plants += 1


fern = Plant("Fern")
cactus = Plant("Cactus")
print(Plant.total_plants)
print(fern.total_plants)
print(fern.name, cactus.name)
```

```text
2
2
Fern Cactus
```

`Plant.total_plants` is read through the class name. Instances can read it too, but when you change it, write the class name (`Plant.total_plants += 1`) so the shared value is the one that changes.

The three method kinds differ in what they receive as a first parameter:

| Kind | Decorator | First parameter | Use it for |
|---|---|---|---|
| Instance method | none | `self`, the object | work on one object's data |
| Class method | `@classmethod` | `cls`, the class | work on the class, or build objects another way |
| Static method | `@staticmethod` | nothing special | a helper that belongs with the class but needs neither |

A **decorator** is a line starting with `@` placed above a `def`. It changes how that function behaves. Writing your own decorators is not covered in this course; here you only use these two built-in ones.

## Example

This class uses all three kinds. The class method builds a plant from text such as `"Fern:3"`, and the static method checks an interval without needing any plant.

```python
# plant_members.py - instance, class and static methods together
class Plant:
    total_plants = 0

    def __init__(self, name, water_every):
        if not Plant.is_valid_interval(water_every):
            raise ValueError("water_every must be a whole number of days, 1 or more")
        self.name = name
        self.water_every = water_every
        Plant.total_plants += 1

    def describe(self):
        return f"{self.name}: water every {self.water_every} days"

    @classmethod
    def from_text(cls, text):
        name, days = text.split(":")
        return cls(name, int(days))

    @staticmethod
    def is_valid_interval(days):
        return isinstance(days, int) and days >= 1


fern = Plant("Fern", 3)
cactus = Plant.from_text("Cactus:14")
print(fern.describe())
print(cactus.describe())
print(Plant.total_plants)
print(Plant.is_valid_interval(0))
```

```text
Fern: water every 3 days
Cactus: water every 14 days
2
False
```

Things to notice:

1. `Plant.from_text("Cactus:14")` is called on the class, before any object exists. It returns a new `Plant`, so it works as a second way to build one. Using `cls(...)` instead of `Plant(...)` keeps it working in subclasses.
2. `is_valid_interval` uses neither `self` nor `cls`. It is an ordinary function that lives in the class because it is about plants.
3. `describe` is a normal instance method that needs a particular plant.

A good test is to ask what the method needs: one object (instance method), the class (class method) or nothing (static method, or often just a plain function outside the class).

## Common mistakes

- **Every object shows the same list.** A list written in the class body (`notes = []`) is one list shared by all instances. Create lists in `__init__` with `self.notes = []`.
- **`fern.total_plants = 10` seems to work but the total is unchanged.** Assigning through an instance creates a new instance attribute that hides the class one for that object only. Assign through the class name.
- **`TypeError: Plant.from_text() missing 1 required positional argument: 'text'`.** You forgot `@classmethod` above the method, so Python treated it as an ordinary function and passed your text as `cls`. Add the decorator.
- **`NameError: name 'total_plants' is not defined`.** Inside a method, a class attribute needs a prefix: `Plant.total_plants` or `self.total_plants`. The bare name is not in scope.
- **Making everything a static method.** A static method cannot see the object or the class, so it is rarely needed. If it only calls other plain functions, define it outside the class.

## Try it

Add a class attribute `leaf_colour = "green"` to `Plant`. Create `fern` and `cactus`, then give only the cactus its own instance attribute `cactus.leaf_colour = "grey"`. Print `fern.leaf_colour`, `cactus.leaf_colour` and `Plant.leaf_colour`.

Expected result: `green`, then `grey`, then `green`. The cactus has its own value, while the class and the fern still use the shared one.

## Recap

- A class attribute is shared by every instance; an instance attribute belongs to one object.
- Change shared data through the class name, as in `Plant.total_plants += 1`.
- Use `@classmethod` with `cls` for methods that work on the class or build objects another way.
- Use `@staticmethod` for a helper that needs neither the object nor the class.
