## Why this matters

You are writing a recipe program. A recipe has a name and a list of ingredients, and each ingredient has a quantity and a cost. A new learner might make `Recipe` inherit from `list` because "a recipe is a list of ingredients". That gives the recipe dozens of list methods it should not have, such as `sort` and `reverse`, and ties the design to one choice. A better habit is to build bigger objects out of smaller ones. This is called **composition**.

## The idea

**Composition** means one object holds other objects as attributes and uses them to do its work. It models a **has-a** relationship: a recipe has ingredients. Inheritance models an **is-a** relationship: an iced tea is a drink.

A quick test is to say the sentence aloud. "A recipe has ingredients" is true, so use composition. "A recipe is a list" is not what you mean. "A van is a vehicle" is true, so inheritance fits.

```python
# recipe.py - a Recipe is composed of Ingredient objects
class Ingredient:
    def __init__(self, name, grams, cost_per_100g):
        self.name = name
        self.grams = grams
        self.cost_per_100g = cost_per_100g

    def cost(self):
        return self.grams / 100 * self.cost_per_100g


class Recipe:
    def __init__(self, name):
        self.name = name
        self.ingredients = []

    def add(self, ingredient):
        self.ingredients.append(ingredient)

    def total_cost(self):
        return sum([item.cost() for item in self.ingredients])

    def summary(self):
        return f"{self.name}: {len(self.ingredients)} ingredients, {self.total_cost():.2f} rupees"


masala_tea = Recipe("Masala tea")
masala_tea.add(Ingredient("tea leaves", 10, 40))
masala_tea.add(Ingredient("sugar", 20, 5))
masala_tea.add(Ingredient("ginger", 5, 20))
print(masala_tea.summary())
```

```text
Masala tea: 3 ingredients, 6.00 rupees
```

`Recipe` stores a list of `Ingredient` objects in `self.ingredients`. When it needs a total, it asks each ingredient for its own cost. Each class has one clear job: an `Ingredient` knows its cost, and a `Recipe` knows how to combine them.

`total_cost` uses a list comprehension (module 4) to collect each ingredient's cost, and `sum` adds them up.

## Example

Composition also lets you swap a part without touching the whole. Here a `Kettle` is given a heater, and either kind of heater works because both have a `heat` method (duck typing from earlier).

```python
# kettle.py - a Kettle has a heater, chosen from outside
class GasHeater:
    def heat(self, litres):
        return litres * 4


class ElectricHeater:
    def heat(self, litres):
        return litres * 3


class Kettle:
    def __init__(self, heater):
        self.heater = heater

    def boil(self, litres):
        minutes = self.heater.heat(litres)
        print(f"{litres} L boiled in {minutes} minutes")


Kettle(GasHeater()).boil(2)
Kettle(ElectricHeater()).boil(2)
```

```text
2 L boiled in 8 minutes
2 L boiled in 6 minutes
```

Things to notice:

1. `Kettle` does not inherit from either heater. It receives one in its constructor and delegates the work to it.
2. Changing the heating method means passing a different object, not editing `Kettle`.
3. The objects are separate. A test can pass a fake heater that returns a fixed number.

If you used inheritance here, you would need classes such as `GasKettle` and `ElectricKettle`, and a kettle with two heaters would be awkward.

Prefer composition when you are unsure. It is easier to change later, because the parts stay independent. Choose inheritance when a subclass really is a specialised version of its parent and callers can use it anywhere the parent was used.

## Common mistakes

- **Inheriting from `list` or `dict` to "hold things".** The class then exposes methods you never meant to offer. Store the collection as an attribute instead.
- **Using inheritance for convenience.** If you only want to reuse a few methods of another class, hold an object of that class and call it.
- **A shared list across objects.** Writing `ingredients = []` in the class body shares one list between all recipes. Create it in `__init__`.
- **Reaching deep into the parts.** `recipe.ingredients[0].grams += 5` from outside breaks the idea that each class looks after its own data. Add a method to `Recipe` for such changes.
- **Making the parts too small.** If a class has one attribute and no behaviour, a dictionary or a plain value may be enough.

## Try it

Add a method `ingredient_names()` to `Recipe` that returns a list of the ingredient names. Print `masala_tea.ingredient_names()`.

Expected result: `['tea leaves', 'sugar', 'ginger']`.

## Recap

- Composition means an object holds other objects as attributes and asks them to do part of the work.
- Say the relationship aloud: "has-a" suggests composition, "is-a" suggests inheritance.
- Composed parts can be swapped without changing the outer class.
- When unsure, prefer composition, because it keeps the classes independent.
