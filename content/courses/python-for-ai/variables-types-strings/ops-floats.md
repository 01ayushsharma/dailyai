## Why this matters

Prerequisites: the types, conversion and operators lessons in this module, and f-string formatting. This is an optional deep dive.

Add 10 paise and 20 paise in your head and you get 30 paise. Ask Python for `0.1 + 0.2` and it answers `0.30000000000000004`. A shop that adds up many small prices could end up showing totals that are off by a hair, and a check such as `total == 0.3` could fail. This is not a Python bug. It is how computers store decimal numbers, and knowing why helps you choose the right tool.

## The idea

A computer stores a `float` using **binary**, counting in twos instead of tens. Some decimal fractions, like one third in ordinary decimals (0.3333...), cannot be written exactly in binary. The value 0.1 is one of them. Python stores the closest value it can, which is a tiny bit off. The error is small, about 17 significant digits in, but it shows up when you print many digits, or when you compare two results that should be equal.

The same thing happens in every language that uses standard floats, so it is worth understanding rather than fearing. You have three ways to deal with it.

1. **Round when you display.** Format with `:.2f`, or use `round(value, 2)`. The stored number stays a hair off, but nobody sees it. This is the right choice for most reports.
2. **Compare with a tolerance.** Instead of `a == b`, ask whether the two values are close. The `math` module has `math.isclose(a, b)`. The line `import math` loads a toolbox of maths helpers; module 5 explains imports.
3. **Use `Decimal` for exact decimal arithmetic.** The `decimal` module's `Decimal` type stores decimal digits exactly, which suits money. Build each one from a **string**, as in `Decimal("0.10")`, not from a float.

## Example

Save this as `float_check.py`:

```python
# float_check.py - float surprises and three ways to handle them
import math
from decimal import Decimal

total = 0.1 + 0.2
print(total)
print(total == 0.3)
print(round(total, 2) == 0.3)
print(math.isclose(total, 0.3))
print(f"{total:.2f}")

print(1.1 * 3)

exact = Decimal("0.10") + Decimal("0.20")
print(exact)
print(exact == Decimal("0.30"))

print(Decimal(0.1))
print(Decimal("0.1"))
print(round(2.675, 2))
```

```text
0.30000000000000004
False
True
True
0.30
3.3000000000000003
0.30
True
0.1000000000000000055511151231257827021181583404541015625
0.1
2.67
```

Notice three things:

1. `total == 0.3` is `False`, while rounding first, or using `math.isclose`, gives `True`. Use one of those instead of comparing floats directly.
2. `Decimal("0.10") + Decimal("0.20")` is exactly `0.30`. A `Decimal` built from a string keeps the digits you typed.
3. `Decimal(0.1)` shows what the float 0.1 really holds. Building a `Decimal` from a float copies the error. Always pass a string.

The last line, `round(2.675, 2)`, gives `2.67`, not the 2.68 you might expect. The stored value is slightly below 2.675, so it rounds down. The same effect, applied to prices, is a reason to keep money in whole paise as an `int`, or in `Decimal`.

## Common mistakes

- **Comparing floats with `==`.** Results that look equal on paper may differ in the last digit. Round or use `math.isclose`.
- **Building `Decimal` from a float.** `Decimal(0.1)` carries the float error. Use `Decimal("0.1")`.
- **Mixing `Decimal` and `float`.** `Decimal("1.5") + 1.5` raises `TypeError`. Convert the float to a string first, or keep to one type.
- **Rounding too early.** Round once at the end, when you display. Rounding every step lets small differences pile up.
- **Panic about `0.30000000000000004`.** The error is tiny. Most programs never need to care beyond formatting the output.
- **Using `Decimal` everywhere.** It is slower than `float` and not needed for measurements. Use it where exact decimals matter, such as prices.

## Try it

Compute `0.1 + 0.1 + 0.1` as a float and as a `Decimal` built from strings, and print both. Then print whether each equals `0.3` (use `Decimal("0.3")` for the exact one).

Expected result:

```text
0.30000000000000004
0.3
False
True
```

## Recap

- Floats are stored in binary, so some decimal values such as 0.1 are stored with a tiny error.
- `0.1 + 0.2` is `0.30000000000000004`, which is why `==` on floats can fail.
- For display, format or round; for comparison, round or use `math.isclose`.
- `Decimal`, created from a string, does exact decimal arithmetic and suits money.
- A `Decimal` made from a float inherits the float's error.
