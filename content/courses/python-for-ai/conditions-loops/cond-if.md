## Why this matters

So far every script you wrote ran the same lines in the same order. Real programs need to react. A tea stall wants free delivery only on big orders. A script that reads reviews wants to say "positive" or "negative" depending on the words it finds. To react, a program has to ask a question and choose what to do next. In Python that is the job of the `if` statement.

## The idea

A **condition** is an expression that gives `True` or `False`. You met these in module 2: `bill >= 250` is a condition. An **`if` statement** runs a block of code only when its condition is `True`.

```python
# free_delivery.py - decide whether delivery is free
bill = 300

if bill >= 250:
    print("Free delivery")
print("Thank you")
```

```text
Free delivery
Thank you
```

Three details matter here:

- The line with `if` ends with a colon `:`. The colon says "the block starts on the next line".
- The lines of the block are **indented**, which means they start with spaces. Four spaces is the standard. This indentation is not decoration: it is how Python knows which lines belong to the `if`.
- `print("Thank you")` is back at the left edge, so it is outside the block and always runs.

### else: the other path

`else` gives the code to run when the condition is `False`. It has no condition of its own.

### elif: more than two paths

`elif` (short for "else if") adds another question. Python checks the tests from top to bottom, runs the block of the **first** test that is `True`, and skips the rest. At most one block runs.

<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="cif-t cif-d">
<title id="cif-t">How if, elif and else choose one block</title><desc id="cif-d">Python tests bill >= 500 first. If true it runs the free delivery block. If false it tests bill >= 250. If true it runs the reduced fee block. If false it runs the else block with the full fee. Only one block runs.</desc>
<defs><marker id="ah-cif" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="20" width="200" height="44" rx="8"/><text class="d-txt" x="130" y="47">bill &gt;= 500 ?</text>
<rect class="d-box" x="30" y="100" width="200" height="44" rx="8"/><text class="d-txt" x="130" y="127">bill &gt;= 250 ?</text>
<rect class="d-box" x="30" y="180" width="200" height="44" rx="8"/><text class="d-txt" x="130" y="207">else (anything left)</text>
<rect class="d-box" x="420" y="20" width="300" height="44" rx="8"/><text class="d-txt" x="570" y="47">fee = 0</text>
<rect class="d-box" x="420" y="100" width="300" height="44" rx="8"/><text class="d-txt" x="570" y="127">fee = 20</text>
<rect class="d-box" x="420" y="180" width="300" height="44" rx="8"/><text class="d-txt" x="570" y="207">fee = 40</text>
<path class="d-line" d="M230 42H420" marker-end="url(#ah-cif)"/><text class="d-sub" x="325" y="35">True</text>
<path class="d-line" d="M230 122H420" marker-end="url(#ah-cif)"/><text class="d-sub" x="325" y="115">True</text>
<path class="d-line" d="M230 202H420" marker-end="url(#ah-cif)"/>
<path class="d-line" d="M130 64V100" marker-end="url(#ah-cif)"/><text class="d-sub" x="165" y="86">False</text>
<path class="d-line" d="M130 144V180" marker-end="url(#ah-cif)"/><text class="d-sub" x="165" y="166">False</text>
</svg>
</figure>

**Order matters.** If you tested `bill >= 250` first, a bill of 600 would match it and never reach the `bill >= 500` test. Put the most demanding test first.

## Example

```python
# delivery_fee.py - choose a delivery fee from the bill
bill = 320

if bill >= 500:
    fee = 0
elif bill >= 250:
    fee = 20
else:
    fee = 40

print(f"Bill: {bill} rupees")
print(f"Delivery fee: {fee} rupees")
print(f"You pay: {bill + fee} rupees")
```

Output:

```text
Bill: 320 rupees
Delivery fee: 20 rupees
You pay: 340 rupees
```

What to notice:

1. `320 >= 500` is `False`, so Python moved on. `320 >= 250` is `True`, so `fee` became 20 and the `else` was skipped.
2. Every path sets `fee`, so the later `print` lines always have a value to use.
3. The three `print` lines are not indented, so they run whatever the bill is.

Change `bill` to 600, then to 100, and predict the fee before you run it each time.

### Words as conditions

Conditions work on text too, using `==` and `!=`. Text comparison is exact, so `"Chai" == "chai"` is `False`. Clean the text first with the string methods from module 2.

```python
# order_check.py - react to the kind of tea ordered
tea = "  Masala CHAI ".strip().lower()

if tea == "masala chai":
    print("Boiling with spices")
elif tea == "green tea":
    print("Steeping gently")
else:
    print("Sorry, we do not sell", tea)
```

```text
Boiling with spices
```

## Common mistakes

- **`SyntaxError: expected ':'`.** You forgot the colon at the end of the `if`, `elif` or `else` line. Add it.
- **`IndentationError: expected an indented block after 'if' statement`.** The line under the `if` is not indented, or the block is empty. Indent every line of the block by four spaces.
- **`IndentationError: unindent does not match any outer indentation level`.** You mixed spaces and tabs, or used different counts in one block. Pick four spaces everywhere; VS Code can do this for you.
- **`SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?`.** You wrote `if bill = 250:`. A single `=` stores a value; use `==` to compare.
- **Tests in the wrong order.** With `bill >= 250` before `bill >= 500`, the larger bills are caught too early. Write the strictest test first and check it with a value from each group.
- **Using `if` for every branch.** Two separate `if` statements are two separate questions, so both blocks can run. Use `elif` when the choices exclude each other.

## Try it

A cinema charges 100 rupees for a child (under 12), 150 for an adult (12 to 59) and 120 for a senior (60 or more). Store `age = 34` and use `if`, `elif` and `else` to set `price`, then print `Ticket price: ...`. Try ages 8, 34 and 60.

Expected result: age 8 prints `Ticket price: 100`, age 34 prints `Ticket price: 150`, and age 60 prints `Ticket price: 120`.

## Recap

- A condition gives `True` or `False`, and `if` runs its indented block only when the condition is true.
- The colon and the four-space indentation are required, and indentation decides which lines belong to the block.
- `elif` and `else` extend an `if` so that exactly one block runs, chosen by the first test that is true.
- Put the strictest test first, because Python stops at the first match.
- Text comparison is exact, so clean the text before comparing it.
