## Why this matters

The built-in `print` accepts any number of values: `print("a")`, `print("a", "b", "c")`. Your own functions so far take a fixed number of arguments. Sometimes you do not know how many will arrive: the prices on a bill, the settings for a model, or whatever options a caller wants to pass along to another function. Python has two small symbols for this, `*` and `**`, and you will see them constantly in AI libraries. This lesson assumes you know positional, keyword and default arguments.

## The idea

### *args collects extra positional arguments

A single star in front of a parameter name collects any number of extra positional arguments into a **tuple**. By convention the name is `args`.

```python
# varargs.py - collect any number of values
def total_bill(*prices):
    print("received:", prices)
    return sum(prices)

print(total_bill(15, 20))
print(total_bill(15, 20, 40, 10))
print(total_bill())
```

```text
received: (15, 20)
35
received: (15, 20, 40, 10)
85
received: ()
0
```

Inside the function, `prices` is an ordinary tuple, so you can loop over it, use `len` and `sum`. With no arguments it is an empty tuple.

### **kwargs collects extra keyword arguments

A double star collects any extra keyword arguments into a **dictionary**. The keys are the argument names as strings. By convention the name is `kwargs`, short for "keyword arguments".

```python
# varkwargs.py - collect named options
def show_settings(**settings):
    print(settings)
    for key, value in settings.items():
        print(key, "=", value)

show_settings(temperature=0.7, max_words=50)
```

```text
{'temperature': 0.7, 'max_words': 50}
temperature = 0.7
max_words = 50
```

You can combine required parameters, `*args` and `**kwargs` in one function, in this order: normal parameters, `*args`, then `**kwargs`.

```python
# combined.py - all three kinds together
def log_order(customer, *items, **details):
    print(customer, items, details)

log_order("Asha", "tea", "samosa", table=4, paid=True)
```

```text
Asha ('tea', 'samosa') {'table': 4, 'paid': True}
```

### Spreading with * and ** in a call

The same symbols work in the other direction. Placing `*` before a list or tuple in a call spreads its items out as separate positional arguments, and `**` before a dictionary spreads it out as keyword arguments.

```python
# spread.py - unpack into a call
def make_order(drink, cups, sugar):
    print(cups, "x", drink, "sugar:", sugar)

order_list = ["masala chai", 2, True]
order_dict = {"drink": "green tea", "cups": 1, "sugar": False}

make_order(*order_list)
make_order(**order_dict)
```

```text
2 x masala chai sugar: True
1 x green tea sugar: False
```

The dictionary keys must match the parameter names exactly.

## Example

The most common real use is a **wrapper**: a function that does a little extra work and then passes everything else along to another function. It does not need to know the other function's parameters.

```python
# wrapper.py - pass everything through
def make_order(drink, cups=1, sugar=True):
    return f"{cups} x {drink}, sugar: {sugar}"

def logged_order(*args, **kwargs):
    print("placing order with", args, kwargs)
    return make_order(*args, **kwargs)

print(logged_order("masala chai", cups=2))
print(logged_order("green tea", 1, sugar=False))
```

```text
placing order with ('masala chai',) {'cups': 2}
2 x masala chai, sugar: True
placing order with ('green tea', 1) {'sugar': False}
1 x green tea, sugar: False
```

What to notice:

1. `logged_order` collects whatever it is given and does not care what the arguments mean.
2. `make_order(*args, **kwargs)` spreads them back out unchanged.
3. If `make_order` later gains a parameter, `logged_order` still works without edits. Libraries use this pattern to forward options to the code underneath.

Use `*args` and `**kwargs` when the flexibility is truly needed. For an ordinary function, named parameters are clearer, because the reader sees what is expected.

## Common mistakes

- **`TypeError: total_bill() takes 1 positional argument but 3 were given`.** The function has no `*` parameter, so extra values are rejected. Add `*prices` if you want any number.
- **Passing a list to `*args` as one item.** `total_bill([15, 20])` gives a tuple with one list inside. Spread it with `total_bill(*[15, 20])`.
- **Treating `kwargs` like a list.** It is a dictionary, so loop over `kwargs.items()`, not `kwargs`.
- **`SyntaxError` from the wrong order.** In a definition write normal parameters first, then `*args`, then `**kwargs`.
- **`TypeError: ... got an unexpected keyword argument` after spreading.** A key in the dictionary does not match any parameter. Check the spelling of the keys.
- **Using `**kwargs` everywhere.** Typos in argument names are silently accepted, which hides bugs. Prefer named parameters unless you forward arguments.

## Try it

Create `longest.py`. Write `longest_word(*words)` that returns the longest word it receives (use `max` with `key=len`, from the sorting lesson in module 4). Print `longest_word("tea", "masala", "chai")`.

Expected result:

```text
masala
```

## Recap

- `*args` gathers extra positional arguments into a tuple.
- `**kwargs` gathers extra keyword arguments into a dictionary.
- In a definition the order is normal parameters, `*args`, then `**kwargs`.
- In a call, `*sequence` and `**dictionary` spread values out into arguments.
- Wrapper functions use `*args, **kwargs` to pass arguments through; elsewhere, named parameters are clearer.
