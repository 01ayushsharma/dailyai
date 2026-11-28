JSON is the language that programs use to send data to each other. When your code asks an AI model a question over the internet, the answer comes back as JSON. It looks almost exactly like a Python dictionary, and the built-in `json` module converts between the two.

## The idea: a shared packing format

Imagine two people who speak different languages sharing a parcel. They agree on a standard box. JSON (JavaScript Object Notation) is that standard box for data. Nearly every programming language can open it, which is why web APIs and AI services use it. An **API** is a service your code talks to by sending requests and receiving replies.

Here is a trimmed chat-completion-style reply, written as JSON text:

```json
{
  "model": "demo-model",
  "choices": [
    {"message": {"role": "assistant", "content": "Hello! How can I help?"}}
  ],
  "usage": {"total_tokens": 16},
  "error": null
}
```

## JSON versus a Python dict

| JSON | Python |
| --- | --- |
| object `{}` | dict |
| array `[]` | list |
| string `"text"` | str |
| number `3` or `3.5` | int or float |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

The differences are small but strict: JSON text must use double quotes, has no trailing commas, and writes `true`, `false` and `null` in lower case.

## Text to Python: json.loads

`loads` ("load string") turns JSON **text** into Python objects.

```python
import json

text = '{"model": "demo-model", "usage": {"total_tokens": 16}, "error": null}'
data = json.loads(text)

print(data["usage"]["total_tokens"])
print(data["error"])
print(type(data))
# 16
# None
# <class 'dict'>
```

Step by step: `text` is only a string, so you cannot use `text["usage"]` on it. `loads` reads it and builds a dictionary, turning `null` into `None`. After that you index normally, one square bracket per level of nesting.

## Python to text: json.dumps

`dumps` ("dump string") goes the other way.

```python
import json

settings = {"model": "demo-model", "temperature": 0.7, "stream": True, "stop": None}
print(json.dumps(settings))
print(json.dumps(settings, indent=2))
# {"model": "demo-model", "temperature": 0.7, "stream": true, "stop": null}
# {
#   "model": "demo-model",
#   "temperature": 0.7,
#   "stream": true,
#   "stop": null
# }
```

`True` became `true` and `None` became `null`. The `indent=2` option adds line breaks and two-space indentation, called **pretty printing**; it changes only the look, not the meaning. Tuples become lists, because JSON has no tuple.

## Common mistakes

- Using `json.loads` on a dictionary: you get `TypeError: the JSON object must be str, bytes or bytearray, not dict`. It is already Python data.
- Writing a Python-style string with single quotes into `loads`; JSON needs double quotes, otherwise `JSONDecodeError: Expecting property name enclosed in double quotes`.
- Mixing up `loads`/`dumps` (with `s`, for strings) and `load`/`dump` (for files, next lesson).
- Dictionary keys must be strings for JSON; `{1: "a"}` becomes `{"1": "a"}`.

## Practice

Convert the text `'{"role": "user", "content": "Hi"}'` to a dictionary and print the content.

**Solution**

```python
import json

message = json.loads('{"role": "user", "content": "Hi"}')
print(message["content"])
# Hi
```

`loads` builds the dictionary, and the key `"content"` returns its value.

## Key takeaways

- JSON is a text format for sharing data; APIs and AI services use it everywhere.
- It maps to dict, list, str, number, `True`/`False` and `None`.
- `json.loads` turns text into Python; `json.dumps` turns Python into text.
- `indent=2` makes JSON readable.
