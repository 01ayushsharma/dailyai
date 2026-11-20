## Why this matters

Text from the real world is untidy. A delivery review arrives as `"  Tea was HOT, delivery was FAST!  "`, with stray spaces, shouting capitals and punctuation. Before you can count words or compare reviews, you need to clean it. Python strings come with ready-made tools for this, called **methods**, and a handful of them cover most everyday cleaning.

## The idea

A **method** is a function that belongs to a value. You write the value, a dot, the method name and round brackets: `review.strip()`. The value before the dot is what the method works on.

The methods to learn first:

| Method | What it does | Example | Result |
| --- | --- | --- | --- |
| `strip()` | removes spaces from both ends | `"  tea ".strip()` | `"tea"` |
| `lower()` / `upper()` | changes case | `"Tea".lower()` | `"tea"` |
| `title()` | capital letter on each word | `"green tea".title()` | `"Green Tea"` |
| `replace(old, new)` | swaps every `old` for `new` | `"a-b".replace("-", " ")` | `"a b"` |
| `split()` | cuts into a list of pieces | `"a b".split()` | `["a", "b"]` |
| `join(list)` | glues a list into one string | `"-".join(["a", "b"])` | `"a-b"` |
| `find(text)` | position of `text`, or `-1` | `"tea".find("e")` | `1` |
| `startswith(text)` | is it at the start? | `"tea".startswith("t")` | `True` |
| `count(text)` | how many times it appears | `"banana".count("a")` | `3` |

A **list** is an ordered collection of values written in square brackets. It appears here only because `split()` returns one and `join()` needs one; module 4 teaches lists properly. For now, `len()` works on a list too and counts its items.

### Strings do not change

Strings are **immutable**: once created, a string cannot be altered. Every method returns a **new** string and leaves the original as it was. If you want to keep the result, store it:

```python
name = "asha"
name.upper()          # result thrown away
name = name.upper()   # result stored
```

### Chaining

Because each method returns a string, you can call another method on the result. `review.strip().lower()` strips first, then lowercases. Read chains from left to right.

The `in` keyword asks whether one string appears inside another and gives `True` or `False`: `"tea" in "green tea"`.

## Example

Save this as `clean_review.py`:

```python
# clean_review.py - tidy a delivery review and count its words
review = "  Tea was HOT, delivery was FAST!  "

cleaned = review.strip().lower()
print(cleaned)

no_punctuation = cleaned.replace(",", "").replace("!", "")
print(no_punctuation)

words = no_punctuation.split()
print(words)
print("Word count:", len(words))

print("fast" in no_punctuation)
print(no_punctuation.find("delivery"))
print(no_punctuation.find("cold"))

headline = "-".join(words[:3])
print(headline)
print(no_punctuation.title())
print(review)
```

```text
tea was hot, delivery was fast!
tea was hot delivery was fast
['tea', 'was', 'hot', 'delivery', 'was', 'fast']
Word count: 6
True
12
-1
tea-was-hot
Tea Was Hot Delivery Was Fast
  Tea was HOT, delivery was FAST!  
```

Notice three things:

1. `review.strip().lower()` is a chain. Two small steps in one line give a clean lowercase string.
2. `find("cold")` returned `-1`, the signal for "not found". It does not raise an error.
3. The last line shows that `review` is unchanged. Every method made a new string. (The slice `words[:3]` takes the first three items of the list; the next lesson explains slices.)

## Common mistakes

- **Calling a method and not storing the result.** `name.upper()` on its own changes nothing you can see. Write `name = name.upper()` or print the result.
- **Forgetting the round brackets.** `review.strip` without `()` is not an error, but it gives you the method itself, shown as `<built-in method strip of str object ...>`. Add `()` to call it.
- **`AttributeError: 'int' object has no attribute 'strip'`.** The value before the dot is not a string. Convert it with `str()` first, or check where the number came from.
- **`TypeError: sequence item 1: expected str instance, int found`.** `join()` only glues strings. Convert the items with `str()` before joining.
- **Treating `find()` like a yes-or-no test.** It returns a position, and `0` is a valid position meaning "at the start". Use `in` when you only need to know whether text is present.
- **Expecting `strip()` to remove spaces inside the text.** It only trims the ends. Use `replace(" ", "")` to remove spaces everywhere.

## Try it

Start with `title = "  masala CHAI recipe  "`. Clean it so it prints `Masala Chai Recipe`, using a chain of two methods. Then print `len(title)` to confirm the original still has its spaces.

Expected result:

```text
Masala Chai Recipe
22
```

## Recap

- A method is called with a dot after the value, such as `text.strip()`.
- `strip`, `lower`, `upper`, `title` and `replace` clean and reshape text; `split` and `join` convert between a string and a list of words.
- `find` returns the position or `-1`; `in` gives `True` or `False`.
- Strings are immutable, so every method returns a new string; store it if you want to keep it.
- Methods can be chained, and they run from left to right.
