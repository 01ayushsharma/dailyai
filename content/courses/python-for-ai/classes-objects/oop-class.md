## Why this matters

You run a tea stall and keep one record per cup: the drink, the size and the price. You do not want to design a new record for every cup. You want one description of "a cup" and then as many cups as the day brings. In Python that description is a class, and each cup you make from it is an object. This lesson shows how to define a class, make objects from it and store data on them.

## The idea

A **class definition** starts with the keyword `class`, a name and a colon. The indented lines under it are the class body. By convention, class names use **CapWords**: each word starts with a capital letter and there are no underscores, such as `Cup` or `TeaOrder`. Variables and functions keep their lower-case snake_case names.

```python
# first_class.py - define a class and make objects from it
class Cup:
    pass


cup_a = Cup()
cup_b = Cup()
print(type(cup_a))
print(cup_a is cup_b)
```

```text
<class '__main__.Cup'>
False
```

`pass` is a placeholder that means "nothing here yet"; Python needs some indented line in the body. Writing `Cup()` with brackets **creates an object**, also called creating an **instance**. `cup_a` and `cup_b` are two separate instances of the same class, so `is` reports `False`. The text `__main__` in the first line is the name Python gives to the script you ran; it tells you the class was defined in your own file.

### Attributes on an object

An **attribute** is a named value stored on an object. You write the object, a dot and the attribute name. Assigning to an attribute that does not exist yet creates it.

```python
# cup_attributes.py - store data on objects
class Cup:
    pass


cup_a = Cup()
cup_a.drink = "masala chai"
cup_a.price = 20

cup_b = Cup()
cup_b.drink = "filter coffee"
cup_b.price = 30

print(cup_a.drink, cup_a.price)
print(cup_b.drink, cup_b.price)
cup_b.price = 35
print(cup_a.price, cup_b.price)
```

```text
masala chai 20
filter coffee 30
20 35
```

Each object owns its attributes. Changing `cup_b.price` leaves `cup_a.price` alone. Setting attributes by hand after creating the object works, but it is easy to forget one. The next lesson shows how to set them up automatically when an object is made.

## Example

Here is a fuller picture: a list of cups, each built from one class, which you can loop over like any other list.

```python
# cup_list.py - many objects in a list
class Cup:
    pass


orders = []
for drink, price in [("chai", 20), ("coffee", 30), ("lemon tea", 25)]:
    cup = Cup()
    cup.drink = drink
    cup.price = price
    orders.append(cup)

total = 0
for cup in orders:
    print(cup.drink, cup.price)
    total += cup.price
print("Total:", total)
print(isinstance(orders[0], Cup))
```

```text
chai 20
coffee 30
lemon tea 25
Total: 75
True
```

Things to notice:

1. A fresh `Cup()` is made on each pass of the loop, so every item in `orders` is a separate object.
2. You read attributes in the same dot style you used to set them.
3. `isinstance(orders[0], Cup)` asks whether an object was built from a class. You met `isinstance` in module 6.

Reading an attribute that was never set is an error. This block fails on purpose.

```python
# This code fails on purpose.
# cup_missing.py - read an attribute that was never set
class Cup:
    pass


cup = Cup()
cup.drink = "chai"
print(cup.price)
```

```text
Traceback (most recent call last):
  File "cup_missing.py", line 9, in <module>
    print(cup.price)
          ^^^^^^^^^
AttributeError: 'Cup' object has no attribute 'price'
```

Python names the class (`'Cup' object`) and the missing attribute (`price`). This is the same `AttributeError` from module 6.

## Common mistakes

- **`AttributeError: 'Cup' object has no attribute 'price'`.** The attribute was never set on that object. Set it first, or set every attribute automatically as the next lesson shows.
- **Writing `cup = Cup` without brackets.** This stores the class itself, not a new object, and a later `cup.drink = "chai"` changes the class for everyone. Write `Cup()`.
- **Reusing one object for every item.** Calling `Cup()` once and changing it in a loop leaves a list holding the same object many times. Create one object per thing, inside the loop.
- **Forgetting the colon or the indent.** `class Cup` with no colon is a `SyntaxError`, and an empty body without `pass` is an `IndentationError`.
- **Using lower-case or snake_case class names.** `cup` and `tea_order` work, but they look like variables. Use `Cup` and `TeaOrder` so readers can tell classes from variables.

## Try it

Define an empty class `Plant`. Make two plants, `fern` and `cactus`. Set a `name` attribute on each (`"Fern"`, `"Cactus"`), set `cactus.water_every = 14` only on the cactus, then print `fern.name`, `cactus.name` and `cactus.water_every`.

Expected result: three lines: `Fern`, `Cactus` and `14`. If you also print `fern.water_every`, you get an `AttributeError`, because only the cactus has that attribute.

## Recap

- `class Name:` defines a blueprint, and `Name()` builds a new object (an instance) from it.
- Class names use CapWords; variables and functions use snake_case.
- Attributes are written `object.attribute` and belong to one object only.
- Reading an attribute that was never set raises `AttributeError`.
