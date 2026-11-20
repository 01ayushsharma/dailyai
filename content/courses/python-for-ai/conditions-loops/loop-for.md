## Why this matters

You have a week of tea orders and want the total. You could write `total = mon + tue + wed + thu + fri + sat + sun`, but that breaks when the list grows to a month, and it is tedious to read. Computers are good at repeating work, and a `for` loop is how you ask Python to do the same thing once for each item. You will use it to add up costs, print every line of a file and score every review in a pile.

## The idea

A **loop** repeats a block of code. Each repeat is called an **iteration**. A `for` loop takes something that holds several items and runs its block once per item.

```python
# for_basics.py - one pass per item
for cup_size in ["small", "medium", "large"]:
    print("Pouring a", cup_size, "cup")
```

```text
Pouring a small cup
Pouring a medium cup
Pouring a large cup
```

The square brackets make a **list**: a row of values in order. Module 4 teaches lists properly; for now it is a handy way to hold several items.

Read the `for` line as "for each `cup_size` in this list, do the indented block". The name `cup_size` is the **loop variable**. Python sets it to the next item before every pass. As with `if`, the line ends with a colon and the block is indented four spaces. The first line back at the left edge is outside the loop.

| Pass | `cup_size` | Output |
|---|---|---|
| 1 | `"small"` | Pouring a small cup |
| 2 | `"medium"` | Pouring a medium cup |
| 3 | `"large"` | Pouring a large cup |

After the third pass there are no items left, so the loop ends and the script carries on below it.

### Looping over text

A string is a row of characters, so a `for` loop can walk through it one character at a time.

```python
for letter in "chai":
    print(letter)
```

```text
c
h
a
i
```

### Looping a number of times with range

`range()` produces a row of whole numbers. It has three forms, and like slicing it stops **before** the stop value.

- `range(5)` gives 0, 1, 2, 3, 4.
- `range(1, 6)` gives 1, 2, 3, 4, 5.
- `range(0, 10, 3)` gives 0, 3, 6, 9, where the third number is the **step**.

<figure class="diagram">
<svg viewBox="0 0 760 140" role="img" aria-labelledby="lf-t lf-d">
<title id="lf-t">What range(1, 10, 3) produces</title><desc id="lf-d">A number line from 1 to 10. The values 1, 4 and 7 are highlighted because range starts at 1 and steps by 3. 10 is not included because range stops before the stop value.</desc>
<line class="d-line" x1="40" y1="70" x2="720" y2="70"/>
<g class="d-txt">
<circle class="d-box" cx="70" cy="70" r="20"/><text x="70" y="76">1</text>
<circle class="d-box" cx="140" cy="70" r="14"/><text x="140" y="76">2</text>
<circle class="d-box" cx="210" cy="70" r="14"/><text x="210" y="76">3</text>
<circle class="d-box" cx="280" cy="70" r="20"/><text x="280" y="76">4</text>
<circle class="d-box" cx="350" cy="70" r="14"/><text x="350" y="76">5</text>
<circle class="d-box" cx="420" cy="70" r="14"/><text x="420" y="76">6</text>
<circle class="d-box" cx="490" cy="70" r="20"/><text x="490" y="76">7</text>
<circle class="d-box" cx="560" cy="70" r="14"/><text x="560" y="76">8</text>
<circle class="d-box" cx="630" cy="70" r="14"/><text x="630" y="76">9</text>
<circle class="d-box warn" cx="700" cy="70" r="14"/><text x="700" y="76">10</text>
</g>
<text class="d-sub" x="380" y="30">range(1, 10, 3) gives 1, 4, 7 and stops before 10</text>
<text class="d-sub" x="380" y="125">large circles are produced; 10 is the stop value and is left out</text>
</svg>
</figure>

## Example

A pattern you will use constantly is the **accumulator**: start a variable at zero and add to it on each pass.

```python
# week_total.py - add up a week of tea orders
cups_per_day = [3, 5, 2, 4, 6, 8, 7]

total_cups = 0
for cups in cups_per_day:
    total_cups += cups

print("Cups this week:", total_cups)

for day_number in range(1, 8, 3):
    print("Checking day", day_number)
```

```text
Cups this week: 35
Checking day 1
Checking day 4
Checking day 7
```

What to notice:

1. `total_cups` goes 0, 3, 8, 10, 14, 20, 28, 35. The update line `total_cups += cups` is the one that does the work.
2. The `print` showing the total is **not** indented, so it runs once, after the loop is finished.
3. `range(1, 8, 3)` made day numbers 1, 4 and 7, stopping before 8.

Use `range` when you need the counting itself, and loop directly over the items when you need the items. `for cups in cups_per_day` is clearer than counting positions by hand.

## Common mistakes

- **`SyntaxError: expected ':'`.** The colon at the end of the `for` line is missing.
- **`IndentationError: expected an indented block after 'for' statement`.** The line under the loop is not indented.
- **Putting the total in the loop.** Printing inside the loop prints a running total on every pass. Put the final `print` at the left edge, after the loop.
- **Resetting the accumulator inside the loop.** `total_cups = 0` inside the block makes the total restart on every pass. Set it before the `for`.
- **Expecting `range(5)` to include 5.** It gives 0 to 4. Use `range(1, 6)` for 1 to 5.
- **`TypeError: 'float' object cannot be interpreted as an integer`.** `range()` takes whole numbers only. Convert with `int()` first.

## Try it

Write `chai_costs.py`. Store `prices = [15, 20, 10, 25]` and loop over it to compute the total price in `total_price`. Then print `Total: ` followed by the number. Finally, use `range(2, 11, 2)` in a loop to print the even numbers from 2 to 10.

Expected result: `Total: 70`, then the numbers 2, 4, 6, 8 and 10 each on its own line.

## Recap

- A `for` loop runs its indented block once for each item, and the loop variable holds the current item.
- You can loop over a list, over the characters of a string, or over `range()`.
- `range(start, stop, step)` stops before `stop`, and `range(5)` is 0 to 4.
- An accumulator starts before the loop, is updated inside it, and is printed after it.
- Code at the left edge below the loop runs once, after the last pass.
