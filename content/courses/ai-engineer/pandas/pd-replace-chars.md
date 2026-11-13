Scraped and exported text is full of symbols you do not want: dollar signs, brackets, extra underscores, stray spaces. `str.replace` swaps one piece of text for another, and the `strip` family trims the ends. This lesson shows both and the one setting that trips up most beginners.

## Replacing with str.replace

The idea is find and replace in a word processor, applied to every row. Replacing with an empty string deletes the text.

```python
import pandas as pd

s = pd.Series(["Price: $85.00", "Price: $9.50", "  Sale (new)"])
print(s.str.replace("$", "", regex=False))
```

```text
0    Price: 85.00
1     Price: 9.50
2      Sale (new)
dtype: object
```

Step by step: for each row pandas looked for the exact text `$` and swapped it for `""`. Rows without a `$` came back unchanged, and spaces elsewhere were left alone.

## regex=False versus regex=True

A **regular expression** (regex) is a pattern language where some characters have special meaning: `.` means "any character", `$` means "end of text", `(` opens a group. With `regex=True`, `str.replace` reads your text as a pattern; with `regex=False` it treats it as plain characters.

```python
p = pd.Series(["(555) 123-4567", "555.987.6543"])
print(p.str.replace(r"\D", "", regex=True))
```

```text
0    5551234567
1    5559876543
dtype: object
```

Here regex is the right tool: `\D` means "any character that is not a digit", so everything except the digits is deleted in one step. Without regex you would need one replace for each of `(`, `)`, `-`, `.` and spaces.

| Goal | Use |
|---|---|
| Remove a known symbol such as `$` or `(` | `regex=False` |
| Remove a whole class of characters (all non-digits) | `regex=True` with a pattern |
| Replace a dot, plus or bracket | `regex=False`, or escape it as `\.` |

## Trimming the ends with strip

`strip()` removes spaces from both ends, `lstrip()` from the left and `rstrip()` from the right. Give it a string and it removes those characters instead of spaces:

```python
x = pd.Series(["__id_7__", "xx-name--"])
print(x.str.strip("_").tolist())
```

```text
['id_7', 'xx-name--']
```

`strip("_")` removed underscores from both ends of the first value but left the one in the middle. The second value has none to remove, so it is unchanged.

## Common mistakes

- Using regex mode on a special character. `s.str.replace("(", "", regex=True)` fails with `re.error: missing ), unterminated subpattern at position 0`. Add `regex=False`.
- Silent wrong answers: `str.replace(".", "-", regex=True)` turns `"a.b.c"` into `"-----"` because `.` matches every character. Use `regex=False`.
- Expecting `strip` to remove characters from the middle. It only touches the ends.
- Forgetting to assign: `s.str.replace(...)` does not change `s`.

## Practice

Turn `["$1,200", "$950"]` into the strings `"1200"` and `"950"`.

**Solution**

```python
price = pd.Series(["$1,200", "$950"])
print(price.str.replace("$", "", regex=False).str.replace(",", "", regex=False).tolist())
```

```text
['1200', '950']
```

Each replace removes one symbol as plain text, so no regex is needed.

## Key takeaways

- `str.replace(old, new)` swaps text in every row; an empty `new` deletes.
- Set `regex=False` for symbols like `$`, `(`, `.`; use `regex=True` only when you want a pattern.
- `strip`, `lstrip` and `rstrip` trim the ends only.
- Assign the result back, since string methods never edit in place.
