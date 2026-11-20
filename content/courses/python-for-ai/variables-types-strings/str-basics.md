## Why this matters

Text is everywhere in a real program: recipe cards, error messages, file paths, and later the prompts you send to an AI model. Some text is awkward to write inside quote marks. It may contain an apostrophe, run over several lines, or hold a Windows file path full of backslashes. This lesson covers the small set of tools Python gives you for writing any text exactly as you mean it.

## The idea

You met strings in module 1: text inside matching quote marks. Here is the full set of ways to write one.

- **Single or double quotes** make the same string. `'chai'` and `"chai"` are identical. This course uses double quotes. If the text contains one kind of quote, wrap it in the other kind.
- **Triple quotes** (`"""` or `'''`) let one string run over several lines. Line breaks inside them become part of the text.
- An **escape sequence** is a backslash followed by a letter or symbol that stands for a character you cannot type easily. The ones to know are `\n` (a new line), `\t` (a tab, a wide gap), `\"` (a double quote) and `\\` (one backslash).
- A **raw string** starts with `r` before the opening quote, as in `r"C:\new"`. Backslashes inside it are kept as plain characters and are not treated as escapes.
- **Repetition** uses `*` on a string: `"-" * 5` gives `-----`.
- **Concatenation** uses `+` to join two strings: `"ma" + "sala"` gives `masala`.
- **`len()`** is a built-in function that returns the number of characters in a string. The lesson on slicing returns to it.

A string is a single value, so it can be stored in a variable like any other value.

## Example

Save this as `recipe_header.py`:

```python
# recipe_header.py - strings with quotes, escapes and repetition
title = "Ginger Chai"
underline = "=" * len(title)
print(title)
print(underline)

note = "Don't let the milk boil over."
print(note)

steps = """1. Boil the water with ginger.
2. Add tea leaves and milk.
3. Strain and serve."""
print(steps)

print("Item\tPrice")
print("Chai\t12")
print("Say \"hot\" if it is hot.")

print("C:\new\table")
print(r"C:\new\table")
print("C:\\new\\table")

line = "-" * 20
print(line + " done")
```

```text
Ginger Chai
===========
Don't let the milk boil over.
1. Boil the water with ginger.
2. Add tea leaves and milk.
3. Strain and serve.
Item	Price
Chai	12
Say "hot" if it is hot.
C:
ew	able
C:\new\table
C:\new\table
-------------------- done
```

Your terminal may show the tab gap at a different width. Notice three things:

1. `"=" * len(title)` made an underline exactly as long as the title, because `len(title)` is 11. Change the title and the underline follows.
2. The triple-quoted text printed as three lines, because the line breaks inside it count as characters.
3. `"C:\new\table"` printed garbage. Python read `\n` as a new line and `\t` as a tab. The raw string, and the doubled backslashes, both gave the path as written.

This path trap is common on Windows. There is no error message, only strange output.

## Common mistakes

- **`SyntaxError` on `'Don't boil'`.** The apostrophe ends the string early. Wrap the text in double quotes, or write `\'` for the apostrophe.
- **A path printing across two lines.** `\n` and `\t` inside a normal string are escapes. Use a raw string (`r"..."`) or double each backslash.
- **A raw string ending in a backslash.** `r"C:\tea\"` is a `SyntaxError`, because the final `\"` still escapes the quote. Leave the last backslash out, or end the string with a normal one.
- **Expecting `"-" + 20` to work.** You can join strings with `+` but not a string and a number. Use `"-" * 20` for repetition, and `+` only with two strings.
- **Mismatched quotes.** A string opened with `"` and closed with `'` never closes, and Python reports an unterminated string literal, as in module 1.
- **Extra spaces at the start of a triple-quoted line.** Spaces inside triple quotes are part of the text. If you indent a line in the file, the indent appears in the output.

## Try it

Write `shopping_list.py` that stores the title `"Shopping list"`, prints it with an underline made by repetition, then prints a triple-quoted list of three items (one per line) beginning with `- `.

Expected result, with your own items:

```text
Shopping list
=============
- tea leaves
- milk
- ginger
```

The underline must be 13 characters, the same as the title.

## Recap

- Single and double quotes make the same string; wrap text in the other kind to include a quote.
- Triple quotes allow several lines, and the line breaks become part of the text.
- Escapes such as `\n`, `\t`, `\"` and `\\` stand for special characters.
- A raw string, `r"..."`, keeps backslashes as they are, which suits Windows paths.
- `*` repeats a string, `+` joins two strings, and `len()` counts the characters.
