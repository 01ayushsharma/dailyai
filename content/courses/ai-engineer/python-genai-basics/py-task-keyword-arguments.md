## The brief

You are building a small helper for a writing assistant. Every request to the AI needs a prompt with the same ingredients: a task, the text, a tone and a word limit. Most users only care about the task and text, so tone and limit should have sensible defaults that can be overridden by keyword.

## What your program must do

1. Define `build_prompt(task, text, tone="friendly", max_words=50)` that returns one string (it must not print).
2. The string must be in the form `Task: ... | Tone: ... | Max words: ... | Text: ...`.
3. Call it four ways: positional only, with one keyword override, with every argument as keywords in a different order, and with all four positional.
4. Print each result, so you can see how defaults and overrides behave.

## Hints

- Build the string with an f-string, then `return` it rather than printing inside the function.
- Parameters with defaults must come after those without.
- A keyword call looks like `max_words=20`, and positional values must come first.

## Expected output

```text
Task: summarise | Tone: friendly | Max words: 50 | Text: AI is useful.
Task: summarise | Tone: formal | Max words: 50 | Text: AI is useful.
Task: translate | Tone: playful | Max words: 20 | Text: Good morning
Task: summarise | Tone: formal | Max words: 10 | Text: AI is useful.
```

## Solution

```python
def build_prompt(task, text, tone="friendly", max_words=50):
    return f"Task: {task} | Tone: {tone} | Max words: {max_words} | Text: {text}"

print(build_prompt("summarise", "AI is useful."))
print(build_prompt("summarise", "AI is useful.", tone="formal"))
print(build_prompt(max_words=20, text="Good morning", task="translate", tone="playful"))
print(build_prompt("summarise", "AI is useful.", "formal", 10))
```

How it works:

1. The first call gives only `task` and `text`, so `tone` and `max_words` use their defaults.
2. The second call adds `tone="formal"`, which replaces only that default.
3. The third call names every argument, so their order does not matter.
4. The fourth call fills all four parameters by position, in definition order.
5. The function returns the string each time and `print` shows it.

## Stretch goals

- Make `max_words` keyword-only by adding a `*` before it.
- Add a `language="English"` parameter and include it in the prompt.
- Raise a `ValueError` when `max_words` is below 1.
