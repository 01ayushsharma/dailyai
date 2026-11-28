## The brief

You are building the checkout for a small online store that sells AI books and course vouchers. The store gives tiered discounts: the bigger the basket, the bigger the saving. Members get a little extra. Your program asks for the cart total and membership, then prints the final price.

## What your program must do

1. Ask for the cart total with `input()` and convert it to a number with `float()`.
2. Ask whether the customer is a member (`yes` or `no`).
3. Choose a discount rate: 20% for totals of 200 or more, 10% for 100 or more, 5% for 50 or more, otherwise 0%.
4. Members get an extra 5% on top (so add 5 to the percentage).
5. Print the discount percentage and the final price with two decimal places.

## Hints

- Use `if` / `elif` / `else` and test the biggest threshold first.
- Store the discount as a whole number such as `10`, then calculate `total * discount / 100`.
- `answer.lower() == "yes"` works whatever capital letters the user types.
- In an f-string, `{price:.2f}` shows two decimal places.

## Expected output

```text
Cart total: 120
Are you a member? yes
Discount: 15%
Final price: 102.00
```

## Solution

```python
total = float(input("Cart total: "))
member = input("Are you a member? ").lower() == "yes"

if total >= 200:
    discount = 20
elif total >= 100:
    discount = 10
elif total >= 50:
    discount = 5
else:
    discount = 0

if member:
    discount += 5

final_price = total - total * discount / 100

print(f"Discount: {discount}%")
print(f"Final price: {final_price:.2f}")
```

Walkthrough:

1. `float(input(...))` turns the typed text `"120"` into the number `120.0`.
2. `.lower() == "yes"` produces `True` or `False`, stored in `member`.
3. The first chain checks 200 (no), then 100 (yes), so `discount` is 10 and the rest is skipped.
4. `member` is true, so `discount += 5` makes it 15.
5. `120 * 15 / 100` is 18, so the final price is 102.00.

## Stretch goals

- Add a 25% tier for totals of 500 or more.
- Refuse a negative total by printing a message instead of a price.
- Print how much money the customer saved.
