## Goal

Build a savings simulator. A `while` loop finds how many weeks it takes to reach a goal, an `if` adds a bonus every fourth week, and a `for` loop prints a weekly progress table with a text progress bar.

## Scenario

Meena wants to buy a 2,000 rupee pressure cooker for her kitchen. She can put aside 150 rupees every week. Her aunt has promised a bonus of 100 rupees every fourth week as a reward for sticking to the plan. Meena asks you two questions: "How many weeks will it take?" and "Can I see my progress week by week?"

The numbers are made up for this exercise, and you will answer both questions with the loops and conditions from this module.

## Starter code

Create `savings.py` in your `python-for-ai` folder and paste this in. The comments mark where your code goes.

```python
# savings.py - weekly savings toward a goal
goal = 2000
weekly_saving = 150
bonus = 100

# part 1: while loop until the goal is reached
saved = 0
weeks = 0
# step 1: repeat while saved is below the goal
# step 2: add one week and the weekly saving
# step 3: add the bonus on every fourth week
# step 4: print the number of weeks and the total saved

# part 2: progress table
bar_width = 20
saved_so_far = 0
# step 5: print the table header and a line of dashes
# step 6: for each week from 1 to weeks, rebuild the savings and print one row
```

## Steps

1. Write a `while` loop that keeps going while `saved` is less than `goal`.
2. Inside it, add 1 to `weeks` and add `weekly_saving` to `saved`.
3. Still inside, add `bonus` to `saved` when `weeks` is a multiple of 4. The test `weeks % 4 == 0` asks that question (`%` is the remainder from module 2).
4. After the loop, print `Goal of ... rupees reached in ... weeks` and `Total saved: ... rupees`, then print a blank line.
5. Print the header `Week  Saved  Progress`, then a line of 36 dashes made with `"-" * 36`.
6. Write a `for` loop over `range(1, weeks + 1)`. On each pass, add `weekly_saving` to `saved_so_far`, and add the bonus on every fourth week, as in step 3.
7. Work out `filled = min(saved_so_far * bar_width // goal, bar_width)`. This is how many `#` characters to show, and `min` stops the bar from growing past its width.
8. Build `bar` as `"#" * filled + "." * (bar_width - filled)` and print the row with an f-string: the week right-aligned in 4 spaces, the savings right-aligned in 6, then two spaces and the bar in square brackets.

## Expected output

```text
Goal of 2000 rupees reached in 12 weeks
Total saved: 2100 rupees

Week  Saved  Progress
------------------------------------
   1    150  [#...................]
   2    300  [###.................]
   3    450  [####................]
   4    700  [#######.............]
   5    850  [########............]
   6   1000  [##########..........]
   7   1150  [###########.........]
   8   1400  [##############......]
   9   1550  [###############.....]
  10   1700  [#################...]
  11   1850  [##################..]
  12   2100  [####################]
```

## Self-check

- [ ] The first two lines say 12 weeks and 2100 rupees.
- [ ] Week 4 jumps from 450 to 700, and weeks 8 and 12 also include the bonus.
- [ ] The final bar is full, with 20 `#` characters and no dots.
- [ ] The table columns line up, including the two-digit week numbers.
- [ ] Changing `goal` to 1000 gives a different number of weeks without any other edit.
- [ ] You can explain why the total is 2100 and not exactly 2000.

## Stretch goal

After the table, find the halfway point: the first week in which the savings were at least half the goal. Rebuild the savings in a new loop (or reuse the table loop), and use `break` as soon as `saved_so_far >= goal // 2`, then print `Halfway point: week ...`.

Expected result with the numbers above: `Halfway point: week 6`.
