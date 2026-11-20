## Why this matters

Your stall offers discounts: a percentage off for students, a flat amount off with a coupon, and more kinds to come. The billing code expects every discount to answer one question, "how much is taken off this price?". If a teammate writes a new discount and forgets that method, the billing code fails only when a customer uses it. An **abstract base class** states the contract in one place and refuses to build objects that break it.

## The idea

An **abstract base class** (ABC) is a class that is meant to be inherited from, not used directly. It lists methods that every subclass must provide. An **abstract method** is such a required method: it is declared in the base class with no real body.

Python provides this in the standard `abc` module. You inherit from `ABC` and mark each required method with the `@abstractmethod` decorator (a line starting with `@`, as in the class-level lesson).

```python
# discount_base.py - a contract for discounts
from abc import ABC, abstractmethod


class Discount(ABC):
    @abstractmethod
    def amount_off(self, price):
        """Return how many rupees to take off this price."""

    def final_price(self, price):
        return price - self.amount_off(price)


class PercentOff(Discount):
    def __init__(self, percent):
        self.percent = percent

    def amount_off(self, price):
        return price * self.percent / 100


class FlatOff(Discount):
    def __init__(self, rupees):
        self.rupees = rupees

    def amount_off(self, price):
        return min(self.rupees, price)


for discount in [PercentOff(10), FlatOff(15), FlatOff(500)]:
    print(type(discount).__name__, discount.final_price(120))
```

```text
PercentOff 108.0
FlatOff 105
FlatOff 0
```

Here is how it works:

- `Discount` declares `amount_off` as abstract. Its body is only a docstring, which is allowed because the method is never meant to run.
- `final_price` is an ordinary method in the base class. It is shared by every subclass and calls `self.amount_off`, so each discount supplies its own calculation. This is polymorphism from the previous lesson, with a guarantee attached.
- `PercentOff` and `FlatOff` each implement `amount_off`, so they are **concrete** classes: you can create objects from them.

### What the contract prevents

You cannot create an object from the abstract class itself, and you cannot create one from a subclass that left a method out. Both fail at the moment of creation, which is early and clear. This block fails on purpose.

```python
# This code fails on purpose.
# discount_missing.py - a subclass that forgets the required method
from abc import ABC, abstractmethod


class Discount(ABC):
    @abstractmethod
    def amount_off(self, price):
        """Return how many rupees to take off this price."""


class StudentOff(Discount):
    pass


offer = StudentOff()
```

```text
Traceback (most recent call last):
  File "discount_missing.py", line 16, in <module>
    offer = StudentOff()
            ^^^^^^^^^^^^
TypeError: Can't instantiate abstract class StudentOff with abstract method amount_off
```

Python names the class and the method that is missing. Compare this with plain duck typing, where the problem would only show up when the discount was used.

## Example

A base class often fixes the steps and lets subclasses fill in one of them. Here every report prints the same header and footer, and only the body changes.

```python
# reports.py - shared steps in the base class, one step left to subclasses
from abc import ABC, abstractmethod


class Report(ABC):
    @abstractmethod
    def body_lines(self):
        """Return the lines that make up the report body."""

    def print_report(self, title):
        print("== " + title + " ==")
        for line in self.body_lines():
            print(" -", line)
        print("== end ==")


class SalesReport(Report):
    def __init__(self, sales):
        self.sales = sales

    def body_lines(self):
        return [f"{drink}: {cups} cups" for drink, cups in self.sales.items()]


SalesReport({"chai": 40, "coffee": 25}).print_report("Today")
```

```text
== Today ==
 - chai: 40 cups
 - coffee: 25 cups
== end ==
```

Things to notice:

1. `print_report` is written once and works for every report that implements `body_lines`.
2. The abstract class is never instantiated; only `SalesReport` is.
3. An abstract class can mix required methods with ready-made ones.

Use this tool when there are several subclasses and a shared contract matters. For one or two classes, a plain parent class with a method that raises `NotImplementedError` is a lighter choice.

## Common mistakes

- **`TypeError: Can't instantiate abstract class`.** Either you called the abstract class directly, or a subclass did not define every abstract method. Implement the missing method.
- **Forgetting to inherit from `ABC`.** `@abstractmethod` is only enforced on a class that inherits from `ABC`. Without it, Python lets you create objects and the contract does nothing.
- **Misspelling the method in the subclass.** `amountoff` is a new method, so `amount_off` is still missing and the class stays abstract.
- **Putting `__init__` arguments in the abstract method.** Abstract methods describe behaviour; keep their parameters the same as every subclass will use.
- **Using an abstract class for one subclass.** If only one class will ever exist, the extra layer adds reading effort and little protection.

## Try it

Add a class `BuyTwoOff(Discount)` whose `amount_off(price)` returns half of the price (the second item free on a pair). Print `BuyTwoOff().final_price(80)`. Then delete the `amount_off` method and run the file again to see the error.

Expected result: first `40.0`. With the method deleted, the program stops with `TypeError: Can't instantiate abstract class BuyTwoOff with abstract method amount_off`.

## Recap

- An abstract base class inherits from `ABC` and marks required methods with `@abstractmethod`.
- A class with an unimplemented abstract method cannot be instantiated, so mistakes show up early.
- Base classes can also hold shared, ready-made methods that call the abstract ones.
- Use an abstract class when several subclasses must follow the same contract.
