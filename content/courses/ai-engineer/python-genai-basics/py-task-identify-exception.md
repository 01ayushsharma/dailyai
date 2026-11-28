## The brief

You have joined a team building an AI chatbot, and the nightly test run has failed six times. Each failure comes from one short snippet. Your job is to read each snippet, name the exception Python raises, and write a fix. Try each one on your own before opening the solution.

```python
# Snippet 1
scores = [90, 85]
print(scores[2])
```

```python
# Snippet 2
settings = {"model": "small"}
print(settings["max_tokens"])
```

```python
# Snippet 3
message = "Total tokens: " + 120
```

```python
# Snippet 4
count = int("3.5")
```

```python
# Snippet 5
average = sum([]) / len([])
```

```python
# Snippet 6
name = "assistant"
name.add("bot")
```

## What your program must do

1. Name the exception raised by each snippet.
2. Explain in one sentence why it happens.
3. Write a corrected version of each snippet that runs without an exception.
4. Run your fixes and check the output.

## Hints

- Read the last line of the traceback first; it names the exception.
- Lists use positions, dictionaries use keys, and strings and numbers cannot be joined with `+`.
- `int()` only accepts text that looks like a whole number.
- Fix by checking first, converting, or using a safer tool such as `.get()`.

## Expected output

```text
Snippet 1: IndexError
Snippet 2: KeyError
Snippet 3: TypeError
Snippet 4: ValueError
Snippet 5: ZeroDivisionError
Snippet 6: AttributeError
```

## Solution

| Snippet | Exception | Fix |
|---|---|---|
| 1 | `IndexError: list index out of range` | Use `scores[1]` or check `len` |
| 2 | `KeyError: 'max_tokens'` | Use `.get` with a default |
| 3 | `TypeError: can only concatenate str (not "int") to str` | Convert with `str()` |
| 4 | `ValueError: invalid literal for int() with base 10: '3.5'` | Use `int(float("3.5"))` |
| 5 | `ZeroDivisionError: division by zero` | Check length first |
| 6 | `AttributeError: 'str' object has no attribute 'add'` | Use `+` to join |

```python
scores = [90, 85]
print(scores[1])
settings = {"model": "small"}
print(settings.get("max_tokens", 256))
print("Total tokens: " + str(120))
print(int(float("3.5")))
items = []
print(sum(items) / len(items) if items else 0)
name = "assistant"
print(name + "bot")
# 85
# 256
# Total tokens: 120
# 3
# 0
# assistantbot
```

How it works:

1. Each fix removes the cause: a valid position, a safe lookup, converted types, and a guarded division.
2. `.get("max_tokens", 256)` returns 256 when the key is absent.
3. `sum(items) / len(items) if items else 0` only divides when the list is not empty.

## Stretch goals

- Wrap snippet 4 in a `try` block that prints a friendly message.
- Write your own buggy snippet for `FileNotFoundError`.
- Make `safe_average(numbers)` return 0 for an empty list.
