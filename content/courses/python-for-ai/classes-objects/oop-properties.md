## Why this matters

In the methods lesson you saw that a class can check its own data in methods such as `scoop`, but code outside could still write `jar.grams = -40` and skip every check. You also may want an attribute that is worked out from others, such as a temperature in Fahrenheit that follows the Celsius value. Python's answer is the **property**: an attribute that looks plain to the caller, but runs your code when it is read or written.

## The idea

A **property** is a method that you use like an attribute, without brackets. You create one by putting `@property` above a method. A second method, marked `@name.setter`, runs when someone assigns to the attribute, so it is the place for validation.

By convention, the real data is stored in an attribute that starts with a single underscore, such as `_celsius`. The underscore tells other programmers "this is internal, use the property instead". Python does not enforce it; it is a signal, not a lock.

```python
# teapot.py - a validated property and a read-only property
class Teapot:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if not 0 <= value <= 100:
            raise ValueError("water temperature must be between 0 and 100")
        self._celsius = value

    @property
    def is_hot(self):
        return self._celsius >= 70


pot = Teapot(60)
print(pot.celsius, pot.is_hot)
pot.celsius = 85
print(pot.celsius, pot.is_hot)
try:
    pot.celsius = 150
except ValueError as error:
    print("Refused:", error)
print(pot.celsius)
```

```text
60 False
85 True
Refused: water temperature must be between 0 and 100
85
```

How it works:

- Reading `pot.celsius` runs the first `celsius` method and returns `_celsius`. There are no brackets, so it feels like a plain attribute.
- Writing `pot.celsius = 85` runs the setter, which checks the value before storing it in `_celsius`.
- `__init__` writes `self.celsius = celsius`, not `self._celsius`, so the starting value is validated too.
- `is_hot` has no setter. It is computed from the temperature each time, so it can never get out of step with it.

Trying to assign to a property that has no setter is an error. This block fails on purpose.

```python
# This code fails on purpose.
# teapot_readonly.py - assign to a read-only property
class Teapot:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def is_hot(self):
        return self._celsius >= 70


pot = Teapot(60)
pot.is_hot = True
```

```text
Traceback (most recent call last):
  File "teapot_readonly.py", line 13, in <module>
    pot.is_hot = True
    ^^^^^^^^^^
AttributeError: property 'is_hot' of 'Teapot' object has no setter
```

## Example

Properties let you start simple and add rules later without changing any calling code. Imagine a plant with a plain attribute at first, which later needs a rule that the interval cannot be zero.

```python
# plant_interval.py - adding a rule without changing callers
class Plant:
    def __init__(self, name, water_every):
        self.name = name
        self.water_every = water_every

    @property
    def water_every(self):
        return self._water_every

    @water_every.setter
    def water_every(self, days):
        if days < 1:
            raise ValueError("water_every must be at least 1 day")
        self._water_every = days


fern = Plant("Fern", 3)
fern.water_every = 5
print(fern.name, fern.water_every)
try:
    fern.water_every = 0
except ValueError as error:
    print("Refused:", error)
print(fern.water_every)
```

```text
Fern 5
Refused: water_every must be at least 1 day
5
```

Things to notice:

1. Callers still write `fern.water_every = 5`, exactly as when it was a plain attribute.
2. The refused change left the old value in place.
3. `name` stays a plain attribute, because it has no rules. Use a property only where it earns its place.

A leading underscore is a courtesy. Python also has a double underscore (`__secret`) that changes the name internally to discourage access, but it is rarely needed. A single underscore is the usual convention.

## Common mistakes

- **`RecursionError: maximum recursion depth exceeded`.** The setter wrote `self.celsius = value` instead of `self._celsius = value`, so it calls itself forever. Store into the underscore name.
- **`AttributeError: property 'is_hot' of 'Teapot' object has no setter`.** You assigned to a read-only property. Remove the assignment, or add a setter if the change makes sense.
- **Writing `pot.is_hot()` with brackets.** A property is read like an attribute. With brackets Python tries to call the returned value, giving a `TypeError`.
- **Forgetting the setter has the same name.** The decorator is `@celsius.setter` and the method is also `celsius`. A different name creates a separate method.
- **Believing the underscore protects the data.** `pot._celsius = 500` still works. The underscore is a request to other programmers, not a lock.

## Try it

Add a read-only property `celsius_as_fahrenheit` to `Teapot` that returns `self._celsius * 9 / 5 + 32`. Create `Teapot(100)` and print the property.

Expected result: `212.0`.

## Recap

- `@property` turns a method into something you read without brackets.
- `@name.setter` runs when a value is assigned, which makes it the place to validate.
- A leading underscore (`_name`) marks data as internal; it is a convention, not a lock.
- Properties let you add rules later without changing the code that uses the attribute.
