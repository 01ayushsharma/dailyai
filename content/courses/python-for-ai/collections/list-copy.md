## Why this matters

You keep a list of your favourite teas. You write `backup = favourites` to keep a safe copy, then add a tea to `favourites`. When you look at `backup`, the new tea is there too. No error appeared, and the "copy" changed on its own. This surprises almost everyone the first time. This lesson assumes you know how lists are changed (the previous lesson) and explains why it happens.

## The idea

Module 2 said a variable is a **label** attached to a value. With numbers and strings this hardly matters, because those values cannot be changed. A list can be changed, so it matters a lot.

When you write `backup = favourites`, Python does not copy the list. It sticks a second label on the same list. Two names for one object is called **aliasing**. A change through either name is visible through both.

<figure class="diagram">
<svg viewBox="0 0 760 210" role="img" aria-labelledby="lc-t lc-d">
<title id="lc-t">Alias versus copy</title><desc id="lc-d">On the left, two names point at one list. On the right, two names point at two separate lists with the same items.</desc>
<g class="d-txt">
<text x="190" y="25">backup = favourites (alias)</text>
<rect class="d-box" x="20" y="45" width="130" height="40" rx="6"/><text x="85" y="70">favourites</text>
<rect class="d-box" x="20" y="115" width="130" height="40" rx="6"/><text x="85" y="140">backup</text>
<rect class="d-box" x="250" y="80" width="200" height="44" rx="6"/><text x="350" y="108">["green", "masala"]</text>
<text x="570" y="25">backup = favourites.copy()</text>
<rect class="d-box" x="480" y="45" width="100" height="40" rx="6"/><text x="530" y="70">favourites</text>
<rect class="d-box" x="480" y="115" width="100" height="40" rx="6"/><text x="530" y="140">backup</text>
<rect class="d-box" x="610" y="45" width="140" height="40" rx="6"/><text x="680" y="70">["green", ...]</text>
<rect class="d-box" x="610" y="115" width="140" height="40" rx="6"/><text x="680" y="140">["green", ...]</text>
</g>
</svg>
</figure>

You can test whether two names point at the same object with `is`. It answers `True` only when both labels are on one object. `==` asks a different question: do the two values have equal contents?

A **shallow copy** makes a new list with the same items. Three ways to make one:

- `items.copy()`
- `list(items)`
- `items[:]` (a slice with no start or stop copies the whole list)

```python
# alias_demo.py - an alias versus a copy
favourites = ["green", "masala"]

alias = favourites
safe = favourites.copy()

favourites.append("lemon")

print("favourites:", favourites)
print("alias:     ", alias)
print("safe copy: ", safe)
print(alias is favourites)
print(safe is favourites)
print(safe == ["green", "masala"])
```

```text
favourites: ['green', 'masala', 'lemon']
alias:      ['green', 'masala', 'lemon']
safe copy:  ['green', 'masala']
True
False
True
```

## Example

Aliasing also happens when the same list is placed several times inside another list. That is a classic trap. Suppose you want three empty to-do lists, one per day.

```python
# shared_rows.py - one list, three labels
shared = [[]] * 3
shared[0].append("read")
print(shared)

separate = [[] for day in range(3)]
separate[0].append("read")
print(separate)
```

```text
[['read'], ['read'], ['read']]
[['read'], [], []]
```

`[[]] * 3` repeats the same inner list three times, so all three slots are the same object. The comprehension in the second version (the next lesson teaches this form) builds three separate lists.

### Shallow means one level deep

A shallow copy copies the outer list, but the items inside are still shared. If the items are numbers or strings that is harmless, because they cannot change. If the items are lists, the inner lists are still shared.

```python
# shallow.py - the inner lists are still shared
plan = [["maths"], ["python"]]
plan_copy = plan.copy()

plan_copy[0].append("revision")
print(plan)
print(plan_copy)
```

```text
[['maths', 'revision'], ['python']]
[['maths', 'revision'], ['python']]
```

For a fully independent copy of nested data, the standard library has `copy.deepcopy`. You will meet importing in module 5; for now remember that one level of copying is not always enough.

## Common mistakes

- **Writing `b = a` and expecting a copy.** Both names share one list. Use `b = a.copy()` when you want an independent list.
- **Changing "the copy" and finding the original changed.** If `b = a` was the copy step, both names are one list. Copy with `.copy()` before you start editing.
- **`[[]] * 3` for a grid or several empty lists.** All rows are the same list. Build the rows separately.
- **Trusting `.copy()` for nested lists.** It copies one level. The inner lists are still shared.
- **Using `is` to compare contents.** `is` asks "same object?" and `==` asks "equal contents?". Use `==` for values.
- **Thinking numbers behave the same way.** `b = a` with numbers is safe only because numbers cannot be changed in place.

## Try it

Create `copy_check.py`. Make `weekdays = ["Mon", "Tue", "Wed"]`. Make `alias = weekdays` and `snapshot = weekdays.copy()`. Append `"Thu"` to `weekdays`. Print all three lists.

Expected result:

```text
['Mon', 'Tue', 'Wed', 'Thu']
['Mon', 'Tue', 'Wed', 'Thu']
['Mon', 'Tue', 'Wed']
```

## Recap

- `b = a` gives a list a second name; it does not copy it.
- Because lists are mutable, a change through one name shows through every alias.
- `.copy()`, `list(a)` and `a[:]` make a shallow copy, which is enough for lists of numbers or strings.
- A shallow copy shares any inner lists, so nested data needs a deep copy.
- `is` asks whether two names are the same object, while `==` asks whether the contents are equal.
