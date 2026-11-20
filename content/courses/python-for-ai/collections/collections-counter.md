## Why this matters

Counting things and grouping things are the two most common jobs for a dictionary. You have already written the loops for both: `counts[word] = counts.get(word, 0) + 1` and `groups.setdefault(key, []).append(item)`. They work, but they are boilerplate you retype constantly. Python's standard library includes a module called `collections` with two tools that remove the boilerplate: `Counter` and `defaultdict`. This lesson is optional. It assumes the dictionary lessons and uses `import`, which module 5 explains fully.

## The idea

A **module** is a file of ready-made Python tools. `import collections` makes them available, and `from collections import Counter` brings one name in directly. A **standard library** module comes with Python, so there is nothing to install. (The name is the same as this course module's title, but they are unrelated: one is a Python library, the other is this course's chapter.)

### Counter

A `Counter` is a dictionary specialised for counting. Give it any list (or a string) and it counts the items.

```python
# counter_demo.py - count in one line
from collections import Counter

orders = ["green tea", "masala chai", "green tea", "lemon tea", "green tea"]
counts = Counter(orders)

print(counts)
print(counts["green tea"])
print(counts["cold coffee"])
print(counts.most_common(2))
```

```text
Counter({'green tea': 3, 'masala chai': 1, 'lemon tea': 1})
3
0
[('green tea', 3), ('masala chai', 1)]
```

Three things stand out. A missing key gives `0` instead of a `KeyError`. `most_common(n)` returns the top `n` as a list of (item, count) tuples, biggest first. And a `Counter` still works like a dictionary, so `.items()` and `len()` work as usual.

### defaultdict

A `defaultdict` is a dictionary that creates a starting value when you read a missing key. You tell it what to create by passing a **factory**: something Python calls with no arguments to make that value. `list` makes an empty list and `int` makes `0`.

```python
# defaultdict_demo.py - group without setdefault
from collections import defaultdict

names = ["Asha", "Anil", "Ravi", "Meena", "Mohan"]

by_letter = defaultdict(list)
for name in names:
    by_letter[name[0]].append(name)

print(dict(by_letter))
```

```text
{'A': ['Asha', 'Anil'], 'R': ['Ravi'], 'M': ['Meena', 'Mohan']}
```

Reading `by_letter["A"]` the first time quietly adds an empty list under "A", and then `append` fills it. Wrapping in `dict()` just gives a plain-looking print.

## Example

Find the most common words in some delivery reviews and group the reviews by rating.

```python
# reviews.py - frequency table and grouping
from collections import Counter, defaultdict

reviews = [
    (5, "great tea fast delivery"),
    (2, "late delivery cold tea"),
    (5, "fast delivery great price"),
    (4, "great tea"),
]

word_counts = Counter()
by_rating = defaultdict(list)

for rating, text in reviews:
    word_counts.update(text.split())
    by_rating[rating].append(text)

print(word_counts.most_common(3))
print(sorted(by_rating))
print(by_rating[5])
```

```text
[('great', 3), ('tea', 3), ('delivery', 3)]
[2, 4, 5]
['great tea fast delivery', 'fast delivery great price']
```

What to notice:

1. `word_counts.update(list_of_words)` adds the counts of every word; it does not replace them as a dictionary update would.
2. Words with equal counts appear in the order they were first seen.
3. The loop reads like a plain description: count the words, file the text under its rating.

## Common mistakes

- **`ImportError: cannot import name 'counter'`.** Names are case sensitive: it is `Counter` with a capital C.
- **Reading a `defaultdict` to "check" a key.** `by_rating[3]` creates an empty list for 3. Use `3 in by_rating` to test without creating.
- **Passing `list()` with brackets.** `defaultdict(list())` raises an error. Give the factory itself: `defaultdict(list)`.
- **Forgetting that counts can be 0 for a missing key.** `Counter` reports `0` for absent items but does not store them. Check `in` if you must know whether an item was seen.
- **Using `Counter` on a list of lists.** Items must be hashable, as with dictionary keys. Convert inner lists to tuples first.
- **Naming a file `collections.py`.** Your file would shadow the standard module and break the import. Choose another name.

## Try it

Create `letter_count.py`. Use `Counter` to count the letters in `"banana"` and print the whole counter, then `most_common(1)`.

Expected result:

```text
Counter({'a': 3, 'n': 2, 'b': 1})
[('a', 3)]
```

## Recap

- `from collections import Counter` gives a dictionary that counts any list or string for you.
- `Counter.most_common(n)` returns the top items as (item, count) tuples; missing items count as 0.
- `defaultdict(list)` creates an empty list on first use, so grouping needs no `if` or `setdefault`.
- Both are ordinary dictionaries underneath, so loops, `items()` and `len()` all work.
- Never name your own file `collections.py`.
