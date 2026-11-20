## Why this matters

You are printing a numbered list of tea orders: "1. masala chai", "2. green tea". Or you have one list of drinks and another list of prices and want to print each pair. Beginners often reach for `range(len(...))` and an index counter. That works, but it is easy to get wrong and harder to read. Python has two helpers, `enumerate` and `zip`, that cover these jobs directly.

## The idea

### enumerate: items with positions

`enumerate()` hands you pairs, a position and an item, on each pass. The loop line names both with a comma, which is called **unpacking** (the pair is split into two names).

```python
# numbered_list.py - number the orders
orders = ["masala chai", "green tea", "lemon tea"]

for number, order in enumerate(orders, start=1):
    print(f"{number}. {order}")
```

```text
1. masala chai
2. green tea
3. lemon tea
```

By default `enumerate` counts from 0, like list positions. `start=1` makes the numbers friendlier for people.

### zip: two lists side by side

`zip()` pairs up items from two or more lists, first with first, second with second.

```python
# menu_prices.py - walk two lists together
drinks = ["masala chai", "green tea", "lemon tea"]
prices = [15, 20, 18]

for drink, price in zip(drinks, prices):
    print(f"{drink}: {price} rupees")
```

```text
masala chai: 15 rupees
green tea: 20 rupees
lemon tea: 18 rupees
```

If the lists have different lengths, `zip` stops at the shortest one and quietly ignores the rest. Python 3.10 added `zip(a, b, strict=True)`, which raises a `ValueError` when the lengths differ. That is a good choice when a mismatch means a bug.

<figure class="diagram">
<svg viewBox="0 0 760 190" role="img" aria-labelledby="le-t le-d">
<title id="le-t">enumerate and zip</title><desc id="le-d">On the left, enumerate turns a list of drinks into pairs of a number and a drink. On the right, zip joins a list of drinks and a list of prices into pairs of a drink and a price.</desc>
<g class="d-txt">
<text x="150" y="25">enumerate(drinks, start=1)</text>
<rect class="d-box" x="40" y="45" width="220" height="36" rx="6"/><text x="150" y="68">(1, "masala chai")</text>
<rect class="d-box" x="40" y="90" width="220" height="36" rx="6"/><text x="150" y="113">(2, "green tea")</text>
<rect class="d-box" x="40" y="135" width="220" height="36" rx="6"/><text x="150" y="158">(3, "lemon tea")</text>
<text x="560" y="25">zip(drinks, prices)</text>
<rect class="d-box" x="440" y="45" width="240" height="36" rx="6"/><text x="560" y="68">("masala chai", 15)</text>
<rect class="d-box" x="440" y="90" width="240" height="36" rx="6"/><text x="560" y="113">("green tea", 20)</text>
<rect class="d-box" x="440" y="135" width="240" height="36" rx="6"/><text x="560" y="158">("lemon tea", 18)</text>
</g>
</svg>
</figure>

## Example

Both helpers can be combined. This script prints a numbered bill and totals it:

```python
# bill.py - a numbered bill with a total
drinks = ["masala chai", "green tea", "lemon tea"]
prices = [15, 20, 18]

total = 0
for number, (drink, price) in enumerate(zip(drinks, prices), start=1):
    print(f"{number}. {drink:<12} {price:>3}")
    total += price

print("-" * 18)
print(f"Total        {total:>3}")
```

```text
1. masala chai   15
2. green tea     20
3. lemon tea     18
------------------
Total         53
```

What to notice:

1. `zip` makes the (drink, price) pairs, and `enumerate` puts a number in front of each pair. The brackets in `(drink, price)` unpack the inner pair.
2. The formatting `:<12` and `:>3` is from the f-string lesson in module 2 and lines up the columns.
3. The same loop prints and adds up, so the list and the total cannot disagree.

### When you really need the position

Looping `for i in range(len(orders))` and then using `orders[i]` works, and you will see it in older code. Prefer `enumerate` unless you need to change the list as you go.

## Common mistakes

- **Forgetting the unpacking.** `for pair in enumerate(orders)` gives you tuples such as `(0, 'masala chai')`. Write `for number, order in ...` to get two names.
- **Swapping the names.** `enumerate` gives the position first, then the item. Writing `for order, number in ...` puts them the wrong way round.
- **Unequal list lengths with `zip`.** The longer list is silently cut. Print `len()` of both while testing, or use `strict=True`.
- **`TypeError: 'int' object is not iterable`.** You passed a number to `zip` or `enumerate`. Pass a list, a string or a `range`.
- **Counting from 0 by accident.** People are used to "1." for the first item. Add `start=1`.
- **Printing the enumerate object.** `print(enumerate(orders))` shows `<enumerate object at 0x...>`. Loop over it, or ask for a list with `list(enumerate(orders))`.

## Try it

Write `lesson_scores.py`. Using `names = ["Asha", "Ravi", "Meena"]` and `scores = [82, 74, 91]`, print a numbered list starting at 1, in the form `1. Asha scored 82`.

Expected result:

```text
1. Asha scored 82
2. Ravi scored 74
3. Meena scored 91
```

## Recap

- `enumerate(items, start=1)` gives a position and an item on each pass.
- `zip(a, b)` walks two lists together and stops at the shorter one.
- Unpack each pair into two names in the `for` line, such as `for number, order in ...`.
- `zip(..., strict=True)` raises an error when the lists have different lengths.
- Prefer these helpers to `range(len(...))` when you only need to read items.
