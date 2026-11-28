So far every variable belonged to one object. Sometimes information belongs to the whole blueprint instead: how many bots exist, or the default model name every bot shares. That is what class variables and class methods are for.

## Class variables

A **class variable** is defined in the class body, outside any method. It is shared by every object, like a notice board in a school that all pupils can read.

```python
class Bot:
    model = "demo-model"

    def __init__(self, name):
        self.name = name

ava = Bot("Ava")
max_bot = Bot("Max")
print(ava.model, max_bot.model)
Bot.model = "demo-v2"
print(ava.model, max_bot.model)
# demo-model demo-model
# demo-v2 demo-v2
```

Changing `Bot.model` once changed what every bot sees. Python looks for `ava.model` on the object first, then falls back to the class.

## Instance variable versus class variable

| | Instance variable | Class variable |
| --- | --- | --- |
| Defined | `self.x = ...` in a method | in the class body |
| Belongs to | one object | the class, shared by all |
| Change it with | `obj.x = ...` | `ClassName.x = ...` |
| Typical use | name, history | counters, defaults, settings |

## Class methods

A **class method** works with the class rather than one object. You mark it with the `@classmethod` decorator and its first parameter is `cls` (the class itself), not `self`.

```python
class Bot:
    count = 0

    def __init__(self, name):
        self.name = name
        Bot.count += 1

    @classmethod
    def how_many(cls):
        return cls.count

Bot("Ava")
Bot("Max")
print(Bot.how_many())
# 2
```

Each `Bot(...)` runs `__init__`, which adds 1 to the shared counter. `Bot.how_many()` needs no object at all.

## Common mistakes

Mutable class variables are shared by everyone, which surprises beginners:

```python
class Bot:
    history = []

a = Bot()
b = Bot()
a.history.append("hi")
print(b.history)
# ['hi']
```

Fix: create the list per object with `self.history = []` in `__init__`. Another trap is `ava.count = 5`, which does not change the shared counter - it creates a new instance variable on `ava` that hides the class one. Change shared data through the class name.

## Practice

Add a class variable `species = "robot"` to `Bot` and print it from the class itself.

**Solution**

```python
class Bot:
    species = "robot"

print(Bot.species)
# robot
```

Class variables can be read straight from the class without creating any object.

## Key takeaways

- Class variables are shared by all objects; instance variables are per object.
- `@classmethod` methods receive `cls` and work with class-level data.
- Update shared data through `ClassName.x`.
- Never use a mutable class variable for per-object data.
