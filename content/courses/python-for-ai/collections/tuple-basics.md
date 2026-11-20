## Why this matters

Some groups of values belong together and should never change: a point on a map (latitude and longitude), a date (day, month, year), or a pair like (drink, price). You have already seen such pairs without a name: `enumerate` and `.items()` hand them out on every pass of a loop. Those pairs are **tuples**. A tuple is like a list that is locked once made, and that lock is what makes it useful.

## The idea

A **tuple** is an ordered collection written in round brackets. It supports indexing and slicing like a list, but it is **immutable**: you cannot add, remove or replace items. The word has the same meaning as for strings in module 2.

```python
# tuple_demo.py - make a tuple and read it
cafe = ("Chai Corner", 12.97, 77.59)

print(cafe[0])
print(cafe[-1])
print(cafe[1:])
print(len(cafe))
```

```text
Chai Corner
77.59
(12.97, 77.59)
3
```

A tuple with one item needs a trailing comma: `("tea",)`. Without the comma, `("tea")` is only a string in brackets. In fact the comma, not the brackets, makes a tuple: `point = 3, 4` is a tuple too.

Trying to change one fails, which is the point:

```python
# This code fails on purpose.
cafe = ("Chai Corner", 12.97, 77.59)
cafe[0] = "Tea Point"
```

```text
Traceback (most recent call last):
  File "tuple_fail.py", line 3, in <module>
    cafe[0] = "Tea Point"
    ~~~~^^^
TypeError: 'tuple' object does not support item assignment
```

### Unpacking

**Unpacking** splits a tuple (or any sequence) into separate names in one line. The number of names must match the number of items.

```python
# unpack.py - split a tuple into names
cafe = ("Chai Corner", 12.97, 77.59)
name, latitude, longitude = cafe
print(name)
print(latitude)

low, high = 10, 20
low, high = high, low
print(low, high)
```

```text
Chai Corner
12.97
20 10
```

The last two lines show a classic use: swapping two values without a temporary variable. Python builds the tuple `(high, low)` first and then unpacks it.

### Unpacking the rest with *

Put a star on one name to collect "everything else" into a list.

```python
# star_unpack.py - first, rest and last
scores = (91, 85, 77, 64, 58)
best, *middle, worst = scores
print(best)
print(middle)
print(worst)
```

```text
91
[85, 77, 64]
58
```

## Example

A small report where each record is a tuple of (drink, price, cups sold). Because the fields have fixed meanings, a tuple fits better than a list.

```python
# sales.py - tuples as fixed records
sales = [
    ("masala chai", 15, 40),
    ("green tea", 20, 12),
    ("lemon tea", 18, 25),
]

total = 0
for drink, price, cups in sales:
    income = price * cups
    total += income
    print(f"{drink:<12} {income:>4}")

print(f"{'total':<12} {total:>4}")

first, *others = sales
print(first[0], len(others))
```

```text
masala chai   600
green tea     240
lemon tea     450
total        1290
masala chai 2
```

What to notice:

1. The loop line `for drink, price, cups in sales` unpacks each tuple into three names, which reads far better than `record[0]`, `record[1]`.
2. Tuples can be dictionary keys and set members because they cannot change, which lists cannot.
3. A function can hand back several values as one tuple. Module 5 shows how.

## Common mistakes

- **`TypeError: 'tuple' object does not support item assignment`.** Tuples cannot be edited. Build a new tuple, or use a list if the data must change.
- **`ValueError: too many values to unpack (expected 2)`.** The number of names differs from the number of items. Count both sides, or use `*rest`.
- **`("tea")` is not a tuple.** It is a string. A one-item tuple needs a comma: `("tea",)`.
- **Believing a tuple is completely frozen.** The tuple's slots cannot change, but a list stored inside one still can: `t = ([1], 2); t[0].append(3)` works.
- **Using a tuple when the data grows.** If you keep adding items, you want a list.
- **Forgetting that `.items()` gives tuples.** `for pair in d.items()` gives one tuple per pass. Unpack in the loop line for clearer names.

## Try it

Create `swap_and_split.py`. Make `trip = ("Pune", "Mysuru", "Goa", "Kochi")`. Unpack it as `start, *stops, end` and print `start`, then `stops`, then `end`.

Expected result:

```text
Pune
['Mysuru', 'Goa']
Kochi
```

## Recap

- A tuple is an immutable ordered collection in round brackets: read it like a list, but you cannot change it.
- A tuple with one item needs a trailing comma.
- Unpacking (`name, price = pair`) splits a tuple into names and needs matching counts.
- `first, *rest = items` collects the remainder into a list.
- Tuples can be dictionary keys and set members, because they cannot change.
