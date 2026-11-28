An operator is a symbol that tells Python to do something with values, like `+` for adding. Operators let your programs calculate costs, compare numbers and make yes-or-no decisions. We will use token prices, because that is a calculation GenAI engineers do constantly.

## Arithmetic operators

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` | Add | `7 + 2` | `9` |
| `-` | Subtract | `7 - 2` | `5` |
| `*` | Multiply | `7 * 2` | `14` |
| `/` | Divide (always float) | `7 / 2` | `3.5` |
| `//` | Floor division (whole part) | `7 // 2` | `3` |
| `%` | Remainder (modulo) | `7 % 2` | `1` |
| `**` | Power | `7 ** 2` | `49` |

```python
tokens = 2500
price_per_1000 = 0.002
cost = tokens / 1000 * price_per_1000
print(cost)
print(tokens // 1000)
print(tokens % 1000)
# 0.005
# 2
# 500
```

Line by line: `tokens / 1000` is 2.5, multiplied by 0.002 gives 0.005. `//` says how many whole thousands fit in 2500 (2). `%` gives what is left over (500). `2 ** 10` would raise 2 to the power 10, giving 1024.

## Precedence: who goes first

Like school maths, `**` goes first, then `*`, `/`, `//`, `%`, then `+` and `-`. Brackets override everything.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
# 14
# 20
```

In the first line multiplication wins: 3 * 4 = 12, plus 2. Brackets force the addition first. When unsure, add brackets; they cost nothing.

## Comparison operators

These ask a question and answer with a bool, True or False.

| Operator | Question |
| --- | --- |
| `==` | equal to? |
| `!=` | not equal to? |
| `<` `>` | less than, greater than? |
| `<=` `>=` | less or equal, greater or equal? |

```python
tokens_used = 800
limit = 1000
print(tokens_used < limit)
print(tokens_used == limit)
# True
# False
```

Note `=` stores a value, while `==` asks whether two values are equal. Mixing them up is a classic slip.

## Logical operators

`and` needs both sides True, `or` needs at least one, and `not` flips the answer.

```python
is_logged_in = True
has_credit = False
print(is_logged_in and has_credit)
print(not has_credit)
# False
# True
```

You can combine them with comparisons: `tokens_used < limit and is_logged_in`.

## Assignment operators and string repetition

`+=` is a shortcut: `total += 5` means `total = total + 5`. The same idea works for `-=`, `*=` and `/=`.

```python
total = 100
total += 50
total *= 2
print(total)
print("-" * 10)
# 300
# ----------
```

`total` goes 100, then 150, then 300. The `*` operator on text repeats it, which is a neat way to draw a separator line.

## Common mistakes

- Using `=` to compare: `if x = 5` is a `SyntaxError`. Use `==`.
- Mixing text and numbers: `"Cost: " + 0.5` gives `TypeError: can only concatenate str (not "float") to str`.
- Forgetting precedence: `10 + 2 * 5` is 20, not 60.

## Practice

A request used 1800 input tokens and 600 output tokens. Input costs 0.01 per 1000 tokens, output costs 0.03 per 1000. Print the total cost.

**Solution**

```python
input_cost = 1800 / 1000 * 0.01
output_cost = 600 / 1000 * 0.03
total_cost = input_cost + output_cost
print(round(total_cost, 4))
# 0.036
```

Each part is tokens divided by 1000, then multiplied by its price. The two are added, and `round(..., 4)` trims any stray decimals that floating point can add.

## Key takeaways

- `/` always gives a float; `//` gives the whole part and `%` the remainder.
- Precedence is `**`, then multiply and divide, then add and subtract; brackets win.
- Comparisons and `and`, `or`, `not` produce True or False.
- `==` compares, `=` stores.
- `+=` is shorthand, and `"-" * 10` repeats text.
