## Why this matters

So far every value in your scripts was typed into the file. If you want a different tea quantity, you edit the code. A program becomes more useful when it asks the person running it. A chat program, a calculator and a form all work this way: ask, wait, then respond. The built-in function `input()` is how Python asks.

## The idea

`input()` shows a message, called the **prompt**, then waits while the person types and presses Enter. Whatever they typed comes back as a value that you can store in a variable.

```python
name = input("Your name: ")
```

Four rules to remember:

- **The prompt is the text you give to `input()`.** Tell the user what to type, and end with a space so the answer does not touch your text.
- **The result is always a string.** Even if the person types `30`, you get the text `"30"`.
- **Convert before you calculate.** Wrap the call in `int()` or `float()`: `int(input("Cups: "))`. Python works inside out. `input()` runs first and returns text, then `int()` converts it.
- **Clean first, convert second.** People type extra spaces. `.strip()` removes them, and `int("  3 ")` works anyway, but `.strip()` is a good habit for text.

For now, a wrong entry, such as the word `three` for a number, stops the script with a `ValueError`. Handling that gracefully needs `if` statements and `try` blocks, which come in modules 3 and 6. A blank entry gives an empty string, `""`.

## Example

To run this you need a terminal, not a notebook cell. Save it as `chai_calculator.py` and run it with `python chai_calculator.py` (macOS and Linux: `python3`):

```python
# chai_calculator.py - ask for an order and print the bill
customer = input("Your name: ").strip()
cups = int(input("How many cups of chai? "))
price = float(input("Price per cup in rupees: "))

total = cups * price
print(f"Thank you, {customer.title()}.")
print(f"{cups} cups at {price:.2f} each = {total:.2f} rupees")
```

A sample run, where the text after each prompt is what the person typed:

```text
Your name:   asha 
How many cups of chai? 3
Price per cup in rupees: 12.5
Thank you, Asha.
3 cups at 12.50 each = 37.50 rupees
```

Notice three things:

1. The script stops at each `input()` and waits. Nothing happens until the person presses Enter.
2. `.strip()` removed the spaces around `asha`, and `.title()` capitalised it for the greeting. Both are string methods from this module.
3. `int(input(...))` and `float(input(...))` are conversions applied directly to the answer. Without them, `cups * price` would fail.

### What a wrong entry looks like

Run the same script and type `three` at the cups question. This is the output, which is also the reason to take care with input:

```text
Your name: asha
How many cups of chai? three
Traceback (most recent call last):
  File "chai_calculator.py", line 3, in <module>
    cups = int(input("How many cups of chai? "))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: invalid literal for int() with base 10: 'three'
```

This is the same `ValueError` from the conversion lesson. The traceback names the line, and the message shows exactly what was typed.

## Common mistakes

- **`TypeError: can only concatenate str (not "int") to str`.** You added a number to the raw result of `input()`. Convert it with `int()` or `float()` first.
- **`ValueError` after typing `2.5` for a whole number.** `int("2.5")` fails. Use `float()` for decimals, or ask for whole numbers only.
- **Forgetting the brackets.** `name = input` stores the function itself, and nothing is asked. Write `input()`.
- **No prompt message.** `input()` with nothing inside leaves the user staring at a blank cursor. Always say what to type.
- **Running it in the wrong place.** If a notebook cell or an editor output panel does not accept typing, run the script in a terminal instead.
- **Trusting what the person types.** Expect blanks, spaces and words where you wanted numbers. This lesson does not handle them, so keep your own test entries sensible.

## Try it

Write `greeting.py` that asks `Favourite tea: ` and `Cups per day: `, then prints a sentence using an f-string and also prints the cups for a week.

Run it and type `Assam` and `2`.

Expected result:

```text
Favourite tea: Assam
Cups per day: 2
You drink 2 cups of Assam a day, which is 14 a week.
```

## Recap

- `input("prompt")` shows the prompt, waits for Enter and returns what was typed.
- The result is always a string, even when the person types digits.
- Convert with `int()` or `float()` before using the answer in a calculation.
- `.strip()` removes stray spaces around what was typed.
- A wrong entry such as `three` raises a `ValueError` for now; later modules show how to handle it.
