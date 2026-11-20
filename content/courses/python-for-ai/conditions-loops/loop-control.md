## Why this matters

Sometimes a loop should not run to the end. You are searching a list for one name and you found it, so there is no point reading the rest. Or one bad value in a list of orders should be skipped without stopping everything. Python gives you two small keywords for this, `break` and `continue`, and a lesser-known `else` that tells you whether a loop was cut short.

## The idea

Both keywords work inside a `for` loop or a `while` loop, and usually sit under an `if`.

- **`break`** ends the loop immediately. The script carries on with the first line after the loop.
- **`continue`** abandons the current pass and jumps to the next one.

```python
# break_continue.py - stop early and skip one item
orders = ["masala chai", "", "green tea", "STOP", "coffee"]

for order in orders:
    if order == "STOP":
        print("Stop word found, leaving the loop")
        break
    if order == "":
        print("Empty order, skipping")
        continue
    print("Making", order)
print("Shift over")
```

```text
Making masala chai
Empty order, skipping
Making green tea
Stop word found, leaving the loop
Shift over
```

Notice that `"coffee"` was never made: `break` left the loop before it. The empty order printed its message and then `continue` skipped the `print("Making", ...)` line for that pass only.

<figure class="diagram">
<svg viewBox="0 0 760 200" role="img" aria-labelledby="lc-t lc-d">
<title id="lc-t">break and continue compared</title><desc id="lc-d">Two rows of five boxes represent passes of a loop. With continue, pass three is skipped but passes four and five still run. With break at pass three, passes four and five never run.</desc>
<g class="d-txt">
<text x="90" y="45">continue</text>
<rect class="d-box" x="170" y="20" width="80" height="40" rx="6"/><text x="210" y="45">1</text>
<rect class="d-box" x="270" y="20" width="80" height="40" rx="6"/><text x="310" y="45">2</text>
<rect class="d-box warn" x="370" y="20" width="80" height="40" rx="6"/><text x="410" y="45">3 skip</text>
<rect class="d-box" x="470" y="20" width="80" height="40" rx="6"/><text x="510" y="45">4</text>
<rect class="d-box" x="570" y="20" width="80" height="40" rx="6"/><text x="610" y="45">5</text>
<text x="90" y="125">break</text>
<rect class="d-box" x="170" y="100" width="80" height="40" rx="6"/><text x="210" y="125">1</text>
<rect class="d-box" x="270" y="100" width="80" height="40" rx="6"/><text x="310" y="125">2</text>
<rect class="d-box warn" x="370" y="100" width="80" height="40" rx="6"/><text x="410" y="125">3 stop</text>
</g>
<text class="d-sub" x="560" y="125">passes 4 and 5 never happen</text>
<text class="d-sub" x="380" y="180">continue skips one pass; break ends the whole loop</text>
</svg>
</figure>

### The else on a loop

A loop can have an `else` block. It runs only when the loop finished **normally**, that is, without meeting a `break`. It is useful for "search, and say so if nothing was found".

```python
# find_item.py - search with a loop else
menu = ["masala chai", "green tea", "lemon tea"]
wanted = "coffee"

for item in menu:
    if item == wanted:
        print("Found", wanted)
        break
else:
    print(wanted, "is not on the menu")
```

```text
coffee is not on the menu
```

The `else` lines up with the `for`, not with the `if`. Read it as "if the loop ended without a `break`". Change `wanted` to `"green tea"` and the loop breaks, so the `else` is skipped and the script prints `Found green tea`. Many people find this feature confusing at first, and it is fine to use a flag variable instead.

## Example

A retry loop with `while` and `break`. The values are in a list, to stand in for passwords typed by a person:

```python
# retries.py - allow three attempts
secret = "chai123"
attempts = ["tea", "chai", "chai123", "never used"]
tries = 0

while tries < 3:
    guess = attempts[tries]
    tries += 1
    if guess == secret:
        print(f"Correct after {tries} tries")
        break
    print(f"Wrong guess {tries}")
else:
    print("No tries left")
```

```text
Wrong guess 1
Wrong guess 2
Correct after 3 tries
```

What to notice:

1. The loop's condition limits the attempts to three, and `break` ends it earlier on success.
2. The `else` did not run, because the loop was left with `break`. If all three guesses were wrong, the loop would finish normally and `No tries left` would print.
3. `attempts[tries]` picks the item at that position; module 4 explains list positions. Positions start at 0, like the string indexes in module 2.

## Common mistakes

- **Putting `continue` before the update in a `while` loop.** If `tries += 1` comes after `continue`, it is skipped, and the loop never ends. Update the counter first, or use a `for` loop.
- **Expecting `break` to leave two loops.** It leaves only the innermost loop. The nested loops lesson shows what to do.
- **Placing `else` under the `if`.** A loop else lines up with the `for` or `while`. Indent it one level further and it becomes an ordinary `else` of the `if`.
- **Thinking loop-else means "when the loop does not run".** It runs whenever there was no `break`, including after a normal finish.
- **`SyntaxError: 'break' outside loop`.** `break` and `continue` only make sense inside a loop. Check your indentation.
- **Overusing `continue`.** Three `continue` lines in one loop are hard to follow. Try a single `if` that wraps the work.

## Try it

Write `first_big_order.py`. Given `bills = [120, 80, 310, 45, 500]`, loop until you find the first bill of 300 or more, print `First big bill: ...` and stop. If none is big enough, print `No big bills`. Use `break` and a loop `else`.

Expected result: `First big bill: 310`. With `bills = [120, 80]` it prints `No big bills`.

## Recap

- `break` ends a loop immediately, and `continue` skips to the next pass.
- Both usually sit under an `if` inside the loop.
- A loop `else` runs only when the loop ended without a `break`.
- Update counters in a `while` loop before any `continue`.
- `break` and `continue` affect only the loop they are written in.
