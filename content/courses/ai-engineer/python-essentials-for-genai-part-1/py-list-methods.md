Lists come with built-in tools called **methods**. A method is a function attached to a value, called with a dot, like `names.append("x")`. This lesson covers the methods you will use most when building up chat histories and score lists.

## The idea: editing a shopping list

Imagine a paper shopping list. You can add to the end, squeeze one in the middle, cross one off, or sort it alphabetically. List methods are exactly those actions, and most of them change the list itself.

## Adding items

```python
history = ["hello"]
history.append("how are you?")
history.extend(["fine", "thanks"])
history.insert(1, "(greeting)")
print(history)
# ['hello', '(greeting)', 'how are you?', 'fine', 'thanks']
```

Trace: `append` adds one item at the end. `extend` adds every item from another list. `insert(1, ...)` puts a new item at index 1 and shifts the rest right.

## Removing items

```python
scores = [70, 85, 85, 90]
scores.remove(85)
last = scores.pop()
print(scores, last)
# [70, 85] 90
```

`remove(85)` deletes the first 85 it finds. `pop()` removes the last item and **returns** it, so you can keep it. `pop(0)` removes index 0. `clear()` empties the whole list.

## Searching and counting

```python
tokens = [5, 9, 5, 2]
print(tokens.index(9))
print(tokens.count(5))
# 1
# 2
```

`index(9)` gives the position of the first 9. `count(5)` says how many times 5 appears.

## Sorting and reversing

```python
nums = [3, 1, 2]
print(sorted(nums))
print(nums)
nums.sort()
nums.reverse()
print(nums)
# [1, 2, 3]
# [3, 1, 2]
# [3, 2, 1]
```

`sorted(nums)` makes a new sorted list and leaves `nums` alone. `nums.sort()` sorts in place. `reverse()` flips the order in place. Use `sort(reverse=True)` for biggest first.

## Method summary

| Method | What it does | Changes the list? |
|--------|--------------|-------------------|
| `append(x)` | add x at the end | yes |
| `extend(list)` | add all items | yes |
| `insert(i, x)` | add x at index i | yes |
| `remove(x)` | delete first x | yes |
| `pop(i)` | remove and return item | yes |
| `clear()` | empty the list | yes |
| `index(x)` | position of first x | no |
| `count(x)` | how many x | no |
| `sort()` / `reverse()` | reorder | yes |
| `copy()` | make a new list | no |

## Common mistakes

- **Saving the result of an in-place method.** `result = nums.sort()` makes `result` equal to `None`, because `sort()` changes the list and returns nothing. Write `nums.sort()` alone, or use `sorted(nums)`.
- **Aliasing.** `b = a` does not copy; both names point at one list. Change `b` and `a` changes too. Use `b = a.copy()` for an independent list.
- **Removing something absent.** `[1].remove(5)` gives `ValueError: list.remove(x): x not in list`. Check with `in` first.
- **Popping an empty list.** Gives `IndexError: pop from empty list`.

```python
a = [1, 2]
b = a.copy()
b.append(3)
print(a, b)
# [1, 2] [1, 2, 3]
```

## Practice

Start with `queue = ["a", "b"]`. Add `"c"` to the end, then remove and print the first item.

**Solution**

```python
queue = ["a", "b"]
queue.append("c")
first = queue.pop(0)
print(first, queue)
# a ['b', 'c']
```

`append` adds at the end, and `pop(0)` removes and returns index 0.

## Key takeaways

- Methods are called with a dot, such as `items.append(x)`.
- `sort()`, `append()` and friends change the list and return `None`.
- `sorted()` returns a new list; `sort()` changes the original.
- `b = a` shares one list; use `.copy()` for a separate one.
- `remove` and `pop` raise errors when the item or list is missing.
