Calling a function with many arguments by position quickly becomes a guessing game: which number was the temperature? Keyword arguments let you label each value, which is exactly why AI API calls read so clearly.

## Positional and keyword arguments

A **positional argument** is matched to a parameter by its place in the list. A **keyword argument** is matched by name, written `name=value`. Think of a form: you can fill boxes in order, or write each answer next to its label.

```python
def make_request(model, temperature, max_tokens):
    return f"{model} t={temperature} max={max_tokens}"

print(make_request("small-model", 0.7, 100))
print(make_request(model="small-model", max_tokens=100, temperature=0.7))
# small-model t=0.7 max=100
# small-model t=0.7 max=100
```

| Parameter | Positional call | Keyword call |
|---|---|---|
| `model` | 1st value | `model="small-model"` |
| `temperature` | 2nd value | `temperature=0.7` |
| `max_tokens` | 3rd value | `max_tokens=100` |

Both calls give the same result. With keywords, order no longer matters and a reader can tell what 0.7 means. Swap the positional values to `(0.7, "small-model", 100)` and the labels silently go wrong, so keywords also prevent mix-ups.

## Defaults and the mixing rule

Defaults make keywords optional. You then override only what you need.

```python
def make_request(model, temperature=1.0, max_tokens=256):
    return f"{model} t={temperature} max={max_tokens}"

print(make_request("small-model", max_tokens=50))
# small-model t=1.0 max=50
```

Step by step: `"small-model"` fills `model` by position, `max_tokens=50` fills that name, and `temperature` falls back to 1.0. The rule is that **positional arguments must come before keyword arguments**.

```python
make_request(model="small-model", 0.5)
# SyntaxError: positional argument follows keyword argument
```

## Keyword-only parameters

A bare `*` in the parameter list means everything after it must be passed by keyword. This protects calls where order is easy to confuse.

```python
def make_request(model, *, temperature=1.0, max_tokens=256):
    return f"{model} t={temperature} max={max_tokens}"

print(make_request("small-model", 0.5))
# TypeError: make_request() takes 1 positional argument but 2 were given
```

Writing `temperature=0.5` fixes it.

## Common mistakes

| Mistake | Error message | Fix |
|---|---|---|
| Misspelled keyword | `TypeError: make_request() got an unexpected keyword argument 'temp'` | Use the exact parameter name |
| Same value twice | `TypeError: make_request() got multiple values for argument 'model'` | Pass it once |
| Missing required value | `TypeError: make_request() missing 1 required positional argument: 'model'` | Provide it |

## Practice

Call `make_request` (the defaults version) so that `temperature` is 0.2 and the model is `"tiny"`, using keywords for both.

**Solution**

```python
def make_request(model, temperature=1.0, max_tokens=256):
    return f"{model} t={temperature} max={max_tokens}"

print(make_request(temperature=0.2, model="tiny"))
# tiny t=0.2 max=256
```

Both names are given, so order is free, and `max_tokens` keeps its default of 256.

## Key takeaways

- Positional arguments go by place; keyword arguments go by name.
- Positional arguments must come first.
- Defaults let callers set only what they care about.
- A bare `*` forces the rest to be keywords.
