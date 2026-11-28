A class is a blueprint and an object is one thing built from it. Think of a cookie cutter and the cookies: one cutter, as many cookies as you like, and each cookie can have its own icing.

## Your first class

```python
class Bot:
    pass

ava = Bot()
max_bot = Bot()
print(type(ava))
print(ava is max_bot)
# <class '__main__.Bot'>
# False
```

Step by step:

1. `class Bot:` tells Python to create a new blueprint called `Bot`. By convention class names use PascalCase (each word capitalised).
2. `pass` means "nothing inside yet" - Python needs at least one line in the body.
3. `Bot()` builds a new object from the blueprint. We say we **instantiate** the class, and the object is an **instance**.
4. `ava is max_bot` is `False`: two calls make two separate objects, even though they share a blueprint.

## Adding attributes and a method

An **attribute** is a variable stored on an object. A **method** is a function defined inside a class. We write them with a dot.

```python
class Bot:
    def greet(self):
        return "Hello, I am a bot"

ava = Bot()
ava.name = "Ava"
print(ava.name)
print(ava.greet())
# Ava
# Hello, I am a bot
```

`ava.name = "Ava"` sticks a label on that one object. `ava.greet()` calls the method. Notice that `greet` is defined with one parameter, `self`, but we passed nothing. Python fills it in for us: `ava.greet()` really means "run `greet` with `ava` as `self`". The next lesson explains `self` fully.

## What each name holds

| Name | Holds |
| --- | --- |
| `Bot` | the class (the blueprint) |
| `ava` | a reference to one Bot object in memory |
| `max_bot` | a reference to a different Bot object |

Variables do not contain the object itself; they point to it. If you write `other = ava`, both names point at the same object, and no new bot is created.

## What if you change it?

If you rename the class, every `Bot()` call must change too. If you add `ava.name` but not to `max_bot`, then `max_bot.name` fails - setting attributes one by one is easy to forget, which is why constructors exist (next lesson).

## Common mistakes

- Forgetting the brackets: `ava = Bot` stores the class itself, not an object.
- Reading an attribute that was never set:

```python
class Bot:
    pass

ava = Bot()
print(ava.name)
# AttributeError: 'Bot' object has no attribute 'name'
```

Fix: set the attribute first, or better, set it in a constructor.

## Practice

Create a class `Prompt`, make one object, give it a `text` attribute and print it.

**Solution**

```python
class Prompt:
    pass

p = Prompt()
p.text = "Explain tokens simply"
print(p.text)
# Explain tokens simply
```

We made the blueprint, built one object from it, then attached an attribute and read it back.

## Key takeaways

- `class Name:` defines a blueprint; `Name()` builds an object.
- Attributes hold data, methods are functions inside the class.
- Variables point to objects; two calls create two separate objects.
- Reading a missing attribute raises `AttributeError`.
