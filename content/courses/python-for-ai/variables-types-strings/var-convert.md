## Why this matters

Data often arrives as text. A price typed into a form, a number read from a file and an answer typed at the keyboard are all strings, even when they look like numbers. Before you can add them up you must convert them to numbers, and before you can join a number into a sentence with `+`, you must convert it to text. This lesson shows how, what happens when the conversion cannot work, and how Python decides what counts as "true".

## The idea

**Converting** a value means building a new value of another type. Four built-in functions do it, and each is named after the type it builds:

| Call | Builds | Example | Result |
| --- | --- | --- | --- |
| `int(x)` | a whole number | `int("12")` | `12` |
| `float(x)` | a decimal number | `float("2.5")` | `2.5` |
| `str(x)` | text | `str(12)` | `"12"` |
| `bool(x)` | `True` or `False` | `bool(12)` | `True` |

A conversion makes a new value. The original is not changed. Also, `int()` on a float cuts off the decimals without rounding: `int(2.9)` gives `2`.

### When conversion fails

`int()` and `float()` only accept text that looks like a number. Anything else raises a **ValueError**, the exception for "the right type of value, but not an acceptable one". Note that `int("2.5")` fails too, because `2.5` is not a whole number. Convert to `float` first if you need to.

### None, and true or false

**`None`** is a special value meaning "no value". Use it when something has not been decided yet, such as a review that has no reply. Its type is `NoneType`.

`bool()` shows how Python reads a value as true or false. These values count as **falsy** (treated as False): `0`, `0.0`, the empty string `""` and `None`. Nearly everything else is **truthy** (treated as True), including `"False"`, which is a non-empty string. The next module uses this when it checks conditions.

## Example

This script reads a quantity and a price, both as text, and builds a message. Save it as `chai_bill.py`:

```python
# chai_bill.py - convert text to numbers, then back to text
cups_text = "3"
price_text = "12.50"

cups = int(cups_text)
price = float(price_text)
total = cups * price

print("Total:", total)
print("Cups: " + str(cups))
print(int(2.9))
print(float(4))

reply = None
print(reply)
print(type(reply))

print(bool(0), bool(""), bool(None))
print(bool(3), bool("tea"), bool("False"))
```

```text
Total: 37.5
Cups: 3
2
4.0
None
<class 'NoneType'>
False False False
True True True
```

Notice three things:

1. `int(cups_text)` turned the text `"3"` into the number 3, so `cups * price` is real multiplication.
2. `"Cups: " + str(cups)` works because both sides are text. Without `str()` this line would be the same `TypeError` you met in the traceback lesson in module 1.
3. `bool("False")` is `True`. The text is not empty, and Python does not read what it says.

### A conversion that fails

This block fails on purpose, so you can see the message:

```python
# This code fails on purpose.
price_text = "12.50"
whole_price = int(price_text)
print(whole_price)
```

```text
Traceback (most recent call last):
  File "price_fail.py", line 3, in <module>
    whole_price = int(price_text)
                  ^^^^^^^^^^^^^^^
ValueError: invalid literal for int() with base 10: '12.50'
```

Read it from the bottom, as in module 1. The message says `int()` was given `'12.50'`, which is not a whole number. The fix is `int(float(price_text))` if you want 12, or `float(price_text)` if you want to keep the decimals.

## Common mistakes

- **`ValueError: invalid literal for int() with base 10: 'hello'`.** The text is not a number at all. Check what the value really is with `print(repr(value))`, which shows quotes and hidden spaces.
- **`int("2.5")` fails but `int(2.5)` works.** On text, `int()` needs a whole number written out. On a float it cuts the decimals. Use `float()` first for decimal text.
- **Expecting `int(2.9)` to give 3.** It cuts off the decimals and gives `2`. Use `round(2.9)` when you want the nearest whole number.
- **Using `bool()` on text to test for "yes".** `bool("no")` is `True`, because any non-empty text is truthy. Compare the text itself with `==` instead.
- **Forgetting that `str()` gives text.** `str(5) + 1` is a `TypeError`. Convert both sides to the same type before joining or adding.
- **Confusing `None` with `0` or `""`.** All three are falsy, but they mean different things: no value, zero, and empty text.

## Try it

A delivery note says `quantity_text = "4"` and `unit_price_text = "7.5"`. Convert both, print the total as `Total: 30.0`, then print `bool("0")` to see whether the text `"0"` counts as truthy.

Expected result:

```text
Total: 30.0
True
```

The text `"0"` is truthy because it holds one character. Only the number `0` is falsy.

## Recap

- `int()`, `float()`, `str()` and `bool()` each build a new value of the named type.
- `int()` and `float()` raise a `ValueError` if the text is not number-shaped; `int("2.5")` also fails.
- `int(2.9)` cuts off the decimals and gives `2`; it does not round.
- `None` means "no value", and its type is `NoneType`.
- Falsy values are `0`, `0.0`, `""` and `None`; nearly everything else is truthy, including `"False"`.
