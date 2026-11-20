## Why this matters

Your loop runs without an error and prints the wrong answer. A total comes out too small, a loop stops one pass early, or it never stops at all. No error message points at the problem, because Python is doing exactly what you wrote. To find these bugs you need to see what the variables hold on every pass. There are two simple ways: trace the loop by hand with a table, and make the program show you with `print`.

## The idea

### A trace table

A **trace table** is a small table you draw on paper. It has one column for each variable and one row for each pass. You act like Python: read the code, update the values and write them down. This slows you down enough to notice what the code really does.

Here is a script that is supposed to add the numbers 1 to 4:

```python
# add_to_four.py - this has a bug, which the trace will find
total = 0
for number in range(1, 4):
    total += number
print("Total:", total)
```

```text
Total: 6
```

The answer should be 10. Trace it:

| Pass | `number` | `total` before | `total` after |
|---|---|---|---|
| 1 | 1 | 0 | 1 |
| 2 | 2 | 1 | 3 |
| 3 | 3 | 3 | 6 |
| end | | | 6 |

The table shows only three passes, and 4 never appears. That is the clue: `range(1, 4)` stops before 4. This kind of bug is an **off-by-one error**, where a loop runs one time too many or too few. The fix is `range(1, 5)`.

### Strategic print statements

A **print statement for debugging** shows a variable at a chosen moment. Put one inside the loop to print the pass and the key variables, then remove it when you have found the problem.

```python
# add_to_four_debug.py - the same loop with a debug print
total = 0
for number in range(1, 5):
    total += number
    print("DEBUG number =", number, "total =", total)
print("Total:", total)
```

```text
DEBUG number = 1 total = 1
DEBUG number = 2 total = 3
DEBUG number = 3 total = 6
DEBUG number = 4 total = 10
Total: 10
```

The printed lines match the rows of your trace table, so you can compare what you predicted with what really happened. The first line where they differ is where the bug lives.

<figure class="diagram">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="lt-t lt-d">
<title id="lt-t">The loop debugging habit</title><desc id="lt-d">Four steps in a row: predict the output by hand, run the script, compare the two, then add a debug print at the first place they differ.</desc>
<defs><marker id="ah-lt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="60" width="150" height="50" rx="8"/><text class="d-txt" x="95" y="90">1. predict</text>
<rect class="d-box" x="210" y="60" width="150" height="50" rx="8"/><text class="d-txt" x="285" y="90">2. run</text>
<rect class="d-box" x="400" y="60" width="150" height="50" rx="8"/><text class="d-txt" x="475" y="90">3. compare</text>
<rect class="d-box warn" x="590" y="60" width="150" height="50" rx="8"/><text class="d-txt" x="665" y="90">4. print there</text>
<path class="d-line" d="M170 85H210" marker-end="url(#ah-lt)"/>
<path class="d-line" d="M360 85H400" marker-end="url(#ah-lt)"/>
<path class="d-line" d="M550 85H590" marker-end="url(#ah-lt)"/>
</svg>
</figure>

## Example

Trace a `while` loop that should stop when a pot of water is warm enough, and find its bug with prints.

```python
# warm_water.py - heat water 8 degrees per minute until 40 or more
temperature = 20
minutes = 0

while temperature < 40:
    temperature += 8
    minutes += 1
    print(f"DEBUG minutes={minutes} temperature={temperature}")

print(f"Reached {temperature} degrees after {minutes} minutes")
```

```text
DEBUG minutes=1 temperature=28
DEBUG minutes=2 temperature=36
DEBUG minutes=3 temperature=44
Reached 44 degrees after 3 minutes
```

The script is correct, and the trace shows why the result is 44 and not 40: the temperature jumps in steps of 8, so it goes from 36 to 44 and the check only happens before the next pass. The trace answers "is this a bug or is this how the loop works?" without guessing.

What to notice:

1. Predict first. Before running, write the rows for `minutes` and `temperature`, then compare.
2. Print the variables that appear in the condition, because those decide when the loop stops.
3. Print once per pass, and label each value, so the output is easy to read.

When a loop does not stop, put the `print` inside it, run it, and press `Ctrl+C` after a few lines. The printed values show which variable is not changing.

## Common mistakes

- **Reading the code instead of running it by hand.** Your eyes fill in what you meant. Write the rows of the table.
- **Printing outside the loop.** A `print` after the loop shows only the final value. Put it inside to see each pass.
- **Unlabelled prints.** `print(total)` among many lines is hard to read. Use `print("total =", total)`.
- **Changing the code before understanding the bug.** Random edits can hide the problem. Find the first row where the trace and the output differ.
- **Leaving debug lines in.** Prefix them with `DEBUG` so you can find and delete them.
- **Testing only the middle cases.** Off-by-one bugs live at the edges. Try an empty list, one item and the largest case.

## Try it

This script should print the numbers 1 to 5 and their total, 15, but it does not. Trace it by hand first, then run it, and fix it.

```python
# count_up.py - this has a bug
total = 0
count = 1
while count < 5:
    total += count
    count += 1
print("Total:", total)
```

Expected result: before the fix it prints `Total: 10`, because the loop stops when `count` becomes 5 and never adds it. Changing the condition to `count <= 5` prints `Total: 15`.

## Recap

- A loop bug often shows no error, only a wrong result, so you need to see the values on each pass.
- A trace table has one row per pass and one column per variable, and you fill it in by hand.
- Debug `print` statements inside the loop show the same values while the program runs.
- Compare your prediction with the output and look at the first place they differ.
- Off-by-one errors live at the edges, so test the first and last passes.
