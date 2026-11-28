A string is a piece of text, and text is the main material of generative AI: prompts go in, replies come out. Python has many handy tools for building and tidying strings. This lesson takes them one small step at a time.

## Quotes and escapes

Strings can use single or double quotes, such as `"Hello"` or `'Hello'`; they are identical. Pick one style and stay with it.

If your text contains one kind of quote, wrap it in the other kind (`"It's fine"`). Otherwise use an escape character: a backslash that gives the next character a special meaning.

```python
print("She said \"hi\"")
# She said "hi"
```

`\"` is a quote mark and `\n` starts a new line, so `"Line one\nLine two"` prints on two lines. `\t` gives a tab, a wide gap.

## Multi-line strings

Triple quotes let one string span many lines, which is great for prompts.

```python
prompt = """You are a helpful tutor.
Explain in one sentence."""
print(prompt)
# You are a helpful tutor.
# Explain in one sentence.
```

## Length, indexing and slicing

`len()` counts characters. Each character has an index, its position, starting at 0 (not 1).

```python
word = "Python"
print(len(word))
print(word[0:3])
# 6
# Pyt
```

| Letter | P | y | t | h | o | n |
| --- | --- | --- | --- | --- | --- | --- |
| Index | 0 | 1 | 2 | 3 | 4 | 5 |
| Negative | -6 | -5 | -4 | -3 | -2 | -1 |

`word[0]` is `P`, and `word[-1]` counts from the end and gives `n`. A slice `word[0:3]` takes from index 0 up to but not including 3, so you get `Pyt`. Leaving off the end, as in `word[2:]`, gives `thon`.

## Useful methods

A method is a function that belongs to a value, written with a dot after it.

```python
text = "  Hello Model  "
print(text.strip())
print(text.replace("Model", "World"))
print("a,b,c".split(","))
print("bot" in "chatbot")
# Hello Model
#   Hello World  
# ['a', 'b', 'c']
# True
```

`strip()` removes spaces from both ends, and `upper()` and `lower()` change case (see the practice). `replace(old, new)` swaps text. `split(",")` cuts a string at each comma and gives a list, which is a collection you will study later. `startswith("chat")` and `in` answer True or False.

## Immutability

Strings cannot be changed in place. Methods return a new string and leave the original alone.

```python
name = "asha"
name.upper()
print(name)
# asha
```

The `upper()` result was thrown away, so `name` is unchanged. Writing `name = name.upper()` stores the new string and changes it.

## Joining text: concatenation and f-strings

Concatenation joins strings with `+`, as in `"Model: " + model`, but numbers then need `str()`. An f-string puts a variable inside curly braces in text that starts with `f`.

```python
model = "demo-1"
tokens = 1234567.891
print(f"Model: {model}")
print(f"Cost: {tokens:.2f}")
print(f"Tokens: {tokens:,.0f}")
# Model: demo-1
# Cost: 1234567.89
# Tokens: 1,234,568
```

f-strings are easier because numbers need no `str()`. After the colon is a format: `.2f` means two decimal places, and `,` adds thousands separators.

## Common mistakes

- Forgetting the `f`: `print("Model: {model}")` shows the braces literally.
- Going past the end: `"Hi"[5]` gives `IndexError: string index out of range`.
- Changing a letter: `word[0] = "J"` gives `TypeError: 'str' object does not support item assignment`.

## Practice

Given `title = "  large language models  "`, print it with spaces removed and in capitals.

**Solution**

```python
title = "  large language models  "
print(title.strip().upper())
# LARGE LANGUAGE MODELS
```

`strip()` runs first and returns a clean string, then `upper()` is applied to that result. Methods can be chained left to right.

## Key takeaways

- Escapes such as `\n` and `\"` give special characters; triple quotes allow many lines.
- Indexes start at 0; slices stop before the end index.
- Methods return new strings because strings are immutable.
- f-strings with `:.2f` and `:,` are the neatest way to build messages.
