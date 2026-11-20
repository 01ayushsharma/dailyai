## Why this matters

You now know four collections: list, tuple, set and dictionary. The harder skill is picking the right one for a given problem. A wrong choice rarely causes an error. It causes code that is slow, clumsy or that silently loses data, such as a set that removes the duplicates you needed. This lesson gives you a short set of questions to ask, then applies them to four small cases.

## The idea

First, the properties side by side.

| | list | tuple | set | dict |
|---|---|---|---|---|
| Written as | `[1, 2]` | `(1, 2)` | `{1, 2}` | `{"a": 1}` |
| Ordered (has positions) | yes | yes | no | keeps insertion order, looked up by key |
| Can change after creation | yes | no | yes | yes |
| Duplicates | allowed | allowed | removed | keys unique |
| Look up by | position | position | membership | key |

Now ask these questions in order:

1. **Do I look things up by a name or label?** Use a **dict**.
2. **Do I only care whether something is present, or need to remove duplicates, or compare groups?** Use a **set**.
3. **Is it a fixed group of related values, such as a pair or a record that should not change?** Use a **tuple**.
4. **Is it an ordered sequence that I will add to, remove from or sort?** Use a **list**.

<figure class="diagram">
<svg viewBox="0 0 760 200" role="img" aria-labelledby="cc-t cc-d">
<title id="cc-t">Choosing a collection</title><desc id="cc-d">A flow of four questions leading to dict, set, tuple or list.</desc>
<g class="d-txt">
<rect class="d-box" x="10" y="20" width="170" height="50" rx="6"/><text x="95" y="50">Look up by name?</text>
<rect class="d-box" x="10" y="130" width="170" height="50" rx="6"/><text x="95" y="160">use a dict</text>
<rect class="d-box" x="200" y="20" width="170" height="50" rx="6"/><text x="285" y="50">Unique or compare?</text>
<rect class="d-box" x="200" y="130" width="170" height="50" rx="6"/><text x="285" y="160">use a set</text>
<rect class="d-box" x="390" y="20" width="170" height="50" rx="6"/><text x="475" y="50">Fixed group?</text>
<rect class="d-box" x="390" y="130" width="170" height="50" rx="6"/><text x="475" y="160">use a tuple</text>
<rect class="d-box" x="580" y="20" width="170" height="50" rx="6"/><text x="665" y="50">Otherwise</text>
<rect class="d-box" x="580" y="130" width="170" height="50" rx="6"/><text x="665" y="160">use a list</text>
<path d="M95 70 L95 130 M285 70 L285 130 M475 70 L475 130 M665 70 L665 130" stroke="currentColor" fill="none"/>
</g>
</svg>
</figure>

Take the first question that fits your data; if the answer is no, move one box to the right.

## Example

Four small problems, each solved with the collection that fits.

```python
# choose.py - four problems, four collections
# 1. order matters and the data grows: a list
queue = ["Asha", "Ravi"]
queue.append("Meena")
print(queue.pop(0), queue)

# 2. fixed pair of related values: a tuple
location = (12.97, 77.59)
latitude, longitude = location
print(latitude, longitude)

# 3. unique members and a quick overlap test: a set
visited = {"Pune", "Goa", "Pune", "Kochi"}
print(len(visited), "Goa" in visited)

# 4. look up by name: a dictionary
stock = {"rice": 12, "lentils": 5}
stock["tea"] = 8
print(stock["lentils"])
```

```text
Asha ['Ravi', 'Meena']
12.97 77.59
3 True
5
```

What to notice:

1. The data tells you the collection: a queue has order and changes, a location is a fixed pair, visited places need uniqueness, and stock is looked up by name.
2. Each solution is only a few lines because the collection already does the work.
3. You can combine them: a dictionary of lists, a list of tuples, a set of tuples. Choose each level separately.

### Conversions

Collections convert into each other with `list()`, `tuple()`, `set()` and `dict()`. A common recipe removes duplicates while keeping the first-seen order of a list:

```python
# dedupe.py - unique items in original order
tags = ["tea", "price", "tea", "service", "price"]
unique_in_order = list(dict.fromkeys(tags))
print(unique_in_order)
print(sorted(set(tags)))
```

```text
['tea', 'price', 'service']
['price', 'service', 'tea']
```

`dict.fromkeys(tags)` makes a dictionary whose keys are the tags; because dictionary keys are unique and keep insertion order, `list()` of it is the deduplicated list. A plain `set(tags)` also removes duplicates but loses the order.

## Common mistakes

- **Using a list for membership tests on large data.** `x in big_list` checks one item at a time. Convert to a set once if you test many times.
- **Using a set and expecting order or duplicates.** A set discards both. If you need counts or order, a list or dictionary is the right tool.
- **Using two parallel lists.** `names` and `prices` that must stay in step belong in one dictionary or a list of tuples.
- **Using a list for a fixed record.** `["Asha", 25]` can be changed by accident. A tuple, or a dictionary with named fields, signals the intent.
- **Using a dictionary when positions are enough.** If the keys would only be 0, 1, 2 and so on, a list is simpler.
- **Over-nesting.** A dictionary of lists of dictionaries is hard to read. Name the levels in variables.

## Try it

Create `pick_collection.py`. For each of these, write one line of code that stores the data in a sensible collection and print its type name with `type(x).__name__`: the days of the week in order, a customer's name-to-phone lookup, a set of lowercase tags with no duplicates, and a fixed (width, height) size.

Expected result (the exact data is yours; the type names should be):

```text
list
dict
set
tuple
```

## Recap

- Use a dict to look up by name, a set for uniqueness and overlap, a tuple for a fixed group and a list for an ordered sequence that changes.
- Sets drop duplicates and order; tuples cannot change; dictionaries need unique keys.
- Parallel lists that must stay in step usually belong in one dictionary or a list of records.
- `list(dict.fromkeys(items))` removes duplicates and keeps the first-seen order.
- Choose each level of a nested structure on its own.
