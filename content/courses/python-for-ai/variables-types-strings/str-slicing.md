## Why this matters

Order codes, dates and file names pack several facts into one piece of text. A code like `CHAI-2026-0042` holds a product, a year and a running number. To pull one part out you need to say "characters 5 to 8". Python does this with **indexing** and **slicing**, which let you pick out any character or stretch of characters by position. They are also the reason you meet the odd rule that counting starts at zero.

## The idea

Every character in a string has an **index**: its position, counted from the left starting at **0**, not 1. Square brackets pick one out: `word[0]` is the first character. Negative indexes count from the right, so `word[-1]` is the last character.

<figure class="diagram">
<svg viewBox="0 0 560 150" role="img" aria-labelledby="ss-t ss-d">
<title id="ss-t">Positions in the string CHAI</title><desc id="ss-d">The string CHAI has four characters. Positive indexes 0 to 3 run left to right under the letters. Negative indexes minus 4 to minus 1 are shown above.</desc>
<rect class="d-box" x="120" y="50" width="80" height="44" rx="6"/><text class="d-txt" x="160" y="78">C</text>
<rect class="d-box" x="200" y="50" width="80" height="44" rx="6"/><text class="d-txt" x="240" y="78">H</text>
<rect class="d-box" x="280" y="50" width="80" height="44" rx="6"/><text class="d-txt" x="320" y="78">A</text>
<rect class="d-box" x="360" y="50" width="80" height="44" rx="6"/><text class="d-txt" x="400" y="78">I</text>
<text class="d-sub" x="160" y="115">0</text><text class="d-sub" x="240" y="115">1</text><text class="d-sub" x="320" y="115">2</text><text class="d-sub" x="400" y="115">3</text>
<text class="d-sub" x="160" y="35">-4</text><text class="d-sub" x="240" y="35">-3</text><text class="d-sub" x="320" y="35">-2</text><text class="d-sub" x="400" y="35">-1</text>
</svg>
</figure>

A **slice** takes a stretch of characters: `word[start:stop]`. It begins at `start` and stops immediately **before** `stop`, so `word[1:3]` gives the characters at index 1 and 2. Both numbers are optional:

- `word[:3]` starts from the beginning.
- `word[2:]` runs to the end.
- `word[:]` is a copy of the whole string.
- `word[::2]` takes every second character. The third number is the **step**.
- `word[::-1]` goes backwards, so it reverses the string.

A slice never raises an error for going past the end. It takes what is there. A single index past the end does fail with an `IndexError`.

### Why you cannot change a letter

Strings are immutable, as you saw in the methods lesson. Writing `word[0] = "J"` is an error. To get a changed string, build a new one from slices: `"J" + word[1:]`.

## Example

Save this as `order_code.py`:

```python
# order_code.py - take an order code apart with indexes and slices
code = "CHAI-2026-0042"

print(code[0])
print(code[-1])
print(code[0:4])
print(code[5:9])
print(code[10:])
print(code[:-5])
print(code[::-1])
print(code[::2])

number = int(code[10:])
print(number + 1)

fixed = "TEA" + code[4:]
print(fixed)
print(len(code))
print(code[3:100])
```

```text
C
2
CHAI
2026
0042
CHAI-2026
2400-6202-IAHC
CA-0604
43
TEA-2026-0042
14
I-2026-0042
```

Notice three things:

1. `code[0:4]` gives `CHAI`: indexes 0, 1, 2 and 3. The stop index 4 is not included. A useful check is that `stop - start` is the length of the result, here 4.
2. `code[10:]` gave the text `"0042"`, and `int()` turned it into the number 42 so we could add 1.
3. `"TEA" + code[4:]` built a new string. The original `code` was not touched. `code[3:100]` did not fail even though the string is only 14 characters long.

### A failing example

This block fails on purpose:

```python
# This code fails on purpose.
code = "CHAI-2026-0042"
code[0] = "T"
```

```text
Traceback (most recent call last):
  File "slice_fail.py", line 3, in <module>
    code[0] = "T"
    ~~~~^^^
TypeError: 'str' object does not support item assignment
```

Python tells you that strings do not support item assignment, which is its way of saying "immutable".

## Common mistakes

- **Counting from 1.** `code[1]` is the second character, not the first. When a result is one character off, check whether you started counting at 0.
- **Off by one at the end.** `code[0:4]` stops before index 4. If you want the character at 4, the stop must be 5.
- **`IndexError: string index out of range`.** A single index must exist. `code[20]` fails on a 14-character string, while the slice `code[20:]` gives an empty string.
- **Writing `code[5:9]` and expecting nine characters.** The length is `stop - start`, so you get four.
- **Trying to change a character in place.** Use `"T" + code[1:]`, or `code.replace("C", "T", 1)` with a count of 1 so only the first match changes.
- **Hard-coding positions that change.** If the code length varies, `code[10:]` breaks. Use `find()` from the previous lesson to locate a separator first.

## Try it

For `date_text = "2026-11-20"`, print the year, the month and the day on three lines, using slices only. Then print the date written backwards with `[::-1]`.

Expected result:

```text
2026
11
20
02-11-6202
```

## Recap

- Indexes count from 0 on the left and from -1 on the right.
- `text[start:stop]` includes `start` and excludes `stop`, so its length is `stop - start`.
- Omit `start` or `stop` to go to either end; add a step with `[::2]`, or reverse with `[::-1]`.
- A single index out of range raises `IndexError`; a slice out of range does not.
- Strings are immutable: build a new string from slices instead of changing one character.
