## Why this matters

A tea jar in your kitchen holds a certain number of grams. You scoop some out, you top it up, and you want to know whether it is running low. If the grams could be changed from anywhere in your program with no checks, you could end up with a jar holding minus 40 grams. Methods let an object look after its own data: you ask it to do something, and it makes sure the result still makes sense. This lesson shows how to write methods that read and change an object's state.

## The idea

**State** is the data an object holds right now, in its attributes. An **instance method** is a function defined inside a class whose first parameter is `self`. It can read the state, change it and return an answer.

```python
# tea_jar.py - methods that read and change state
class TeaJar:
    def __init__(self, grams):
        self.grams = grams

    def scoop(self, amount):
        self.grams = self.grams - amount

    def refill(self, amount):
        self.grams = self.grams + amount

    def is_low(self):
        return self.grams < 50


jar = TeaJar(200)
jar.scoop(120)
print(jar.grams)
print(jar.is_low())
jar.refill(100)
print(jar.grams)
print(jar.is_low())
```

```text
80
False
180
False
```

When you call `jar.scoop(120)`, Python passes `jar` as `self` and 120 as `amount`. So `self.grams` means the grams of the jar you called the method on.

Two kinds of method appear here. `scoop` and `refill` **change state** and return nothing. `is_low` **reads state** and returns an answer without changing anything. Naming a question-style method like `is_low` makes the intent clear.

A method can also call another method of the same object, using `self`.

```python
# tea_jar_checks.py - one method calling another
class TeaJar:
    def __init__(self, grams):
        self.grams = grams

    def is_low(self):
        return self.grams < 50

    def scoop(self, amount):
        self.grams = self.grams - amount
        if self.is_low():
            print("Running low:", self.grams, "g left")


jar = TeaJar(100)
jar.scoop(30)
jar.scoop(30)
```

```text
Running low: 40 g left
```

Only the second scoop leaves the jar low, so the warning appears once.

## Example

Now keep the state consistent. A good method refuses a change that would break the object. Here `scoop` raises a `ValueError` (module 6) if the request makes no sense, and `refill` rejects negative amounts.

```python
# tea_jar_safe.py - methods that protect the state
class TeaJar:
    def __init__(self, grams):
        if grams < 0:
            raise ValueError("a jar cannot start with negative grams")
        self.grams = grams

    def scoop(self, amount):
        if amount <= 0:
            raise ValueError("scoop a positive amount")
        if amount > self.grams:
            raise ValueError(f"only {self.grams} g left")
        self.grams -= amount

    def refill(self, amount):
        if amount <= 0:
            raise ValueError("refill a positive amount")
        self.grams += amount


jar = TeaJar(100)
jar.scoop(40)
for request in [100, -5]:
    try:
        jar.scoop(request)
    except ValueError as error:
        print("Refused:", error)
print(jar.grams)
```

```text
Refused: only 60 g left
Refused: scoop a positive amount
60
```

Things to notice:

1. The jar never ends up with negative grams, because every method that changes `grams` checks first.
2. Two of the three requests were refused, and each refusal left the state unchanged.
3. `self.grams -= amount` is shorthand for `self.grams = self.grams - amount`.

Checking in a method only helps if people use the method. Code outside the class can still write `jar.grams = -40` directly. Python allows it, and a later lesson on properties shows how to guard against that.

## Common mistakes

- **`jar.is_low` prints `<bound method TeaJar.is_low of ...>`.** You forgot the brackets, so you got the method itself and did not call it. Write `jar.is_low()`.
- **`TypeError: TeaJar.scoop() takes 1 positional argument but 2 were given`.** You left `self` out of the definition. Every instance method starts with `self`.
- **`NameError: name 'grams' is not defined`.** Inside a method, `grams` alone is a local name. Write `self.grams` to reach the attribute.
- **A method prints a result but returns nothing.** If you write `total = jar.report()` and `report` only prints, `total` is `None`. Use `return` when the caller needs the value, and print outside.
- **Creating new attributes in random methods.** An attribute first set inside `refill` does not exist until `refill` runs. Set every attribute in `__init__`, so every object always has the same shape.

## Try it

Add a method `top_up_to(level)` to the `TeaJar` class from the first example. It should refill the jar until it holds exactly `level` grams, and do nothing if the jar already holds that much or more. Test it with `TeaJar(30)`, calling `jar.top_up_to(100)` and printing `jar.grams`.

Expected result: `100` is printed.

## Recap

- State is the data in an object's attributes; instance methods read it and change it through `self`.
- A method that changes state usually returns nothing; a method that answers a question returns a value.
- Methods can call each other with `self.other_method()`.
- Validate inside the methods that change state, and set every attribute in `__init__`.
