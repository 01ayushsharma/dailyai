## Why this matters

Real decisions rarely hang on one question. A tea stall accepts an online order only if the shop is open, the item is in stock and the address is inside the delivery area. Written naively, that becomes `if` inside `if` inside `if`, and every extra rule pushes the code further to the right. This lesson shows two ways to combine tests and one habit that keeps the code flat and readable.

## The idea

You met `and`, `or` and `not` in module 2. Inside an `if` they let you ask several questions at once.

- `a and b` is true only when both are true.
- `a or b` is true when at least one is true.
- `not a` flips the answer.

Python works out `not` first, then `and`, then `or`. When you mix them, add brackets so a reader does not have to remember that rule.

The second tool is **nesting**: putting an `if` inside the block of another `if`. The inner question is only asked when the outer one passed.

```python
# nested_order.py - nesting works, but it grows to the right
shop_open = True
in_stock = True
in_area = False

if shop_open:
    if in_stock:
        if in_area:
            print("Order accepted")
        else:
            print("Sorry, we do not deliver there")
    else:
        print("Sorry, out of stock")
else:
    print("Sorry, we are closed")
```

```text
Sorry, we do not deliver there
```

It works, but you have to read to the bottom to find which message belongs to which test. Three levels is about the most a reader can follow comfortably.

### Flattening with the problem cases first

A **guard clause** is a check for a problem, placed at the top, that deals with the problem straight away. Once the problems are out of the way, the main path needs no extra indentation. In a chain of `if` and `elif`, the guards are simply the first tests:

```python
# flat_order.py - the same rules, one level deep
shop_open = True
in_stock = True
in_area = False

if not shop_open:
    print("Sorry, we are closed")
elif not in_stock:
    print("Sorry, out of stock")
elif not in_area:
    print("Sorry, we do not deliver there")
else:
    print("Order accepted")
```

```text
Sorry, we do not deliver there
```

The output is the same, but the rules now read like a list, and the success case sits alone at the end.

### Leaving early

In a whole script you can stop straight after a failed check. `sys.exit("message")` ends the script and shows the message. It lives in the `sys` module, which you load with `import sys` (module 5 explains modules). Inside a function the same job is done with `return`, which module 5 also covers.

## Example

```python
# early_exit.py - stop at the first problem
import sys

cups = 0
price_per_cup = 15

if cups <= 0:
    sys.exit("Order cancelled: cups must be at least 1")

total = cups * price_per_cup
print("Total:", total)
```

This script stops on purpose, because `cups` is 0. It shows:

```text
Order cancelled: cups must be at least 1
```

The line `print("Total:", total)` never runs. Change `cups` to 3 and the script prints `Total: 45`.

What to notice:

1. The guard sits at the top and handles the bad value, so the main work is not indented.
2. The message says what is wrong and what is expected, which helps whoever reads it.
3. Combined tests keep related rules together. This next rule gives a discount only when both parts hold:

```python
# discount_rule.py - combine tests with and, or and brackets
is_member = True
bill = 180
is_festival = False

if is_member and (bill >= 150 or is_festival):
    print("10 percent discount")
else:
    print("No discount")
```

```text
10 percent discount
```

The brackets say: a member gets the discount when the bill is big or it is a festival day.

## Common mistakes

- **Writing `if a == 1 or 2:`.** Python reads it as `(a == 1) or 2`, and `2` always counts as true. Write `a == 1 or a == 2`, or use `in` (next lesson).
- **Mixing `and` and `or` without brackets.** `a or b and c` means `a or (b and c)`. Add brackets to say what you mean.
- **Nesting four levels deep.** If the code keeps moving right, turn the problem cases into a flat chain of `elif` tests with the problem cases first.
- **Using `and` when you need `or`.** "Not open or not in stock" is a reason to refuse, but `not open and not in stock` refuses only when both are true. Say the rule aloud in words, then translate it.
- **Putting the success case first in a long chain.** The guards then hide below it. Handle the problems first and let `else` be the success.
- **Calling `sys.exit` without `import sys`.** You get `NameError: name 'sys' is not defined`. Add the import line at the top.

## Try it

A library lets a member borrow a book only if the membership is active, the member has fewer than 3 books out, and there is no unpaid fine. Store `active = True`, `books_out = 3` and `fine = 0`. Using a flat `if`/`elif`/`else` chain with the problem cases first, print one message: `Membership expired`, `Too many books`, `Please pay your fine`, or `You can borrow this book`.

Expected result: with the values above, it prints `Too many books`. With `books_out = 1` it prints `You can borrow this book`.

## Recap

- `and`, `or` and `not` combine conditions, and brackets make mixed rules clear.
- Nesting puts an `if` inside another, and more than about three levels becomes hard to read.
- A guard clause handles a problem case first, so the main path needs no extra indentation.
- A flat `if`/`elif`/`else` chain with the problem cases first usually replaces deep nesting.
- `sys.exit("message")` stops a whole script early after a failed check.
