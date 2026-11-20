## Why this matters

Your tea shop has two customer lists: people who ordered last week and people who ordered this week. Who came both weeks? Who is new? Who has not come back? You could answer with loops and `if` tests, but Python has a collection made for exactly these questions: the **set**. A set also removes duplicates in one step and checks membership very quickly.

## The idea

A **set** is an unordered collection of unique values, written in curly braces without colons. Unordered means there is no position, so `s[0]` does not work. Unique means a value can only be in the set once; adding it again changes nothing.

```python
# set_demo.py - make a set and test membership
last_week = {"Asha", "Ravi", "Meena", "Asha"}

print(sorted(last_week))
print(len(last_week))
print("Ravi" in last_week)
print("Kabir" in last_week)
```

```text
['Asha', 'Meena', 'Ravi']
3
True
False
```

"Asha" was typed twice but is stored once. Printing a set directly (`print(last_week)`) can show the names in a different order on each run, because a set has no order. Never rely on it; `sorted()` gives a predictable list.

To make an **empty** set, write `set()`. Empty braces `{}` make an empty dictionary. To remove duplicates from a list, wrap it: `set(["a", "b", "a"])` gives `{"a", "b"}`.

### Adding and removing

```python
# set_edit.py - change a set
visitors = {"Asha", "Ravi"}
visitors.add("Meena")
visitors.add("Asha")
visitors.discard("Ravi")
visitors.discard("Kabir")
print(sorted(visitors))
```

```text
['Asha', 'Meena']
```

`add` puts a value in (nothing happens if it is there already). `discard` removes it quietly even if it is missing, whereas `remove` raises a `KeyError`. `sorted()` turns the set into an ordered list, which is the usual way to print it in a predictable order.

### Set operations

These match the diagrams from school maths.

| Operator | Method | Meaning |
|---|---|---|
| `a \| b` | `a.union(b)` | everything in either set |
| `a & b` | `a.intersection(b)` | only what is in both |
| `a - b` | `a.difference(b)` | in `a` but not in `b` |
| `a ^ b` | `a.symmetric_difference(b)` | in one set but not both |

<figure class="diagram">
<svg viewBox="0 0 760 190" role="img" aria-labelledby="sb-t sb-d">
<title id="sb-t">Two overlapping sets</title><desc id="sb-d">Two overlapping circles. The left circle is last week, the right is this week. The overlap is labelled both weeks.</desc>
<g class="d-txt">
<circle cx="290" cy="95" r="80" fill="none" stroke="currentColor"/>
<circle cx="470" cy="95" r="80" fill="none" stroke="currentColor"/>
<text x="230" y="95">only last week</text>
<text x="380" y="95">both</text>
<text x="525" y="95">only this week</text>
<text x="290" y="15">last week</text><text x="470" y="15">this week</text>
</g>
</svg>
</figure>

## Example

Compare two weeks of customers.

```python
# customers.py - compare two groups
last_week = {"Asha", "Ravi", "Meena", "Kabir"}
this_week = {"Asha", "Meena", "Divya", "Farah"}

print("both weeks:", sorted(last_week & this_week))
print("new this week:", sorted(this_week - last_week))
print("did not return:", sorted(last_week - this_week))
print("everyone:", len(last_week | this_week))
print("only one week:", sorted(last_week ^ this_week))
print(last_week.issubset(last_week | this_week))
```

```text
both weeks: ['Asha', 'Meena']
new this week: ['Divya', 'Farah']
did not return: ['Kabir', 'Ravi']
everyone: 6
only one week: ['Divya', 'Farah', 'Kabir', 'Ravi']
True
```

What to notice:

1. Each question became one short expression. The loop-and-`if` version would be several lines each.
2. `-` is not symmetrical: `this_week - last_week` and `last_week - this_week` give different answers.
3. `issubset` asks whether every item of one set is inside another.

### Why membership is fast

Checking `x in some_list` looks at items one by one, so a list of a million items can take a million steps. A set finds a value almost directly, so a million items is still quick. If you test membership many times on a large collection, a set is the better choice.

## Common mistakes

- **`{}` for an empty set.** That is a dictionary. Write `set()`.
- **`TypeError: 'set' object is not subscriptable`.** Sets have no positions, so `s[0]` fails. Convert with `sorted(s)` if you need an order.
- **`TypeError: unhashable type: 'list'`.** A set can only hold values that cannot change, such as strings, numbers and tuples. Convert a list to a tuple first.
- **Relying on printing order.** Printed order can differ between runs and machines. Use `sorted()` before showing results.
- **`KeyError` from `remove`.** `remove` complains about a missing value. Use `discard` when you do not mind.
- **Using `+` to combine sets.** It raises a `TypeError`. Use `|`.

## Try it

Create `club_overlap.py`. Make `python_club = {"Asha", "Ravi", "Meena"}` and `art_club = {"Meena", "Divya", "Ravi"}`. Print the sorted members of both clubs, then the sorted members of only the Python club.

Expected result:

```text
['Meena', 'Ravi']
['Asha']
```

## Recap

- A set is an unordered collection of unique values, written `{"a", "b"}`; an empty one is `set()`.
- `set(a_list)` removes duplicates, but the original order is lost.
- `|` is union, `&` is intersection, `-` is difference and `^` is "in one but not both".
- `add` and `discard` change a set; `in` checks membership very quickly.
- Print sets through `sorted()` for a predictable order.
