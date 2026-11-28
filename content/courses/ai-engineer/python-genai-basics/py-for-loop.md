Computers are good at repeating things, and a `for` loop is how you tell Python to do something once for every item in a collection. You will use it to add up token counts, print chat messages and score many answers.

## The idea: a checklist

Picture a teacher marking a pile of exam papers. Pick up one paper, mark it, put it down, and repeat until the pile is empty. A **loop** repeats a block of code, and each repeat is called an **iteration**.

```python
tokens = [12, 40, 7]
for t in tokens:
    print(t)
# 12
# 40
# 7
```

Read it as "for each `t` in `tokens`, do the indented block". The name `t` is the **loop variable**. Python sets it to the next item before every pass.

| Pass | Value of `t` | Output |
|------|--------------|--------|
| 1 | 12 | 12 |
| 2 | 40 | 40 |
| 3 | 7 | 7 |

After the third pass there are no items left, so the loop ends.

## Accumulating a total

A common pattern is to start a variable at zero and add to it on each pass.

```python
total = 0
for t in [12, 40, 7]:
    total += t
print(total)
# 59
```

`total` goes 0, then 12, then 52, then 59. The `print` is not indented, so it runs once at the end.

## Strings, range and enumerate

`range()` makes a sequence of numbers: `range(stop)`, `range(start, stop)` or `range(start, stop, step)`. Like slices, it stops before `stop`. A string can also be looped over one character at a time.

```python
for i in range(1, 8, 3):
    print(i)
# 1
# 4
# 7
```

`enumerate()` gives you a counter along with each item.

```python
chat = ["Hi", "Hello!"]
for number, message in enumerate(chat, start=1):
    print(number, message)
# 1 Hi
# 2 Hello!
```

## Looping over a dictionary

Use `.items()` to get each key and value together.

```python
scores = {"gpt": 0.9, "llama": 0.8}
for name, score in scores.items():
    print(name, score)
# gpt 0.9
# llama 0.8
```

## break and continue

`break` stops the whole loop at once. `continue` skips the rest of this pass and moves to the next.

```python
for n in [3, 0, 5, -1, 8]:
    if n < 0:
        break
    if n == 0:
        continue
    print(n)
# 3
# 5
```

Trace: 3 prints. 0 triggers `continue`, so nothing prints. 5 prints. -1 triggers `break` and the loop ends, so 8 is never reached.

## Common mistakes

- **Forgetting the colon.** `for t in tokens` gives `SyntaxError: expected ':'`.
- **Not indenting the body.** Gives `IndentationError: expected an indented block after 'for' statement on line 1`.
- **Off-by-one with range.** `range(5)` gives 0 to 4, not 1 to 5. Use `range(1, 6)` for 1 to 5.
- **Changing a list while looping over it.** Removing items from `tokens` inside `for t in tokens` makes Python skip items. Loop over a copy (`tokens.copy()`) or build a new list instead.
- **Resetting the total inside the loop.** `total = 0` inside the loop wipes it each pass.
## Practice

Given `scores = [0.5, 0.8, 0.9]`, use a loop to print the average.

**Solution**

```python
scores = [0.5, 0.8, 0.9]
total = 0
for s in scores:
    total += s
print(total / len(scores))
# 0.7333333333333334
```

The loop adds each score into `total`, then we divide by the number of items.

## Key takeaways

- `for item in collection:` runs the indented block once per item.
- The loop variable takes each value in turn.
- Start a total at 0 before the loop and add to it inside.
- `range(start, stop, step)` stops before `stop`; `enumerate` adds a counter.
- `break` ends the loop and `continue` skips to the next pass.
