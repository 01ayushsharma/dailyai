## Why this matters

As soon as a model's answer feeds into code (a database, a web page, another API), free text becomes a problem. You need fields you can read: a name, a price, a list of tags. **JSON** is the usual answer, because every language can parse it. But a model asked casually for JSON will sometimes wrap it in prose, add comments or invent field names. This lesson shows how to ask for JSON so it parses reliably.

## The idea

**JSON** (JavaScript Object Notation) is a text format for structured data: objects in `{}` with `"key": value` pairs, lists in `[]`, strings in double quotes, plus numbers, `true`, `false` and `null`. Python reads it with `json.loads()`.

A reliable JSON prompt does five things:

1. **Says "JSON only".** "Return only a JSON object. No explanation, no code fences."
2. **Shows the exact shape.** Give every key name and the type of each value, ideally as a template.
3. **Defines the edge cases.** What to write when a value is missing (`null`), how to format dates (`"YYYY-MM-DD"`), whether numbers are numbers or strings.
4. **Limits choices.** For fields with a fixed set of values, list them: `"priority": one of "low", "normal", "high"`.
5. **Uses a JSON mode if the API has one.** Many OpenAI-compatible APIs accept `response_format={"type": "json_object"}`, which makes the model return syntactically valid JSON. With OpenAI, the word "JSON" must appear somewhere in your messages when you use this mode.

JSON mode guarantees valid syntax, not the right **shape**: keys can still be missing or misnamed. The next lesson adds schemas for that, and the one after adds validation in code.

Even so, always parse defensively. Some models and providers wrap JSON in Markdown fences (```` ```json ... ``` ````), so strip those before parsing, and catch `json.JSONDecodeError`.

## Example

Extract event details from a messy message:

```text
Extract the event from the message below.

Return only a JSON object, with no explanation and no code fences, in exactly this shape:
{
  "title": string,
  "date": string in YYYY-MM-DD format, or null if no date is given,
  "start_time": string in 24-hour HH:MM format, or null,
  "location": string, or null,
  "attendees": list of first names (empty list if none)
}

Today is 2026-03-02. Resolve relative dates such as "next Friday" from today.

<message>
{message}
</message>
```

```python
# ask_for_json.py
import json
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

PROMPT = open("event_prompt.txt", encoding="utf-8").read()  # the prompt above

message = "hey! team lunch next friday at 1pm, Dosa Corner on MG Road. Meera, Arjun and Tom are in"


def parse_json(text: str) -> dict:
    text = text.strip()
    if text.startswith("```"):
        text = text.split("\n", 1)[1].rsplit("```", 1)[0]  # remove ```json fences
    return json.loads(text)


response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": PROMPT.replace("{message}", message)}],
    temperature=0,
    response_format={"type": "json_object"},  # valid JSON syntax; remove if your provider lacks it
)

try:
    event = parse_json(response.choices[0].message.content)
except json.JSONDecodeError as err:
    raise SystemExit(f"Model did not return valid JSON: {err}")

print(event)
print("Who:", ", ".join(event["attendees"]))
```

Expected output:

```text
{'title': 'Team lunch', 'date': '2026-03-06', 'start_time': '13:00', 'location': 'Dosa Corner, MG Road', 'attendees': ['Meera', 'Arjun', 'Tom']}
Who: Meera, Arjun, Tom
```

2 March 2026 is a Monday, so "next Friday" resolves to 6 March here. That interpretation is itself a choice: some people mean the Friday of the following week. If it matters, define it in the prompt. Notice too that the prompt gives "today" explicitly. A model has no clock; without that line it would guess the date.

## Common mistakes

- **"Give me JSON" with no shape.** You get different key names each run (`date`, `event_date`, `when`).
- **No rule for missing values.** The model fills gaps with plausible inventions. Ask for `null`.
- **Trusting JSON mode to enforce your keys.** It only guarantees syntax. Check the keys in code.
- **Calling `json.loads` on raw text without handling fences or errors.** One stray sentence crashes your program.
- **Asking for huge JSON in one go.** Long outputs can hit `max_tokens` and get cut off, leaving invalid JSON. Check `response.choices[0].finish_reason`: `"length"` means it was truncated.
- **Numbers as strings by accident.** Say whether `"price"` should be `12.5` or `"12.50"`.

## Try it

Write a prompt that extracts a recipe from free text into JSON with keys `name` (string), `servings` (integer), `ingredients` (list of objects with `item` and `quantity`) and `vegetarian` (boolean). Test it on: "Grandma's chana masala, feeds 4: 2 cans chickpeas, 1 onion, 2 tomatoes, spices to taste."

Expected result: `json.loads` succeeds; `servings` is the integer `4`, not `"4"`; `ingredients` has four objects including `{"item": "spices", "quantity": "to taste"}`; `vegetarian` is `true`.

## Recap

- Ask for "JSON only", show the exact shape with types, and define missing values and formats.
- JSON mode (`response_format={"type": "json_object"}`) guarantees valid syntax, not your schema.
- Strip code fences and catch `JSONDecodeError` when parsing.
- Check `finish_reason` to catch truncated output.
- Give the model facts it cannot know, such as today's date.
