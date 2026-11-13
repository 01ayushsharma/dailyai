Almost every AI library you will meet - OpenAI and Anthropic SDKs, LangChain, Pydantic, PyTorch - is built from classes. Before we learn the syntax, let us see the problem classes solve, so the syntax feels like a relief rather than a puzzle.

## The messy version

Imagine you are building two chatbots. With only dicts and functions, you might write this:

```python
bot1 = {"name": "Ava", "messages": 0}
bot2 = {"name": "Max", "messages": 0}

def send(bot, text):
    bot["messages"] += 1
    return f"{bot['name']}: {text}"

print(send(bot1, "Hello"))
print(bot1["messages"])
# Ava: Hello
# 1
```

It works, but nothing stops you writing `bot1["mesages"]` (a typo), and nothing ties `send` to bots. Any function could be called with the wrong data, and the data and the behaviour live in different places.

## The idea: a blueprint

Think of an architect's blueprint. The blueprint is not a house, but it describes what every house has (walls, doors) and what you can do with it (open the door). From one blueprint you can build many houses.

A **class** is a blueprint in Python. An **object** is one thing built from it. A class bundles two things together:

- **Attributes** - the data (a bot's name, its message count).
- **Methods** - the functions that work on that data (send a message).

## The same program with a class

```python
class Bot:
    def __init__(self, name):
        self.name = name
        self.messages = 0

    def send(self, text):
        self.messages += 1
        return f"{self.name}: {text}"

bot1 = Bot("Ava")
print(bot1.send("Hello"))
print(bot1.messages)
# Ava: Hello
# 1
```

Do not worry about every word yet - the next lessons explain each line slowly. Notice what changed: the data and the behaviour now travel together, and `bot1.send(...)` reads like plain English.

## Why this matters for AI

When you write `client = OpenAI()` or `model = nn.Linear(4, 2)`, you are creating objects. The object remembers its settings (your model name, your weights) and offers methods (`client.chat...`, `model(...)`). Agents are the same: an agent object holds a name, a goal and a memory, and has methods like `run()`.

| Dicts and functions | Classes |
| --- | --- |
| Data and behaviour are separate | Data and behaviour live together |
| Typos in keys fail late or silently | Methods have clear names and structure |
| Hard to make many similar things | One blueprint, many objects |

## Common mistakes

- Thinking OOP is "advanced". It is just organisation, and you have already used objects: every string and list is one (`"hi".upper()` is a method call).
- Using classes for everything. A small helper function is still fine as a function.

## Practice

In your head, list the attributes and methods for a `Song` class (a music app). Then check your thinking below.

**Solution**

Attributes: `title`, `artist`, `seconds`. Methods: `play()`, `describe()`. The attributes describe what a song is, the methods describe what you can do with it.

## Key takeaways

- A class is a blueprint; an object is one thing built from it.
- Attributes are data, methods are functions that belong to the class.
- Classes keep related data and behaviour in one place.
- AI SDKs and agent frameworks are made of classes, so this skill pays off quickly.
