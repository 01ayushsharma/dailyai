## Why this matters

In the sorting lesson of module 4 you wrote `key=lambda row: row[1]` and were told it was a tiny nameless function. Writing a full `def` for a one-line job that you use once is clumsy, so Python offers a shortcut. This lesson explains that shortcut, shows two built-in tools that take functions as arguments (`map` and `filter`), and says when a normal named function is the better choice.

## The idea

### Functions are values

In Python a function can be stored in a variable and passed to another function, just like a number. The sorting lesson already did this with `key=len`: `len` was handed over without brackets, and `sorted` called it on every item.

```python
# function_value.py - pass a function as an argument
def apply_twice(function, value):
    return function(function(value))

def add_ten(number):
    return number + 10

print(apply_twice(add_ten, 5))
print(apply_twice(str.upper, "chai"))
```

```text
25
CHAI
```

### The lambda expression

A **lambda** is a function written as a single expression, without a name. The form is `lambda parameters: expression`. The expression after the colon is evaluated and returned automatically, so there is no `return` keyword.

```python
# lambda_basic.py - the same function written two ways
def add_ten(number):
    return number + 10

add_ten_lambda = lambda number: number + 10

print(add_ten(5))
print(add_ten_lambda(5))
print((lambda a, b: a * b)(3, 4))
```

```text
15
15
12
```

All three calls work the same way. A lambda can take several parameters, separated by commas, but its body must be one expression: no statements such as `if` blocks, loops or assignments.

### map and filter

`map(function, items)` applies a function to every item. `filter(function, items)` keeps the items for which the function returns a true value. Both give back a lazy sequence that you turn into a list with `list(...)`.

```python
# map_filter.py - transform and select
prices = [40, 15, 25, 60]

with_tax = list(map(lambda price: price * 1.05, prices))
print(with_tax)

cheap = list(filter(lambda price: price < 30, prices))
print(cheap)
```

```text
[42.0, 15.75, 26.25, 63.0]
[15, 25]
```

A list comprehension from module 4 does the same jobs and most Python programmers prefer it:

```python
# comprehension_same.py - the same results with comprehensions
prices = [40, 15, 25, 60]

print([price * 1.05 for price in prices])
print([price for price in prices if price < 30])
```

```text
[42.0, 15.75, 26.25, 63.0]
[15, 25]
```

Use `map` and `filter` when you already have a named function to pass, such as `list(map(str.strip, lines))`.

## Example

Where lambdas earn their place: a one-off key function for `sorted` and `max`, as in module 4.

```python
# drinks.py - lambdas as one-off key functions
drinks = [("masala chai", 15), ("green tea", 20), ("cold coffee", 40)]

by_price = sorted(drinks, key=lambda drink: drink[1], reverse=True)
print(by_price)

cheapest = min(drinks, key=lambda drink: drink[1])
print(cheapest[0])

def is_hot(drink):
    """Return True for drinks served hot."""
    return "cold" not in drink[0]

hot_drinks = list(filter(is_hot, drinks))
print(hot_drinks)
```

```text
[('cold coffee', 40), ('green tea', 20), ('masala chai', 15)]
masala chai
[('masala chai', 15), ('green tea', 20)]
```

What to notice:

1. Short, obvious jobs use a lambda inline.
2. `is_hot` needs a docstring and a clear name, so it is a normal `def`.
3. The rule of thumb: if you must explain the lambda, make it a named function.

## Common mistakes

- **Printing a `map` or `filter` result and seeing `<map object at 0x...>`.** These are lazy. Wrap them in `list(...)`.
- **`SyntaxError` from a lambda with two lines.** A lambda holds one expression only. Use `def` for anything longer.
- **Writing `return` inside a lambda.** The expression's value is returned for you. Remove the word `return`.
- **Assigning a lambda to a name for every use.** `f = lambda x: x + 1` gains nothing over `def f(x)`, and it gives worse error messages. Use `def`.
- **`key=lambda row: row[1]()`.** Do not call the result of the lambda yourself. `sorted` calls the lambda for you.
- **Dense nested lambdas.** Two lambdas inside one expression are hard to read. Name the pieces.

## Try it

Create `sort_by_length.py`. Given `words = ["masala", "tea", "chai", "lemon"]`, print the list sorted by word length, shortest first, using `sorted` with a lambda key. Ties keep their original order.

Expected result:

```text
['tea', 'chai', 'lemon', 'masala']
```

## Recap

- Functions are values: you can store them in variables and pass them to other functions.
- `lambda x: expression` is a one-expression function without a name; it returns the expression's value.
- `map` transforms every item and `filter` keeps matching items; wrap the result in `list(...)`.
- Lambdas are best for short one-off keys such as `key=lambda row: row[1]`.
- When a function needs a name, a docstring or more than one expression, write a normal `def`.
