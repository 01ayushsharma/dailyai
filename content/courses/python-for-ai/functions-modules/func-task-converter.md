## Goal

Build a small unit-converter module with documented, type-hinted functions, then write a separate script that imports the module and checks every conversion with `assert` statements.

## Scenario

Meena runs a travel blog and keeps retyping the same sums: kitchen temperatures from Celsius to Fahrenheit, trail lengths from kilometres to miles and photo folders from megabytes to gigabytes. She wants one file of trusted conversion functions that all her scripts can import, and a second script that proves the functions give the right answers. An **assert** statement is a check: `assert condition, "message"` does nothing when the condition is true and stops the script with an `AssertionError` showing the message when it is false.

## Starter code

Create a folder called `converter` and save these two files in it.

```python
# converters.py - unit conversion functions
def celsius_to_fahrenheit(celsius):
    pass


def km_to_miles(kilometres):
    pass


def mb_to_gb(megabytes):
    pass
```

```python
# check_converters.py - uses converters.py and checks the results
from converters import celsius_to_fahrenheit, km_to_miles, mb_to_gb

# each check: (function, input value, expected result)
checks = [
    (celsius_to_fahrenheit, 0, 32.0),
    (celsius_to_fahrenheit, 100, 212.0),
    (km_to_miles, 10, 6.21),
    (mb_to_gb, 2048, 2.0),
    (mb_to_gb, 512, 0.5),
]

# your loop goes here
```

## Steps

1. In `converters.py`, replace each `pass` with a `return` statement. Fahrenheit is `celsius * 9 / 5 + 32`, miles are kilometres times `0.621371`, and gigabytes are megabytes divided by `1024`.
2. Wrap each result in `round(..., 2)` so that results have at most two decimal places.
3. Add a type hint to each parameter and return value: `celsius: float` and `-> float`.
4. Add a one-line docstring to each function that starts with "Convert" and names both units.
5. In `check_converters.py`, write a `for` loop that unpacks each tuple into `function`, `value` and `expected`.
6. Inside the loop, call `result = function(value)` and then write `assert result == expected, f"{function.__name__}({value}) gave {result}, expected {expected}"`.
7. Still inside the loop, print `PASS`, the function name with its input, and the result, as in the expected output below.
8. After the loop, print how many checks passed using `len(checks)`.
9. Run `python check_converters.py` from the `converter` folder (`python3` on macOS or Linux).

## Expected output

```text
PASS celsius_to_fahrenheit(0) = 32.0
PASS celsius_to_fahrenheit(100) = 212.0
PASS km_to_miles(10) = 6.21
PASS mb_to_gb(2048) = 2.0
PASS mb_to_gb(512) = 0.5
All 5 checks passed
```

## Self-check

- [ ] `converters.py` holds only function definitions and no print statements, so importing it prints nothing.
- [ ] Every function has a docstring and type hints on its parameter and return value.
- [ ] `check_converters.py` imports from `converters` rather than copying the functions.
- [ ] Each check uses `assert` with a message that names the function, the input and both results.
- [ ] Changing one expected value (for example `212.0` to `213.0`) makes the script stop with an `AssertionError` that shows your message.
- [ ] The last line prints `All 5 checks passed` only when every check passes.

## Stretch goal

Add a function `convert(kind: str, value: float) -> float` to `converters.py` that looks up the right function in a dictionary such as `{"c_to_f": celsius_to_fahrenheit, ...}` and calls it. Add `convert` to the `from converters import ...` line in `check_converters.py`, then print `convert("km_to_miles", 5)` from it.

Expected result:

```text
3.11
```
