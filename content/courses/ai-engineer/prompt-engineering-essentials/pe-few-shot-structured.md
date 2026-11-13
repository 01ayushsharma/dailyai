Describing a format in words only goes so far; examples and enforced schemas work far better. This lesson covers few-shot prompting, reliable structured output and controlling style.

## Zero-shot versus few-shot

A zero-shot prompt gives only instructions. A few-shot prompt adds worked examples, which teach labels, tone and edge cases faster than any description.

```text
Before (zero-shot):
Classify the support ticket priority.
Ticket: "Checkout page returns error 500 for all users."

After (few-shot):
Classify each ticket as P1, P2 or P3.
Ticket: "Typo on the About page." -> P3
Ticket: "Password reset email arrives after an hour." -> P2
Ticket: "Nobody can log in." -> P1
Ticket: "Checkout page returns error 500 for all users." ->
```

Guidelines for choosing examples:

- **Cover the labels**, including tricky boundary cases.
- **Mix the order** so the model does not just copy the last label.
- **Keep them realistic** and short - three to five examples usually suffice.

## Structured output

Applications need data, not prose, and "JSON please" is not a guarantee. The OpenAI API offers two levels:

| Option | Guarantee |
| --- | --- |
| `response_format={"type": "json_object"}` | Valid JSON, but any shape |
| `response_format={"type": "json_schema", ...}` | JSON that matches your schema exactly |

With JSON mode you must mention JSON in the prompt and validate the shape yourself. Schema mode removes the guesswork:

```python
import json
from openai import OpenAI

client = OpenAI()
schema = {"type": "object", "additionalProperties": False,
          "required": ["sentiment", "topics"],
          "properties": {"sentiment": {"type": "string", "enum": ["positive", "negative", "mixed"]},
                         "topics": {"type": "array", "items": {"type": "string"}}}}
resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Analyse: 'Fast delivery, but the box was crushed.'"}],
    response_format={"type": "json_schema",
                     "json_schema": {"name": "review", "strict": True, "schema": schema}},
)
data = json.loads(resp.choices[0].message.content)
print(data["sentiment"], data["topics"])
```

An `enum` restricts values to a fixed set. Still wrap parsing in `try`/`except` and handle refusals.

## Style and persona

Personas shape tone, not knowledge. Specify style concretely - "explain to a 12-year-old in three short sentences, no jargon" beats "be simple" - and say whether accuracy or style wins when they conflict.

## Practice

Write a few-shot prompt that converts informal dates ("next Fri", "3rd of May") into ISO format, given that today is 2026-11-12.

**Solution**

```text
Today is 2026-11-12 (Thursday). Convert each date to YYYY-MM-DD.
"tomorrow" -> 2026-11-13
"3rd of May" -> 2027-05-03
"next Fri" ->
```

## Key takeaways

- A few varied, realistic examples teach format and edge cases better than descriptions.
- JSON mode guarantees valid JSON; schema mode guarantees your exact shape.
- Enums and validation make model output safe to use in code.
- Specify style concretely and state whether accuracy or style takes priority.
