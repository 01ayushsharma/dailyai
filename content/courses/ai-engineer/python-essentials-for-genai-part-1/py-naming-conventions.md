Choosing good names is a small habit that makes your code far easier to read, especially when you return to it a month later. Python has a few strict rules about what a name may look like, and a set of friendly conventions that nearly every Python programmer follows.

## The rules (break these and you get an error)

A variable name must:

1. Start with a letter or an underscore `_`, never a digit.
2. Contain only letters, digits and underscores. No spaces, hyphens or symbols.
3. Not be a reserved keyword (explained below).

| Name | Legal? | Why |
| --- | --- | --- |
| `max_tokens` | Yes | Letters and underscore |
| `model2` | Yes | Digit is fine if not first |
| `2model` | No | Starts with a digit |
| `my name` | No | Contains a space |
| `top-p` | No | The hyphen looks like minus |

## Case sensitivity

Python treats capital and small letters as different characters.

```python
score = 10
Score = 99
print(score)
print(Score)
# 10
# 99
```

These are two separate variables. This is why a typo in capitals gives a `NameError`, as you saw earlier.

## snake_case for variables

The convention for variable names is snake_case: all lowercase, words joined by underscores.

```python
user_prompt = "Summarise this email"
print(user_prompt)
# Summarise this email
```

Compare `userprompt` (hard to read) with `user_prompt` (clear). Python does not mind either way, but people do.

## Descriptive names

Pick names that say what the value means.

```python
t = 0.7
temperature = 0.7
```

Both work, but weeks later you will wonder what `t` was. Avoid names like `x`, `data1` or `thing` unless the meaning is truly obvious. Equally, do not write an essay: `temperature` beats `the_temperature_setting_for_the_model`.

## Constants in UPPER_CASE

A constant is a value you do not plan to change. Python cannot enforce this, so programmers signal it with capital letters.

```python
MAX_TOKENS = 500
print(MAX_TOKENS)
# 500
```

Anyone reading the file sees the capitals and knows: "leave this alone".

## Reserved keywords

Keywords are words Python already uses for its own grammar, so you cannot use them as names. Examples include `if`, `else`, `for`, `while`, `True`, `False`, `None`, `class`, `import` and `def`. You will learn what they do later in the course.

```python
import keyword
print(keyword.iskeyword("class"))
print(keyword.iskeyword("model"))
# True
# False
```

This asks Python whether a word is reserved. `class` is, `model` is not.

## A few PEP 8 basics

PEP 8 is Python's official style guide. Early habits worth copying: put spaces around `=` (`x = 5`), use four spaces for indentation, and keep names lowercase with underscores.

## Common mistakes

- Starting with a digit: `1st_prompt = "Hi"` gives `SyntaxError: invalid decimal literal`. Try `first_prompt`.
- Using a space: `max tokens = 5` gives `SyntaxError: invalid syntax`. Use `max_tokens`.
- Using a keyword: `class = "A"` gives `SyntaxError: invalid syntax`. Try `class_name`.
- Mixing capitals: defining `Model_Name` then printing `model_name` gives `NameError: name 'model_name' is not defined`.

## Practice

Rewrite these badly named lines properly: `Max Tokens = 200`, `2nd_model = "demo"`, and a constant for the API timeout of 30 seconds.

**Solution**

```python
max_tokens = 200
second_model = "demo"
API_TIMEOUT_SECONDS = 30
print(max_tokens, second_model, API_TIMEOUT_SECONDS)
# 200 demo 30
```

The space became an underscore, the leading digit was spelled out, and the constant uses capitals because it should never change.

## Key takeaways

- Names start with a letter or underscore and contain only letters, digits and underscores.
- Names are case sensitive.
- Use snake_case for variables and UPPER_CASE for constants.
- Choose descriptive names; never use a reserved keyword.
- PEP 8 is the shared style guide that keeps code readable.
