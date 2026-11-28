A list comprehension is a short way to build a new list from an existing one in a single line. It does the same job as a small `for` loop that appends to a list, and you will see it constantly in AI and data code.

## The idea: a production line

Imagine items travelling down a conveyor belt. At the end of the belt a worker may reject some items and may repaint the rest. A comprehension describes that belt in one sentence: "give me this, for each item in that list, if it passes".

First the familiar loop version:

```python
tokens = [3, 5, 8]
doubled = []
for t in tokens:
    doubled.append(t * 2)
print(doubled)
# [6, 10, 16]
```

The comprehension version is shorter:

```python
doubled = [t * 2 for t in tokens]
print(doubled)
# [6, 10, 16]
```

## How to read it

The pattern is `[expression for variable in collection]`. Read it from the middle: "for each `t` in `tokens`, take `t * 2`, and put it in a new list".

| Pass | `t` | `t * 2` collected |
|------|-----|-------------------|
| 1 | 3 | 6 |
| 2 | 5 | 10 |
| 3 | 8 | 16 |

The original `tokens` list is not changed. You always get a brand new list.

## Transforming text

The expression can be anything, such as a string method.

```python
prompts = ["  Hello ", "WORLD  "]
clean = [p.strip().lower() for p in prompts]
print(clean)
# ['hello', 'world']
```

## Filtering with a condition

Add `if condition` at the end to keep only some items. This is the conveyor belt's reject step.

```python
scores = [0.4, 0.9, 0.7, 0.2]
good = [s for s in scores if s >= 0.5]
print(good)
# [0.9, 0.7]
```

Trace: 0.4 fails the test and is left out. 0.9 and 0.7 pass and are kept. 0.2 fails. You can filter and transform together: `[s * 100 for s in scores if s >= 0.5]` gives `[90.0, 70.0]`.

## Other comprehensions and nesting

The same idea works with curly braces. A **dictionary comprehension** builds a dictionary and a **set comprehension** builds a set (a collection with no repeats).

```python
lengths = {w: len(w) for w in ["ai", "model"]}
print(lengths)
# {'ai': 2, 'model': 5}
```

You can nest loops, but `[x * y for x in [1, 2] for y in [10, 20]]` is already hard to read. Prefer a normal loop for anything more complicated.

## Comprehension or loop?

| Situation | Choose |
|-----------|--------|
| One simple transform or filter | comprehension |
| Several steps or printing | normal loop |
| Needs `break` or `continue` | normal loop |
| You find it hard to read | normal loop |

A good rule: if you cannot read it aloud in one breath, write the loop.

## Common mistakes

- **Putting the `if` in the wrong place.** `[s for s in scores if s > 0.5 else 0]` gives `SyntaxError: invalid syntax`. A filter goes at the end; a choice between two values goes at the front: `[s if s > 0.5 else 0 for s in scores]`.
- **Expecting the original to change.** A comprehension creates a new list. Save it with `=`.
- **Forgetting the brackets.** Without `[ ]` you have something that is not a list.
- **Using it just to print.** `[print(s) for s in scores]` builds a pointless list of `None` values. Use a plain `for` loop.

## Practice

Given `words = ["ai", "python", "go", "model"]`, build a list of the words with more than 2 letters, in capital letters.

**Solution**

```python
words = ["ai", "python", "go", "model"]
long_words = [w.upper() for w in words if len(w) > 2]
print(long_words)
# ['PYTHON', 'MODEL']
```

`ai` and `go` fail the length test, while `python` and `model` pass and are converted to capitals.

## Key takeaways

- `[expression for item in collection]` builds a new list in one line.
- Add `if condition` at the end to filter items.
- Put the expression first to transform each item.
- The original list is never changed.
- Switch to a normal loop when it becomes hard to read.
