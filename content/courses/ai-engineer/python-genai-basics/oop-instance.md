Instance variables and instance methods are the everyday workhorses of OOP. An **instance variable** belongs to one object, like a name tag on one person. An **instance method** is a method that works on that object's data through `self`.

## Instance variables

```python
class ChatBot:
    def __init__(self, name):
        self.name = name
        self.history = []

ava = ChatBot("Ava")
max_bot = ChatBot("Max")
ava.history.append("Hi")
print(ava.history)
print(max_bot.history)
# ['Hi']
# []
```

Each call to `__init__` creates a fresh list for that object, so Ava's history is not Max's. Think of each object as a separate notebook.

## Instance methods that change state

An instance method can read and update the object's variables. The object's data is its **state**.

```python
class ChatBot:
    def __init__(self, name):
        self.name = name
        self.history = []

    def say(self, text):
        self.history.append(text)
        return f"{self.name}: {text}"

    def message_count(self):
        return len(self.history)

ava = ChatBot("Ava")
print(ava.say("Hello"))
ava.say("How can I help?")
print(ava.message_count())
# Ava: Hello
# 2
```

What Python does for `ava.say("Hello")`:

1. Finds the method `say` on the `ChatBot` class.
2. Calls it with `self = ava` and `text = "Hello"`.
3. Inside, `self.history` is Ava's list, so the text is appended there.

| Name | Where it lives | Lifetime |
| --- | --- | --- |
| `text` | local parameter | until the method ends |
| `self.history` | on the object | as long as the object exists |

Methods can also call each other with `self.other_method()`. Changing `self.history` inside `say` changes the object for every later call, which is what makes objects useful for remembering a conversation.

## Common mistakes

Forgetting `self` in the definition:

```python
class ChatBot:
    def say(text):
        return text

ChatBot().say("Hi")
# TypeError: ChatBot.say() takes 1 positional argument but 2 were given
```

Fix: `def say(self, text):`. Forgetting `self.` when using an attribute:

```python
def message_count(self):
    return len(history)
# NameError: name 'history' is not defined
```

Fix: `len(self.history)`.

## Practice

Add a `clear()` method to `ChatBot` that empties the history.

**Solution**

```python
def clear(self):
    self.history = []
```

Inside the class, this assigns a brand new empty list to that object's `history`, leaving other bots untouched.

## Key takeaways

- Instance variables (`self.x`) belong to one object each.
- Instance methods take `self` first and can read or change the object's state.
- Objects made from the same class do not share instance data.
- Always use `self.` to reach attributes inside methods.
