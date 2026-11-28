Programs become useful when they can make decisions, such as choosing a cheaper AI model for a short prompt. In Python, decisions are made with `if` statements. In this lesson you will learn how to ask a yes-or-no question and run different code depending on the answer.

## The idea: a fork in the road

Think of a road that splits in two. A sign says "if it is raining, take the covered path, otherwise take the open path". A **condition** is the question on the sign. It is any expression that gives `True` or `False`, such as `tokens > 1000`.

```python
tokens = 1500

if tokens > 1000:
    print("Long prompt")
# Long prompt
```

Step by step: Python evaluates `tokens > 1000`, which is `True`. Because it is true, it runs the indented line. If `tokens` were `500`, the condition would be `False` and nothing would print.

## Indentation groups code

Python has no curly braces. Instead, the **indentation** (the spaces at the start of a line) shows which lines belong to the `if`. The standard is four spaces. Every line indented under the `if` is part of its block. The first line that goes back to the left edge is outside it.

```python
score = 0.92
if score > 0.9:
    print("Excellent")
print("Done")
# Excellent
# Done
```

If the score were 0.5, `Excellent` would be skipped, but `Done` would still print because it is not indented.

## else and elif

Use `else` for "anything not matched above". Use `elif` (short for "else if") for extra questions. Python checks them from top to bottom and runs only the first block whose condition is true.

```python
tokens = 4500

if tokens < 1000:
    model = "small"
elif tokens < 5000:
    model = "medium"
else:
    model = "large"

print(model)
# medium
```

Trace: `4500 < 1000` is false, so move on. `4500 < 5000` is true, so `model` becomes `"medium"` and Python skips the `else`.

**Order matters.** If you tested `tokens < 5000` first, a prompt of 500 tokens would match it and never reach the smaller check. Put the most specific test first.

## Combining conditions, nesting and truthiness

Use `and`, `or` and `not` inside a condition, such as `if age >= 18 and has_key:`. You can also put an `if` inside another `if`, which is called **nesting**.

**Truthiness** means Python treats some values as false in a condition: `0`, an empty string `""`, `None` and empty collections. Everything else counts as true, so `if prompt:` is a quick way to ask "is there any text?".

## One-line version

A **conditional expression** picks one of two values in a single line: `value_if_true if condition else value_if_false`.

```python
label = "pass" if 0.8 >= 0.75 else "fail"
print(label)
# pass
```

Use it only for simple choices.

## Common mistakes

- **Using `=` instead of `==`.** `if x = 5:` gives `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?`. One `=` stores a value, two `==` compare.
- **Forgetting the colon.** `if x > 5` gives `SyntaxError: expected ':'`. Add the colon at the end.
- **Missing indentation.** An `if` with nothing indented below gives `IndentationError: expected an indented block after 'if' statement on line 1`. Indent the body by four spaces.

## Practice

Write code that stores a grade from 0 to 100 in `mark` (use 72) and prints `A` for 80 or more, `B` for 60 or more, otherwise `C`.

**Solution**

```python
mark = 72

if mark >= 80:
    print("A")
elif mark >= 60:
    print("B")
else:
    print("C")
# B
```

72 fails the first test, passes the second, so only `B` prints.

## Key takeaways

- A condition is an expression that gives `True` or `False`.
- `if`, `elif` and `else` choose one block; the first true condition wins.
- Indentation (four spaces) decides which lines belong to a block.
- Use `==` to compare and remember the colon after each condition.
- Empty strings, `0` and `None` count as false.
