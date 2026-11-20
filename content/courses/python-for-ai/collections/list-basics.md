## Why this matters

You are planning the week's shopping. Ten items, and you want to print them, count them, ask what the third one is and pick out the first three. Ten separate variables would be clumsy. A **list** keeps many values together, in order, under one name. In the earlier modules you met lists in passing, for example the row of values a `for` loop walks through. This lesson teaches them properly.

## The idea

A **list** is an ordered collection of values written in square brackets, separated by commas. The values are called **items** (or elements). Think of a shelf with numbered slots: each slot holds one item, and you can open any slot by its number.

```python
# shopping.py - make a list and look inside it
shopping = ["rice", "lentils", "tea", "milk", "bananas"]

print(shopping)
print(len(shopping))
print(shopping[0])
print(shopping[2])
print(shopping[-1])
```

```text
['rice', 'lentils', 'tea', 'milk', 'bananas']
5
rice
tea
bananas
```

### Indexing

An **index** is the number of a slot. Counting starts at 0, exactly as in the string lesson in module 2. A negative index counts from the end, so `-1` is the last item.

<figure class="diagram">
<svg viewBox="0 0 760 150" role="img" aria-labelledby="lb-t lb-d">
<title id="lb-t">A list with positive and negative indexes</title><desc id="lb-d">Five boxes holding rice, lentils, tea, milk and bananas. Above them the indexes 0 to 4, below them the negative indexes minus 5 to minus 1.</desc>
<g class="d-txt">
<text x="75" y="25">0</text><text x="225" y="25">1</text><text x="375" y="25">2</text><text x="525" y="25">3</text><text x="675" y="25">4</text>
<rect class="d-box" x="10" y="40" width="130" height="44" rx="6"/><text x="75" y="68">"rice"</text>
<rect class="d-box" x="160" y="40" width="130" height="44" rx="6"/><text x="225" y="68">"lentils"</text>
<rect class="d-box" x="310" y="40" width="130" height="44" rx="6"/><text x="375" y="68">"tea"</text>
<rect class="d-box" x="460" y="40" width="130" height="44" rx="6"/><text x="525" y="68">"milk"</text>
<rect class="d-box" x="610" y="40" width="130" height="44" rx="6"/><text x="675" y="68">"bananas"</text>
<text x="75" y="115">-5</text><text x="225" y="115">-4</text><text x="375" y="115">-3</text><text x="525" y="115">-2</text><text x="675" y="115">-1</text>
</g>
</svg>
</figure>

`len(shopping)` is 5, so the valid indexes are 0 to 4. Asking for `shopping[5]` is a runtime error, shown under Common mistakes.

### Slicing

A **slice** copies a section of the list: `shopping[start:stop]` includes `start` and stops just before `stop`. This is the same rule as for strings. A slice always gives a new list, and it never raises an error for out-of-range numbers.

```python
# slices.py - copy sections of a list
shopping = ["rice", "lentils", "tea", "milk", "bananas"]

print(shopping[1:3])
print(shopping[:2])
print(shopping[3:])
print(shopping[::2])
```

```text
['lentils', 'tea']
['rice', 'lentils']
['milk', 'bananas']
['rice', 'tea', 'bananas']
```

Leaving out `start` means "from the beginning", leaving out `stop` means "to the end", and the third number (`::2`) is a step, here "every second item".

### Lists can change

Unlike a string, a list is **mutable**: you can replace an item after the list is made. Assigning to an index changes that slot in place.

```python
# change_item.py - replace one item
shopping = ["rice", "lentils", "tea"]
shopping[1] = "chickpeas"
print(shopping)
```

```text
['rice', 'chickpeas', 'tea']
```

## Example

A list can hold any values, including other lists. Here a small timetable holds the hours of study for three days, each day being its own list.

```python
# study_plan.py - a list inside a list
week = [
    ["maths", "python"],
    ["reading"],
    ["python", "revision", "walk"],
]

print(len(week))
print(week[0])
print(week[2][1])
print("python" in week[2])
```

```text
3
['maths', 'python']
revision
True
```

What to notice:

1. `week` has three items, and each item is itself a list. `len(week)` counts the days, not the subjects.
2. `week[2][1]` reads in two steps: `week[2]` is the third day's list, and `[1]` is the second item inside it.
3. `in` works on lists the way it did on strings (module 3): it asks whether a value is one of the items.

## Common mistakes

- **`IndexError: list index out of range`.** You asked for a slot that does not exist, such as `shopping[5]` on a five-item list. The last valid index is `len(shopping) - 1`, or use `-1`.
- **Counting from 1.** The first item is `shopping[0]`. If you want a person-friendly number, print `position + 1`.
- **Forgetting the colon in a slice.** `shopping[1]` is one item, while `shopping[1:2]` is a list containing that item. They are different types.
- **`TypeError: list indices must be integers or slices, not str`.** An index must be a whole number. If it came from `input()`, convert it with `int()` first.
- **Expecting a slice to change the original.** `shopping[:2]` makes a new list and leaves `shopping` untouched. Store it in a name if you want to keep it.
- **Mixing up `len` and the last index.** A five-item list has `len` 5 but the last index is 4.

## Try it

Create `weekly_menu.py`. Make a list `dinners = ["dal", "rajma", "khichdi", "pasta", "upma", "idli", "pulao"]`. Print the number of dinners, the first dinner, the last dinner and the three dinners in the middle (positions 2, 3 and 4).

Expected result:

```text
7
dal
pulao
['khichdi', 'pasta', 'upma']
```

## Recap

- A list is an ordered collection of items in square brackets, and `len()` counts them.
- Indexes start at 0; negative indexes count from the end, so `-1` is the last item.
- A slice `items[start:stop]` makes a new list and stops before `stop`.
- Lists are mutable: `items[1] = "new"` replaces an item in place.
- A list can hold other lists, and `week[2][1]` reads one item inside another.
