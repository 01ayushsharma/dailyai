## Why this matters

So far Python raised every exception for you. But your own functions also need to say "I cannot do this". Suppose `order_total("chai", -3)` is called with a negative number of cups. Returning `0` hides the mistake, and returning `-60` passes nonsense to the next line of code. The honest answer is to stop and report the problem. Raising your own exception does that, and it lets the code that called your function decide what to do. This lesson assumes you can write functions (module 5) and catch exceptions (the previous lessons).

## The idea

The `raise` statement creates an exception and stops the current function, as Python does when `int("abc")` fails. You choose the type and write a message that says what was wrong.

```python
# This code fails on purpose.
# raise_basic.py - a function that refuses bad input
PRICES = {"chai": 20, "coffee": 30}


def order_total(drink, cups):
    if cups <= 0:
        raise ValueError(f"cups must be at least 1, got {cups}")
    return PRICES[drink] * cups


print(order_total("chai", 3))
print(order_total("chai", -3))
```

```text
60
Traceback (most recent call last):
  File "raise_basic.py", line 11, in <module>
    print(order_total("chai", -3))
          ^^^^^^^^^^^^^^^^^^^^^^^
  File "raise_basic.py", line 7, in order_total
    raise ValueError(f"cups must be at least 1, got {cups}")
ValueError: cups must be at least 1, got -3
```

The first call prints `60`. The second call stops the program, and the traceback points at the `raise` line and also at the call that caused it. A good message names the problem and shows the bad value, so that whoever reads it can fix it without hunting.

Pick the built-in type that matches the problem: `ValueError` for a bad value, `TypeError` for a wrong type, `KeyError` for a missing key. The caller can then handle it with an ordinary `try`/`except`.

### Re-raising and chaining

Sometimes you catch an error, do something, and let it continue. A bare `raise` inside an `except` block re-raises the same exception.

```python
# reraise.py - note a problem, then pass it on
try:
    try:
        int("abc")
    except ValueError:
        print("logging: bad number seen")
        raise
except ValueError as error:
    print("outer handler got:", error)
```

```text
logging: bad number seen
outer handler got: invalid literal for int() with base 10: 'abc'
```

You can also turn a low-level error into a more meaningful one. `raise NewError(...) from error` keeps the original as the recorded cause, so the traceback shows both.

### Your own exception types

A built-in type is often too general. If your program has a menu, you may want to catch "any menu problem" without also catching unrelated `KeyError`s. You define a new exception type with one short line. A **class** is a blueprint for a new kind of object, and module 7 teaches classes properly; here you only need this pattern, which creates a new exception type that behaves like `Exception`.

```python
# custom_error.py - define and use your own exception types
class MenuError(Exception):
    """Base class for menu problems."""


class UnknownDrinkError(MenuError):
    """The drink is not on the menu."""


PRICES = {"chai": 20, "coffee": 30}


def price_of(drink):
    try:
        return PRICES[drink]
    except KeyError as error:
        raise UnknownDrinkError(f"no drink called {drink!r}") from error


for name in ["chai", "juice"]:
    try:
        print(name, price_of(name))
    except MenuError as error:
        print("menu problem:", error)
```

```text
chai 20
menu problem: no drink called 'juice'
```

Things to notice:

1. `UnknownDrinkError` is a child of `MenuError`, so `except MenuError` catches it. Callers can choose to catch the narrow type or the whole family.
2. The `KeyError` is caught inside `price_of` and replaced by a type that speaks the program's language. `from error` keeps the original attached.
3. The `{drink!r}` in the f-string shows the value with quotes, which makes empty or space-filled values visible.
4. Naming conventions: end the name with `Error`, use CapWords, and add a one-line docstring.

## Example

A function that checks a booking record and raises a clear error for each rule, followed by code that uses it. This is the pattern the validation lesson builds on.

```python
# check_booking.py - raise on bad data, handle it at the top
class BookingError(Exception):
    """A booking record is not acceptable."""


def check_booking(record):
    if "name" not in record or not record["name"].strip():
        raise BookingError("name is missing")
    if record.get("seats", 0) < 1:
        raise BookingError(f"{record['name']}: seats must be at least 1")
    return record


records = [{"name": "Asha", "seats": 2}, {"name": " ", "seats": 1}, {"name": "Ravi", "seats": 0}]

for record in records:
    try:
        check_booking(record)
        print("ok:", record["name"])
    except BookingError as error:
        print("rejected:", error)
```

```text
ok: Asha
rejected: name is missing
rejected: Ravi: seats must be at least 1
```

The checking function only decides and reports. The loop decides what to do about a failure, which here is to print and move on.

## Common mistakes

- **Raising a bare `Exception("something went wrong")`.** Callers cannot catch it precisely. Choose a specific built-in type or define your own.
- **A vague message such as `"bad input"`.** Say what was wrong and show the value.
- **Writing `return ValueError(...)` instead of `raise`.** That returns the exception as a value and nothing stops. Use `raise`.
- **Catching an error only to `print` it and carry on as if nothing happened.** The caller never learns about the failure. Re-raise, or return a clear result.
- **Defining an exception class and forgetting to inherit from `Exception`.** Python only raises things that derive from `BaseException`. Write `class MenuError(Exception):`.

## Try it

Write `positive.py` with a function `to_cups(text)` that converts text to an integer and raises `ValueError("cups must be positive")` if the number is zero or negative. Call it for `"4"` and then, inside `try`/`except ValueError`, for `"-1"`, printing the error message.

Expected result:

```text
4
cups must be positive
```

## Recap

- `raise` creates an exception and stops the current function so the caller can handle it.
- Choose the built-in type that fits, and write a message that names the problem and shows the bad value.
- A bare `raise` inside `except` re-raises the same error, and `raise New(...) from error` keeps the original as the cause.
- A custom exception type is a one-line class that inherits from `Exception`.
- Catching a parent exception type also catches its children.
