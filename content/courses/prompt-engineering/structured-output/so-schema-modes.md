## Why this matters

A JSON template in the prompt works most of the time. "Most of the time" is not good enough for an app that saves every result to a database. **JSON Schema** lets you describe the exact structure precisely, and many APIs can then **constrain** the model so its output must match that schema. Function calling uses the same machinery, letting the model fill in arguments for your code.

## The idea

**JSON Schema** is a standard way to describe what valid JSON looks like: which keys exist, their types, which are required, and allowed values.

```json
{
  "type": "object",
  "properties": {
    "sentiment": { "type": "string", "enum": ["positive", "negative", "mixed"] },
    "score": { "type": "integer", "minimum": 1, "maximum": 5 },
    "topics": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["sentiment", "score", "topics"],
  "additionalProperties": false
}
```

There are three levels of help, from weakest to strongest:

| Level | How | Guarantees |
|---|---|---|
| Prompt template | Show the shape in the prompt. | Nothing; you hope. |
| JSON mode | `response_format={"type": "json_object"}` | Valid JSON syntax only. |
| Structured outputs | `response_format={"type": "json_schema", "json_schema": {...}}` with `"strict": true` | Output matches your schema (on APIs that support it). |

With **structured outputs**, the provider restricts which tokens the model may generate so the result always fits the schema. OpenAI's strict mode has rules: every property must be listed in `required` (use a `null` type for optional values) and objects need `"additionalProperties": false`. Not every provider or model supports this; check before relying on it.

**Function calling** (also called **tool calling**) is the same idea aimed at actions. You describe functions with a name, a description and a JSON Schema for the parameters. The model can reply with a **tool call**: the function name plus JSON arguments. Your code runs the function. The model never runs anything itself. You can also force a specific function with `tool_choice`, which turns function calling into a dependable extraction method.

Schemas do not make content correct. A schema can force `score` to be an integer from 1 to 5; it cannot force it to be the *right* score. You still need good instructions and tests.

## Example

The same review analysis done with structured outputs and with a forced function call:

```python
# schema_modes.py
import json
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

SCHEMA = {
    "type": "object",
    "properties": {
        "sentiment": {"type": "string", "enum": ["positive", "negative", "mixed"]},
        "score": {"type": "integer", "description": "1 (very bad) to 5 (very good)"},
        "topics": {"type": "array", "items": {"type": "string"}},
        "refund_requested": {"type": "boolean"},
    },
    "required": ["sentiment", "score", "topics", "refund_requested"],
    "additionalProperties": False,
}

review = "Battery life is brilliant but the strap snapped in a week. I'd like my money back for the strap."
instructions = "Analyse the product review. Topics are short nouns such as 'battery' or 'strap'."

# 1. Structured outputs: the reply content must match SCHEMA
response = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system", "content": instructions},
        {"role": "user", "content": review},
    ],
    response_format={
        "type": "json_schema",
        "json_schema": {"name": "review_analysis", "strict": True, "schema": SCHEMA},
    },
    temperature=0,
)
print("structured:", json.loads(response.choices[0].message.content))

# 2. Function calling: the model fills in arguments for a function you describe
tools = [{
    "type": "function",
    "function": {
        "name": "save_review_analysis",
        "description": "Save the analysis of one product review.",
        "parameters": SCHEMA,
    },
}]
response = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system", "content": instructions},
        {"role": "user", "content": review},
    ],
    tools=tools,
    tool_choice={"type": "function", "function": {"name": "save_review_analysis"}},  # force it
    temperature=0,
)
call = response.choices[0].message.tool_calls[0]
print("tool call:", call.function.name, json.loads(call.function.arguments))
```

Expected output (values may vary slightly):

```text
structured: {'sentiment': 'mixed', 'score': 3, 'topics': ['battery', 'strap'], 'refund_requested': True}
tool call: save_review_analysis {'sentiment': 'mixed', 'score': 3, 'topics': ['battery', 'strap'], 'refund_requested': True}
```

Both return the same shape. Use structured outputs when you just want data back. Use function calling when the model should choose between several actions, or when you are building an agent that calls tools in a loop.

Notice the `description` on `score`. Descriptions inside the schema act as mini-instructions; the model reads them.

## Common mistakes

- **Assuming every provider supports strict schemas.** Some only offer JSON mode, some neither. Test, and keep a fallback.
- **Forgetting strict-mode rules.** Missing `additionalProperties: false` or an unlisted required key makes the API reject the request.
- **Thinking a schema checks meaning.** `"score": 5` for an angry review is valid JSON and wrong.
- **Expecting the model to run your function.** A tool call is a request; your code decides whether and how to run it.
- **Schemas with no descriptions.** Field names like `s` or `flag` give the model nothing to go on.

## Try it

Add a field `"reply_needed"`: a string, one of `"none"`, `"apology"`, `"refund-process"`, with a description explaining when each applies. Run the structured-outputs call on the strap review and on "Lovely watch, exactly as described."

Expected result: the strap review returns `"reply_needed": "refund-process"`, the happy review returns `"none"`, and neither output contains any key outside the schema.

## Recap

- JSON Schema describes keys, types, required fields and allowed values.
- Prompt template < JSON mode (syntax) < structured outputs (schema) in strength of guarantee.
- Function calling uses schemas for tool arguments; your code runs the function.
- Field descriptions in a schema guide the model like instructions.
- Schemas enforce shape, not correctness.
