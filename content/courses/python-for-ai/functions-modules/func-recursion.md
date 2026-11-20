## Why this matters

Some problems contain a smaller copy of themselves. A folder holds files and other folders, which hold files and other folders. A countdown from 5 is "say 5, then count down from 4". For problems shaped like this, a function that calls itself can be the shortest and clearest solution. This lesson is optional: you can finish the course without it, but you will meet recursion in interviews and when reading code that walks through nested data such as JSON. It assumes you are comfortable with `return` and with loops.

## The idea

**Recursion** means a function calls itself. Every recursive function needs two parts:

- A **base case**: the simplest input, answered directly without another call. It stops the chain.
- A **recursive case**: a call to the same function with a smaller input, moving towards the base case.

```python
# countdown.py - the smallest recursive function
def countdown(number):
    if number == 0:
        print("Go!")
        return
    print(number)
    countdown(number - 1)

countdown(3)
```

```text
3
2
1
Go!
```

When `number` is 0 the base case prints "Go!" and returns without calling again. Otherwise the function prints the number and calls itself with `number - 1`. Without the base case it would never stop.

### The call stack

Python keeps track of unfinished calls in a **call stack**, a pile where the newest call sits on top. Each call to `countdown` waits on the one it started. When the base case returns, the calls finish one by one, in reverse order.

<figure class="diagram">
<svg viewBox="0 0 640 200" role="img" aria-labelledby="rc-t rc-d">
<title id="rc-t">Call stack for factorial(3)</title><desc id="rc-d">Three calls pile up going down, then the answers 1, 2 and 6 pass back up.</desc>
<g class="d-txt">
<text x="150" y="22">calls pile up</text>
<rect class="d-box" x="30" y="35" width="240" height="40" rx="6"/><text x="150" y="60">factorial(3) waits</text>
<rect class="d-box" x="30" y="85" width="240" height="40" rx="6"/><text x="150" y="110">factorial(2) waits</text>
<rect class="d-box" x="30" y="135" width="240" height="40" rx="6"/><text x="150" y="160">factorial(1) gives 1</text>
<text x="490" y="22">answers pass back</text>
<rect class="d-box" x="370" y="35" width="240" height="40" rx="6"/><text x="490" y="60">3 * 2 = 6</text>
<rect class="d-box" x="370" y="85" width="240" height="40" rx="6"/><text x="490" y="110">2 * 1 = 2</text>
<rect class="d-box" x="370" y="135" width="240" height="40" rx="6"/><text x="490" y="160">1 (base case)</text>
</g>
</svg>
</figure>

### A factorial

The **factorial** of a number is the product of all whole numbers from 1 up to it: 4 factorial is 4 x 3 x 2 x 1 = 24. It is naturally recursive, because `n! = n * (n-1)!`.

```python
# factorial.py - base case and recursive case
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(1))
print(factorial(4))
print(factorial(10))
```

```text
1
24
3628800
```

Tracing `factorial(3)`: it needs `3 * factorial(2)`, which needs `2 * factorial(1)`, which is 1. The answers return as `2 * 1 = 2`, then `3 * 2 = 6`. A loop works for this too, and for plain counting a loop is usually simpler and faster.

### A better fit: nested data

Recursion shines when the depth is unknown. Here a menu is a dictionary whose values are either prices or smaller menus. A loop would need to know how many levels exist, but recursion does not.

```python
# menu_total.py - walk nested data
menu = {
    "tea": {"masala": 15, "green": 20},
    "snacks": {"samosa": 12, "sweets": {"jalebi": 30, "laddu": 25}},
    "water": 10,
}

def total_price(items):
    total = 0
    for value in items.values():
        if isinstance(value, dict):
            total += total_price(value)
        else:
            total += value
    return total

print(total_price(menu))
```

```text
112
```

`isinstance(value, dict)` asks whether `value` is a dictionary. If it is, the function calls itself on that smaller menu. Otherwise the value is a price and the base case is simply adding it. The same shape walks a folder tree: for each entry, if it is a folder, recurse into it.

## Example

Summing a list recursively is a tidy way to see both parts, though `sum` is better in real code.

```python
# recursive_sum.py - recursion on a list
def list_sum(numbers):
    if not numbers:
        return 0
    return numbers[0] + list_sum(numbers[1:])

print(list_sum([5, 10, 15]))
print(list_sum([]))
```

```text
30
0
```

What to notice:

1. The base case is the empty list, with sum 0.
2. The recursive case adds the first item to the sum of the rest, which is a shorter list each time.
3. Every call gets smaller, so the chain must end.

## Common mistakes

- **`RecursionError: maximum recursion depth exceeded`.** There is no base case, or the input never reaches it. Python stops after about 1000 nested calls. Check that each call moves closer to the base case.
- **Forgetting to `return` the recursive call.** Writing `factorial(n - 1)` without `return` or without multiplying leaves the result lost and gives `None`.
- **A base case that is too narrow.** `if n == 0` fails for `factorial(-1)`. A condition such as `n <= 1` is safer.
- **Using recursion for plain counting.** A loop is simpler and faster for a known number of steps.
- **Changing the input instead of making it smaller.** `countdown(number)` with the same number never ends.
- **Deep recursion on big data.** Very long lists or deep trees can exceed the limit. Use a loop for those.

## Try it

Create `power.py`. Write a recursive `power_of_two(n)` that returns 2 to the power n, using `power_of_two(0)` as the base case (it returns 1). Print `power_of_two(5)`.

Expected result:

```text
32
```

## Recap

- A recursive function calls itself on a smaller input until it reaches a base case.
- Every recursive function needs a base case that returns directly, and a recursive case that moves towards it.
- Python tracks the waiting calls in a call stack and limits its depth, about 1000 by default.
- Recursion suits nested data of unknown depth, such as folders or JSON; loops suit simple counting.
- With no base case, the program stops with a `RecursionError`.
