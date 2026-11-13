A list finds things by position, but sometimes you want to find things by name. A dictionary does that. It is the shape of almost every response you will get from an AI API, so it is worth learning well.

## The idea: a phone book

In a phone book you look up a name and get a number. You never ask for "the 57th entry". A **dictionary** (`dict`) stores **key-value pairs**: each **key** is a label and each **value** is the data stored under it. Curly braces create one, with a colon between key and value.

```python
response = {"model": "gpt-mini", "tokens": 42, "ok": True}
print(response["model"])
# gpt-mini
```

Python takes the key `"model"`, finds its pair and gives back the value. Keys are usually strings, and values can be anything, including lists and other dictionaries.

## Safe lookup with get()

```python
print(response.get("tokens"))
print(response.get("cost", 0))
# 42
# 0
```

`get(key)` returns the value, or `None` if the key is missing. The second argument is a **default** to use instead. Square brackets on a missing key crash instead: `response["cost"]` raises `KeyError: 'cost'`.

## Adding, updating and deleting

```python
response["tokens"] = 50
response["cost"] = 0.002
del response["ok"]
print(response)
# {'model': 'gpt-mini', 'tokens': 50, 'cost': 0.002}
```

Assigning to an existing key updates it. Assigning to a new key adds it. `del` removes a pair. Your dictionary keeps the order in which keys were first added.

## Keys, values, items and in

```python
print(list(response.keys()))
print(list(response.values()))
print(list(response.items()))
print("cost" in response)
# ['model', 'tokens', 'cost']
# ['gpt-mini', 50, 0.002]
# [('model', 'gpt-mini'), ('tokens', 50), ('cost', 0.002)]
# True
```

`items()` gives each pair as a two-part group. The word `in` checks **keys only**, so `"gpt-mini" in response` is `False`.

## Nested dictionaries

Values can be dictionaries too, which is how real API responses look.

```python
reply = {"choices": [{"text": "Hi!"}], "usage": {"total": 12}}
print(reply["usage"]["total"])
print(reply["choices"][0]["text"])
# 12
# Hi!
```

Read left to right: key `"choices"` gives a list, `[0]` picks its first item, and `["text"]` opens that item.

## List versus dictionary

| | List | Dictionary |
|---|------|------------|
| Find by | position (0, 1, 2) | key (a name) |
| Written with | `[ ]` | `{ }` |
| Good for | ordered sequence | labelled facts |
| Missing item | `IndexError` | `KeyError` |

## Common mistakes

- **KeyError.** `{"a": 1}["b"]` gives `KeyError: 'b'`. Check with `"b" in d` or use `d.get("b")`.
- **Wrong spelling or case.** `"Model"` and `"model"` are different keys.
- **Checking values with `in`.** It only looks at keys.
- **Duplicate keys.** `{"a": 1, "a": 2}` keeps only the last value, 2.

## Practice

Create a dictionary `prompt` with `text` set to `"Hello"` and `max_tokens` set to `100`. Then change `max_tokens` to `200` and print `temperature`, using `0.7` if it is missing.

**Solution**

```python
prompt = {"text": "Hello", "max_tokens": 100}
prompt["max_tokens"] = 200
print(prompt["max_tokens"])
print(prompt.get("temperature", 0.7))
# 200
# 0.7
```

The assignment updates an existing key, and `get` supplies the default because `temperature` is absent.

## Key takeaways

- A dictionary stores key-value pairs and is looked up by key.
- `d[key]` raises `KeyError` if missing; `d.get(key, default)` does not.
- Assigning adds or updates a pair, and `del` removes one.
- `in` checks keys; use `.values()` to look at values.
- Dictionaries can be nested, as in API responses.
