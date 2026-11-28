## The brief

An evaluation script has scored an AI assistant on six test prompts. Each score is between 0 and 100. Your manager wants a short summary: how many prompts passed (50 or above), the total, the average and the best score. You will calculate the maximum by hand rather than using `max()`.

## What your program must do

1. Store the six scores in a list.
2. Use a single `for` loop to calculate the total, the count of passing scores and the highest score.
3. After the loop, calculate the average from the total and `len()`.
4. Skip any score below 0 using `continue` (treat it as a broken record).
5. Print a four-line report, with the average to one decimal place.

## Hints

- Create `total`, `passed` and `best` before the loop.
- Start `best` at 0 and replace it when a score is larger.
- Divide by `len(scores)` only after the loop has finished, and keep it outside the indented body.
- Use `:.1f` inside an f-string for one decimal place.

## Expected output

```text
Total: 359
Passed: 4
Best: 92
Average: 59.8
```

## Solution

```python
scores = [45, 78, 92, 60, 84, 0]

total = 0
passed = 0
best = 0

for score in scores:
    if score < 0:
        continue
    total += score
    if score >= 50:
        passed += 1
    if score > best:
        best = score

average = total / len(scores)

print(f"Total: {total}")
print(f"Passed: {passed}")
print(f"Best: {best}")
print(f"Average: {average:.1f}")
```

Walkthrough:

1. Three counters start at zero before the loop.
2. Each pass, `score` takes the next value. It is added to `total`.
3. Scores of 50 or more increase `passed`. Here that is 78, 92, 60 and 84, so 4.
4. `best` is replaced whenever a bigger score appears, ending at 92.
5. The total is 359 and there are 6 scores, so the average is 59.8.

## Stretch goals

- Also track the lowest score by hand.
- Use `enumerate` to print which prompt number got the best score.
- Ask the user for the pass mark with `input()`.
