## Why this matters

A `for` loop is right when you know what you are looping over. Often you do not. You keep adding water until the pot is full. You keep asking for a password until it is correct. You keep saving money until you reach a target. You cannot say in advance how many repeats that needs. For these jobs Python has the `while` loop, which repeats for as long as a condition stays true.

## The idea

You do not stir soup exactly 20 times. You stir **while** it is still lumpy. A **`while` loop** checks its condition before every pass and runs the block again as long as the condition is `True`. When the condition becomes `False`, the loop ends and the script carries on below it.

```python
# while_basics.py - count up to three
count = 1
while count <= 3:
    print("Pass", count)
    count += 1
print("Finished")
```

```text
Pass 1
Pass 2
Pass 3
Finished
```

Here is what Python does:

| Check | `count` | `count <= 3` | Action |
|---|---|---|---|
| 1 | 1 | True | print, then `count` becomes 2 |
| 2 | 2 | True | print, then `count` becomes 3 |
| 3 | 3 | True | print, then `count` becomes 4 |
| 4 | 4 | False | loop ends |

A working `while` loop has three parts:

1. **Set up** a variable before the loop (`count = 1`).
2. **Test** it in the condition (`count <= 3`).
3. **Change** it inside the block (`count += 1`), so the condition can eventually become false.

<figure class="diagram">
<svg viewBox="0 0 760 190" role="img" aria-labelledby="lw-t lw-d">
<title id="lw-t">The cycle of a while loop</title><desc id="lw-d">Set up a variable, then test the condition. If true, run the block, which changes the variable, then test again. If false, leave the loop.</desc>
<defs><marker id="ah-lw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="70" width="150" height="46" rx="8"/><text class="d-txt" x="95" y="98">set up</text>
<rect class="d-box" x="240" y="70" width="150" height="46" rx="8"/><text class="d-txt" x="315" y="98">test condition</text>
<rect class="d-box" x="460" y="20" width="170" height="46" rx="8"/><text class="d-txt" x="545" y="48">run block, change</text>
<rect class="d-box warn" x="460" y="124" width="170" height="46" rx="8"/><text class="d-txt" x="545" y="152">leave the loop</text>
<path class="d-line" d="M170 93H240" marker-end="url(#ah-lw)"/>
<path class="d-line" d="M390 85L460 50" marker-end="url(#ah-lw)"/><text class="d-sub" x="440" y="82">True</text>
<path class="d-line" d="M390 102L460 140" marker-end="url(#ah-lw)"/><text class="d-sub" x="440" y="130">False</text>
<path class="d-line" d="M630 43C700 43 700 8 315 8C315 30 315 40 315 70" marker-end="url(#ah-lw)"/>
</svg>
</figure>

### Infinite loops

If nothing inside the block ever makes the condition false, the loop never ends. This is an **infinite loop**. If it happens, press `Ctrl+C` in the terminal. Python stops with `KeyboardInterrupt`, and you can fix the script.

### Keep going until something happens

You can write the condition around a goal instead of a counter. The loop below keeps adding a week's savings until the target is met.

## Example

```python
# save_up.py - how many weeks to afford a 500 rupee kettle?
target = 500
saved = 0
weekly_saving = 120
weeks = 0

while saved < target:
    saved += weekly_saving
    weeks += 1
    print(f"Week {weeks}: saved {saved}")

print(f"Done in {weeks} weeks")
```

```text
Week 1: saved 120
Week 2: saved 240
Week 3: saved 360
Week 4: saved 480
Week 5: saved 600
Done in 5 weeks
```

What to notice:

1. The loop does not know it needs five passes. It repeats until `saved < target` stops being true.
2. `saved` and `weeks` both change inside the block, and the condition looks at `saved`, so the loop must end.
3. `saved` finished at 600, above the target. A `while` loop checks only **before** each pass, so the last pass overshoots. Check the idea with a different `weekly_saving` such as 100.

### A loop that might not run at all

The condition is tested before the first pass. If it is false from the start, the block never runs. With `saved = 700`, the script above would print only `Done in 0 weeks`.

## Common mistakes

- **Forgetting the change.** Without `weeks += 1` or `saved += weekly_saving`, the condition never changes and the loop runs forever. Press `Ctrl+C`, then add the update line.
- **Changing it the wrong way.** `count -= 1` in a loop that waits for `count` to grow never ends. Say aloud which direction the value must move.
- **Using `=` in the condition.** `while count = 3:` gives a `SyntaxError`. Use `==`, or better a comparison such as `<=`.
- **Off-by-one endings.** `while count < 3` runs for 1 and 2 only, while `<=` includes 3. Test the smallest and largest cases by hand.
- **Comparing floats for equality.** `while total != 1.0` after adding 0.1 repeatedly can run forever, because of the rounding you saw in module 2. Use `<` or `>=` instead.
- **Using `while` when `for` is simpler.** If you already have the items or a known count, a `for` loop is shorter and cannot run forever.

## Try it

A plant is 10 cm tall and grows 3 cm each week. Write `plant_growth.py` with a `while` loop that adds a week until the height reaches at least 30 cm. Count the weeks and print `It took ... weeks to reach ... cm`.

Expected result: `It took 7 weeks to reach 31 cm`.

## Recap

- A `while` loop repeats its block for as long as its condition is true, and checks the condition before every pass.
- Set up a variable before the loop, test it in the condition and change it inside the block.
- If nothing changes the condition, the loop is infinite, and `Ctrl+C` stops it.
- A condition that is false at the start means the block never runs.
- Use `while` when the number of repeats is not known in advance, and `for` when it is.
