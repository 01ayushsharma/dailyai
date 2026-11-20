## Why this matters

Real data is rarely one flat list or one flat dictionary. A delivery app returns a list of orders, each order a dictionary with a customer, a status and a list of items. A settings file holds dictionaries inside dictionaries. Data shaped like this is called **nested**, and reading it is a skill of its own. This lesson assumes you can read lists and dictionaries; it shows how to read nested data and build summaries from it. Module 6 uses these shapes again when it reads JSON files.

## The idea

You can put any value inside a list or dictionary, including other lists and dictionaries. Two shapes cover most real data.

### A list of dicts: records

Each dictionary is one **record** (one row of data), and the list holds many records. This is the usual shape for "a table".

```python
# orders.py - a list of dictionaries
orders = [
    {"customer": "Asha", "drink": "masala chai", "cups": 2},
    {"customer": "Ravi", "drink": "green tea", "cups": 1},
    {"customer": "Asha", "drink": "lemon tea", "cups": 3},
]

print(orders[0]["customer"])
print(orders[2]["cups"])

for order in orders:
    print(f"{order['customer']} wants {order['cups']} x {order['drink']}")
```

```text
Asha
3
Asha wants 2 x masala chai
Ravi wants 1 x green tea
Asha wants 3 x lemon tea
```

Read from the left: `orders[0]` is the first record, and `["customer"]` picks a field. Inside an f-string that uses double quotes, use single quotes for the key, as in `order['customer']`.

### A dict of lists: grouped data

Here each key leads to a list, which is the right shape when many values belong to one name.

```python
# groups.py - a dictionary of lists
borrowed = {
    "Asha": ["Emma", "Dune"],
    "Ravi": ["Dune"],
    "Meena": [],
}

print(borrowed["Asha"][1])
print(len(borrowed["Meena"]))
borrowed["Meena"].append("Persuasion")
print(borrowed["Meena"])
```

```text
Dune
0
['Persuasion']
```

<figure class="diagram">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="dn-t dn-d">
<title id="dn-t">Reading nested data</title><desc id="dn-d">A list of two records. Each record is a dictionary with customer and cups. The path orders, 1, cups leads to the value 1.</desc>
<g class="d-txt">
<text x="95" y="22">orders (list)</text>
<rect class="d-box" x="20" y="35" width="150" height="40" rx="6"/><text x="95" y="60">[0]</text>
<rect class="d-box" x="20" y="85" width="150" height="40" rx="6"/><text x="95" y="110">[1]</text>
<rect class="d-box" x="230" y="35" width="480" height="40" rx="6"/><text x="470" y="60">{"customer": "Asha", "cups": 2}</text>
<rect class="d-box" x="230" y="85" width="480" height="40" rx="6"/><text x="470" y="110">{"customer": "Ravi", "cups": 1}</text>
<text x="470" y="155">orders[1]["cups"] is 1</text>
</g>
</svg>
</figure>

## Example

From a list of order records, build a summary: total cups per customer, and the list of drinks each one ordered.

```python
# summary.py - summarise a list of records
orders = [
    {"customer": "Asha", "drink": "masala chai", "cups": 2},
    {"customer": "Ravi", "drink": "green tea", "cups": 1},
    {"customer": "Asha", "drink": "lemon tea", "cups": 3},
]

cups_by_customer = {}
drinks_by_customer = {}

for order in orders:
    name = order["customer"]
    cups_by_customer[name] = cups_by_customer.get(name, 0) + order["cups"]
    drinks_by_customer.setdefault(name, []).append(order["drink"])

print(cups_by_customer)
print(drinks_by_customer)
```

```text
{'Asha': 5, 'Ravi': 1}
{'Asha': ['masala chai', 'lemon tea'], 'Ravi': ['green tea']}
```

What to notice:

1. One loop builds two summaries, one with `get` for adding numbers and one with `setdefault` for collecting lists. Both patterns are from the last lesson.
2. The original `orders` list is unchanged.
3. Reading the path out loud helps: "the `cups` field of the `[1]` record".

### Missing fields

Records from the real world are uneven. If a field might be absent, use `get` along the path. `order.get("note", "none")` returns "none" instead of crashing when a record has no note.

## Common mistakes

- **`KeyError` on one record.** Not every dictionary in the list has every key. Use `.get(key, default)` for fields that may be missing.
- **Mixing up the order of the brackets.** `orders["cups"][1]` fails: the list comes first, `orders[1]["cups"]`.
- **`TypeError: list indices must be integers or slices, not str`.** You used a field name on a list. Print the value one step earlier to see what you are holding.
- **Sharing one inner list by accident.** Building a dict of lists with one list reused for every key makes all keys change together (the aliasing lesson). Create a new list for each key.
- **Quote clashes in f-strings.** `f"{order["customer"]}"` is a syntax error on Python 3.11. Use single quotes inside, or pull the value into a variable first.
- **Digging too deep.** `data["a"][0]["b"]["c"]` is hard to debug. Store the middle steps in named variables.

## Try it

Create `shelf_totals.py`. Using `books = [{"title": "Emma", "copies": 3}, {"title": "Dune", "copies": 2}, {"title": "Persuasion", "copies": 4}]`, print the title of the second book, and then the total number of copies, calculated with a loop.

Expected result:

```text
Dune
9
```

## Recap

- Lists and dictionaries can hold each other: a list of dicts is a table of records, a dict of lists is grouped data.
- Read nested data from the outside in: `orders[1]["cups"]` is the record first, then the field.
- Build summaries with one loop and the `get` or `setdefault` patterns.
- Use `.get(key, default)` for fields that records may lack.
- Store middle steps in variables when a path gets long.
