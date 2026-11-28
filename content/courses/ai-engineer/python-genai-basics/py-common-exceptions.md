Python has a fairly small family of everyday exceptions. Once you can recognise them, a traceback stops being scary and becomes a hint that tells you what to fix. Here is a tour of the ones you will meet most.

## Syntax errors versus runtime exceptions

A **SyntaxError** means Python cannot even understand the code, so nothing runs. Every other exception here is a **runtime** exception: the code was valid, but something went wrong while running.

```python
print("hello"
# SyntaxError: '(' was never closed
```

The fix is to close the bracket. Syntax errors are about typing; the rest are about values.

## Names, types and values

```python
print(prompt)
# NameError: name 'prompt' is not defined
```

**NameError**: you used a name that does not exist, often through a typo or scope. Create it first or fix the spelling.

```python
print("Tokens: " + 50)
# TypeError: can only concatenate str (not "int") to str
```

**TypeError**: the right kind of operation on the wrong kind of value. Convert with `str(50)` or use an f-string.

```python
print(int("fifty"))
# ValueError: invalid literal for int() with base 10: 'fifty'
```

**ValueError**: the type is fine (a string) but the content is not acceptable. Check the text before converting, or use `try`.

```python
print(10 / 0)
# ZeroDivisionError: division by zero
```

**ZeroDivisionError**: dividing by zero. Check the divisor first.

## Lookups and attributes

```python
words = ["a", "b"]
print(words[5])
# IndexError: list index out of range
```

**IndexError**: that position does not exist. A list of two items has positions 0 and 1.

```python
config = {"model": "small"}
print(config["temperature"])
# KeyError: 'temperature'
```

**KeyError**: the dictionary has no such key. Use `config.get("temperature", 1.0)` for a safe default.

```python
text = "hello"
text.append("!")
# AttributeError: 'str' object has no attribute 'append'
```

**AttributeError**: the value has no such method. Strings cannot change, so use `text + "!"`.

## Files and imports

```python
open("missing.txt")
# FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'
```

**FileNotFoundError**: wrong name or folder. Check the path.

```python
import not_a_real_module
# ModuleNotFoundError: No module named 'not_a_real_module'
```

**ModuleNotFoundError** (a kind of `ImportError`): the module is not installed or is misspelt.

## Quick reference

| Exception | Typical cause | Usual fix |
|---|---|---|
| SyntaxError | Missing bracket or colon | Fix the typing |
| NameError | Undefined name | Define it or fix typo |
| TypeError | Mixing types | Convert types |
| ValueError | Bad content | Validate or `try` |
| ZeroDivisionError | Divide by 0 | Check divisor |
| IndexError | Position too big | Check `len()` |
| KeyError | Missing key | `.get()` |
| AttributeError | Wrong method | Check the type |
| FileNotFoundError | Bad path | Fix path |

## Common mistakes

Reading only the top of a traceback is the big one: the answer is on the last line. Another is catching `Exception` everywhere, which hides which problem occurred. Catch the specific type you expect.

## Practice

Which exception does `[1, 2, 3][3]` raise?

**Solution**

```python
print([1, 2, 3][3])
# IndexError: list index out of range
```

The valid positions are 0, 1 and 2, so position 3 does not exist.

## Key takeaways

- The last traceback line names the exception.
- SyntaxError stops the program before it starts; the others happen while running.
- Lookups fail with IndexError (lists) or KeyError (dicts).
- Match each exception to its usual fix.
