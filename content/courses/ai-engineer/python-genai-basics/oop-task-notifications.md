## The brief

Your team runs an AI assistant that finishes long jobs, such as summarising a thousand documents. Users want to be told in different ways: some by email, some by SMS and some by a phone push alert. You will build a small notification system where every channel shares the same `send()` method, so the rest of the app never needs to know which channel it is using.

## What your program must do

1. Create a parent class `Notification` with an `__init__` that stores a `recipient`, and a `send(message)` method that returns `"Not implemented"`.
2. Create `EmailNotification`, `SMSNotification` and `PushNotification` classes that inherit from `Notification`.
3. Each child overrides `send(message)` to return its own text (email, SMS and push should each look different).
4. Build a list holding one object of each type.
5. Loop over the list and print the result of `send("Your report is ready")` for each one.

## Hints

- Child classes do not need their own `__init__` if they only need the parent's `recipient`.
- Use an f-string inside `send` so the recipient and message appear in the text.
- The loop must call `n.send(...)` without any `if` or `isinstance` checks.
- Add a new channel to the list at the end to prove the loop still works.

## Expected output

```text
EMAIL to ana@example.com: Your report is ready
SMS to +44 7700 900123: Your report is ready
PUSH to phone-42: Your report is ready
```

## Solution

```python
class Notification:
    def __init__(self, recipient):
        self.recipient = recipient

    def send(self, message):
        return "Not implemented"

class EmailNotification(Notification):
    def send(self, message):
        return f"EMAIL to {self.recipient}: {message}"

class SMSNotification(Notification):
    def send(self, message):
        return f"SMS to {self.recipient}: {message}"

class PushNotification(Notification):
    def send(self, message):
        return f"PUSH to {self.recipient}: {message}"

channels = [
    EmailNotification("ana@example.com"),
    SMSNotification("+44 7700 900123"),
    PushNotification("phone-42"),
]

for n in channels:
    print(n.send("Your report is ready"))
```

Walkthrough:

1. `Notification` holds what every channel shares: the recipient.
2. Each child inherits `__init__`, so `EmailNotification("ana@example.com")` stores the address without extra code.
3. Each child overrides `send`. Python finds the child's version first in the method resolution order, so the parent's "Not implemented" is never used here.
4. The list mixes three types. On each loop pass `n` is a different object, and `n.send(...)` runs that object's own method. That is polymorphism.

## Stretch goals

- Add a `SlackNotification` class and append it to the list without touching the loop.
- Make the parent `send` raise `NotImplementedError` so a forgotten override is noticed straight away.
- Write a function `notify_all(channels, message)` that returns a list of the results.
