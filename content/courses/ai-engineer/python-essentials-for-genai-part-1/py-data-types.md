Every value in Python has a type, which is its kind: text, a whole number, a decimal and so on. The type decides what you can do with the value, just as you can add two numbers but cannot sensibly add a number to a sentence. Knowing the types saves you from many early errors.

## The core types

| Type | Meaning | Example |
| --- | --- | --- |
| `int` | Whole number | `42` |
| `float` | Number with a decimal point | `0.7` |
| `str` | String, meaning text | `"hello"` |
| `bool` | Boolean, True or False only | `True` |
| `NoneType` | Deliberately "nothing" | `None` |

```python
tokens = 42
temperature = 0.7
model = "demo-1"
is_ready = True
reply = None
print(type(tokens))
print(type(temperature))
print(type(model))
print(type(is_ready))
print(type(reply))
# <class 'int'>
# <class 'float'>
# <class 'str'>
# <class 'bool'>
# <class 'NoneType'>
```

Each `type(...)` call asks Python what kind of value sits in the variable. Note that `True` and `False` are capitalised and have no quotes. `None` means "no value yet", like an empty chat box waiting for a reply.

## Why "5" is not 5

Quotes change the type. `"5"` is text containing the character five; `5` is a number.

```python
print(5 == "5")
print(5 + 5)
print("5" + "5")
# False
# 10
# 55
```

Adding numbers adds them. Adding strings glues them together. Python never guesses which you meant, so they are not equal.

## Converting types

Use `int()`, `float()` and `str()` to change a value's type.

```python
count_text = "120"
count = int(count_text)
print(count + 1)
print(float("2.5"))
print("Tokens: " + str(count))
# 121
# 2.5
# Tokens: 120
```

Step by step: `int("120")` builds the number 120, so adding 1 works. `float("2.5")` builds a decimal. `str(count)` turns a number into text so it can be joined to other text. Conversion makes a new value; the original variable `count_text` is unchanged.

## Truthy and falsy, briefly

When Python needs a yes-or-no answer, some values count as False: `0`, `0.0`, empty text `""` and `None`. Nearly everything else counts as True. You can check with `bool()`:

```python
print(bool(0))
print(bool("")) 
# False
# False
```

## A preview of division

```python
print(7 / 2)
# 3.5
```

Ordinary division with `/` always gives a float (`4 / 2` is `2.0`), even when the answer is whole. The next lessons cover this properly.

## Common mistakes

- Adding text and a number: `"Tokens: " + 5` gives `TypeError: can only concatenate str (not "int") to str`. Fix it with `str(5)`.
- Converting words: `int("hello")` gives `ValueError: invalid literal for int() with base 10: 'hello'`. Only number-looking text converts.
- Converting a decimal string with `int`: `int("2.5")` gives the same `ValueError`. Use `float("2.5")`.
- Writing `true` in lowercase gives `NameError: name 'true' is not defined`. Use `True`.

## Practice

The text `"250"` is stored in `budget_text`. Convert it to a number, add 50 and print the result.

**Solution**

```python
budget_text = "250"
budget = int(budget_text)
print(budget + 50)
# 300
```

`int()` turns the text into the whole number 250. Then `+ 50` is real addition, giving 300. Without the conversion, Python would raise a `TypeError`.

## Key takeaways

- The five basic types are `int`, `float`, `str`, `bool` and `NoneType`.
- `type()` shows a value's type; quotes make something a string.
- `int()`, `float()` and `str()` convert between types.
- `0`, `""` and `None` are falsy; most other values are truthy.
- Text and numbers cannot be added without converting.
