## Why this matters

You have a list of prices and you want a new list with 5 rupees added for packing. Or a list of reviews and you want only the long ones. The loop version takes four lines: make an empty list, loop, change or test each item, append. Building one list from another is so common that Python has a short form for it, the **list comprehension**. Used well it is shorter and easier to read. Used badly it becomes a puzzle, so this lesson also covers when to stay with a loop.

## The idea

A **list comprehension** builds a new list from an existing one in a single expression, written inside square brackets. Read it as a sentence: "give me *this*, for each *item* in *that list*".

First the loop you already know:

```python
# prices_loop.py - the loop version
prices = [40, 15, 90, 25]

with_packing = []
for price in prices:
    with_packing.append(price + 5)

print(with_packing)
```

```text
[45, 20, 95, 30]
```

The same result as a comprehension:

```python
# prices_comp.py - the comprehension version
prices = [40, 15, 90, 25]

with_packing = [price + 5 for price in prices]
print(with_packing)
```

```text
[45, 20, 95, 30]
```

The pattern is `[expression for name in collection]`. The loop line moves to the end, and the thing you `append` moves to the front. The original list is not changed; you get a new list.

### Filtering with if

Add an `if` at the end to keep only some items. Items that fail the test are left out.

```python
# long_words.py - keep items that pass a test
words = ["tea", "masala", "chai", "lemonade", "milk"]

long_words = [word for word in words if len(word) > 4]
print(long_words)

shouting = [word.upper() for word in words if "a" in word]
print(shouting)
```

```text
['masala', 'lemonade']
['TEA', 'MASALA', 'CHAI', 'LEMONADE']
```

The first comprehension keeps the original items that pass the test. The second changes each item that passes (`word.upper()`). The order is always: what to produce, the `for`, then the optional `if`.

### An if else in front

If you want to change each item in one of two ways, rather than drop some, put a conditional expression (module 3) at the front. It has no filter at the end.

```python
# labels.py - two outcomes for every item
temperatures = [18, 31, 25, 36]

labels = ["hot" if degrees > 30 else "ok" for degrees in temperatures]
print(labels)
```

```text
['ok', 'hot', 'ok', 'hot']
```

## Example

Turn a messy line of typed ingredients into a clean list: split it, trim spaces, drop empty pieces and use lowercase.

```python
# clean_ingredients.py - tidy a typed list
typed = "  Rice, LENTILS ,, Tea ,milk,  "

pieces = typed.split(",")
clean = [piece.strip().lower() for piece in pieces if piece.strip() != ""]
print(clean)
print(len(clean))
```

```text
['rice', 'lentils', 'tea', 'milk']
4
```

What to notice:

1. `split(",")` gives the raw pieces, including empty ones and ones with spaces around them.
2. The `if` drops pieces that are empty after `strip()`, and the front part cleans the ones that stay.
3. It reads as one sentence: "the stripped, lowercase piece, for each piece, if it is not empty".

### When a loop is clearer

Keep the loop when the body needs several steps, when you also want to print or count along the way, or when the comprehension would not fit on one readable line. Nesting two `for` parts in a comprehension is legal but hard to read. If a colleague would need a minute to understand it, write the loop.

## Common mistakes

- **`SyntaxError` from the order of parts.** The `if` filter goes at the end, `[x for x in items if x > 0]`. An `if ... else` goes at the front, before the `for`.
- **Forgetting that it builds a new list.** `[x * 2 for x in nums]` on its own line does nothing visible. Store it: `doubled = [...]`.
- **Using a comprehension only to print or call something.** It builds a list you throw away. A plain `for` loop is the honest tool.
- **Writing `[x for x in items if x else 0]`.** `else` is not allowed after a filter. Use the front form instead: `[x if x else 0 for x in items]`.
- **Cramming too much in.** If it needs a second line to explain, use a loop.
- **Reusing the loop name afterwards.** In a comprehension the name (`word`) stays inside the brackets, so it will not exist outside. Use a normal loop if you need the last value.

## Try it

Create `discounts.py`. Start with `prices = [120, 45, 300, 80, 210]`. With one comprehension, make a list `cheap` of the prices under 100. With another, make `discounted` holding every price reduced by 10 rupees. Print both.

Expected result:

```text
[45, 80]
[110, 35, 290, 70, 200]
```

## Recap

- A list comprehension builds a new list from an old one: `[expression for item in collection]`.
- Add `if condition` at the end to keep only some items.
- An `if ... else` for choosing between two values goes at the front, before the `for`.
- The original list is unchanged; store the result in a name.
- When the logic needs several steps, write a normal loop instead.
