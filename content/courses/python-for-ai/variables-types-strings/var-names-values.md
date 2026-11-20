## Why this matters

Imagine a masala chai recipe for two people. You want to make it for four, so every amount has to change. If each amount is typed in ten different places, you will miss one. If each amount is stored once under a clear name, you change it in one place and everything that uses it follows. A **variable** is exactly that: a name you choose for a value, so you can store it once and use it many times.

## The idea

A variable is a **name** attached to a **value**. You create one with an **assignment**, a line written as `name = value`. The `=` sign here does not mean "is equal to". It means "store the value on the right under the name on the left".

Think of a sticky label on a jar. The label is the name, the jar holds the value, and Python looks at the label whenever you use the name later. The diagram shows two labels and what they point to.

<figure class="diagram">
<svg viewBox="0 0 560 150" role="img" aria-labelledby="vnv-t vnv-d">
<title id="vnv-t">Names point to values</title><desc id="vnv-d">The name servings points to the value 2. The name tea_name points to the text masala chai.</desc>
<defs><marker id="ah-vnv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="25" width="170" height="40" rx="8"/><text class="d-txt" x="115" y="50">servings</text>
<rect class="d-box" x="360" y="25" width="170" height="40" rx="8"/><text class="d-txt" x="445" y="50">2</text>
<path class="d-line" d="M200 45H356" marker-end="url(#ah-vnv)"/>
<rect class="d-box" x="30" y="85" width="170" height="40" rx="8"/><text class="d-txt" x="115" y="110">tea_name</text>
<rect class="d-box" x="360" y="85" width="170" height="40" rx="8"/><text class="d-txt" x="445" y="110">"masala chai"</text>
<path class="d-line" d="M200 105H356" marker-end="url(#ah-vnv)"/>
</svg>
</figure>

Three facts to remember:

- **Python works top to bottom.** A name only exists after the line that creates it has run.
- **Reassignment replaces the old value.** Assign to an existing name again and the label moves to the new value. The old value is forgotten.
- **The right side is worked out first.** In `cups = cups * 2`, Python calculates `cups * 2` using the current value, then stores the answer back under `cups`.

### Rules for names

A name may contain letters, digits and underscores, and it must not start with a digit. It cannot contain spaces or hyphens, and it cannot be a **keyword**, a word Python already uses for its own grammar, such as `if`, `for`, `class` or `True`. Names are **case sensitive**: `servings` and `Servings` are two different names.

### Habits that make code readable

- Use **snake_case**: lowercase words joined by underscores, as in `water_cups`.
- Choose a descriptive name. `water_cups` tells the reader what it holds; `w` does not.
- For a value that you never plan to change, some programmers use CAPITALS, such as `TEA_PRICE`. Python does not enforce it. It is a signal to people.
- Put one space either side of `=`. This is part of **PEP 8**, Python's official style guide.

## Example

Save this as `chai_batch.py` and run it:

```python
# chai_batch.py - one place to change the recipe size
servings = 2
water_cups = 1
milk_cups = 1

print("Servings:", servings)
print("Water:", water_cups, "cups")
print("Milk:", milk_cups, "cups")

# a bigger batch: store new values under the same names
servings = 4
water_cups = water_cups * 2
milk_cups = milk_cups * 2

print("Bigger batch")
print("Servings:", servings)
print("Water:", water_cups, "cups")
print("Milk:", milk_cups, "cups")

# a second name for the same value
first_cup = "hot"
second_cup = first_cup
first_cup = "cold"
print(first_cup, second_cup)
```

```text
Servings: 2
Water: 1 cups
Milk: 1 cups
Bigger batch
Servings: 4
Water: 2 cups
Milk: 2 cups
cold hot
```

Notice three things:

1. The first three `print` lines show the old values, because Python had not reached the reassignment yet.
2. `water_cups = water_cups * 2` used the old value (1) to build the new one (2).
3. `second_cup = first_cup` copied the value `"hot"` across. Changing `first_cup` afterwards did not change `second_cup`. Each name keeps its own value.

(Yes, the output says "1 cups". Fixing that needs tools from a later lesson.)

## Common mistakes

- **`NameError: name 'water_cup' is not defined`.** You used a name that was never created, usually a typo or a capital letter in the wrong place. Compare the spelling with the line that creates it.
- **`SyntaxError: invalid decimal literal` on `2nd_cup = "hot"`.** A name cannot start with a digit. Write `second_cup` instead.
- **`SyntaxError: invalid syntax` on `milk cups = 1`.** Names cannot contain spaces or hyphens. Use `milk_cups`.
- **Writing `5 = servings`.** The name goes on the left and the value on the right. Python reports `SyntaxError: cannot assign to literal here`.
- **Quotes around a name.** `print("servings")` shows the word `servings`, not the value. Remove the quotes to use the variable.
- **A name that hides its meaning.** `x = 4` runs perfectly, but you will not remember next week that it meant servings. Pick the descriptive name.

## Try it

Write `plant_plan.py` that stores `plant_name = "basil"` and `days_between_watering = 2`, prints both on one line, then reassigns `days_between_watering` to double its value and prints it again.

Expected result:

```text
basil 2
4
```

## Recap

- A variable is a name attached to a value; `name = value` creates it.
- Python works top to bottom, and assigning to an existing name replaces its value.
- The right-hand side is calculated first, so `cups = cups * 2` is valid.
- Names use letters, digits and underscores, never start with a digit, and are case sensitive.
- Descriptive snake_case names make a script easy to read later.
