## Why this matters

Your stall sends the customer a message when an order is ready. Some customers want a text message, some want an email, and one regular wants a printed slip at the counter. You could write one big function full of `if` branches, one for each kind of customer, and edit it every time a new channel appears. **Polymorphism** is a cleaner way: each kind of object knows how to do the job in its own way, and the calling code asks them all the same question.

## The idea

**Polymorphism** means "many forms": the same method name on different objects does different things. The caller does not care which kind of object it holds, as long as the object has the method.

```python
# notifiers.py - one method name, three behaviours
class SmsNotice:
    def __init__(self, number):
        self.number = number

    def send(self, message):
        print(f"SMS to {self.number}: {message}")


class EmailNotice:
    def __init__(self, address):
        self.address = address

    def send(self, message):
        print(f"Email to {self.address}: {message}")


class CounterSlip:
    def send(self, message):
        print(f"Printed slip: {message}")


notices = [SmsNotice("98765"), EmailNotice("asha@example.com"), CounterSlip()]
for notice in notices:
    notice.send("Your chai is ready")
```

```text
SMS to 98765: Your chai is ready
Email to asha@example.com: Your chai is ready
Printed slip: Your chai is ready
```

The loop does not check what kind of object `notice` is. It calls `send`, and each object responds in its own way. Adding a `WhatsAppNotice` later means writing one new class; the loop does not change.

### Duck typing

Look closely at the three classes: none inherits from another. Python does not require that. It only asks whether the object has the method you call. This style is called **duck typing**, after the saying "if it walks like a duck and quacks like a duck, treat it as a duck". The type does not matter; the behaviour does.

Python's own types work this way. `len()` works on strings, lists and dictionaries, because each has its own way of reporting its size.

```python
# duck_len.py - the same call on different types
for thing in ["chai", [1, 2, 3], {"a": 1}]:
    print(type(thing).__name__, len(thing))
```

```text
str 4
list 3
dict 1
```

## Example

Polymorphism also works with inheritance. A parent class defines a default, and subclasses override it where they differ.

```python
# fees.py - subclasses override one method
class Order:
    def __init__(self, cups):
        self.cups = cups

    def delivery_fee(self):
        return 0


class HomeDelivery(Order):
    def delivery_fee(self):
        return 30


class OfficeDelivery(Order):
    def delivery_fee(self):
        return 0 if self.cups >= 10 else 15


orders = [Order(2), HomeDelivery(2), OfficeDelivery(4), OfficeDelivery(12)]
for order in orders:
    print(type(order).__name__, order.delivery_fee())
```

```text
Order 0
HomeDelivery 30
OfficeDelivery 15
OfficeDelivery 0
```

Things to notice:

1. The loop has no `if` on the type. Each object chooses its own fee.
2. `OfficeDelivery` uses `self.cups`, so the same class can answer differently depending on its own state.
3. A new delivery kind adds a class and leaves the loop untouched.

A common alternative is a chain such as `if kind == "home": ... elif kind == "office": ...`. It works, but every new kind forces an edit to code that was already correct.

## Common mistakes

- **`AttributeError: 'CounterSlip' object has no attribute 'send'`.** Duck typing only works if every object has the method. Check spelling: `send` and `Send` are different names.
- **Writing a long `if isinstance(...)` chain.** If you check the type to decide what to do, the behaviour probably belongs in a method on each class.
- **Methods with the same name but different parameters.** If `send(message)` on one class takes two arguments on another, the caller breaks. Keep the same signature.
- **Expecting Python to check up front.** With duck typing, a missing method only fails when the call runs. A test, or the abstract classes in the next lesson, can catch it earlier.
- **Changing what the method returns.** If one class's `delivery_fee` returns a number and another returns a string, callers cannot add them. Return the same kind of value.

## Try it

Add a class `WhatsAppNotice` with a `send` method that prints `WhatsApp: ` followed by the message. Append one to the `notices` list from the first example, without changing the loop.

Expected result: the three earlier lines print as before, followed by `WhatsApp: Your chai is ready`.

## Recap

- Polymorphism means different objects respond to the same method name in their own way.
- Callers use `object.method()` without checking the object's type.
- Duck typing means an object needs the right methods, not a particular parent class.
- Replace type-checking `if` chains with a method on each class, so new kinds only add code.
