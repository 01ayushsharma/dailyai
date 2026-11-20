## Goal

Use tracebacks to find and fix three bugs in a short script, one at a time, until it prints a complete watering plan. Then extend the script with a sixth plant. This is the everyday debugging loop: run, read the error from the bottom, fix one thing, run again.

## Scenario

Your flatmate looks after the houseplants and wrote a small script to print a weekly watering plan to stick on the fridge. They typed it in a hurry, and now it will not run. They have asked you to get it working without rewriting it, and to add the aloe vera they just bought, which needs water every 10 days.

The script uses only what this module covered: `print()`, comments, and a few lines like `fern_days = 2`, which store a number under a name so later lines can use it (module 2 explains these properly).

## Starter code

Create a file called `plant_care.py` in your `python-for-ai` folder and paste this in exactly as shown, bugs included:

```python
# This code fails on purpose: it has three bugs for you to fix.
# plant_care.py - prints this week's watering plan for five houseplants
# Each "name = value" line stores a number under a name for use below.

fern_days = 2
cactus_days = 14
basil_days = 1
pothos_days = 7
peace_lily_days = 4

print("=== Weekly watering plan ===")
print()
print("Fern: water every", fern_days, "days")
print("  Keep the soil damp and mist the leaves on hot days.")
print("Cactus: water every", cactus_days, "days)
print("  Let the soil dry out completely first.")
print("Basil: water every", basil_days, "day")
print("  Water in the morning so the leaves dry by evening.")
print("Pothos: water every", pothos_day, "days")
print("  Water when the top of the soil feels dry.")
print("Peace lily: water every " + peace_lily_days + " days")
print("  Drooping leaves mean it is thirsty.")
print()
print("Plants in the plan:", 5)
print("Happy growing!")
```

## Steps

Do not read ahead and fix everything by eye. The point is to practise letting the traceback lead you.

1. **Run the script.** Python reports a `SyntaxError` and prints nothing else. Read it from the bottom: what is the message, which line is named, and where does the `^` point? Fix that line only, save and run again.
2. **Run it again.** This time several lines of the plan print before it stops with a `NameError`. Read the last line carefully, including any suggestion Python makes. Go to the named line, fix it, save and run.
3. **Run it again.** More of the plan prints, then a `TypeError` stops it. The markers under the code show which `+` failed. Fix it the way the traceback lesson showed, using commas so `print()` can mix text and numbers. Save and run.
4. **Check the output** against the expected output below, character by character. Pay attention to spaces: `every 4 days` should have exactly one space on each side of the number.
5. **Add the sixth plant.** Store `aloe_days = 10` with the other numbers. Add two lines after the peace lily: one in the same style as the others for `Aloe vera`, and one care tip, indented by two spaces, such as `  Let the soil dry out; it stores water in its leaves.` Update the plant count from 5 to 6.
6. **Run it a final time** and compare with the extended output.

## Expected output

After step 3, the fixed script prints:

```text
=== Weekly watering plan ===

Fern: water every 2 days
  Keep the soil damp and mist the leaves on hot days.
Cactus: water every 14 days
  Let the soil dry out completely first.
Basil: water every 1 day
  Water in the morning so the leaves dry by evening.
Pothos: water every 7 days
  Water when the top of the soil feels dry.
Peace lily: water every 4 days
  Drooping leaves mean it is thirsty.

Plants in the plan: 5
Happy growing!
```

After step 6, the end of the output becomes:

```text
Peace lily: water every 4 days
  Drooping leaves mean it is thirsty.
Aloe vera: water every 10 days
  Let the soil dry out; it stores water in its leaves.

Plants in the plan: 6
Happy growing!
```

## Self-check

- [ ] You fixed exactly three things to get the first expected output: a missing closing quote, a misspelt name and a text-plus-number join.
- [ ] Each fix came from a traceback: you can say which error type pointed you to each line.
- [ ] You noticed that the `SyntaxError` run printed nothing, while the other two runs printed part of the plan before stopping. You can explain why.
- [ ] Your output matches the expected output exactly, including blank lines and single spaces around numbers.
- [ ] The aloe vera is stored as a named number (`aloe_days = 10`), not typed straight into the `print` line, matching the style of the other plants.
- [ ] The plant count says 6.

If you get stuck, reread the three questions from the traceback lesson: What is the error? Where is it in my file? Why did Python see something different from what I meant?

## Stretch goal

Break the working script on purpose in a new way, and predict the traceback before you run it. Try each of these one at a time, write your prediction down (error type and line number), then run and compare:

- Remove the closing bracket `)` from the `Happy growing!` line.
- Change `print` to `Print` on the fern line.
- Write `cactus_days = 1four` instead of `14`.

Undo each change before trying the next. Expected result: a `SyntaxError: '(' was never closed` that names the `Happy growing!` line and prints nothing; a `NameError` about `Print` that comes after the header and blank line have printed; and a `SyntaxError` naming the `cactus_days` line. If one of your predictions was wrong, read its traceback from the bottom up and work out what Python saw.
