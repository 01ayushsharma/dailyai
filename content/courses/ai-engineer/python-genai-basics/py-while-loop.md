A `for` loop is perfect when you know what you are looping over. A `while` loop is for when you do not know how many repeats you need, and you want to keep going until something changes. Chat programs work this way: they wait for messages until the user says goodbye.

## The idea: stirring until it is smooth

You do not stir soup exactly 20 times. You stir **while** it is still lumpy. A `while` loop checks a condition before every pass and keeps repeating as long as it is `True`.

```python
count = 1
while count <= 3:
    print("Pass", count)
    count += 1
print("Finished")
# Pass 1
# Pass 2
# Pass 3
# Finished
```

| Check | `count` | `count <= 3` | Action |
|-------|---------|--------------|--------|
| 1 | 1 | True | print, count becomes 2 |
| 2 | 2 | True | print, count becomes 3 |
| 3 | 3 | True | print, count becomes 4 |
| 4 | 4 | False | loop ends |

The line `count += 1` is what eventually makes the condition false. Without it, the loop would never end.

## Infinite loops

An **infinite loop** never stops because its condition never becomes false. This one runs forever:

```python
count = 1
while count <= 3:
    print("Pass", count)
# forgot count += 1, so this prints "Pass 1" forever
```

To stop a runaway program, press `Ctrl+C` in the terminal. Python then shows `KeyboardInterrupt`. Fix the bug by making sure something inside the loop changes the condition.

## Sentinel loops and break

A **sentinel** is a special value that means "stop". `while True:` starts a loop that runs until you call `break`.

```python
while True:
    text = input("You: ")
    if text == "quit":
        break
    print("Echo:", text)
print("Bye")
```

A sample run:

```text
You: hello
Echo: hello
You: quit
Bye
```

Trace: the user types `hello`, which is not `quit`, so it is echoed and the loop repeats. They type `quit`, `break` ends the loop at once, and `Bye` prints. `continue` works too: it skips the rest of the pass and goes back to the check.

## while or for?

| Question | Use |
|----------|-----|
| Do I have a list or a known count? | `for` |
| Do I repeat until something happens? | `while` |
| Reading input until "quit"? | `while` |
| Adding up every item in a list? | `for` |

## Common mistakes

- **Infinite loop.** Forgetting to change the variable in the condition. Always check what makes the condition false.
- **Off-by-one.** `while count < 3` runs 2 times from 1, but `count <= 3` runs 3. Decide whether the last value should be included.
- **Using `=` in the condition.** `while count = 3:` gives `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?`.
- **Forgetting indentation.** Gives `IndentationError: expected an indented block after 'while' statement`.
- **Starting variable never defined.** `while n < 5:` with no earlier `n` gives `NameError: name 'n' is not defined`.

## Practice

Use a `while` loop to print the numbers 10, 8, 6, 4, 2.

**Solution**

```python
n = 10
while n >= 2:
    print(n)
    n -= 2
# 10
# 8
# 6
# 4
# 2
```

`n` starts at 10 and drops by 2 each pass. When it reaches 0, `0 >= 2` is false and the loop stops.

## Key takeaways

- A `while` loop repeats as long as its condition is true.
- Something inside the loop must change so the condition can become false.
- `Ctrl+C` stops an infinite loop.
- `break` leaves the loop and `continue` skips to the next check.
- Choose `for` for known collections and `while` for "until something happens".
