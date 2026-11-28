## The brief

Your team is comparing three chatbot models, and the scores currently live in a Python list. Your manager wants them saved as a CSV file that anyone can open in a spreadsheet. You must then read the file back, as another program would, and announce which model scored the highest accuracy.

## What your program must do

1. Define three results, each with a model name, an accuracy and a latency in milliseconds.
2. Write them to `model_results.csv` with a header row, using `csv.DictWriter` and `newline=""`.
3. Read the file back with `csv.DictReader`.
4. Convert the accuracy to a number and print every model with its score.
5. Print the name and accuracy of the best model.

## Hints

- `DictWriter` needs `fieldnames`; call `writeheader()` before `writerows`.
- Values from the file are strings, so use `float()` before comparing.
- Keep two variables, `best_name` and `best_score`, and update them when you find a higher score.
- Start `best_score` at `-1.0` so any real score beats it.

## Expected output

```text
tiny-bot: 0.81
mid-bot: 0.88
big-bot: 0.93
Best model: big-bot with accuracy 0.93
```

## Solution

```python
import csv

results = [
    {"model": "tiny-bot", "accuracy": 0.81, "latency_ms": 120},
    {"model": "mid-bot", "accuracy": 0.88, "latency_ms": 340},
    {"model": "big-bot", "accuracy": 0.93, "latency_ms": 900},
]

with open("model_results.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["model", "accuracy", "latency_ms"])
    writer.writeheader()
    writer.writerows(results)

best_name = ""
best_score = -1.0
with open("model_results.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        score = float(row["accuracy"])
        print(f"{row['model']}: {score}")
        if score > best_score:
            best_score = score
            best_name = row["model"]

print(f"Best model: {best_name} with accuracy {best_score}")
```

Walkthrough:

1. The list of dictionaries holds the data; each dictionary is one future CSV row.
2. `DictWriter` is told the column order. `writeheader()` writes `model,accuracy,latency_ms`, then `writerows` writes the three data lines. Leaving the `with` block closes the file, so everything is saved.
3. The file is opened again for reading. `DictReader` uses the header to build a dictionary per row.
4. `float(row["accuracy"])` turns the text into a number. Without it, the comparison would compare strings.
5. Each score is printed, and whenever it beats `best_score`, both tracking variables are updated.
6. After the loop, the winner is printed.

## Stretch goals

- Also print the average latency across all models.
- Show the fastest model among those with accuracy above 0.85.
- Ask the user for a new result with `input()` and append it to the file without writing the header again.
