## Why this matters

Some jobs have two dimensions. A weekly plan has days and, for each day, time slots. A multiplication table has rows and, in each row, columns. A seating chart has rows of seats. When one repeated task contains another repeated task, you put a loop inside a loop. This lesson assumes you are comfortable with `for` loops over ranges and lists from this module, and builds a table of text.

## The idea

A **nested loop** is a loop inside the block of another loop. The inner loop starts again, from its beginning, on every pass of the outer loop.

```python
# nested_basics.py - outer and inner passes
for row in range(1, 4):
    for column in range(1, 3):
        print(f"row {row}, column {column}")
```

```text
row 1, column 1
row 1, column 2
row 2, column 1
row 2, column 2
row 3, column 1
row 3, column 2
```

The outer loop runs 3 times. Each time, the inner loop runs 2 times from the start. The total number of times the inner block runs is 3 x 2 = 6. This is why nested loops grow quickly: two loops of 1,000 passes each mean a million passes.

<figure class="diagram">
<svg viewBox="0 0 760 220" role="img" aria-labelledby="ln-t ln-d">
<title id="ln-t">Nested loop passes</title><desc id="ln-d">A grid with three rows and two columns. The outer loop picks a row, and the inner loop moves across the columns of that row before the outer loop moves down.</desc>
<defs><marker id="ah-ln" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<g class="d-txt">
<text x="150" y="25">column 1</text><text x="290" y="25">column 2</text>
<text x="60" y="68">row 1</text><text x="60" y="118">row 2</text><text x="60" y="168">row 3</text>
<rect class="d-box" x="110" y="45" width="80" height="36" rx="6"/><text x="150" y="68">1</text>
<rect class="d-box" x="250" y="45" width="80" height="36" rx="6"/><text x="290" y="68">2</text>
<rect class="d-box" x="110" y="95" width="80" height="36" rx="6"/><text x="150" y="118">3</text>
<rect class="d-box" x="250" y="95" width="80" height="36" rx="6"/><text x="290" y="118">4</text>
<rect class="d-box" x="110" y="145" width="80" height="36" rx="6"/><text x="150" y="168">5</text>
<rect class="d-box" x="250" y="145" width="80" height="36" rx="6"/><text x="290" y="168">6</text>
</g>
<path class="d-line" d="M190 63H250" marker-end="url(#ah-ln)"/>
<path class="d-line" d="M190 113H250" marker-end="url(#ah-ln)"/>
<path class="d-line" d="M190 163H250" marker-end="url(#ah-ln)"/>
<text class="d-sub" x="560" y="80">numbers show the order of passes</text>
<text class="d-sub" x="560" y="110">inner loop: across a row</text>
<text class="d-sub" x="560" y="140">outer loop: down the rows</text>
</svg>
</figure>

### Building one line of a table

To print a row on one line, tell `print` not to end with a new line, using `end=""`. Then print an empty line when the row is done.

## Example

A multiplication table for 1 to 4:

```python
# times_table.py - a small multiplication table
size = 4

for row in range(1, size + 1):
    for column in range(1, size + 1):
        print(f"{row * column:>4}", end="")
    print()
```

```text
   1   2   3   4
   2   4   6   8
   3   6   9  12
   4   8  12  16
```

What to notice:

1. The outer loop chooses the row, and the inner loop produces each column's product.
2. `end=""` keeps the numbers on the same line, and the bare `print()` after the inner loop starts a new line.
3. `:>4` right-aligns each number in a width of 4, so the columns line up.
4. The `print()` is indented to the outer loop's level, so it runs once per row, not once per number.

### A text grid

Strings can be repeated with `*` (module 2), so a triangle needs only one loop. With a nested loop you can also build grids, such as a seating plan:

```python
# seats.py - a small seating plan
rows = ["A", "B", "C"]

for row_letter in rows:
    line = ""
    for seat_number in range(1, 5):
        line += f"{row_letter}{seat_number} "
    print(line)
```

```text
A1 A2 A3 A4 
B1 B2 B3 B4 
C1 C2 C3 C4 
```

Here the inner loop builds a string in `line` and the outer loop prints it. Building the whole line first is often cleaner than printing piece by piece.

## Common mistakes

- **A new line after every number.** Without `end=""`, each `print` ends its line. Use `end=""` inside the inner loop and a plain `print()` after it.
- **Indenting the row-ending `print()` too far.** Inside the inner loop it prints a blank line after every number. Line it up with the inner `for`.
- **Reusing the same loop variable.** If both loops use `i`, the inner one overwrites the outer one. Use different, meaningful names such as `row` and `column`.
- **Expecting `break` to stop both loops.** It stops only the inner loop. The outer loop carries on to its next pass.
- **Forgetting that the cost multiplies.** Loops of 1,000 by 1,000 do a million passes. Test with small sizes first.
- **Resetting the line variable in the wrong place.** `line = ""` belongs in the outer loop, before the inner loop. Put it inside the inner loop and the row only keeps its last seat.

## Try it

Write `star_triangle.py` that prints a triangle of `*` with 4 rows, where row 1 has one star and row 4 has four. Use a nested loop, or, if you prefer, build each row in a string.

Expected result:

```text
*
**
***
****
```

## Recap

- A nested loop is a loop inside another loop, and the inner loop restarts on every outer pass.
- The inner block runs outer passes times inner passes.
- `print(..., end="")` stays on the same line, and a bare `print()` ends the row.
- Give the two loops different variable names, such as `row` and `column`.
- `break` and `continue` affect only the innermost loop.
