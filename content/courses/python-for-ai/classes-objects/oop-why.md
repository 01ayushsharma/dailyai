## Why this matters

Suppose you track the houseplants in your flat. Each plant has a name, a watering interval and a count of days since its last drink, and you also need to check whether a plant is thirsty and reset the count after watering. With the tools from earlier modules you would use dictionaries for the data and separate functions for the actions. That works at first. As the program grows, nothing ties a function to the kind of data it expects, and mistakes slip in quietly. A **class** is Python's way of keeping data and the actions on that data in one named place. Almost every AI library you will use later is built from classes.

## The idea

Start with what you already know. This script stores one plant as a dictionary and uses two functions on it.

```python
# plant_dict.py - a plant as a dictionary, with separate functions
def needs_water(plant):
    return plant["days_since_water"] >= plant["water_every"]


def water(plant):
    plant["days_since_water"] = 0


fern = {"name": "Fern", "water_every": 3, "days_since_water": 4}
print(needs_water(fern))
water(fern)
print(needs_water(fern))
```

```text
True
False
```

This is fine for one plant. The weak spots appear later:

1. The functions and the dictionary are separate. Nothing says that `needs_water` is meant for plants only.
2. A misspelt key such as `"water_evry"` creates a new, unused entry or raises a `KeyError` far from the real mistake.
3. Every dictionary must be built with the same keys by hand, so one forgotten key breaks something later.

A class fixes these by bundling the pieces. Here is the same idea as a class. Do not worry about every line yet; the next lessons explain each part.

```python
# plant_class.py - the same plant as a class
class Plant:
    def __init__(self, name, water_every):
        self.name = name
        self.water_every = water_every
        self.days_since_water = 0

    def needs_water(self):
        return self.days_since_water >= self.water_every

    def water(self):
        self.days_since_water = 0


fern = Plant("Fern", 3)
fern.days_since_water = 4
print(fern.needs_water())
fern.water()
print(fern.needs_water())
```

```text
True
False
```

The output is the same, but the structure is different. These words will be used for the rest of the module:

- A **class** is a blueprint that describes what a kind of thing holds and does. `Plant` is a class.
- An **object** (also called an **instance**) is one thing built from the blueprint. `fern` is an object.
- An **attribute** is a piece of data stored on an object, such as `fern.name`.
- A **method** is a function that belongs to a class, such as `fern.water()`.

Compare the two calls. In the dictionary version you write `water(fern)`. In the class version you write `fern.water()`. The object comes first, and the method already knows which plant it works on.

## Example

Here is a second plant, to show why bundling helps. Each object keeps its own data, and every plant gets the same actions without copying code.

```python
# two_plants.py - several plants built from one class
class Plant:
    def __init__(self, name, water_every):
        self.name = name
        self.water_every = water_every
        self.days_since_water = 0

    def needs_water(self):
        return self.days_since_water >= self.water_every


fern = Plant("Fern", 3)
cactus = Plant("Cactus", 14)
fern.days_since_water = 5
cactus.days_since_water = 5

for plant in [fern, cactus]:
    print(plant.name, "thirsty?", plant.needs_water())
```

```text
Fern thirsty? True
Cactus thirsty? False
```

Things to notice:

1. Both plants were built from one class, so they have the same attributes and methods.
2. The same method gives different answers because each object keeps its own values.
3. Adding a new kind of plant means one new line, not a new dictionary layout.

Classes are not always the answer. If you only have a few values and one or two simple actions, a dictionary and a function are fine. Reach for a class when data and the actions on it clearly belong together, or when you need many similar objects.

## Common mistakes

- **Thinking a class is needed for everything.** Plain functions and dictionaries are often simpler. A class is worth it when the same data and actions travel together.
- **Mixing up the class and the object.** `Plant` is the blueprint; `fern` is one plant. You water `fern`, not `Plant`.
- **Calling a method like a plain function.** Writing `water(fern)` fails when `water` belongs to the class. Write `fern.water()`.
- **Expecting objects to share data.** Changing `fern.days_since_water` does not change `cactus.days_since_water`. Each object has its own copy.
- **Copying the same code into each object.** Put shared actions in the class once, and every object gets them.

## Try it

Using the `Plant` class from the second example, create a plant called `"Basil"` that needs water every 1 day. Set its `days_since_water` to 2, then print the result of `needs_water()`.

Expected result: `True` is printed, because 2 days is at least the 1 day interval.

## Recap

- A class bundles data and the actions that work on that data under one name.
- An object is one thing built from a class; an attribute holds its data and a method is a function it can run.
- Write `object.method()` so the method already knows which object it works on.
- A dictionary and functions are fine for small cases; use a class when data and behaviour belong together.
