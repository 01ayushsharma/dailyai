## Why this matters

You have a dictionary of settings, and a key you expect may be missing: the user never chose a language, or a record has no phone number. Reading `settings["language"]` crashes with a `KeyError` and stops the whole script. Real data is full of missing keys, so you need ways to read a dictionary without crashing. This lesson covers `get`, `setdefault`, `pop`, `update` and the three "views" (`keys`, `values`, `items`).

## The idea

### get: read with a fallback

`d.get(key)` returns the value if the key exists, and `None` if it does not. `None` is Python's "no value" marker. You can give a second argument, a **default**, to use instead of `None`.

```python
# get_demo.py - read without crashing
settings = {"theme": "dark", "font_size": 14}

print(settings.get("theme"))
print(settings.get("language"))
print(settings.get("language", "english"))
print(settings.get("font_size", 12))
```

```text
dark
None
english
14
```

The default is used only when the key is missing. The last line shows that an existing key is not replaced by the default. Note that `get` does not add the key; the dictionary is unchanged.

### setdefault: read, and add if missing

`d.setdefault(key, default)` returns the value if the key exists. If it does not, it stores the default under the key and returns it. This is handy when you are collecting items under a key.

```python
# setdefault_demo.py - group names by first letter
names = ["Asha", "Anil", "Ravi", "Meena", "Mohan"]

groups = {}
for name in names:
    letter = name[0]
    groups.setdefault(letter, []).append(name)

print(groups)
```

```text
{'A': ['Asha', 'Anil'], 'R': ['Ravi'], 'M': ['Meena', 'Mohan']}
```

Each pass, `setdefault(letter, [])` hands back the list for that letter, creating an empty one the first time. Then `.append(name)` adds to it.

### pop, update and the views

- `d.pop(key)` removes the pair and returns its value. Give a default, `d.pop(key, None)`, to avoid a `KeyError` when the key is missing.
- `d.update(other)` copies every pair from another dictionary in, replacing values where the keys match.
- `d.keys()`, `d.values()` and `d.items()` give **views**: look-only windows onto the dictionary, which you can loop over or wrap in `list()`.

```python
# pop_update.py - remove, merge and list
profile = {"name": "Asha", "city": "Pune"}
changes = {"city": "Mysuru", "job": "analyst"}

old_city = profile.pop("city")
print(old_city)
print(profile.pop("phone", "no phone"))

profile.update(changes)
print(profile)
print(list(profile.keys()))
```

```text
Pune
no phone
{'name': 'Asha', 'city': 'Mysuru', 'job': 'analyst'}
['name', 'city', 'job']
```

## Example

Counting words in a short review, the safe way. `get(word, 0)` means "the current count, or 0 if this word is new", so no `if` test is needed. This shortens the tally from the previous lesson.

```python
# word_count.py - count words with get
review = "good tea good price very good tea"

counts = {}
for word in review.split():
    counts[word] = counts.get(word, 0) + 1

print(counts)
print("most common count:", max(counts.values()))
```

```text
{'good': 3, 'tea': 2, 'price': 1, 'very': 1}
most common count: 3
```

What to notice:

1. `counts.get(word, 0) + 1` reads the old count (or 0), adds one and stores it back under the same key.
2. `max(counts.values())` finds the largest value. `max` picks the biggest item in anything you can loop over.
3. The same pattern counts anything: letters, drinks, tags. The optional last lesson of this module shows a ready-made tool for it.

## Common mistakes

- **`KeyError` from `d[key]`.** Square brackets raise an error for a missing key. Use `d.get(key)` when a missing key is normal and the error would be a nuisance.
- **Treating `None` as a real answer.** `d.get("language")` returns `None` when missing, and printing it looks like text. Give a default or test `if value is None`.
- **Thinking `get` adds the key.** It only reads. Use `setdefault` or an assignment to store something.
- **`TypeError: 'dict_keys' object is not subscriptable`.** Views are not lists. Write `list(d.keys())[0]` to take the first one.
- **Changing a dictionary while looping over it.** Adding or removing keys during a loop raises `RuntimeError: dictionary changed size during iteration`. Loop over `list(d)` or build a new dict.
- **`update` overwriting without warning.** Keys that exist in both dictionaries take the new value. Check for shared keys first if that would lose data.

## Try it

Create `settings.py`. Make `settings = {"theme": "dark"}`. Print `settings.get("theme")`, then `settings.get("volume", 50)`, then use `settings.pop("theme")` and print the dictionary afterwards.

Expected result:

```text
dark
50
{}
```

## Recap

- `d.get(key, default)` reads a value and falls back to the default instead of raising `KeyError`.
- `get` never changes the dictionary; `setdefault` reads and also stores the default when the key is missing.
- `pop(key, default)` removes a pair and returns its value; `update(other)` merges another dictionary in.
- `keys()`, `values()` and `items()` are views you can loop over or turn into lists.
- `counts[word] = counts.get(word, 0) + 1` is the standard counting pattern.
