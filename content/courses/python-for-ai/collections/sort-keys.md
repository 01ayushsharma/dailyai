## Why this matters

Sorting numbers or words is easy: `sorted(prices)`. Real data is made of records, though. You want the drinks ordered by price, the books by title, the students by score with ties broken by name. Python cannot guess which part of a record you mean, so you tell it with a **key function**. This lesson assumes you know lists, tuples and dictionaries.

## The idea

`sorted(items)` returns a new sorted list and `items.sort()` sorts the list in place (both were in the list-methods lesson). Both accept two useful options:

- `reverse=True` puts the largest first.
- `key=` names a function that is called on each item and returns the value to sort by. A **key function** is a function that turns an item into the thing you want to compare.

You have used functions such as `len` and `str.lower` already. Pass them without brackets, because you are handing over the function itself, not calling it.

```python
# sort_basic.py - sorting with reverse and key
words = ["Tea", "masala", "Lemon", "chai"]

print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len))
print(sorted(words, key=len, reverse=True))
```

```text
['Lemon', 'Tea', 'chai', 'masala']
['chai', 'Lemon', 'masala', 'Tea']
['Tea', 'chai', 'Lemon', 'masala']
['masala', 'Lemon', 'chai', 'Tea']
```

The plain sort puts capital letters before lowercase, which is rarely what a person expects. `key=str.lower` compares the lowercase versions, but the output still shows the original words. With `key=len`, words of equal length keep their original order, because the sort is **stable**: ties never get shuffled.

### Sorting records

For tuples and dictionaries you need a key function that picks one field, so write a tiny one with `lambda`. A **lambda** is a one-line nameless function: `lambda row: row[1]` means "given a row, return its second item". Module 5 teaches functions properly.

```python
# sort_records.py - sort tuples and dictionaries
drinks = [("masala chai", 15), ("green tea", 20), ("lemon tea", 18)]

print(sorted(drinks, key=lambda row: row[1]))

orders = [
    {"customer": "Asha", "cups": 2},
    {"customer": "Ravi", "cups": 5},
    {"customer": "Meena", "cups": 3},
]

by_cups = sorted(orders, key=lambda order: order["cups"], reverse=True)
for order in by_cups:
    print(order["customer"], order["cups"])
```

```text
[('masala chai', 15), ('lemon tea', 18), ('green tea', 20)]
Ravi 5
Meena 3
Asha 2
```

### Sorting by several fields

Return a tuple from the key function. Python compares tuples item by item: first items first, and the second only when the first are equal.

```python
# sort_multi.py - sort by score, then by name
students = [("Ravi", 80), ("Asha", 92), ("Meena", 80), ("Kabir", 92)]

ranked = sorted(students, key=lambda s: (-s[1], s[0]))
for name, score in ranked:
    print(name, score)
```

```text
Asha 92
Kabir 92
Meena 80
Ravi 80
```

The minus sign on the score flips it, so higher scores come first while names still run A to Z. That trick works for numbers only; for text, sort in two passes or use `reverse=True` on the whole key.

## Example

A shelf of books sorted three ways, using one list of dictionaries.

```python
# shelf_sort.py - one list, three orders
books = [
    {"title": "Persuasion", "year": 1817, "copies": 2},
    {"title": "Emma", "year": 1815, "copies": 4},
    {"title": "Dune", "year": 1965, "copies": 4},
]

by_title = sorted(books, key=lambda book: book["title"])
print([book["title"] for book in by_title])

by_age = sorted(books, key=lambda book: book["year"])
print([book["title"] for book in by_age])

stock = sorted(books, key=lambda book: (-book["copies"], book["title"]))
print([book["title"] for book in stock])
```

```text
['Dune', 'Emma', 'Persuasion']
['Emma', 'Persuasion', 'Dune']
['Dune', 'Emma', 'Persuasion']
```

What to notice:

1. The same data gives different orders depending only on the key function.
2. The original `books` list is unchanged, because `sorted` returns a new list.
3. The last order puts the most copies first, with title breaking the tie between Dune and Emma.

## Common mistakes

- **`key=len()` with brackets.** That calls `len` with nothing and fails with `TypeError`. Pass the function itself: `key=len`.
- **`TypeError: '<' not supported between instances of 'str' and 'int'`.** The list mixes types. Make the values comparable first.
- **`prices = prices.sort()`.** `sort()` returns `None`. Use `prices.sort()` alone, or `prices = sorted(prices)`.
- **Sorting capitals first.** Plain text sorts uppercase before lowercase. Add `key=str.lower`.
- **Negating text.** `-s[0]` fails on a string. Sort in two steps, or use `reverse=True` when all fields go the same way.
- **Sorting a dictionary directly.** `sorted(d)` returns only the sorted keys. Use `sorted(d.items(), key=...)` to keep the pairs.

## Try it

Create `cheapest_first.py`. With `menu = {"masala chai": 15, "green tea": 20, "lemon tea": 18, "cold coffee": 40}`, print the drinks from the most expensive to the cheapest in the form `cold coffee 40`.

Expected result:

```text
cold coffee 40
green tea 20
lemon tea 18
masala chai 15
```

## Recap

- `sorted(items)` returns a new list; `items.sort()` changes the list and returns `None`.
- `reverse=True` flips the order, and `key=function` says what to compare.
- Pass the function without brackets (`key=len`); use a small `lambda` to pick a field.
- Return a tuple from the key to sort by several fields; ties keep their original order.
- To sort a dictionary by value, sort its `.items()`.
