## Why this matters

You want to print a till receipt: item names on the left, prices lined up on the right, and totals with exactly two decimal places. Joining pieces with `+` and `str()` gets messy fast, and it gives you no control over alignment. Python has a cleaner tool for this, the **f-string**, and almost every script you write from here on will use it to build messages.

## The idea

An **f-string** is a string with the letter `f` immediately before the opening quote. Inside it, anything in curly braces `{}` is worked out by Python and replaced by its value. You can put a variable or a small calculation in the braces, and no `str()` is needed.

```python
cups = 3
print(f"I ordered {cups} cups, that is {cups * 2} biscuits.")
```

This prints `I ordered 3 cups, that is 6 biscuits.`

### Format specifiers

After the expression you can add a colon and a **format specifier**: a short code that says how to show the value. The pattern is `{value:spec}`. The ones worth learning first:

| Spec | Meaning | Example | Result |
| --- | --- | --- | --- |
| `.2f` | float with 2 decimals | `{37.5:.2f}` | `37.50` |
| `,` | thousands separator | `{1250000:,}` | `1,250,000` |
| `.1%` | multiply by 100, add % | `{0.256:.1%}` | `25.6%` |
| `<10` | left-align in 10 spaces | `{"tea":<10}` | `tea       ` |
| `>8` | right-align in 8 spaces | `{12.5:>8}` | `    12.5` |
| `^9` | centre in 9 spaces | `{"tea":^9}` | `   tea   ` |
| `05d` | whole number padded with zeros to 5 digits | `{42:05d}` | `00042` |

You can combine them. `{price:>8.2f}` means "right-align in 8 spaces, with 2 decimals".

To show a real brace, double it: `f"{{cups}}"` prints `{cups}`.

## Example

Save this as `receipt.py`:

```python
# receipt.py - a small receipt built with f-strings
shop = "Chai Corner"
chai_price = 12.5
chai_count = 3
samosa_price = 18
samosa_count = 2
order_number = 42

chai_total = chai_price * chai_count
samosa_total = samosa_price * samosa_count
total = chai_total + samosa_total

print(f"{shop:^30}")
print(f"Order #{order_number:05d}")
print("-" * 30)
print(f"{'Chai':<12}{chai_count:>3} x {chai_price:>6.2f} = {chai_total:>6.2f}")
print(f"{'Samosa':<12}{samosa_count:>3} x {samosa_price:>6.2f} = {samosa_total:>6.2f}")
print("-" * 30)
print(f"{'Total':<12}{total:>18.2f}")
print(f"Tip at 10%: {total * 0.10:.2f}")
```

```text
         Chai Corner          
Order #00042
------------------------------
Chai          3 x  12.50 =  37.50
Samosa        2 x  18.00 =  36.00
------------------------------
Total                    73.50
Tip at 10%: 7.35
```

Notice three things:

1. The shop name sits in the middle of 30 spaces because of `:^30`. The numbers line up on the right because every one uses the same width, such as `:>6.2f`.
2. The labels such as `'Chai'` use single quotes inside the f-string. In Python 3.11 you cannot reuse the same quote type that wraps the f-string inside its braces.
3. The calculation `{total * 0.10:.2f}` happens inside the braces, so the tip never needed its own variable.

Your own line widths may need adjusting; the idea is that each column has a fixed width.

## Common mistakes

- **Forgetting the `f`.** `print("Total: {total}")` shows the braces and the word `total` exactly as typed. Add the `f` before the opening quote.
- **`SyntaxError` from matching quotes inside the braces.** In `f"{"Chai"}"` the inner quotes end the string early in Python 3.11. Use the other quote type inside the braces.
- **`ValueError: Unknown format code 'f' for object of type 'str'`.** You used `.2f` on text. Convert with `float()` first, as in the previous lesson.
- **Misreading `.2f`.** It rounds for display only; the variable still holds the full number.
- **Alignment that does not line up.** Alignment pads with spaces to a width, so it only looks tidy in a font where all characters are the same width, such as a terminal.
- **Missing the colon.** `{total.2f}` is an error. The colon separates the value from its format: `{total:.2f}`.

## Try it

Given `tea = "Darjeeling"`, `grams = 250` and `price = 480.5`, print one line that reads `Darjeeling, 250 g, Rs 480.50` using a single f-string with a format specifier on the price.

Expected result:

```text
Darjeeling, 250 g, Rs 480.50
```

Then change `grams` to 1250 and add a thousands separator so the line shows `1,250 g`.

## Recap

- An f-string starts with `f` and fills each `{...}` with the value of the expression inside.
- `{value:spec}` adds a format; `.2f` gives two decimals and `,` adds thousands separators.
- `<`, `>` and `^` with a number align left, right or centre in a fixed width.
- `{{` and `}}` print literal braces.
- Formatting only changes how a value is shown, not the value stored in the variable.
