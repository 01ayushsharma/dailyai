In real projects you rarely type JSON into a string. You save it to a file, such as a chat history or model settings, and load it again later. This lesson shows how to write and read JSON files, dig into nested data safely, and understand the error message when the JSON is broken.

## The idea: save the parcel, open it later

Last lesson you packed data into a text string. Now you put that parcel in a drawer (a file) so it survives after your program ends. `json.dump` stores it; `json.load` takes it out.

| Function | Works with | Direction |
| --- | --- | --- |
| `json.dumps(obj)` | string | Python to text |
| `json.loads(text)` | string | text to Python |
| `json.dump(obj, f)` | open file | Python to file |
| `json.load(f)` | open file | file to Python |

The `s` stands for string.

## Writing a file with json.dump

```python
import json

chat = {
    "model": "demo-model",
    "messages": [
        {"role": "user", "content": "Café?"},
        {"role": "assistant", "content": "Oui!"},
    ],
}

with open("chat.json", "w", encoding="utf-8") as f:
    json.dump(chat, f, indent=2)
```

Step by step: the file opens for writing, and `json.dump` converts the dictionary to JSON text and writes it straight into the file. `indent=2` makes the file readable if you open it later. Notice that `é` is saved as `\u00e9`. That is valid JSON, but hard to read. Add `ensure_ascii=False` to keep real characters: `json.dump(chat, f, indent=2, ensure_ascii=False)`.

## Reading it back with json.load

```python
import json

with open("chat.json", encoding="utf-8") as f:
    data = json.load(f)

print(data["messages"][1]["content"])
for message in data["messages"]:
    print(message["role"], "->", message["content"])
# Oui!
# user -> Café?
# assistant -> Oui!
```

`json.load` reads the whole file and returns a dictionary. To reach nested data, follow the path one step at a time: `data["messages"]` is a list, `[1]` is its second item, and `["content"]` picks a key inside it. Looping over the list of message dictionaries is the usual way to handle many items.

## Missing keys with get()

```python
print(data.get("temperature"))
print(data.get("temperature", 1.0))
# None
# 1.0
```

`data["temperature"]` would crash with `KeyError: 'temperature'` because the key does not exist. `.get` returns `None`, or your chosen default, instead. This is vital for API replies, where optional fields are often absent.

## Reading JSON errors

When the text is not valid JSON, Python raises `json.JSONDecodeError`. Read its message: it names the problem and the position.

```text
Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
```

That came from `json.loads("{'a': 1}")`: single quotes are not allowed, and the problem is at character 1. A trailing comma, as in `{"a": 1,}`, gives the same message at a later position, and `Expecting value: line 1 column 1 (char 0)` means the text is empty, for example an empty file. Catch these with `try/except json.JSONDecodeError`.

## Common mistakes

- Using `json.load(text)` with a string; use `loads`.
- Opening the file with `"w"` to read it, which erases it before `load` runs.
- Forgetting `encoding="utf-8"`, causing odd characters or `UnicodeDecodeError`.
- Trying to dump something JSON cannot store, such as a set, which gives `TypeError: Object of type set is not JSON serializable`. Convert it to a list first.

## Practice

Add a third message to `chat.json`, then save the file again.

**Solution**

```python
import json

with open("chat.json", encoding="utf-8") as f:
    data = json.load(f)

data["messages"].append({"role": "user", "content": "Merci!"})

with open("chat.json", "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
```

The file is read and closed first, so reopening it with `"w"` is safe. `append` adds to the list, and `dump` saves everything.

## Key takeaways

- `dump` and `load` work with files; `dumps` and `loads` work with strings.
- Follow nested data one key or index at a time.
- Use `.get(key, default)` when a key may be missing.
- A `JSONDecodeError` message tells you the line and character of the fault.
