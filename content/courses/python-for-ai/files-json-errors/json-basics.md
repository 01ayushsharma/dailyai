## Why this matters

When your program talks to another program, such as a web service, a settings file or an AI model's reply, the data has to travel as text. Python lists and dictionaries cannot be sent directly, so both sides agree on a text format. **JSON** (JavaScript Object Notation) is that format for almost every web API, and it is how you will receive and send data when you call AI services later in this course. JSON looks a lot like the dictionaries and lists you already write, which makes it friendly, but it has its own rules, and breaking them gives errors that beginners find confusing.

## The idea

JSON describes data with a small set of types. Each one maps to a Python type.

| JSON | Python |
|---|---|
| object `{"a": 1}` | `dict` |
| array `[1, 2]` | `list` |
| string `"chai"` | `str` |
| number `2` or `2.5` | `int` or `float` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

The rules that differ from Python code are strict: strings and keys use **double quotes** only, `true`, `false` and `null` are lower case, there are no trailing commas and there are no comments.

Python's `json` module has four functions. The letter `s` stands for "string".

| Function | Direction | Works with |
|---|---|---|
| `json.dumps(data)` | Python to JSON | returns a string |
| `json.loads(text)` | JSON to Python | takes a string |
| `json.dump(data, file)` | Python to JSON | writes to an open file |
| `json.load(file)` | JSON to Python | reads from an open file |

To **serialise** is to turn Python data into text, and to **deserialise** (parse) is to turn text back into Python data.

### Strings: dumps and loads

```python
# json_strings.py - convert between Python data and JSON text
import json

order = {"customer": "Asha", "cups": 2, "paid": True, "note": None, "drinks": ["chai", "coffee"]}

text = json.dumps(order)
print(text)
print(type(text))

back = json.loads(text)
print(back["drinks"][1])
print(back == order)
```

```text
{"customer": "Asha", "cups": 2, "paid": true, "note": null, "drinks": ["chai", "coffee"]}
<class 'str'>
coffee
True
```

`True` became `true` and `None` became `null`. `loads` reversed it, so `back` equals the original.

### Files: dump and load

```python
# json_files.py - save a dictionary to a file and read it back
import json
from pathlib import Path

settings = {"theme": "dark", "font_size": 14, "recent": ["tea.txt", "menu.txt"]}

with open("settings.json", "w", encoding="utf-8") as file:
    json.dump(settings, file, indent=2)

print(Path("settings.json").read_text(encoding="utf-8"))

with open("settings.json", "r", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded["font_size"] + 1)
Path("settings.json").unlink()
```

```text
{
  "theme": "dark",
  "font_size": 14,
  "recent": [
    "tea.txt",
    "menu.txt"
  ]
}
15
```

The option `indent=2` spreads the output over lines with two-space indents, which is easier to read. The option `sort_keys=True` orders the keys alphabetically. Both work with `dumps` too.

### What does not survive

JSON has fewer types than Python, so some values change on the way.

```python
# json_changes.py - values that change in a round trip
import json

data = {"point": (1, 2), "year": 2025, "cafe": "Chai café"}
text = json.dumps(data)
print(text)
print(json.loads(text))
print(json.dumps(data, ensure_ascii=False))
```

```text
{"point": [1, 2], "year": 2025, "cafe": "Chai caf\u00e9"}
{'point': [1, 2], 'year': 2025, 'cafe': 'Chai café'}
{"point": [1, 2], "year": 2025, "cafe": "Chai café"}
```

Things to notice:

1. The tuple became a list, because JSON has only arrays.
2. By default, non-ASCII characters are written as escapes such as `\u00e9`. They still load back correctly. Pass `ensure_ascii=False` to keep the real characters, and write the file with `encoding="utf-8"`.
3. Dictionary keys always become strings in JSON. A key `1` comes back as `"1"`.

## Example

A shopping list that is saved at the end of a run and loaded at the start of the next. The `try` and `except` lines are explained later in this module. For now they mean "if the file does not exist yet, start with an empty list".

```python
# shopping_store.py - remember a list between runs
import json
from pathlib import Path

store = Path("shopping.json")

try:
    items = json.loads(store.read_text(encoding="utf-8"))
except FileNotFoundError:
    items = []

items.append("ginger")
store.write_text(json.dumps(items), encoding="utf-8")
print(items)

store.unlink()
```

```text
['ginger']
```

Without the last line, each run would add one more `"ginger"` to the saved list. `store.unlink()` removes the file so the lesson can be repeated.

## Common mistakes

- **`JSONDecodeError: Expecting property name enclosed in double quotes`.** The text uses single quotes or a trailing comma. That is valid Python but not JSON. See the failing example below.
- **Calling `json.load` on a string, or `json.loads` on a file.** The `s` version takes a string. Without the `s`, you pass an open file.
- **`TypeError: Object of type set is not JSON serializable`.** JSON has no sets, so convert with `list(my_set)` before dumping.
- **Printing a dictionary and calling it JSON.** `print(order)` shows single quotes and `True`. Only `json.dumps(order)` produces valid JSON.
- **Expecting key types to survive.** `{1: "a"}` dumps as `{"1": "a"}` and loads back with the key `"1"`.

The first mistake looks like this.

```python
# This code fails on purpose.
import json

data = json.loads('{"cups": 2,}')
```

```text
Traceback (most recent call last):
  File "bad_json.py", line 4, in <module>
    data = json.loads('{"cups": 2,}')
           ^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\__init__.py", line 346, in loads
    return _default_decoder.decode(s)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\decoder.py", line 337, in decode
    obj, end = self.raw_decode(s, idx=_w(s, 0).end())
               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "...\Lib\json\decoder.py", line 353, in raw_decode
    obj, end = self.scan_once(s, idx)
               ^^^^^^^^^^^^^^^^^^^^^^
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 12 (char 11)
```

The message points at the comma that should not be there. `line` and `column` tell you where parsing stopped.

## Try it

Write `round_trip.py` that builds the dictionary `{"drink": "chai", "cups": 3, "sugar": False}`, converts it to a JSON string, prints that string, then loads it back and prints `type(back["sugar"])`.

Expected result:

```text
{"drink": "chai", "cups": 3, "sugar": false}
<class 'bool'>
```

## Recap

- JSON is a text format whose objects, arrays, strings, numbers, booleans and null map to `dict`, `list`, `str`, `int`/`float`, `bool` and `None`.
- `dumps` and `loads` work with strings, while `dump` and `load` work with open files.
- JSON requires double quotes, lower-case `true`/`false`/`null` and no trailing commas.
- Tuples become lists, keys become strings, and sets cannot be serialised without converting.
- Use `indent=2` for readable output and `ensure_ascii=False` to keep non-ASCII characters.
