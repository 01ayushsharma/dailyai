## The brief

You are writing the calculator for a cost-estimating tool. Users will type things like `6 / 3`, but real users also type `five + 2`, divide by zero or invent operators. Your calculator must never crash. Instead it should explain what went wrong and ask again, until the user types `q` to quit.

## What your program must do

1. Write a function `calculate(a, op, b)` that handles `+`, `-`, `*` and `/` and returns the answer.
2. For any other operator, `calculate` must `raise ValueError` with a clear message.
3. Loop forever, asking for input such as `6 / 3`, and stop when the user types `q`.
4. Split the input into three parts and convert the numbers with `float()`.
5. Catch `ZeroDivisionError` and `ValueError` separately, printing a friendly message for each, then carry on.

## Hints

- `text.split()` gives a list of words; unpacking it into three names fails with `ValueError` if there are not exactly three.
- `float("five")` also raises `ValueError`, so one `except ValueError` covers several bad inputs.
- Put `calculate` and the conversions inside the `try` block.
- `while True:` plus `break` is the usual way to loop until the user quits.

## Expected output

```text
Calculation (e.g. 6 / 3) or q to quit: 6 / 3
Result: 2.0
Calculation (e.g. 6 / 3) or q to quit: 5 / 0
You cannot divide by zero.
Calculation (e.g. 6 / 3) or q to quit: 2 ^ 3
Bad input: unknown operator '^'
Calculation (e.g. 6 / 3) or q to quit: five + 2
Bad input: could not convert string to float: 'five'
Calculation (e.g. 6 / 3) or q to quit: 7 +
Bad input: not enough values to unpack (expected 3, got 2)
Calculation (e.g. 6 / 3) or q to quit: q
Goodbye!
```

## Solution

```python
def calculate(a, op, b):
    if op == "+":
        return a + b
    if op == "-":
        return a - b
    if op == "*":
        return a * b
    if op == "/":
        return a / b
    raise ValueError(f"unknown operator '{op}'")

while True:
    text = input("Calculation (e.g. 6 / 3) or q to quit: ")
    if text == "q":
        break
    try:
        a, op, b = text.split()
        print("Result:", calculate(float(a), op, float(b)))
    except ZeroDivisionError:
        print("You cannot divide by zero.")
    except ValueError as e:
        print("Bad input:", e)
print("Goodbye!")
```

How it works:

1. `input` reads a line. If it is `q`, `break` leaves the loop and "Goodbye!" prints.
2. Otherwise the `try` block splits the text and converts the numbers. Any failure jumps straight to an `except`.
3. Dividing by zero raises `ZeroDivisionError`; wrong words, wrong counts and unknown operators raise `ValueError`.
4. After either message the loop goes round again, so the program survives every mistake.

## Stretch goals

- Add `**` for powers and `%` for remainders.
- Remember the last result and let the user type `ans` as a number.
- Count how many errors happened and print the total when the user quits.
