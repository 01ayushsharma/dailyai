## The brief

An online shop has a `ShoppingCart` class, but printing it shows a meaningless memory address, and nobody can ask how many items it holds. You will make the cart behave like a proper Python object. It should print nicely for customers, show a precise form for developers, report its size with `len()` and let you loop over its items.

## What your program must do

1. Create `ShoppingCart` with an `__init__` that starts with an empty list `items`, and an `add(name, price)` method that stores a `(name, price)` tuple.
2. Add `__len__` so `len(cart)` returns the number of items.
3. Add `__str__` returning text such as `Cart with 2 items, total 7.5`.
4. Add `__repr__` returning `ShoppingCart(items=[...])` using the list.
5. Add `__iter__` so a `for` loop over the cart gives each tuple.

## Hints

- The total is `sum(price for name, price in self.items)`.
- `__iter__` can simply return `iter(self.items)`.
- Use `len(self)` inside `__str__` to reuse your `__len__`.
- Remember to `return` strings, not print them.

## Expected output

```text
2
Cart with 2 items, total 7.5
ShoppingCart(items=[('tea', 3.0), ('cake', 4.5)])
tea 3.0
cake 4.5
```

## Solution

```python
class ShoppingCart:
    def __init__(self):
        self.items = []

    def add(self, name, price):
        self.items.append((name, price))

    def __len__(self):
        return len(self.items)

    def __str__(self):
        total = sum(price for name, price in self.items)
        return f"Cart with {len(self)} items, total {total}"

    def __repr__(self):
        return f"ShoppingCart(items={self.items})"

    def __iter__(self):
        return iter(self.items)

cart = ShoppingCart()
cart.add("tea", 3.0)
cart.add("cake", 4.5)

print(len(cart))
print(cart)
print(repr(cart))
for name, price in cart:
    print(name, price)
```

Walkthrough:

1. `len(cart)` makes Python call `cart.__len__()`, which returns 2.
2. `print(cart)` calls `__str__`. It uses `len(self)`, which calls `__len__` again, then adds up the prices.
3. `repr(cart)` calls `__repr__` and shows the raw list for developers.
4. The `for` loop calls `__iter__` once, then takes items one by one from the iterator it returns.

## Stretch goals

- Add `__add__` so two carts can be combined into a new cart with `cart1 + cart2`.
- Add `__contains__` so `"tea" in cart` works.
- Add `__eq__` so two carts with the same items compare as equal.
