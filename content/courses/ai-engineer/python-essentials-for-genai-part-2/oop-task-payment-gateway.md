## The brief

A small shop wants to accept payments, but it has not yet decided between two providers, "FastPay" and "SafeCard". You are asked to design the blueprint first. Every gateway must be able to authorise a payment (check the money is available), capture it (take the money) and refund it. Using an abstract base class, you will make sure no provider can be added with a method missing.

## What your program must do

1. Define an abstract class `PaymentGateway` with abstract methods `authorise(amount)`, `capture(amount)` and `refund(amount)`.
2. Create `FastPay` and `SafeCard` classes that implement all three methods, each returning a string that names the provider.
3. Write a function `checkout(gateway, amount)` that prints the results of authorise and capture.
4. Run `checkout` with both providers for an amount of 25, then print one refund from `FastPay`.

## Hints

- Import with `from abc import ABC, abstractmethod`.
- The abstract methods only need `pass` as a body.
- `checkout` should accept any gateway, so do not mention `FastPay` inside it.
- A subclass must define every abstract method before Python lets you create it.

## Expected output

```text
FastPay authorised 25
FastPay captured 25
SafeCard authorised 25
SafeCard captured 25
FastPay refunded 25
```

## Solution

```python
from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    @abstractmethod
    def authorise(self, amount): pass
    @abstractmethod
    def capture(self, amount): pass
    @abstractmethod
    def refund(self, amount): pass

class FastPay(PaymentGateway):
    def authorise(self, amount): return f"FastPay authorised {amount}"
    def capture(self, amount): return f"FastPay captured {amount}"
    def refund(self, amount): return f"FastPay refunded {amount}"

class SafeCard(PaymentGateway):
    def authorise(self, amount): return f"SafeCard authorised {amount}"
    def capture(self, amount): return f"SafeCard captured {amount}"
    def refund(self, amount): return f"SafeCard refunded {amount}"

def checkout(gateway, amount):
    print(gateway.authorise(amount))
    print(gateway.capture(amount))

checkout(FastPay(), 25)
checkout(SafeCard(), 25)
print(FastPay().refund(25))
```

Walkthrough:

1. `PaymentGateway` lists three abstract methods. It is the contract.
2. `FastPay` and `SafeCard` define all three, so Python allows objects of both.
3. `checkout` only uses the contract names, so any future gateway that follows the blueprint works with it.
4. If a gateway skipped `refund`, Python would refuse to create it with `TypeError: Can't instantiate abstract class ... with abstract method refund`.

## Stretch goals

- Delete `refund` from `SafeCard` and read the TypeError, then catch it with `try` and `except TypeError`.
- Add a normal (non-abstract) method `receipt(amount)` to the parent that all gateways share.
- Add a third provider and run `checkout` with it.
