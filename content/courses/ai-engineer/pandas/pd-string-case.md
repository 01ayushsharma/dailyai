Text that means the same thing often looks different: "Python", "python" and "PYTHON" are three different values to a computer. Changing case is the quickest way to make text consistent before you count, compare or join it.

## The five case methods

Each method returns a new Series with the case changed in every row. The first value has a leading space on purpose: case methods change letters only and leave spaces alone.

```python
import pandas as pd

s = pd.Series(["  aDa lOVElace", "GRACE hopper", "alan TURING"])
print(s.str.lower())
print(s.str.title())
```

```text
0      ada lovelace
1      grace hopper
2       alan turing
dtype: object
0      Ada Lovelace
1      Grace Hopper
2       Alan Turing
dtype: object
```

| Method | What it does | "aDa lOVE" becomes |
|---|---|---|
| `lower()` | every letter lower case | `ada love` |
| `upper()` | every letter upper case | `ADA LOVE` |
| `title()` | first letter of each word upper, rest lower | `Ada Love` |
| `capitalize()` | only the first letter of the whole string upper | `Ada love` |
| `swapcase()` | upper becomes lower and the reverse | `AdA Love` |

`swapcase` is rarely useful. The ones you will use daily are `lower`, `title` and `strip` (which removes spaces at the ends).

## Normalise before you compare

To **normalise** is to convert values to one standard form. Without it, comparisons miss matches:

```python
a = pd.DataFrame({"tag": ["Python", "python", "PYTHON", "SQL"]})
print((a["tag"] == "python").sum())
print((a["tag"].str.lower() == "python").sum())
```

```text
1
3
```

Step by step: `a["tag"] == "python"` only matches the exact spelling, so one row is True. Lowering first turns all three spellings into "python", so three rows match. The same idea cleans up counts: `a["tag"].str.lower().value_counts()` reports 3 python and 1 sql instead of four separate labels.

Combine steps when text also has stray spaces: `s.str.strip().str.title()`. Note the order - strip and case can go either way, but both must happen before comparing.

## What if you change it?

Use `upper()` instead of `lower()` and the comparison would need `"PYTHON"`. The choice does not matter as long as both sides use the same one. Missing values pass through untouched: `None` stays `None`.

## Common mistakes

- Forgetting `.str`: `s.lower()` raises `AttributeError` because a Series has no `lower` method.
- Mistyping the name: `s.str.Lower()` gives `AttributeError: 'StringMethods' object has no attribute 'Lower'`. Method names are lower case.
- Expecting the original to change. `s.str.title()` returns a new Series; assign it back with `s = s.str.title()`.
- Trusting `title()` for every name. `"o'neil"` becomes `"O'Neil"` but `"mcdonald"` becomes `"Mcdonald"`, and `"ai-ml"` becomes `"Ai-Ml"`.

## Practice

How many distinct model names are in `["GPT-4", "gpt-4", "Gpt-4 "]` once cleaned?

**Solution**

```python
t = pd.Series(["GPT-4", "gpt-4", "Gpt-4 "])
print(t.str.strip().str.lower().nunique())
```

```text
1
```

Stripping removes the trailing space and lowering removes the case differences, so all three become "gpt-4".

## Key takeaways

- `lower`, `upper`, `title`, `capitalize` and `swapcase` return new Series; assign them back to keep them.
- Normalise case (and spaces) before comparing, counting or joining.
- Use the same case on both sides of a comparison.
- `title()` is a good first pass for names, not a perfect one.
