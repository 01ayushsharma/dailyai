Programs meet bad situations all the time: a user types letters instead of a number, a file is missing, a network call fails. Exception handling lets your program notice the problem and respond calmly instead of crashing.

## Errors, exceptions and tracebacks

A **syntax error** is a typo Python finds before running. An **exception** is a problem that happens while the program runs. If nothing deals with it, Python stops and prints a **traceback**: a report listing where the problem happened, ending with the exception type and message.

```python
tokens = int("12 apples")
# ValueError: invalid literal for int() with base 10: '12 apples'
```

Read a traceback from the bottom: the last line names the exception (`ValueError`) and explains it. The lines above show the path to the failing line.

## try and except

Think of a safety net under a trapeze artist. Code in `try` runs normally; if an exception happens, Python jumps to a matching `except` block.

```python
try:
    tokens = int("12 apples")
    print("Parsed", tokens)
except ValueError:
    print("That was not a number")
print("Program continues")
# That was not a number
# Program continues
```

Walkthrough: `int(...)` raises `ValueError`, so the `print("Parsed")` line is skipped, the matching `except` runs, then the program carries on. Change the text to `"12"` and "Parsed 12" prints instead, with no except.

## else, finally and `as e`

| Block | Runs when |
|---|---|
| `try` | Always first |
| `except` | The try raised a matching exception |
| `else` | The try raised nothing |
| `finally` | Always, last |

Use `as e` to capture the exception object and print its message.

```python
try:
    result = 1 / 0
except ZeroDivisionError as e:
    print("Problem:", e)
else:
    print("Worked:", result)
finally:
    print("Done")
# Problem: division by zero
# Done
```

Division by zero raises, so `except` runs and `else` is skipped; `finally` runs either way. Catch specific exceptions. A bare `except:` hides every bug, even typos, so avoid it.

## Raising and retrying

Use `raise` to signal a problem yourself. A retry loop gives flaky actions a second chance.

```python
def set_temperature(value):
    if not 0 <= value <= 2:
        raise ValueError("temperature must be between 0 and 2")
    return value

for attempt in range(2):
    try:
        print(set_temperature([5, 0.7][attempt]))
        break
    except ValueError as e:
        print("Attempt", attempt + 1, "failed:", e)
# Attempt 1 failed: temperature must be between 0 and 2
# 0.7
```

Attempt 1 raises, the loop continues, attempt 2 succeeds and `break` leaves the loop.

## Common mistakes

| Mistake | Result | Fix |
|---|---|---|
| Bare `except:` | Hides every bug | Name the exception |
| Wrong exception type | `ValueError` is not caught by `except ZeroDivisionError` | Match the real one |
| Huge `try` block | Hard to tell what failed | Wrap only risky lines |

## Practice

Ask for a number with `int("abc")` inside a try, and print "Invalid" if it fails.

**Solution**

```python
try:
    n = int("abc")
except ValueError:
    print("Invalid")
# Invalid
```

`int("abc")` raises `ValueError`, which the `except` catches.

## Key takeaways

- A traceback ends with the exception type and message.
- `try` runs risky code; `except` handles a named problem.
- `else` runs on success; `finally` always runs.
- Use `raise` to signal your own problems, and never use a bare `except`.
