Special methods, often called dunder methods (short for "double underscore"), are methods like `__init__` that Python calls for you. They let your own objects work with `print`, `len`, `+` and `==` just like built-in types.

## The idea: teaching Python your object's manners

Think of a new colleague. If nobody tells them how to introduce themselves, they just say "I am a person object at desk 4F2A". Dunder methods are where you write the proper introduction. You never call them by name; Python calls them when you use the matching syntax.

Without them, printing an object is not helpful. Add `__str__` and `__repr__` and it improves:

```python
class Prompt:
    def __init__(self, text):
        self.text = text
    def __str__(self):
        return f"Prompt: {self.text}"
    def __repr__(self):
        return f"Prompt({self.text!r})"

p = Prompt("Hello AI")
print(p)         # Prompt: Hello AI
print(repr(p))   # Prompt('Hello AI')
print([p])       # [Prompt('Hello AI')]
```

Step by step: `print(p)` makes Python call `p.__str__()`. `repr(p)` calls `p.__repr__()`. Printing a list uses `__repr__` for each item. Without both methods, `print(p)` shows `<__main__.Prompt object at 0x000001F2A3B4C5D0>`, with an address that changes every run.

| | `__str__` | `__repr__` |
|---|---|---|
| Audience | Users | Developers |
| Used by | `print`, `str`, f-strings | `repr`, lists, debugger |
| Goal | Readable | Unambiguous, looks like code |
| If missing | Falls back to `__repr__` | Shows the ugly address |

A good `__repr__` makes debugging agents and message objects much easier.

## More dunder methods

| You write | Python calls |
|---|---|
| `print(obj)` | `obj.__str__()` |
| `len(obj)` | `obj.__len__()` |
| `a + b` | `a.__add__(b)` |
| `a == b` | `a.__eq__(b)` |
| `x in obj` | `obj.__contains__(x)` |
| `for x in obj` | `obj.__iter__()` |

```python
class Prompt:
    def __init__(self, text):
        self.text = text
    def __len__(self):
        return len(self.text.split())
    def __add__(self, other):
        return Prompt(self.text + " " + other.text)
    def __eq__(self, other):
        return self.text == other.text

a = Prompt("Hello AI")
print(len(a))                   # 2
print((a + Prompt("hi")).text)  # Hello AI hi
print(a == Prompt("Hello AI"))  # True
```

If you remove `__len__`, `len(a)` fails. If `__add__` returned a plain string, `a + b` would give a string instead of a `Prompt`.

## Common mistakes

- **Using `+` with no `__add__`:**

```python
class Box:
    pass

Box() + Box()
# TypeError: unsupported operand type(s) for +: 'Box' and 'Box'
```

Fix it by defining `__add__`.
- **Returning a non-string from `__str__`.** `return 42` gives `TypeError: __str__ returned non-string (type int)`. Return text, for example `str(42)`.
- **Printing instead of returning.** If `__str__` only calls `print(...)`, it returns `None` and you get the same TypeError.
- **Calling `__len__` directly.** Write `len(obj)`, not `obj.__len__()`.

## Practice

Make a `Playlist` class that holds a list of songs, with a `__len__` returning the number of songs and a `__str__` returning `Playlist of 2 songs`.

**Solution**

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs
    def __len__(self):
        return len(self.songs)
    def __str__(self):
        return f"Playlist of {len(self)} songs"

mix = Playlist(["Intro", "Outro"])
print(len(mix))  # 2
print(mix)       # Playlist of 2 songs
```

`__str__` uses `len(self)`, which calls `__len__` for you.

## Key takeaways

- Dunder methods are called by Python when you use normal syntax.
- `__str__` is for users, `__repr__` is for developers.
- `__len__`, `__add__` and `__eq__` give your objects `len()`, `+` and `==`.
- Always return the right kind of value, for example a string from `__str__`.
