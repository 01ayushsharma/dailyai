## Why this matters

You have a list of drink names and want a lookup table that maps each name to its length. Or a list of reviews with repeated tags, and you want the unique tags in lowercase. The comprehension idea from the list lesson carries over to dictionaries and sets: one expression builds the whole collection. This lesson assumes you are comfortable with list comprehensions and with dictionary and set basics.

## The idea

The only things that change are the brackets and the shape of the expression.

| Kind | Brackets | Pattern |
|---|---|---|
| list | `[ ]` | `[expression for item in source]` |
| set | `{ }` | `{expression for item in source}` |
| dict | `{ }` | `{key: value for item in source}` |

A **dict comprehension** has a colon in the front part, so Python knows it is building pairs. A **set comprehension** has a single expression, so it builds unique values. Both accept an `if` filter at the end, the same as list comprehensions.

```python
# comp_demo.py - the three kinds side by side
drinks = ["masala chai", "green tea", "lemon tea", "green tea"]

lengths = {drink: len(drink) for drink in drinks}
print(lengths)

first_words = {drink.split()[0] for drink in drinks}
print(sorted(first_words))

short = {drink: len(drink) for drink in drinks if len(drink) < 10}
print(short)
```

```text
{'masala chai': 11, 'green tea': 9, 'lemon tea': 9}
['green', 'lemon', 'masala']
{'green tea': 9, 'lemon tea': 9}
```

Notice that `"green tea"` appears twice in the list but once in the dictionary. A dictionary key can only exist once, so the later pair replaces the earlier. In the set, repeats collapse to one value.

### Turning two lists into a dictionary

Combine `zip` (module 3) with a dict comprehension to build a lookup table from two lists, one of keys and one of values.

```python
# lookup_table.py - build a dictionary from two lists
names = ["masala chai", "green tea", "lemon tea"]
prices = [15, 20, 18]

menu = {name: price for name, price in zip(names, prices)}
print(menu)
print(dict(zip(names, prices)) == menu)
```

```text
{'masala chai': 15, 'green tea': 20, 'lemon tea': 18}
True
```

`dict(zip(names, prices))` does the same without a comprehension. Use whichever reads better; the comprehension lets you filter or change values on the way.

### Flipping a dictionary

You can swap keys and values, as long as the values are unique and can serve as keys.

```python
# flip.py - swap keys and values
codes = {"IN": "India", "NP": "Nepal", "LK": "Sri Lanka"}
by_country = {country: code for code, country in codes.items()}
print(by_country)
```

```text
{'India': 'IN', 'Nepal': 'NP', 'Sri Lanka': 'LK'}
```

## Example

Clean and index a batch of review tags. The tags come in messy capitals and repeats, and you want a unique set plus a count of how many reviews used each one.

```python
# tags.py - unique tags and counts
raw_tags = ["Tea", "tea ", "PRICE", "service", "Tea", "price", "Service "]

clean_tags = [tag.strip().lower() for tag in raw_tags]
unique_tags = {tag for tag in clean_tags}
counts = {tag: clean_tags.count(tag) for tag in unique_tags}

print(sorted(unique_tags))
print(sorted(counts.items()))
```

```text
['price', 'service', 'tea']
[('price', 2), ('service', 2), ('tea', 3)]
```

What to notice:

1. Three comprehensions of three kinds, each doing one clear job.
2. `clean_tags.count(tag)` walks the list once per tag. That is fine for small data; for large data the next lessons show a better tool.
3. `sorted(counts.items())` gives a list of pairs in a predictable order for printing. These pairs are called tuples, the next lesson's topic.

## Common mistakes

- **Starting from `{}` and expecting a set.** A bare `{}` is an empty dictionary. Start an empty set with `set()`.
- **Forgetting the colon in a dict comprehension.** `{word for word in words}` makes a set, not a dictionary. A dict needs `{word: len(word) ...}`.
- **Losing data on duplicate keys.** `{word: i for i, word in enumerate(words)}` keeps only the last position of a repeated word. This is correct behaviour, so check whether it is what you want.
- **`TypeError: unhashable type: 'list'`.** A key or set member must be a value that cannot change. Convert lists to tuples first.
- **Too much logic in one line.** If the key, the value and the filter all need conditions, a loop is easier to read.
- **Expecting an order from a set.** Sets are unordered. Wrap in `sorted()` for display.

## Try it

Create `word_lengths.py`. With `words = ["tea", "masala", "milk", "tea", "lemonade"]`, build a dictionary `lengths` mapping each word to its length, and a set `long_words` of the words longer than 4 letters. Print `lengths`, then `sorted(long_words)`.

Expected result:

```text
{'tea': 3, 'masala': 6, 'milk': 4, 'lemonade': 8}
['lemonade', 'masala']
```

## Recap

- `{key: value for item in source}` builds a dictionary and `{expression for item in source}` builds a set.
- Both take a trailing `if` to filter, just like a list comprehension.
- `{k: v for k, v in zip(keys, values)}` builds a lookup table from two lists.
- Duplicate keys collapse to the last pair, and duplicate set members collapse to one.
- Switch to a loop when the logic stops fitting on one readable line.
