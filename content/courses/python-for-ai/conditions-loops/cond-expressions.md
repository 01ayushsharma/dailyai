## Why this matters

Many decisions are tiny: pick a word, pick a number, check whether a value is on a list. Four lines of `if` and `else` for "cup or cups" feel heavy. Python has shorter forms for these small jobs. This lesson covers three: the one-line conditional, the `in` operator and chained comparisons. Each makes small decisions shorter, and each can be overused, so the lesson also says when to keep the long form.

## The idea

### The conditional expression

An **expression** is a piece of code that produces a value. A **conditional expression** chooses between two values in one line:

```text
value_if_true if condition else value_if_false
```

Read it aloud as "this, if that, otherwise the other". Because it is an expression, you can store it or place it inside an f-string.

```python
cups = 1
word = "cup" if cups == 1 else "cups"
print(f"{cups} {word} of chai")
```

```text
1 cup of chai
```

Use it when both choices are short values. If a branch needs several lines of work, write a normal `if`.

### The in operator

`in` asks whether something is found inside something else and answers with `True` or `False`. `not in` is the opposite. On text, `in` looks for a smaller piece:

```python
review = "Fast delivery and the chai was hot"
print("hot" in review)
print("cold" in review)
print("slow" not in review)
```

```text
True
False
True
```

`in` also works on a **list**, a row of values written in square brackets (module 4 teaches lists properly). That replaces the long `or` chains from the last lesson:

```python
day = "Sat"
if day in ["Sat", "Sun"]:
    print("Weekend")
```

```text
Weekend
```

Compare with `day == "Sat" or day == "Sun"`. The `in` form is shorter, and adding a third day is one more word.

### Chained comparisons

Python lets you write a range check the way you would in maths:

```python
temperature = 72
print(60 <= temperature <= 80)
```

```text
True
```

`60 <= temperature <= 80` means `60 <= temperature and temperature <= 80`, with `temperature` read once. Keep chains pointing the same way, so a reader sees a range at a glance.

## Example

A script that labels a delivery review, using all three tools:

```python
# review_flags.py - label a delivery review
review = "Late delivery but the chai was hot"
rating = 3

mood = "happy" if rating >= 4 else "unhappy"
mentions_late = "late" in review.lower()
is_middle = 2 <= rating <= 3

print("Mood:", mood)
print("Mentions late:", mentions_late)
print("Middle rating:", is_middle)

if mentions_late and rating in [1, 2, 3]:
    print("Flag for follow-up")
```

```text
Mood: unhappy
Mentions late: True
Middle rating: True
Flag for follow-up
```

What to notice:

1. `.lower()` was applied before `in`, because `in` on text is case sensitive: `"late" in "Late delivery"` is `False`.
2. Each result is stored in a clearly named variable, so the final `if` reads like a sentence.
3. Three small tools replaced a block of nested `if` statements.

### When to keep the long form

If a one-line condition needs brackets, a second `if` or a long line, switch back to the normal `if` and `else`. Short code is only better when it is quicker to read. Never put one conditional expression inside another.

## Common mistakes

- **Writing `x = "yes" if flag` with no `else`.** You get `SyntaxError: expected 'else' after 'if' expression`. The one-line form always needs both sides.
- **Case-sensitive searches.** `"Hot" in "the chai was hot"` is `False`. Convert both sides with `.lower()` first.
- **Using `in` for whole words.** `"cat" in "category"` is `True` because `in` matches any piece of text. Split the text into words first when you need whole words.
- **Writing `if day in "Sat", "Sun":`.** That is not a list. Write `day in ["Sat", "Sun"]`, with square brackets.
- **Chaining in mixed directions.** `5 < x > 2` is legal but confusing. Keep both comparisons pointing the same way, or use `and`.
- **Squeezing too much into one line.** If you have to read the line twice, use the long form.

## Try it

Store `minutes = 45` and `item = "tea"`. Print `Quick` if `minutes` is 30 or less, otherwise `Slow`, using a conditional expression. Then print whether `item` is in the list `["tea", "coffee", "milk"]`, and whether `minutes` is between 40 and 50 inclusive.

Expected result: `Slow`, then `True`, then `True`.

## Recap

- `a if condition else b` picks one of two values in a single expression and always needs the `else` part.
- `in` and `not in` ask whether a piece of text or a list item is present, and they give `True` or `False`.
- `value in [...]` replaces a long chain of `or` tests.
- A chained comparison such as `60 <= t <= 80` checks a range directly.
- When a short form stops being quicker to read, use the long form.
