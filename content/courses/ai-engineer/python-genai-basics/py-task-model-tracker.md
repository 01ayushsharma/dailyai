## The brief

Your team is comparing three AI models and wants a quick report on which one to use. Each model has an accuracy score and a response time in milliseconds. A new test run has just finished, so one model's numbers need updating. You have not learned loops yet, so you will print the entries one at a time.

## What your program must do

1. Create a list `names` holding three model names, and a dictionary `models` that maps each name to another dictionary with `accuracy` and `latency_ms`.
2. Update the accuracy of one model after a new test run.
3. Print each model's accuracy and latency by using its position in the `names` list.
4. Compare the first two models: print which has higher accuracy, or say they are tied.
5. Print a warning if any model's latency is above 500 ms (check the third model).

## Hints

- Read nested values with two lookups, such as `models["alpha"]["accuracy"]`.
- `names[0]` gives a name you can use as the key for `models`.
- Store the two accuracies in variables first so your comparison is easy to read.
- Use `if` / `elif` / `else` for the three outcomes: higher, lower, tied.

## Expected output

```text
alpha: accuracy 0.91, latency 320 ms
beta: accuracy 0.88, latency 210 ms
gamma: accuracy 0.84, latency 640 ms
Best of the first two: alpha
Warning: gamma is slow
```

## Solution

```python
names = ["alpha", "beta", "gamma"]
models = {
    "alpha": {"accuracy": 0.89, "latency_ms": 320},
    "beta": {"accuracy": 0.88, "latency_ms": 210},
    "gamma": {"accuracy": 0.84, "latency_ms": 640},
}

models["alpha"]["accuracy"] = 0.91

first = names[0]
second = names[1]
third = names[2]

print(f"{first}: accuracy {models[first]['accuracy']}, latency {models[first]['latency_ms']} ms")
print(f"{second}: accuracy {models[second]['accuracy']}, latency {models[second]['latency_ms']} ms")
print(f"{third}: accuracy {models[third]['accuracy']}, latency {models[third]['latency_ms']} ms")

acc1 = models[first]["accuracy"]
acc2 = models[second]["accuracy"]
if acc1 > acc2:
    print(f"Best of the first two: {first}")
elif acc2 > acc1:
    print(f"Best of the first two: {second}")
else:
    print("Best of the first two: tied")

if models[third]["latency_ms"] > 500:
    print(f"Warning: {third} is slow")
```

Walkthrough:

1. The dictionary holds one small dictionary per model, so `models["alpha"]["accuracy"] = 0.91` updates a single value.
2. `names[0]` is `"alpha"`, which becomes the key for the lookups.
3. The f-strings use single quotes inside so they do not clash with the outer double quotes.
4. `0.91 > 0.88` is true, so the first branch prints `alpha`.
5. Gamma's latency of 640 is above 500, so the warning prints.

## Stretch goals

- Add a fourth model with `models["delta"] = {...}` and append its name to `names`.
- Use `.get("cost", "unknown")` to print an optional cost field.
- Add a rule that prints "Fast" for latency below 250 ms.
