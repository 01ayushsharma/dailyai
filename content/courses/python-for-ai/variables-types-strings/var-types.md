## Why this matters

A shop till treats `40` and `"40"` very differently. The number 40 can be added to another price; the text "40" is only two characters, a 4 and a 0. If your program mixes them up, you get either an error or a result that looks right but is wrong. Python keeps track of this difference with **types**, and learning the four basic ones early saves hours of confusion.

## The idea

Every value in Python has a **type**: the kind of thing it is, which decides what you can do with it. The built-in function `type()` tells you the type of any value.

| Type | What it holds | Examples |
| --- | --- | --- |
| `int` | a whole number, positive, negative or zero | `40`, `-3`, `0` |
| `float` | a number with a decimal point | `4.5`, `0.25`, `-1.0` |
| `str` | **string**: text, written inside quotes | `"masala chai"`, `'40'` |
| `bool` | **boolean**: only `True` or `False` | `True`, `False` |

Some details that matter:

- An `int` has no decimal point. `4` is an `int`; `4.0` is a `float`, even though they are worth the same.
- A `str` is anything inside quotes, even digits. `"40"` is text.
- A `bool` is an answer to a yes-or-no question. `True` and `False` start with a capital letter and have no quotes.
- The type belongs to the **value**, not to the name. After `x = 5` and then `x = "five"`, the name `x` holds a `str`. Python allows this, but changing a variable's type in a script usually confuses readers.

Types decide what an operator does. The `+` sign adds two numbers, but it joins two strings together. Python does not guess which one you meant.

## Example

Save this as `chai_order.py` and run it. The first group of lines stores one value of each type, and the second group asks Python for their types:

```python
# chai_order.py - the four basic types in one order
item = "masala chai"
cups = 3
price_rupees = 12.5
is_takeaway = True

print(item, cups, price_rupees, is_takeaway)
print(type(item))
print(type(cups))
print(type(price_rupees))
print(type(is_takeaway))

print(cups + cups)
print("3" + "3")
print(3 == "3")
print(cups * price_rupees)
```

```text
masala chai 3 12.5 True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
6
33
False
37.5
```

The word **class** in the output is how Python describes a type; for now, read `<class 'int'>` as "the type int".

Notice three things:

1. `cups + cups` adds two `int` values and gives `6`. `"3" + "3"` joins two strings and gives `33`. The characters look the same, but the types decide the behaviour.
2. `3 == "3"` asks "are these equal?" and the answer is `False`, because a number is never equal to text. The answer itself is a `bool`.
3. Multiplying an `int` by a `float` gives a `float`: `3 * 12.5` is `37.5`. If one side of a calculation is a `float`, so is the result.

### What each type is for

- Use `int` for counting things: cups, days, plants.
- Use `float` for measuring things: prices, temperatures, weights.
- Use `str` for names, messages and any text, including things that look like numbers but are not used in sums, such as a phone number or a postcode.
- Use `bool` for yes-or-no facts: `is_takeaway`, `is_hot`, `has_milk`.

## Common mistakes

- **Putting quotes around a number.** `cups = "3"` stores text, so `cups + 1` fails with `TypeError: can only concatenate str (not "int") to str`. Remove the quotes, or convert it as the next lesson shows.
- **Writing `true` or `false` in lowercase.** Python reports `NameError: name 'true' is not defined`. Write `True` and `False`.
- **Putting quotes around `True`.** `"True"` is a string, not a bool. It prints the same, so the mistake hides until a later step misbehaves.
- **Expecting `10 / 2` to be an `int`.** Division with `/` always gives a `float`, so you get `5.0`. The operators lesson later in this module covers `//` for whole-number division.
- **Using a float for something you count.** A value like `3.0` cups looks odd in a message. If it is counted, store it as an `int`.
- **Typing a number with a thousands comma.** `price = 1,200` does not make 1200. Python reads it as two values, not an error, which surprises people. Type `1200`, or `1_200` if you want a visible separator.

## Try it

Predict the type of each value, then check with `type()`: `"7"`, `7`, `7.0`, `False`, `7 > 3`. Write one `print(type(...))` line for each.

Expected result:

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
<class 'bool'>
```

The last one is `bool` because a comparison such as `7 > 3` produces `True` or `False`.

## Recap

- Every value has a type: `int` for whole numbers, `float` for decimals, `str` for text and `bool` for `True` or `False`.
- `type(value)` shows the type of any value.
- Quotes make a value a string, so `"3"` and `3` are different and never equal.
- The same operator can behave differently by type: `+` adds numbers but joins strings.
- A calculation that includes a `float` produces a `float`.
