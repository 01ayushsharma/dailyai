`print()` shows something to a person. `return` hands a value back to your code. They look similar when you test a function, but they behave very differently once functions start working together.

## Showing versus handing back

Imagine a cashier. Calling out the price is `print`: you hear it, but cannot use it. Handing you a receipt is `return`: you can keep it, add it up or file it.

```python
def price_print(tokens):
    print(tokens * 0.002)

def price_return(tokens):
    return tokens * 0.002

a = price_print(100)
b = price_return(100)
print(a, b)
# 0.2
# None 0.2
```

Walkthrough: `price_print(100)` prints 0.2 straight away and returns nothing, so `a` becomes `None` (Python's "no value"). `price_return(100)` prints nothing; it sends 0.2 back and `b` stores it. The final line prints `None 0.2`.

| | `print()` | `return` |
|---|---|---|
| Audience | A person reading the screen | Other code |
| Ends the function? | No | Yes |
| Value you can store | No (you get `None`) | Yes |

## Why printing breaks composition

Because `print` gives back `None`, using it inside a bigger calculation fails.

```python
def cost(tokens):
    print(tokens * 0.002)

total = cost(100) + cost(200)
# 0.2
# 0.4
# TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'
```

Both calls print, then Python tries `None + None`. Change `print` to `return` and the sum works. The rule: calculate with `return`, and print only at the edge of your program.

## Returning several values and returning early

A function can return many values separated by commas. Python packs them into a **tuple** (a fixed list) and you can unpack them into names.

```python
def split_prompt(text):
    if text == "":
        return 0, "empty"
    words = text.split()
    return len(words), words[0]

count, first = split_prompt("Explain recursion simply")
print(count, first)
print(split_prompt(""))
# 3 Explain
# (0, 'empty')
```

`return` ends the function at once, so the empty-text case leaves early and the lines below never run. This is called an **early return**. Without unpacking, the result stays a tuple, as the last line shows.

## Common mistakes

| Mistake | What you see | Fix |
|---|---|---|
| Forgetting `return` | The result is `None` | Add `return value` |
| Code after `return` | It never runs | Put it before |
| Printing then adding | `TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'` | Return instead |
| Wrong unpacking count | `ValueError: too many values to unpack (expected 2)` | Match the names to the values |

## Practice

Write `square(n)` that returns n times n, then print `square(3) + square(4)`.

**Solution**

```python
def square(n):
    return n * n

print(square(3) + square(4))
# 25
```

Each call returns a number (9 and 16), so Python adds them to get 25. With `print` inside `square` this would crash.

## Key takeaways

- `print` is for people; `return` is for code.
- A function without `return` gives back `None`.
- `return a, b` gives a tuple you can unpack.
- `return` ends the function immediately.
