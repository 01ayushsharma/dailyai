## The brief

Your team is building many chatbots for different clients, and the platform lead wants to know how many bots exist at any moment, because each one costs money to host. Rather than keeping a separate list, each bot should count itself the moment it is created. You will use a class variable as a shared counter and a class method to report it.

## What your program must do

1. Create a `Bot` class with a class variable `count` starting at `0`.
2. The constructor takes a `name`, stores it and adds 1 to the shared counter.
3. A class method `total_bots()` returns the current count.
4. An instance method `introduce()` returns `Hi, I am <name>`.
5. Build three bots, print one introduction and then the total.

## Hints

- Increase the counter with `Bot.count += 1` inside `__init__`.
- Class methods start with the `@classmethod` decorator and take `cls`.
- Call the class method on the class: `Bot.total_bots()`.
- The counter is shared, so do not write `self.count = 0`.

## Expected output

```text
Bots before: 0
Hi, I am Ava
Bots after: 3
```

## Solution

```python
class Bot:
    count = 0

    def __init__(self, name):
        self.name = name
        Bot.count += 1

    def introduce(self):
        return f"Hi, I am {self.name}"

    @classmethod
    def total_bots(cls):
        return cls.count

print(f"Bots before: {Bot.total_bots()}")
first = Bot("Ava")
Bot("Max")
Bot("Zoe")
print(first.introduce())
print(f"Bots after: {Bot.total_bots()}")
```

Walkthrough:

1. `count = 0` sits in the class body, so there is one counter for the whole class.
2. Before any bot exists, `Bot.total_bots()` reads `cls.count`, which is `0`.
3. Every `Bot(...)` call runs `__init__`, which stores the name on that object and adds 1 to the shared counter.
4. After three bots, the counter is `3`.
5. `introduce()` is an ordinary instance method, so it uses `self.name`.

## Stretch goals

- Keep a class-level list `all_names` and add a class method that returns it.
- Add a `retire()` method that lowers the count by one.
- Add a class method `reset_count()` that sets the counter back to zero.
