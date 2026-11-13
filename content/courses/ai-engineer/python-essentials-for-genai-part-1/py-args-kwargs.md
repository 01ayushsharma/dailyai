Sometimes you do not know how many values a caller will send: three prompts, ten, or none. `*args` and `**kwargs` let one function accept any number of extra arguments, and they are how wrappers pass options through to other functions.

## *args: extra positional arguments

Think of a shopping bag: put in as many items as you like, and the function receives them all together. A star before a parameter name collects the extra positional arguments into a **tuple**. The name `args` is only a convention.

```python
def count_tokens(*args):
    print(args)
    return sum([len(text.split()) for text in args])

print(count_tokens("hello world", "good morning everyone"))
# ('hello world', 'good morning everyone')
# 5
```

Walkthrough: both strings land in `args` as a tuple. The comprehension counts words in each (2 and 3), and `sum` returns 5. Call `count_tokens()` with nothing and `args` is an empty tuple `()`, so the result is 0.

## **kwargs: extra keyword arguments

Two stars collect extra keyword arguments into a **dictionary**: names become keys, values become values.

```python
def show_options(**kwargs):
    print(kwargs)

show_options(model="small", temperature=0.5)
# {'model': 'small', 'temperature': 0.5}
```

| Syntax | Collects | Type inside | Example call |
|---|---|---|---|
| `*args` | Extra positional | tuple | `f(1, 2, 3)` |
| `**kwargs` | Extra keyword | dict | `f(a=1, b=2)` |

## Order and unpacking

When mixing, the order is: normal parameters, then `*args`, then `**kwargs`. The stars also work in a call to **unpack** a collection into separate arguments.

```python
def call_model(prompt, *stops, **options):
    return f"{prompt} | stops={stops} | options={options}"

settings = {"temperature": 0.2, "max_tokens": 50}
print(call_model("Hi", "END", "STOP", **settings))
# Hi | stops=('END', 'STOP') | options={'temperature': 0.2, 'max_tokens': 50}
```

Step by step: `"Hi"` fills `prompt`. `"END"` and `"STOP"` are extra positional values and go into `stops`. `**settings` spreads the dictionary into keyword arguments, which land in `options`.

## Forwarding options

A **wrapper** is a function that adds a little behaviour then passes everything on.

```python
def send(prompt, model="small", temperature=1.0):
    return f"{model}/{temperature}: {prompt}"

def logged_send(prompt, **options):
    print("sending:", prompt)
    return send(prompt, **options)

print(logged_send("Hello", temperature=0.3))
# sending: Hello
# small/0.3: Hello
```

`logged_send` does not need to know the options; it forwards them to `send`.

## Common mistakes

| Mistake | Error message | Fix |
|---|---|---|
| `*args` after `**kwargs` | `SyntaxError: arguments cannot follow var-keyword argument` | Put `*args` first |
| Positional into `**kwargs`-only function | `TypeError: show_options() takes 0 positional arguments but 1 was given` | Use `name=value` |
| Forgetting `**` when forwarding | The dict arrives as one value | Write `**options` |

## Practice

Write `total(*numbers)` returning the sum of any amount of numbers, and print `total(1, 2, 3)`.

**Solution**

```python
def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
# 6
```

`numbers` is the tuple `(1, 2, 3)`, and `sum` adds it up.

## Key takeaways

- `*args` gathers extra positional values into a tuple.
- `**kwargs` gathers extra keyword values into a dict.
- Order: normal parameters, `*args`, `**kwargs`.
- `*` and `**` in a call unpack collections into arguments.
