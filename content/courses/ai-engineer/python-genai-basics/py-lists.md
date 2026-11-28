A list stores many values in one variable, in order. Chat histories, token counts and model scores are all naturally lists. This lesson shows how to create a list, pick items out of it and change it.

## The idea: a numbered shelf

Imagine a shelf with slots numbered from 0. Each slot holds one item, and you can look inside any slot by its number. A **list** works the same way. Square brackets create it, and commas separate the items.

```python
models = ["gpt", "claude", "gemini"]
scores = [0.91, 0.88, 0.85]
print(models)
# ['gpt', 'claude', 'gemini']
```

A list can hold strings, numbers or a mix. Use `len()` to count the items.

```python
print(len(models))
# 3
```

## Indexing

An **index** is the slot number. Counting starts at 0, not 1.

| Index | 0 | 1 | 2 |
|-------|---|---|---|
| Value | "gpt" | "claude" | "gemini" |
| Negative index | -3 | -2 | -1 |

```python
print(models[0])
print(models[2])
print(models[-1])
# gpt
# gemini
# gemini
```

A negative index counts from the end, so `-1` is always the last item. Asking for a slot that does not exist is an error: `models[3]` gives `IndexError: list index out of range`. The last valid index is `len(models) - 1`.

## Slicing

A **slice** copies a section: `list[start:stop]`. It includes `start` and stops just before `stop`.

```python
tokens = [12, 40, 7, 90, 33]
print(tokens[1:3])
print(tokens[:2])
print(tokens[2:])
# [40, 7]
# [12, 40]
# [7, 90, 33]
```

Leaving out `start` means from the beginning, and leaving out `stop` means to the end. The first slice takes slots 1 and 2, and stops before 3. Slices never raise `IndexError`; they just give a shorter list.

## Changing a list and checking membership

Lists are **mutable**, which means you can change them after creating them. Strings are not mutable, but lists are.

```python
scores[1] = 0.95
print(scores)
# [0.91, 0.95, 0.85]
print("claude" in models)
print("llama" in models)
# True
# False
```

The word `in` asks "is this value somewhere in the list?" and gives `True` or `False`.

## Nested lists

A list can contain other lists, like rows in a table. Use two indexes: the first picks the row, the second picks the item inside it.

```python
grid = [[1, 2], [3, 4]]
print(grid[1][0])
# 3
```

`grid[1]` is `[3, 4]`, and `[0]` of that is `3`.

## Common mistakes

- **Off-by-one.** A list of 3 items has indexes 0, 1, 2. Using `models[3]` raises `IndexError: list index out of range`. Use `models[-1]` for the last item.
- **Expecting slices to include the stop.** `tokens[1:3]` has two items, not three.
- **Mixing up types.** `["1", "2"]` holds strings and `[1, 2]` holds numbers. Only numbers can be added up by `sum()`.

## Practice

Given `prompts = ["hi", "explain AI", "bye", "write code"]`, print the second item, the last item, and the first two items.

**Solution**

```python
prompts = ["hi", "explain AI", "bye", "write code"]
print(prompts[1])
print(prompts[-1])
print(prompts[:2])
# explain AI
# write code
# ['hi', 'explain AI']
```

Index 1 is the second slot, -1 is the last, and `[:2]` takes slots 0 and 1.

## Key takeaways

- A list is an ordered, changeable collection written with square brackets.
- Indexes start at 0, and negative indexes count from the end.
- Slices use `[start:stop]` and exclude the stop position.
- `len()` counts items and `in` checks membership.
- Going past the end with an index raises `IndexError`.
