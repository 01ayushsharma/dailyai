## Why this matters

A function that prints a total is fine for reading on screen, but you cannot use that total in another calculation. If `print_bill` only prints, you cannot add the bills of two customers together, round the answer or save it in a list. Earlier modules hinted at functions "handing back" a value, and this is the lesson that explains it. The tool is the `return` statement, and confusing it with `print` is one of the most common beginner problems.

## The idea

To **return** a value means to hand a result back to the code that called the function. A function can then be used like any value: stored in a variable, added to something, or passed to `print`.

```python
# return_basic.py - return hands a value back
def bill_total(cups, price_per_cup):
    total = cups * price_per_cup
    return total

amount = bill_total(3, 15)
print(amount)
print(bill_total(2, 20) + amount)
```

```text
45
85
```

The call `bill_total(3, 15)` is replaced by the value 45, which is stored in `amount`. The second call returns 40, and the sum prints 85. Nothing was printed inside the function.

### print versus return

- `print` shows text on the screen for a human. The program gets nothing back.
- `return` gives a value to the program so it can keep working with it.

A function that only prints returns nothing useful. Python gives such a function the special value `None`, which means "no value". This is the usual trap:

```python
# none_trap.py - a function that prints instead of returning
def bill_total(cups, price_per_cup):
    print(cups * price_per_cup)

amount = bill_total(3, 15)
print("amount is", amount)
```

```text
45
amount is None
```

The 45 on the first line came from the `print` inside the function. The variable `amount` holds `None`, because the function never returned anything.

### return ends the function

The moment Python reaches `return`, the function stops and any later lines are skipped. This is useful for **early returns**, the "guard clauses" from the conditions lesson in module 3. The same idea can replace `sys.exit` inside a function: return early instead of ending the whole script.

```python
# early_return.py - stop early when the input is not valid
def discount_price(price, percent):
    if percent < 0 or percent > 100:
        return price
    return price - price * percent / 100

print(discount_price(200, 10))
print(discount_price(200, 150))
```

```text
180.0
200
```

For a bad discount of 150 the function returns the original price straight away.

### Returning several values

A function can return more than one value by separating them with commas. Python packs them into a tuple, which you can unpack into several names, as in the tuples lesson of module 4.

```python
# min_max.py - return two values at once
def lowest_and_highest(prices):
    return min(prices), max(prices)

low, high = lowest_and_highest([40, 15, 25])
print(low, high)
print(lowest_and_highest([40, 15, 25]))
```

```text
15 40
(15, 40)
```

## Example

A function that works out the average rating of a delivery and returns it, so the calling code can decide what to do with it.

```python
# ratings.py - return a value and use it
def average_rating(ratings):
    if len(ratings) == 0:
        return None
    return sum(ratings) / len(ratings)

week_one = average_rating([5, 4, 4, 3])
week_two = average_rating([])

print("Week one:", week_one)
print("Week two:", week_two)

if week_two is None:
    print("No reviews yet for week two")
```

```text
Week one: 4.0
Week two: None
No reviews yet for week two
```

What to notice:

1. The function does not print the average. The caller chooses how to show it.
2. Returning `None` on purpose signals "no answer". Test for it with `is None`.
3. Both `return` statements can end the function, depending on the data.

## Common mistakes

- **The result is `None`.** You used `print` where you needed `return`, or forgot `return` at the end. Return the value instead.
- **Code after `return` never runs.** `return` ends the function at once. Put anything you need before it.
- **`TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`.** You added to a result that was `None`. Check that every path through the function returns a value.
- **Calling `bill_total(3, 15)` on its own line.** The value comes back and is thrown away. Store it or print it: `amount = bill_total(3, 15)`.
- **Returning inside a loop too early.** A `return` in the first pass of a `for` loop ends the whole function after one item. Place it after the loop if you want every item processed.
- **`ValueError: too many values to unpack`.** The number of names on the left must equal the number of values returned.

## Try it

Create `cups_cost.py`. Write `cost(cups, price)` that returns the total, then print `cost(4, 15) + cost(1, 40)`. Do not print inside the function.

Expected result:

```text
100
```

## Recap

- `return` hands a value back to the caller and ends the function immediately.
- `print` only shows text; a function that prints but does not return gives back `None`.
- Store a returned value in a variable, or use it directly in another expression.
- `return a, b` returns a tuple that you can unpack into two names.
- Returning early with `return` is a clean way to handle bad input first.
