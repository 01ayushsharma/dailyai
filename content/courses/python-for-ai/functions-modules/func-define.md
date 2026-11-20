## Why this matters

Imagine you run a small tea stall and print a bill for every customer. Each bill needs the same three steps: add up the cups, apply the discount and show the total. If you copy those lines into your script ten times, a single change to the discount means ten edits, and you will miss one. A **function** is a named block of code that you write once and run whenever you need it. Functions are how every Python program, including every AI library you will use later, avoids repeating itself.

## The idea

You have already used functions: `print("hello")` and `len(tea)` are both functions someone else wrote. In this module you write your own.

A **function definition** starts with the keyword `def`, then a name, brackets and a colon. The indented lines under it are the **body**, the code that runs when the function is used.

```python
# greet.py - define a function and call it
def greet():
    print("Welcome to the tea stall!")

greet()
greet()
```

```text
Welcome to the tea stall!
Welcome to the tea stall!
```

`def greet():` only stores the recipe. Nothing prints until you **call** the function by writing its name with brackets, `greet()`. Here it is called twice, so the message appears twice.

### Parameters and arguments

A function becomes useful when it can work with different data. A **parameter** is a name in the brackets of the definition that stands for a value the function will receive. An **argument** is the actual value you pass in when you call it.

```python
# greet_name.py - a function with one parameter
def greet(name):
    print("Welcome,", name)

greet("Asha")
greet("Ravi")
```

```text
Welcome, Asha
Welcome, Ravi
```

In `def greet(name)`, `name` is the parameter. In `greet("Asha")`, the string `"Asha"` is the argument. While the function runs, `name` holds that argument. A function can have several parameters, separated by commas, and the arguments are matched in the same order.

```python
# bill.py - two parameters
def print_bill(cups, price_per_cup):
    total = cups * price_per_cup
    print("Total:", total, "rupees")

print_bill(3, 15)
print_bill(1, 20)
```

```text
Total: 45 rupees
Total: 20 rupees
```

### Naming and layout

Name a function with lowercase words joined by underscores, and make the name a verb that says what it does: `print_bill`, `count_words`. The indentation is how Python knows which lines belong to the function, just as with `if` and `for` in module 3. The first line back at the left edge is outside the function.

Define a function before the line that calls it. Python reads a script from top to bottom, so a call that appears above its `def` fails.

## Example

A short script with a function that describes a houseplant, called for several plants from a list. It uses a `for` loop and a list of tuples from the earlier modules.

```python
# plants.py - one function, many plants
def describe_plant(name, days_between_watering):
    print(name, "needs water every", days_between_watering, "days")

plants = [("tulsi", 2), ("aloe", 10), ("money plant", 5)]

for plant_name, days in plants:
    describe_plant(plant_name, days)

print("Done")
```

```text
tulsi needs water every 2 days
aloe needs water every 10 days
money plant needs water every 5 days
Done
```

What to notice:

1. The function is written once and used three times. To change the wording, you edit one line.
2. The loop variables `plant_name` and `days` are different names from the parameters. The values are copied into the parameters at each call.
3. `print("Done")` is not indented, so it is outside the function and runs once at the end.

## Common mistakes

- **`SyntaxError: expected ':'`.** The `def` line is missing its colon. Add `:` at the end of the line.
- **`IndentationError: expected an indented block after function definition`.** The body is not indented. Indent every body line by four spaces.
- **Nothing happens when the script runs.** You wrote the `def` but never called the function. Add a line such as `greet()` at the left edge.
- **`TypeError: greet() missing 1 required positional argument: 'name'`.** The function needs a value and you called `greet()` with none. Pass one: `greet("Asha")`.
- **`NameError: name 'greet' is not defined`.** The call comes before the `def`, or the name is misspelt. Move the definition above the call and check the spelling.
- **Writing `greet` without brackets.** The line `greet` is valid but does nothing, because it names the function without calling it. Add `()`.

## Try it

Create `tea_cups.py`. Define a function `describe_order(customer, cups)` that prints a line such as `Asha ordered 2 cups`. Call it for `("Asha", 2)` and `("Ravi", 5)`.

Expected result:

```text
Asha ordered 2 cups
Ravi ordered 5 cups
```

## Recap

- A function is a named block of code defined with `def`; it runs only when you call it with brackets.
- Parameters are the names in the definition, and arguments are the values you pass in a call.
- Arguments are matched to parameters by position unless you say otherwise (the arguments lesson shows the other ways).
- Define a function above the line that calls it, and indent the body consistently.
- Use functions to write a piece of logic once and reuse it.
