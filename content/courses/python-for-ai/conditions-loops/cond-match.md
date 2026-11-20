## Why this matters

Imagine a small command-line helper for a tea stall. The user types `menu`, `order masala chai` or `quit`, and your script must do something different for each. With `if` and `elif` you would repeat `command == "..."` again and again. Python 3.10 added a statement built for this: `match` with `case`. It is optional, because everything it does can be written with `if` and `elif`. It is worth knowing because you will meet it in other people's code, and for some jobs it reads better.

This lesson assumes you are comfortable with `if`, `elif` and `else` from the first lessons of this module. You need Python 3.10 or newer; this course uses 3.11.

## The idea

A `match` statement takes one value, called the **subject**, and compares it against a series of **patterns** written after `case`. The first pattern that fits decides which block runs. Then the whole `match` is finished, so there is no need for `break`.

```python
# match_basics.py - the simplest match
status = 404

match status:
    case 200:
        print("OK")
    case 404:
        print("Not found")
    case _:
        print("Some other status")
```

```text
Not found
```

Here are the pieces you will use most:

- **Literal patterns** such as `200` or `"menu"` fit when the subject is equal to that value.
- **`_` (underscore)** is the wildcard. It fits anything, so `case _:` works like `else`. Put it last.
- **`|`** combines alternatives in one case: `case "quit" | "exit":` fits either word.
- **A name** such as `case other:` fits anything and stores the subject under that name.
- **A guard** is an `if` after the pattern, as in `case n if n > 100:`. The case only fits when the pattern fits and the guard is true.
- **A list pattern** such as `case ["order", item]:` fits a list of exactly two items whose first is `"order"`, and stores the second under the name `item`. A **list** is a row of values in square brackets, which module 4 explains.

<figure class="diagram">
<svg viewBox="0 0 760 210" role="img" aria-labelledby="cm-t cm-d">
<title id="cm-t">How match chooses a case</title><desc id="cm-d">The subject is tested against each case from top to bottom. The first case that fits runs its block and the match ends. The wildcard case fits anything, so it goes last.</desc>
<defs><marker id="ah-cm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="80" width="150" height="50" rx="8"/><text class="d-txt" x="105" y="110">subject</text>
<rect class="d-box" x="260" y="20" width="200" height="40" rx="8"/><text class="d-txt" x="360" y="45">case "menu"</text>
<rect class="d-box" x="260" y="85" width="200" height="40" rx="8"/><text class="d-txt" x="360" y="110">case "quit" | "exit"</text>
<rect class="d-box" x="260" y="150" width="200" height="40" rx="8"/><text class="d-txt" x="360" y="175">case _ (anything)</text>
<rect class="d-box" x="540" y="85" width="190" height="40" rx="8"/><text class="d-txt" x="635" y="110">run block, stop</text>
<path class="d-line" d="M180 105H260" marker-end="url(#ah-cm)"/>
<path class="d-line" d="M460 40C500 40 500 95 540 100" marker-end="url(#ah-cm)"/>
<path class="d-line" d="M460 105H540" marker-end="url(#ah-cm)"/>
<path class="d-line" d="M460 170C500 170 500 115 540 110" marker-end="url(#ah-cm)"/>
<text class="d-sub" x="360" y="76">tested top to bottom</text>
</svg>
</figure>

## Example

A command reader for the tea stall. The command is a string, and `split()` cuts it into a list of words (module 2).

```python
# tea_commands.py - react to typed commands
for typed in ["menu", "order masala chai", "order", "quit", "dance"]:
    words = typed.split()
    match words:
        case ["menu"]:
            print("Menu: masala chai, green tea")
        case ["order", item]:
            print("Ordering one", item)
        case ["order", *rest] if rest:
            print("Ordering", " ".join(rest))
        case ["quit"] | ["exit"]:
            print("Goodbye")
        case _:
            print("Unknown command:", typed)
```

Read the `for` line as "do the indented block once for each of these commands"; the next chapter teaches loops properly. Output:

```text
Menu: masala chai, green tea
Ordering masala chai
Unknown command: order
Goodbye
Unknown command: dance
```

What to notice:

1. `"order masala chai"` has three words, so `["order", item]` (two items) does not fit. The next case, `["order", *rest]`, does: `*rest` collects all the remaining words.
2. A lone `"order"` has no remaining words, so the guard `if rest` is false (an empty list counts as false) and the wildcard handles it.
3. `case _` caught `"dance"`, so every input gets a response.

### match or if

Use `match` when you compare one value against many fixed shapes or values. Use `if` when the tests are different kinds of question, such as `age >= 18 and has_ticket`. A `match` statement is a style choice, not a speed choice.

## Common mistakes

- **Using a plain name as a value.** `case MENU:` does not compare with a variable called `MENU`. A bare name captures whatever the subject is and always fits. Use a literal such as `"menu"`.
- **Putting `case _:` first.** It fits everything, so the later cases never run. Python reports `SyntaxError: wildcard makes remaining patterns unreachable`.
- **Expecting a fall-through.** Only the first matching case runs. There is no `break` and no run-on into the next case.
- **Running it on Python 3.9 or older.** You get a `SyntaxError` on the `match` line. Check `python --version`.
- **Forgetting that list patterns need an exact length.** `["order", item]` fits two items only. Use `*rest` to accept more.

## Try it

Write `match_day.py` that stores `day = "Sun"` and uses `match` to print `Weekend` for `"Sat"` or `"Sun"`, `Weekday` for `"Mon"` to `"Fri"` (use `|` between the five names), and `Unknown day` for anything else. Try `"Sun"`, `"Wed"` and `"Funday"`.

Expected result: `Weekend`, `Weekday` and `Unknown day` for those three values.

## Recap

- `match` compares one subject against patterns written after `case`, and runs the first block that fits.
- `_` is the wildcard that works like `else`, and `|` joins alternatives.
- A guard adds an `if` to a case, and list patterns can pick values out of a list.
- Only one case ever runs, and the wildcard belongs last.
- `match` is optional: use it when one value is tested against many shapes, and `if` otherwise.
