## Why this matters

You write a function that uses a variable called `total`, and a few lines away your script also has a `total`. Will they interfere? A function that changes a variable it should not touch can cause bugs that are hard to trace. Python answers with **scope**: the area of a program where a name can be seen. Knowing the rules explains many confusing errors, such as a name that is defined and still "not defined". This lesson assumes you know how to define a function and return a value.

## The idea

### Local variables

A variable created inside a function is **local**: it exists only while the function runs and cannot be seen outside.

```python
# This code fails on purpose.
def add_tip(bill):
    tip = bill * 0.1
    return bill + tip

print(add_tip(200))
print(tip)
```

The first `print` works and shows `220.0`. The last line then stops the script:

```text
220.0
Traceback (most recent call last):
  File "local.py", line 7, in <module>
    print(tip)
          ^^^
NameError: name 'tip' is not defined. Did you mean: 'zip'?
```

The name `tip` was created inside `add_tip` and disappeared when the function finished. The parameter `bill` is local too.

### Global variables

A variable created at the top level of a script, outside any function, is **global**. A function can read a global variable.

```python
# global_read.py - a function reads a global
tax_rate = 0.05

def with_tax(price):
    return price + price * tax_rate

print(with_tax(100))
```

```text
105.0
```

Reading is safe. Trouble starts when a function tries to change a global.

### Assigning creates a new local

When a function assigns to a name, Python assumes that name is local to the function, even if a global with the same name exists.

```python
# shadow.py - assignment makes a local copy
count = 10

def reset():
    count = 0
    print("inside:", count)

reset()
print("outside:", count)
```

```text
inside: 0
outside: 10
```

The `count` inside `reset` is a different variable from the global one, so the global is unchanged. We say the local name **shadows** the global.

If you want the function to change the global, declare it with the `global` keyword.

```python
# global_write.py - use the global keyword
count = 10

def reset():
    global count
    count = 0

reset()
print(count)
```

```text
0
```

This works, but it is usually better to avoid it. A function that changes hidden globals is hard to test and reason about. Pass values in as arguments and return results instead.

### The LEGB rule

When Python meets a name, it searches four places in order and uses the first match:

1. **L**ocal: inside the current function.
2. **E**nclosing: inside any function that this function is nested in.
3. **G**lobal: the top level of the script.
4. **B**uilt-in: names such as `print` and `len`.

Optional, and you can skip to the Example if it feels heavy: a function can be defined inside another function. The inner one can read the outer function's variables (the enclosing scope), and `nonlocal` lets it change them.

```python
# nonlocal_demo.py - an inner function changes an enclosing variable
def make_counter():
    cups = 0

    def add_cup():
        nonlocal cups
        cups += 1
        return cups

    return add_cup

counter = make_counter()
print(counter())
print(counter())
```

```text
1
2
```

`make_counter` returns the inner function itself, without calling it. Each call of `counter()` adds one to `cups`, which lives in the enclosing scope. This pattern is rare in beginner code and you will not need it in this course; it is here only so that you recognise `nonlocal` when you see it.

## Example

The classic bug: a function that appears to update a total but changes only its own copy.

```python
# scope_bug.py - the bug and the fix
total = 0

def add_to_total_wrong(amount):
    total = total + amount

def add_to_total(total, amount):
    return total + amount

total = add_to_total(total, 15)
total = add_to_total(total, 20)
print(total)
```

```text
35
```

The working version takes `total` in as a parameter and returns the new value, so no function touches a global. The first function is left uncalled on purpose. Calling it fails:

```python
# This code fails on purpose.
total = 0

def add_to_total_wrong(amount):
    total = total + amount

add_to_total_wrong(15)
```

```text
Traceback (most recent call last):
  File "scope_wrong.py", line 7, in <module>
    add_to_total_wrong(15)
  File "scope_wrong.py", line 5, in add_to_total_wrong
    total = total + amount
            ^^^^^
UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
```

Because the function assigns to `total`, Python treats it as local for the whole function, so the right-hand side has no value to read yet.

## Common mistakes

- **`NameError` for a name you defined in a function.** It is local and gone after the function ends. Return the value instead.
- **`UnboundLocalError`.** The function both reads and assigns a name. Pass it in as a parameter, or declare `global` if you really need it.
- **A global that does not change.** Assigning inside a function creates a local. Return the new value and assign it at the top level.
- **Overusing `global`.** It hides data flow. Prefer parameters and return values.
- **Reusing built-in names.** After `list = [1, 2]` at top level, `list("abc")` fails because your name shadows the built-in. Pick other names such as `items`.
- **Forgetting `nonlocal`.** An inner function that assigns to an outer variable needs `nonlocal`, or it makes a new local.

## Try it

Create `scope_try.py`. Set `cups = 2` at the top. Write `show()` that prints `cups`, and `change()` that sets `cups = 99` and prints it. Call `change()` and then `show()`, and predict the output before you run it.

Expected result:

```text
99
2
```

## Recap

- A variable created inside a function is local and disappears when the function ends.
- A function can read globals, but assigning to a name inside it creates a new local.
- Python looks up names in the order local, enclosing, global, built-in (LEGB).
- `global` and `nonlocal` let a function rebind outer names; passing arguments and returning results is usually cleaner.
- Do not name your own variables after built-ins such as `list` or `sum`.
