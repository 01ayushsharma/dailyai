## Why this matters

A program that reads a file, a JSON reply or something a user typed will meet bad input sooner or later: a missing file, a word where a number should be, a blank line. By default Python stops at the first problem and prints a traceback. For a script you run once, that is fine. For a program that processes a thousand reviews, one bad line should not throw away the other 999. You need a way to say "try this, and if it fails in this particular way, do that instead".

## The idea

An **exception** is the object Python creates when something goes wrong while the code runs, such as `ValueError` or `FileNotFoundError`. Module 1 showed how to read the traceback that reports one. To **handle** an exception means to catch it and carry on. You do that with a `try` statement.

First, the problem. This script crashes.

```python
# This code fails on purpose.
text = "two"
cups = int(text)
print(cups)
```

```text
Traceback (most recent call last):
  File "bad_cups.py", line 3, in <module>
    cups = int(text)
           ^^^^^^^^^
ValueError: invalid literal for int() with base 10: 'two'
```

Now the guarded version:

```python
# safe_cups.py - catch one specific error
text = "two"

try:
    cups = int(text)
except ValueError:
    cups = 0
    print("Not a number, using 0")

print("cups is", cups)
```

```text
Not a number, using 0
cups is 0
```

Python runs the indented `try` block. If a `ValueError` is raised, it jumps to the `except ValueError` block and then carries on after the whole statement. If nothing is raised, the `except` block is skipped.

### Naming the exception

Add `as error` to get the exception object, which prints as its message.

```python
# show_error.py - use the exception's message
for text in ["3", "x", "2.5"]:
    try:
        print(int(text) * 20)
    except ValueError as error:
        print("skipped:", error)
```

```text
60
skipped: invalid literal for int() with base 10: 'x'
skipped: invalid literal for int() with base 10: '2.5'
```

The loop keeps going after each failure. Several `except` blocks can follow one `try`, each for a different type, and a tuple catches more than one type in a single block, as in `except (ValueError, TypeError):`.

### else and finally

Two optional blocks complete the picture.

- `else` runs only when the `try` block raised nothing. Put the code that depends on success here, so that the `try` block stays short.
- `finally` always runs, whether there was an error or not. Use it for cleanup that must happen.

```python
# else_finally.py - all four blocks
def safe_divide(total, days):
    try:
        average = total / days
    except ZeroDivisionError:
        print("no days yet")
        average = None
    else:
        print("average worked out")
    finally:
        print("done with", days, "days")
    return average

print(safe_divide(30, 3))
print(safe_divide(30, 0))
```

```text
average worked out
done with 3 days
10.0
no days yet
done with 0 days
None
```

For files, a `with` block already does the closing, so `finally` is for other cleanup, such as printing a summary.

## Example

Add up cups from a list of text values and report what was skipped. Every bad entry is counted, and the loop never stops.

```python
# total_cups.py - tolerate bad entries
entries = ["2", "3", "", "x", "5"]

total = 0
bad = []
for entry in entries:
    try:
        total += int(entry)
    except ValueError:
        bad.append(entry)

print("total:", total)
print("skipped:", bad)
```

```text
total: 10
skipped: ['', 'x']
```

The `try` block holds one line, the line that can fail. That keeps the handling precise: only a `ValueError` from that line is caught.

### What not to catch

A bare `except:` or `except Exception:` catches almost everything, including your own typos.

```python
# hidden_bug.py - a too-wide except hides a mistake
cups = 3
try:
    total = cupss * 20
except Exception:
    total = 0

print(total)
```

```text
0
```

The variable name is misspelt (`cupss`), which is a `NameError`. The wide `except` hid it and the program printed a wrong answer without complaint. Catch the specific exceptions you expect and let the rest crash, because a visible crash is easier to fix than a silent wrong result.

## Common mistakes

- **A bare `except:` that swallows everything.** It also hides typos and stops you pressing Ctrl+C to quit. Name the exception.
- **Putting too much code in the `try` block.** You cannot tell which line failed. Keep it to the lines that can raise the error you expect.
- **Catching an error and doing nothing, as in `except ValueError: pass`.** The bad data vanishes silently. At least record it, as the example does with `bad.append`.
- **Wrong exception type.** `except ValueError` will not catch a `KeyError`, and the traceback still appears. Read the last line of the traceback for the exact name.
- **Using `try` where a simple `if` is clearer.** If you can test cheaply, such as `if days > 0`, the `if` is usually easier to read.

## Try it

Write `average.py` with a list `scores = ["8", "9", "ten", "7"]`. Use `try` and `except ValueError` to add up the valid numbers and count them, then print the average rounded to one decimal place and the number skipped.

Expected result:

```text
average: 8.0
skipped: 1
```

## Recap

- An exception is an error object raised while the code runs, and `try`/`except` catches it so the program can carry on.
- Catch the specific exception you expect, such as `ValueError`, and use `as error` to see its message.
- `else` runs only if nothing was raised, and `finally` always runs.
- Keep the `try` block small, and never use a bare `except:` that hides bugs.
- Record or report the bad data instead of ignoring it.
