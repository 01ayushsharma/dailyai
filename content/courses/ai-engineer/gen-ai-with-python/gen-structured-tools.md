Your code needs data it can trust, and many tasks need the model to act - look up an order, run a calculation, call your API. In this lesson you will get validated JSON back as a Pydantic object, then build a complete tool-calling loop.

## Structured outputs with Pydantic

Asking for "JSON only" in the prompt works most of the time, which is not good enough for production. Structured outputs constrain the model to a JSON schema, and the SDK's `parse` helper builds that schema from a Pydantic model and returns a typed object. The examples reuse `client` and `MODEL` from the previous lessons.

```python
from typing import Literal
from pydantic import BaseModel

class Ticket(BaseModel):
    category: Literal["billing", "bug", "other"]
    urgent: bool

result = client.chat.completions.parse(model=MODEL, response_format=Ticket, messages=[
    {"role": "user", "content": "I was charged twice this morning, fix it now!"}])
ticket = result.choices[0].message.parsed
print(ticket.category, ticket.urgent)   # -> billing True
```

On older 1.x SDK versions the helper is `client.beta.chat.completions.parse`. Strict schema support varies across OpenAI-compatible providers; a portable fallback is `response_format={"type": "json_object"}`, the schema described in the prompt, and `Ticket.model_validate_json(text)` so bad output raises an error you can retry on.

## How tool calling works

With tool calling, you describe functions to the model with a name, a description and a JSON schema for the arguments. The model never runs anything itself. It replies with a request such as "call `get_order_status` with `order_id` A17", your code runs the function, and you send the result back so the model can write the final answer. The loop:

1. Send messages plus the `tools` list.
2. If the reply contains `tool_calls`, append that assistant message to the history.
3. Run each requested function and append a `tool` message with the matching `tool_call_id`.
4. Call the model again, until it replies with plain text.

## A complete tool loop

```python
import json
def get_order_status(order_id: str) -> str:
    return {"A17": "shipped", "B42": "processing"}.get(order_id, "not found")
TOOLS = [{"type": "function", "function": {"name": "get_order_status",
    "description": "Look up an order's delivery status.",
    "parameters": {"type": "object", "properties": {"order_id": {"type": "string"}}, "required": ["order_id"]}}}]
def run(question: str) -> str:
    messages = [{"role": "user", "content": question}]
    for _ in range(5):   # cap the loop
        msg = client.chat.completions.create(model=MODEL, messages=messages, tools=TOOLS).choices[0].message
        if not msg.tool_calls:
            return msg.content
        messages.append(msg)
        for call in msg.tool_calls:
            result = get_order_status(**json.loads(call.function.arguments))
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
    return "Gave up after 5 model calls."

print(run("Where is order A17?"))   # -> e.g. Order A17 has been shipped.
```

## Common mistakes

- **Trusting arguments blindly.** The model chooses them, so validate before use and never pass them straight to a shell or SQL query.
- **Dropping the assistant message.** Each `tool` message must follow the assistant message holding its `tool_call_id`, or the API rejects the request.
- **Unbounded loops.** Always cap iterations, as `run` does.

## Practice

Write `dispatch(call)` that looks a tool up by name in a dictionary and returns an error message for unknown names.

**Solution**

```python
FUNCS = {"get_order_status": get_order_status}
def dispatch(call) -> str:
    fn = FUNCS.get(call.function.name)
    return fn(**json.loads(call.function.arguments)) if fn else f"Unknown tool: {call.function.name}"
```

## Key takeaways

- Structured outputs plus Pydantic turn replies into validated, typed objects.
- The model requests tool calls; your code runs them and sends results back.
- Append the assistant's tool-call message and one `tool` message per call.
- Validate arguments and cap iterations.
