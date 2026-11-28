## The brief

A data team has collected raw prompts and raw confidence scores from a chatbot test. The prompts have messy spaces and capitals, some are empty, and the scores are strings from a CSV file. Your job is to clean everything using list comprehensions and print a tidy summary.

## What your program must do

1. Start with the list `raw_prompts` and the list `raw_scores` shown below.
2. Build `clean` by stripping spaces and lower-casing every prompt, keeping only prompts that are not empty.
3. Build `lengths`, a list of the character count of each clean prompt.
4. Build `scores` by converting each score string to a `float`, then `confident`, a list of the scores of 0.8 or higher.
5. Print the clean prompts, the lengths and the confident scores.

## Hints

- Use `p.strip().lower()` for the transform, and test `p.strip()` as the filter: an empty string is false.
- You can build `lengths` from `clean`, which keeps the order matching.
- Convert with `float(s)` for each `s` in the raw scores.
- Build `confident` from the converted `scores`, not from the raw strings.

## Expected output

```text
['hello world', 'what is ai?', 'tell me a joke']
[11, 11, 14]
[0.92, 0.85]
```

## Solution

```python
raw_prompts = ["  Hello World ", "", "WHAT is AI?  ", "   ", "Tell me a JOKE"]
raw_scores = ["0.92", "0.55", "0.85", "0.40"]

clean = [p.strip().lower() for p in raw_prompts if p.strip()]
lengths = [len(p) for p in clean]

scores = [float(s) for s in raw_scores]
confident = [s for s in scores if s >= 0.8]

print(clean)
print(lengths)
print(confident)
```

Walkthrough:

1. For each raw prompt, `p.strip()` is tested first. The empty string and the spaces-only string become empty, which is false, so they are dropped.
2. The prompts that survive are stripped and lower-cased, giving three clean prompts.
3. `lengths` goes through `clean` and takes `len` of each: 11, 11 and 14.
4. Each score string becomes a float. Only 0.92 and 0.85 are at least 0.8.

## Stretch goals

- Build a dictionary comprehension that maps each clean prompt to its length.
- Make a list of `"short"` or `"long"` labels using `"short" if len(p) < 12 else "long"`.
- Rewrite one comprehension as a normal `for` loop and compare.
