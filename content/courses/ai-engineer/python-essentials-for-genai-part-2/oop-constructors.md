Setting attributes one by one after creating an object is tedious and easy to forget. A constructor solves this: it is a special method that runs automatically the moment an object is created, so every object starts out properly set up.

## The `__init__` method

In Python the constructor is called `__init__` (two underscores each side). It is a normal method with a fixed name.

```python
class Bot:
    def __init__(self, name):
        self.name = name

ava = Bot("Ava")
print(ava.name)
# Ava
```

## What happens when you call `Bot("Ava")`

1. Python creates a new, empty Bot object.
2. It calls `__init__` on that object, passing the object as `self` and `"Ava"` as `name`.
3. `self.name = name` stores the value on the object.
4. The finished object is returned and `ava` points to it.

## What is `self`?

**`self`** is the object the method is working on - "this particular bot". It is always the first parameter of a method, and Python passes it automatically. You never type it in the call.

| Part | Meaning |
| --- | --- |
| `name` (no prefix) | a temporary parameter, gone when `__init__` ends |
| `self.name` | an attribute that lives on the object |

Here is a table of what each variable holds after two bots are made:

```python
ava = Bot("Ava")
max_bot = Bot("Max")
print(ava.name, max_bot.name)
# Ava Max
```

| Variable | `self` inside `__init__` was... | `.name` |
| --- | --- | --- |
| `ava` | the Ava object | `"Ava"` |
| `max_bot` | the Max object | `"Max"` |

Same code, different `self`, so each object keeps its own data. Defaults work like in functions: `def __init__(self, name, model="demo")` makes `model` optional.

## Common mistakes

Forgetting an argument:

```python
ava = Bot()
# TypeError: Bot.__init__() missing 1 required positional argument: 'name'
```

Fix: pass the name, or give `name` a default value.

Forgetting `self.` so the value is lost:

```python
class Bot:
    def __init__(self, name):
        name = name

print(Bot("Ava").name)
# AttributeError: 'Bot' object has no attribute 'name'
```

Fix: write `self.name = name`. Also, leaving `self` out of the parameters gives `TypeError: Bot.__init__() takes 1 positional argument but 2 were given`.

## Practice

Write a `Prompt` class whose constructor takes `text` and an optional `role` (default `"user"`).

**Solution**

```python
class Prompt:
    def __init__(self, text, role="user"):
        self.text = text
        self.role = role

p = Prompt("Hi")
print(p.role, p.text)
# user Hi
```

`role` was not given, so the default was used; both values are stored on the object with `self.`.

## Key takeaways

- `__init__` runs automatically when you create an object.
- `self` is the object being built or used; Python passes it for you.
- Use `self.name = name` to keep data on the object.
- Missing constructor arguments raise `TypeError`.
