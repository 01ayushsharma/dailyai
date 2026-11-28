## The brief

You are building a tiny chatbot app. It needs to remember which model to use, how creative the replies should be, and what has been said so far, even after the program closes. JSON is a natural format for this. You will save a settings-and-history file, load it again, then change one value and save the update.

## What your program must do

1. Build a dictionary with `model`, `temperature` and a `history` list of two messages (each with `role` and `content`).
2. Write it to `settings.json` with `json.dump` and `indent=2`.
3. Read it back with `json.load` and print the model, the temperature and each message.
4. Change the temperature to `0.2` and add a third message.
5. Save the file again, reload it, and print the new temperature and message count.

## Hints

- Use `with open(..., "w", encoding="utf-8")` to write.
- Leave the reading block before reopening the file with `"w"`.
- Reach nested data with `loaded["history"]`, then loop over it.

## Expected output

```text
Model: demo-model
Temperature: 0.7
user: Hello
assistant: Hi there!
Updated temperature: 0.2
Messages saved: 3
```

## Solution

```python
import json

settings = {
    "model": "demo-model",
    "temperature": 0.7,
    "history": [
        {"role": "user", "content": "Hello"},
        {"role": "assistant", "content": "Hi there!"},
    ],
}

with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)

with open("settings.json", encoding="utf-8") as f:
    loaded = json.load(f)

print(f"Model: {loaded['model']}")
print(f"Temperature: {loaded['temperature']}")
for message in loaded["history"]:
    print(f"{message['role']}: {message['content']}")

loaded["temperature"] = 0.2
loaded["history"].append({"role": "user", "content": "Thanks"})

with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(loaded, f, indent=2)

with open("settings.json", encoding="utf-8") as f:
    final = json.load(f)
print(f"Updated temperature: {final['temperature']}")
print(f"Messages saved: {len(final['history'])}")
```

Walkthrough:

1. The dictionary mixes simple values with a list of dictionaries, which JSON stores as an object containing an array.
2. `json.dump` converts it and writes it to disk; the `with` block closes the file.
3. `json.load` rebuilds an equal dictionary, and `0.7` is a float again.
4. Updating is ordinary dictionary work: assign to a key and append to a list.
5. Reopening with `"w"` is safe because the old content was already loaded.
6. The final load proves the change reached the disk.

## Stretch goals

- Wrap the load in `try/except` so a missing file starts with default settings.
- Use `.get("temperature", 1.0)` to handle a settings file without that key.
- Write a function `add_message(role, content)` that loads, appends and saves in one call.
