## Why this matters

A list finds things by position: "the third item". But you often want to find things by name. What is the price of masala chai? What is Asha's phone number? Remembering that chai is at position 7 would be silly. A **dictionary** (written **dict** in code) stores values under names you choose, so you can ask for the price of "masala chai" directly. Dicts are everywhere in AI work: settings, API responses and records are all dicts.

## The idea

A **dictionary** is a collection of **key-value pairs**. A **key** is the name you look things up by, and the **value** is what is stored under it. It is written in curly braces, with a colon between key and value.

```python
# menu.py - a dictionary of prices
menu = {
    "masala chai": 15,
    "green tea": 20,
    "lemon tea": 18,
}

print(menu["green tea"])
print(len(menu))
print("lemon tea" in menu)
```

```text
20
3
True
```

Reading uses square brackets with the key: `menu["green tea"]`. `len()` counts the pairs. `in` checks the **keys**, not the values.

<figure class="diagram">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="db-t db-d">
<title id="db-t">A dictionary maps keys to values</title><desc id="db-d">Three key boxes, masala chai, green tea and lemon tea, each with an arrow to a value box showing 15, 20 and 18.</desc>
<g class="d-txt">
<text x="170" y="22">keys</text><text x="590" y="22">values</text>
<rect class="d-box" x="60" y="35" width="220" height="36" rx="6"/><text x="170" y="58">"masala chai"</text>
<rect class="d-box" x="60" y="80" width="220" height="36" rx="6"/><text x="170" y="103">"green tea"</text>
<rect class="d-box" x="60" y="125" width="220" height="36" rx="6"/><text x="170" y="148">"lemon tea"</text>
<rect class="d-box" x="480" y="35" width="220" height="36" rx="6"/><text x="590" y="58">15</text>
<rect class="d-box" x="480" y="80" width="220" height="36" rx="6"/><text x="590" y="103">20</text>
<rect class="d-box" x="480" y="125" width="220" height="36" rx="6"/><text x="590" y="148">18</text>
<path d="M280 53 L480 53 M280 98 L480 98 M280 143 L480 143" stroke="currentColor" fill="none"/>
</g>
</svg>
</figure>

### Adding, changing and removing

Assigning to a key adds the pair if the key is new, and replaces the value if the key exists. `del` removes a pair.

```python
# menu_edit.py - change a dictionary
menu = {"masala chai": 15, "green tea": 20}

menu["lemon tea"] = 18
menu["green tea"] = 25
del menu["masala chai"]

print(menu)
```

```text
{'green tea': 25, 'lemon tea': 18}
```

### Looping over a dictionary

A plain `for` loop gives the keys. Use `.items()` to get each key and value together (the same unpacking as `enumerate`).

```python
# menu_loop.py - three ways to walk a dictionary
menu = {"masala chai": 15, "green tea": 20, "lemon tea": 18}

for name in menu:
    print(name)

for name, price in menu.items():
    print(f"{name}: {price} rupees")

print(list(menu.values()))
print(sum(menu.values()))
```

```text
masala chai
green tea
lemon tea
masala chai: 15 rupees
green tea: 20 rupees
lemon tea: 18 rupees
[15, 20, 18]
53
```

`menu.values()` gives the values, and `sum()` adds them up.

## Example

A phone-order tally. Each time a drink is ordered, its count goes up by one.

```python
# tally.py - count orders in a dictionary
orders = ["green tea", "masala chai", "green tea", "lemon tea", "green tea"]

counts = {}
for order in orders:
    if order in counts:
        counts[order] += 1
    else:
        counts[order] = 1

print(counts)
```

```text
{'green tea': 3, 'masala chai': 1, 'lemon tea': 1}
```

What to notice:

1. `counts` starts empty (`{}`), and a new key is created the first time a drink appears.
2. The `if order in counts` test is needed, because reading a missing key raises an error. The next lesson shows a shorter way.
3. Keys keep the order in which they were first added.

## Common mistakes

- **`KeyError: 'cold coffee'`.** You read a key that is not in the dictionary. Check with `in` first, or use the safe methods from the next lesson.
- **Using `{}` and expecting an empty set.** Empty curly braces make an empty dictionary. Sets are covered later in this module.
- **Duplicate keys.** `{"a": 1, "a": 2}` is allowed, but the later value silently wins, so only one pair remains.
- **Looking up a value.** `in` and `[]` work on keys. To find which key has a given value, you must loop.
- **Unusable keys.** A list cannot be a key (`TypeError: unhashable type: 'list'`, meaning a changeable value cannot be a key). Strings, numbers and tuples can.
- **Quotes missing on a string key.** `menu[green tea]` is a syntax error, and `menu[tea]` looks for a variable named `tea`.

## Try it

Create `contacts.py`. Make a dictionary `phone` with `"Asha": "98450", "Ravi": "99210"` (short made-up numbers). Add `"Meena": "97003"`, change Ravi's number to `"99999"`, then print each person in the form `Asha: 98450`.

Expected result:

```text
Asha: 98450
Ravi: 99999
Meena: 97003
```

## Recap

- A dictionary stores key-value pairs in curly braces and looks values up by key, not position.
- `d[key] = value` adds a new pair or replaces an existing one; `del d[key]` removes it.
- `key in d` checks keys; `.items()` gives key and value together in a loop.
- Reading a missing key raises `KeyError`.
- Keys must be values that cannot change (strings, numbers and tuples); lists cannot be keys.
