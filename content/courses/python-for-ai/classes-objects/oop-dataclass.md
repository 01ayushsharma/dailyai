## Why this matters

Many classes only hold data. A delivery review has a customer, a rating and a comment, and nothing else. To make a decent class for it you must write an `__init__` that copies each argument, a `__repr__` so that printing is readable, and an `__eq__` to compare two reviews. That is a lot of repeated, error-prone typing for a simple record. The `dataclasses` module in Python's standard library writes those methods for you.

## The idea

A **dataclass** is a class decorated with `@dataclass`. You list the attributes with their types, and Python generates `__init__`, `__repr__` and `__eq__` automatically. The `: str` and `: int` parts are **type hints**, covered in module 5; for a dataclass they are required, because they are how Python finds the fields.

```python
# review_dataclass.py - a plain data class with no boilerplate
from dataclasses import dataclass


@dataclass
class Review:
    customer: str
    rating: int
    comment: str = ""


first = Review("Asha", 5, "Hot and quick")
second = Review("Asha", 5, "Hot and quick")
quiet = Review("Ravi", 3)
print(first)
print(quiet)
print(first == second)
```

```text
Review(customer='Asha', rating=5, comment='Hot and quick')
Review(customer='Ravi', rating=3, comment='')
True
```

You wrote no `__init__`, `__repr__` or `__eq__`, yet all three work.

### Defaults, ordering and frozen objects

- A field with `= value` has a **default**, as in function parameters. Fields with defaults must come after fields without.
- For a list or dictionary default, use `field(default_factory=list)` so each object gets its own list.
- `@dataclass(order=True)` adds `<` and `>` comparisons, which compare the fields in the order they are listed.
- `@dataclass(frozen=True)` makes objects read-only after creation, and also makes them hashable, so they can be dictionary keys or set members.

```python
# review_options.py - defaults, ordering and frozen
from dataclasses import dataclass, field


@dataclass(order=True)
class Review:
    rating: int
    customer: str
    tags: list = field(default_factory=list)


reviews = [Review(4, "Ravi"), Review(2, "Asha"), Review(4, "Kavya")]
reviews[0].tags.append("fast")
print(sorted(reviews))
print(reviews[1].tags)


@dataclass(frozen=True)
class Point:
    x: int
    y: int


point = Point(1, 2)
print(point)
```

```text
[Review(rating=2, customer='Asha', tags=[]), Review(rating=4, customer='Kavya', tags=[]), Review(rating=4, customer='Ravi', tags=['fast'])]
[]
Point(x=1, y=2)
```

Sorting compares `rating` first, and when ratings tie, `customer`. Because `tags` has its own list per object, adding a tag to Ravi's review leaves Asha's list empty.

## Example

A dataclass is still a normal class, so you can add methods. This one counts how positive a set of reviews is, and converts a review to a dictionary using the helper `asdict`.

```python
# review_stats.py - methods and asdict on a dataclass
from dataclasses import dataclass, asdict


@dataclass
class Review:
    customer: str
    rating: int

    def is_positive(self):
        return self.rating >= 4


reviews = [Review("Asha", 5), Review("Ravi", 2), Review("Kavya", 4)]
positive = [review for review in reviews if review.is_positive()]
print(len(positive), "of", len(reviews), "positive")
print(asdict(reviews[0]))
```

```text
2 of 3 positive
{'customer': 'Asha', 'rating': 5}
```

Things to notice:

1. `asdict` turns a dataclass into a dictionary, which is handy before saving it as JSON (module 6).
2. The methods you add sit alongside the generated ones.
3. Dataclasses are a good fit for records you will later put in a table of data.

Use a plain class instead when the object has real behaviour and rules about its state; the next lesson covers that with properties.

## Common mistakes

- **`ValueError: mutable default <class 'list'> for field tags is not allowed: use default_factory`.** You wrote `tags: list = []`. Use `field(default_factory=list)`.
- **`TypeError: non-default argument 'customer' follows default argument`.** A field with a default came before one without. Reorder the fields.
- **Forgetting the type hint.** Writing `rating = 5` without `: int` makes it a plain class attribute and not a field. Always write `name: type`.
- **`FrozenInstanceError: cannot assign to field 'x'`.** The class is frozen. Create a new object instead of changing one.
- **Expecting `order=True` to compare by any field.** It compares in the order the fields are listed. Put the field you want to sort by first.

## Try it

Define a dataclass `Plant` with `name: str` and `water_every: int = 7`. Create `Plant("Fern", 3)` and `Plant("Basil")` and print both.

Expected result: `Plant(name='Fern', water_every=3)` and `Plant(name='Basil', water_every=7)`.

## Recap

- `@dataclass` writes `__init__`, `__repr__` and `__eq__` from a list of typed fields.
- Fields with defaults come last; use `field(default_factory=list)` for list defaults.
- `order=True` adds comparisons and `frozen=True` makes objects read-only.
- A dataclass is still an ordinary class, so you can add your own methods.
