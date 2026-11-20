## Why this matters

A tea stall packs biscuits into boxes of 12. Today it has 100 biscuits. How many full boxes is that, and how many biscuits are left over? Is the bill above the free-delivery limit? Both questions are answered with **operators**: symbols that combine values into a new value. You have already used `+`, `*` and `==`. This lesson gives you the full everyday set.

## The idea

### Arithmetic

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` | add | `7 + 2` | `9` |
| `-` | subtract | `7 - 2` | `5` |
| `*` | multiply | `7 * 2` | `14` |
| `/` | divide, always gives a `float` | `7 / 2` | `3.5` |
| `//` | **floor division**: how many whole times it fits | `7 // 2` | `3` |
| `%` | **remainder** (also called modulo): what is left over | `7 % 2` | `1` |
| `**` | power | `7 ** 2` | `49` |

Floor division and remainder answer the biscuit question: `100 // 12` is 8 full boxes and `100 % 12` is 4 left over.

### Precedence

**Precedence** is the order in which Python works out a line. It follows school maths: brackets first, then `**`, then `*`, `/`, `//` and `%`, then `+` and `-`. So `2 + 3 * 4` is 14. When in doubt, add brackets: `(2 + 3) * 4` is 20, and brackets make your intent clear to readers too.

### Comparison

A **comparison operator** asks a question about two values and answers with a `bool`.

| Operator | Question |
| --- | --- |
| `==` | equal to? |
| `!=` | not equal to? |
| `<` and `>` | less than? greater than? |
| `<=` and `>=` | less than or equal? greater than or equal? |

Do not mix up `=` and `==`. A single `=` stores a value in a name. A double `==` asks whether two values are equal.

### Logic

**Logical operators** combine `bool` values. `and` is `True` only when both sides are true. `or` is `True` when at least one side is. `not` flips `True` to `False` and back.

### Updating a variable

`total += 5` is shorthand for `total = total + 5`. The same pattern works with `-=`, `*=`, `/=` and the others.

## Example

Save this as `biscuit_boxes.py`:

```python
# biscuit_boxes.py - boxes, leftovers and a delivery check
biscuits = 100
box_size = 12

full_boxes = biscuits // box_size
leftover = biscuits % box_size
print("Full boxes:", full_boxes)
print("Left over:", leftover)

bill = 240
free_delivery_limit = 250
is_loyal_customer = True

print(bill >= free_delivery_limit)
print(bill >= free_delivery_limit or is_loyal_customer)
print(bill >= free_delivery_limit and is_loyal_customer)
print(not is_loyal_customer)

print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 ** 2)

bill += 30
print(bill)
print(bill > free_delivery_limit)
print(10 / 4, 10 // 4, 10 % 4)
```

```text
Full boxes: 8
Left over: 4
False
True
False
False
14
20
512
270
True
2.5 2 2
```

Notice three things:

1. `//` and `%` are partners. For any numbers, `box_size * full_boxes + leftover` gives back the starting amount.
2. A comparison on its own returns a `bool`, so you can store the answer: `is_big_bill = bill > 250`.
3. `2 ** 3 ** 2` is 512, not 64, because `**` works right to left: `3 ** 2` is 9 first, then `2 ** 9`. Brackets would make this obvious to a reader.

## Common mistakes

- **Using `=` to compare.** `print(bill = 250)` is an error. Use `==` to ask a question.
- **`TypeError: '>' not supported between instances of 'str' and 'int'`.** You compared text with a number, for example `"250" > 100`. Convert the text first.
- **Expecting `/` to give a whole number.** `10 / 2` is `5.0`. Use `//` when you want whole boxes.
- **Forgetting precedence.** `10 + 2 * 5` is 20, not 60. If the order matters, write brackets.
- **Dividing by zero.** `5 / 0` stops with `ZeroDivisionError: division by zero`. The same happens for `//` and `%`.
- **Writing `x == 1 or 2`.** Python reads it as `(x == 1) or 2`, and `2` is always truthy. Write `x == 1 or x == 2`.

## Try it

A class of 29 students is split into groups of 6. Print how many full groups there are and how many students are left over, and print whether the leftover is smaller than the group size.

Expected result:

```text
Full groups: 4
Left over: 5
True
```

## Recap

- `/` always gives a `float`; `//` gives the whole number of times a value fits and `%` gives what is left over.
- Python works out brackets first, then `**`, then multiplication and division, then addition and subtraction.
- `==`, `!=`, `<`, `>`, `<=` and `>=` give a `bool`; a single `=` stores a value instead.
- `and`, `or` and `not` combine `bool` values.
- `+=` and its relatives update a variable in place, so `total += 5` means `total = total + 5`.
