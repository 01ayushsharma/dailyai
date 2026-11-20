## Why this matters

A list is rarely fixed. You add a new item to the shopping list, remove what you already bought, put the tasks in order, or ask where "tea" sits. Python gives lists a small set of **methods** for this. A method is a function that belongs to a value and is called with a dot, like `shopping.append("milk")`. You met methods on strings in module 2. The important difference: most list methods **change the list itself** and return nothing, while string methods returned a new string.

## The idea

Here are the everyday list methods. Each one is used on a list called `items`.

| Method | What it does | Changes the list? |
|---|---|---|
| `items.append(x)` | adds `x` at the end | yes |
| `items.insert(i, x)` | adds `x` at position `i`, moving the rest along | yes |
| `items.remove(x)` | removes the first item equal to `x` | yes |
| `items.pop()` | removes and returns the last item (`pop(i)` for position `i`) | yes |
| `items.sort()` | puts the items in order | yes |
| `items.reverse()` | flips the order | yes |
| `items.index(x)` | gives the position of the first `x` | no |
| `items.count(x)` | counts how many times `x` appears | no |
| `sorted(items)` | gives a new sorted list | no |

Two ideas matter most. First, **in place** means the existing list is altered and no new list appears. Second, a method that works in place returns `None`, which is Python's "nothing here" value. So `items = items.sort()` throws your list away.

```python
# tea_list.py - change a list step by step
teas = ["green", "masala"]

teas.append("lemon")
print(teas)

teas.insert(0, "black")
print(teas)

teas.remove("green")
print(teas)

last = teas.pop()
print(last)
print(teas)
```

```text
['green', 'masala', 'lemon']
['black', 'green', 'masala', 'lemon']
['black', 'masala', 'lemon']
lemon
['black', 'masala']
```

Walk through it. `append` puts `"lemon"` at the end. `insert(0, ...)` puts `"black"` at the front and shifts everything else along. `remove("green")` finds the first match and deletes it. `pop()` deletes the last item and hands it back, so you can store it in `last`.

### Sorting

`sort()` changes the list. `sorted()` leaves the original alone and returns a new list. Both accept `reverse=True` for largest or last first.

```python
# sorting.py - in place versus a new list
prices = [40, 15, 90, 25]

ordered = sorted(prices)
print(ordered)
print(prices)

prices.sort(reverse=True)
print(prices)

result = prices.sort()
print(result)
```

```text
[15, 25, 40, 90]
[40, 15, 90, 25]
[90, 40, 25, 15]
None
```

The last line shows the trap: `prices.sort()` returned `None`, so `result` holds nothing useful.

## Example

A tiny to-do list manager. It adds tasks, completes one and reports what is left.

```python
# todo.py - manage a to-do list with list methods
todo = ["water plants", "buy milk"]

todo.append("call mum")
todo.append("buy milk")
print("Tasks:", todo)
print("milk tasks:", todo.count("buy milk"))

todo.remove("buy milk")
print("After removing one:", todo)

done = todo.pop(0)
print("Finished:", done)

todo.sort()
print("Left, in order:", todo)
print("call mum is at position", todo.index("call mum"))
```

```text
Tasks: ['water plants', 'buy milk', 'call mum', 'buy milk']
milk tasks: 2
After removing one: ['water plants', 'call mum', 'buy milk']
Finished: water plants
Left, in order: ['buy milk', 'call mum']
call mum is at position 1
```

What to notice:

1. `remove("buy milk")` removed only the first match, so one copy stayed.
2. `pop(0)` removed the first item and returned it; `pop()` with no number takes the last.
3. None of the method calls is assigned to a name except `pop`, because the others change `todo` directly.

## Common mistakes

- **`items = items.append(x)`.** `append` returns `None`, so the name now points at nothing. Call `items.append(x)` on its own line.
- **`ValueError: list.remove(x): x not in list`.** You removed a value that is not there. Check with `if x in items:` first.
- **`IndexError: pop from empty list`.** `pop()` needs at least one item. Test `if items:` before popping.
- **`ValueError: 'tea' is not in list`.** `index()` also raises an error when the value is missing. Use `in` first.
- **Removing items while looping over the same list.** The loop skips items because the list shifts under it. Loop over a copy (the next lesson explains copies) or build a new list instead.
- **`sort()` on mixed types.** `[3, "a"].sort()` raises a `TypeError` because Python cannot compare a number with text. Keep one type per list.

## Try it

Create `queue.py`. Start with `queue = ["Asha", "Ravi"]`. Append `"Meena"`, then insert `"Kabir"` at the front. Remove `"Ravi"`, then print the list and its length.

Expected result:

```text
['Kabir', 'Asha', 'Meena']
3
```

## Recap

- Most list methods change the list in place and return `None`.
- `append` adds at the end, `insert(i, x)` adds at a position, `remove(x)` deletes by value, `pop()` deletes by position and returns the item.
- `sort()` changes the list; `sorted()` returns a new one and leaves the original alone.
- `index` and `count` only look; they do not change anything.
- Never write `items = items.sort()`; it replaces your list with `None`.
