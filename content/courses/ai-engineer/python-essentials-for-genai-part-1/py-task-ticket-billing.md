## The brief

A small cinema wants a billing helper for its ticket desk. Staff type in how many tickets of each type a customer wants, and the program prints a tidy receipt. Groups of five or more tickets get a 10% discount. Because the cinema may add new ticket types later, the function should accept any ticket type as a keyword argument.

## What your program must do

1. Keep a dictionary of prices: adult 12.00, child 7.50, senior 9.00.
2. Write `print_receipt(**quantities)` that accepts ticket types as keyword arguments, such as `adult=2, child=3`.
3. Print one line per ticket type with the quantity and line cost.
4. Apply a 10% discount when the total number of tickets is 5 or more.
5. Print the subtotal, the discount and the final total with two decimal places, and return the total.

## Hints

- `**quantities` arrives as a dictionary, so `quantities.items()` gives you each type and count.
- `sum(quantities.values())` counts all the tickets.
- Format money with an f-string such as `{cost:.2f}`.
- Keep the discount in a variable that is 0 when it does not apply.

## Expected output

```text
--- Receipt ---
2 x adult: 24.00
3 x child: 22.50
Subtotal: 46.50
Group discount: -4.65
Total: 41.85
--- Receipt ---
1 x senior: 9.00
Subtotal: 9.00
Group discount: -0.00
Total: 9.00
```

## Solution

```python
PRICES = {"adult": 12.0, "child": 7.5, "senior": 9.0}

def print_receipt(**quantities):
    print("--- Receipt ---")
    subtotal = 0
    for kind, qty in quantities.items():
        cost = PRICES[kind] * qty
        subtotal += cost
        print(f"{qty} x {kind}: {cost:.2f}")
    discount = 0
    if sum(quantities.values()) >= 5:
        discount = subtotal * 0.10
    total = subtotal - discount
    print(f"Subtotal: {subtotal:.2f}")
    print(f"Group discount: -{discount:.2f}")
    print(f"Total: {total:.2f}")
    return total

print_receipt(adult=2, child=3)
print_receipt(senior=1)
```

How it works:

1. The call `print_receipt(adult=2, child=3)` puts `{"adult": 2, "child": 3}` into `quantities`.
2. The loop looks up each price, multiplies by the quantity and adds it to `subtotal`.
3. `sum(quantities.values())` is 5, so the discount becomes 10% of 46.50.
4. The second call has one ticket, so the discount stays 0 and the line shows `-0.00`.

## Stretch goals

- Hide the discount line when the discount is zero.
- Raise a `KeyError` with a friendly message for an unknown ticket type.
- Add a `student_discount` keyword with a default of 0 that takes extra money off.
