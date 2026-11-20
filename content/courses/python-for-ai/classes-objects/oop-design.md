## Why this matters

After learning classes, it is tempting to use them for everything. That produces programs with classes named `Manager`, `Helper` and `Processor` that hold twenty attributes and do ten jobs, and nobody dares to change them. This optional lesson gives you a short checklist for deciding whether a class is needed and what a good small class looks like.

## The idea

Run through these questions before you write a class, and again when you review one.

1. **Does it hold state, or only do one thing?** If a "class" has an `__init__` and a single method, it is probably a function. Write a function.
2. **Does one object answer one question?** State the purpose in one sentence with no "and". "A Recipe holds ingredients and works out their cost" is fine. "A Recipe holds ingredients, reads files, sends emails and prints reports" is four jobs. This rule is called the **single responsibility** idea: a class has one reason to change.
3. **Is the name a noun, and is each method a verb?** `Recipe`, `Ingredient` and `CarPark` are nouns. Methods read well as actions: `add`, `total_cost`, `is_low`. Vague names such as `Manager` or `Data` hide what the class is for.
4. **Can you build it in a valid state?** After `__init__`, the object should work without further setup steps. If callers must remember "call `load()` first", move that into the constructor.
5. **Is the data protected where it matters?** Rules that must always hold belong in methods or properties, not in comments.
6. **Could a dictionary, a dataclass or a function do the job?** Records with no behaviour are dataclasses. Calculations with no memory are functions.

## Example

Here is a class that fails the first question. It holds data, but has only one method.

```python
# before_class.py - a class that is really a function
class DiscountCalculator:
    def __init__(self, percent):
        self.percent = percent

    def apply(self, price):
        return price - price * self.percent / 100


calculator = DiscountCalculator(10)
print(calculator.apply(200))
```

```text
180.0
```

The same job as a function is shorter and just as clear:

```python
# after_function.py - the same job as a function
def apply_discount(price, percent):
    return price - price * percent / 100


print(apply_discount(200, 10))
```

```text
180.0
```

Now a class that fails the second question: it does too much.

```python
# too_much.py - one class, three jobs
class CafeReport:
    def __init__(self, sales):
        self.sales = sales

    def total(self):
        return sum(self.sales.values())

    def to_text(self):
        return "\n".join(f"{name}: {cups}" for name, cups in self.sales.items())

    def save(self, path):
        with open(path, "w", encoding="utf-8") as file:
            file.write(self.to_text())
```

It calculates, formats and saves. When the file format changes, you edit a class that also does arithmetic. A better split keeps the data and the calculation together, and moves the formatting and saving into small functions.

```python
# split_report.py - one job each
class Sales:
    def __init__(self, cups_by_drink):
        self.cups_by_drink = cups_by_drink

    def total(self):
        return sum(self.cups_by_drink.values())


def format_sales(sales):
    return "\n".join(f"{name}: {cups}" for name, cups in sales.cups_by_drink.items())


sales = Sales({"chai": 40, "coffee": 25})
print(format_sales(sales))
print("Total:", sales.total())
```

```text
chai: 40
coffee: 25
Total: 65
```

Things to notice:

1. `Sales` has one job, holding the numbers and totalling them. Formatting is a separate function, so changing the layout does not touch it.
2. Not everything needs to be a class; the function is the clearer tool for formatting.
3. Saving to a file would be another small function, using the file skills from module 6.

## Common mistakes

- **Names like `Manager`, `Helper` and `Utils`.** They say nothing about what the class does, and they attract unrelated code. Pick a noun that names the thing.
- **A class with only `__init__` and one method.** Use a function, or a dataclass if it only holds data.
- **Classes that need a fixed call order.** If `run()` fails unless `load()` was called first, the object can exist in a broken state. Do the setup in `__init__`.
- **Reading and printing mixed with logic.** A class that calls `input()` or `print()` inside its calculations is hard to test. Return values and print outside.
- **Splitting too early.** Do not create five tiny classes before you have a working program. Start small, and split when a class begins to do two things.

## Try it

Find a class you wrote earlier in this module, such as `TeaJar` or `Recipe`. Write one sentence saying what it does, with no "and". If you cannot, write down which jobs it has.

Expected result: one short sentence per class, for example "A TeaJar tracks how much tea is left". A class that needs "and" is a candidate for splitting.

## Recap

- Use a class when data and the actions on it belong together; otherwise use a function, a dictionary or a dataclass.
- A good class has one job that you can state in one sentence without "and".
- Name classes with nouns and methods with verbs, and avoid vague names such as `Manager`.
- Build objects in a valid state, and protect rules inside methods or properties.
