## The brief

A fintech start-up wants a tiny wallet that an AI billing assistant can use to pay for API credits. The wallet keeps a balance and a history of everything that happened. Withdrawing more than the balance must not crash the program; it should be refused politely and recorded. This project practises instance variables, methods that change state and simple error handling.

## What your program must do

1. Create a `Wallet` class with an `owner` and a starting `balance` (default `0`).
2. Keep a `history` list of text entries, created fresh for every wallet.
3. `deposit(amount)` adds money; amounts of zero or less are refused.
4. `withdraw(amount)` removes money only when there is enough, otherwise it refuses and records the failure.
5. Print the history at the end, one entry per line.

## Hints

- Create `self.history = []` inside `__init__`, never outside.
- Both methods can return `True` or `False` to say whether they worked.
- Use an f-string for entries, for example `f"Deposited {amount}"`.
- Check the bad cases first, then do the real work.

## Expected output

```text
Balance: 50
Balance: 80
Refused: not enough funds
History:
Deposited 50
Deposited 30
Failed withdrawal of 200
```

## Solution

```python
class Wallet:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.history = []

    def deposit(self, amount):
        if amount <= 0:
            return False
        self.balance += amount
        self.history.append(f"Deposited {amount}")
        return True

    def withdraw(self, amount):
        if amount <= 0 or amount > self.balance:
            self.history.append(f"Failed withdrawal of {amount}")
            return False
        self.balance -= amount
        self.history.append(f"Withdrew {amount}")
        return True

wallet = Wallet("Priya")
wallet.deposit(50)
print(f"Balance: {wallet.balance}")
wallet.deposit(30)
print(f"Balance: {wallet.balance}")

if not wallet.withdraw(200):
    print("Refused: not enough funds")
print("History:")
print("\n".join(wallet.history))
```

Walkthrough:

1. `__init__` stores the owner, the balance and a new empty history list for this wallet only.
2. `deposit` rejects non-positive amounts, otherwise raises the balance and logs the action.
3. `withdraw` combines both bad cases in one check; a failure is logged but the balance never changes.
4. The calls at the bottom deposit 50 then 30, try to withdraw 200 and get refused.
5. Joining `wallet.history` with newlines prints each entry on its own line.

## Stretch goals

- Raise a `ValueError("Insufficient funds")` instead of returning `False`, and catch it with `try/except`.
- Add a `transfer(other_wallet, amount)` method that moves money between two wallets.
- Store each history entry as a dict with `type` and `amount` keys instead of a string.
