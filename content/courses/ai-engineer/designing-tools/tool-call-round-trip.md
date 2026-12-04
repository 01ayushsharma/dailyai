> **Before you start:** you need *The Model as a Component* and its Build, and you should be comfortable reading JSON. No key is needed: the replies below are recorded examples of each provider's documented shape.

## Why this matters

Until now the Delay Desk could only talk. It classified a message and explained a decision, but every fact it used had been fetched by our code and written into a FACTS block before the model saw the request. That works for a classifier. It does not work for an agent, because an agent decides which facts it needs next.

Tool calling is how a model asks for them, and the most expensive misunderstanding in agent engineering is the belief that the model *calls* the tool. It does not. It writes a request: a tool name, some arguments and an id. Your code reads that request and decides whether to run anything at all.

If you picture the model reaching into your systems, you will design as if its choice were a decision. If you picture it filling in a form that your code may reject, you will build the controls this module is about: arguments that are validated, unknown tools that are refused, retries that happen in code, and writes that are safe to repeat.

## The idea

**A round trip in four moves.**

1. You send the conversation *and* a list of tools: for each one a name, a description and a JSON Schema for its arguments.
2. The model either answers in text or replies with one or more **tool calls**. Each carries an **id**, the tool's **name** and its **arguments**.
3. Your code runs each call - or refuses it - and appends one result per call, labelled with that call's id.
4. You call the model again with the longer conversation. It answers, or asks for more.

Nothing in step 2 has happened yet. A tool call is a proposal, like a SQL string typed into a web form: harmless until your code executes it, and dangerous only if your code executes it without looking.

**Three providers, three shapes.** All three major providers support tool calling, and each writes it down differently:

| | OpenAI chat completions | Anthropic messages | Gemini generateContent |
|---|---|---|---|
| Tools offered | `tools[].function` with `parameters` | `tools[]` with `input_schema` | `tools[].functionDeclarations[]` |
| The request | `message.tool_calls[]`, arguments as a **JSON string** | a `tool_use` content block, `input` as an object | a `functionCall` part, `args` as an object |
| The signal | `finish_reason: "tool_calls"` | `stop_reason: "tool_use"` | the part itself |
| The answer | a `role: "tool"` message with `tool_call_id` | a `tool_result` block in the next user turn | a `functionResponse` part, matched by name |

Field names move between API versions, so treat the table as a map and each provider's current reference as the territory. What does not move is the shape of the problem: a name, arguments, an id, and an answer that must point back at that id.

**Normalise at the edge.** The Delay Desk already has one place where provider differences live: the adapters in `delaydesk.models`. Tool calls belong there too. Each adapter turns its provider's request into one record, `ToolCall(id, name, arguments)`, and turns a result back into its provider's answer shape. Everything else in the desk, from the dispatcher in this module's Build to the loop in the next module, sees only `ToolCall`.

**Parallel calls.** One reply can contain several calls: look up the booking *and* the disruption at once. Every call needs an answer carrying its own id before you call the model again. Answer two calls out of three and most providers reject your next request outright.

## Example

The same request - Rina Odell asking about booking TP-4417 - as each provider returns it, normalised into one record, then answered in each provider's shape.

```python
# round_trip.py - one request, three providers' shapes, one record.
import json
from dataclasses import dataclass


@dataclass(frozen=True)
class ToolCall:
    id: str
    name: str
    arguments: dict


def from_openai(message: dict) -> list[ToolCall]:
    # The arguments arrive as a JSON *string*: parsing them is your job.
    return [
        ToolCall(c["id"], c["function"]["name"], json.loads(c["function"]["arguments"]))
        for c in message.get("tool_calls") or []
    ]


def from_anthropic(content: list[dict]) -> list[ToolCall]:
    # Text and calls arrive side by side; keep only the tool_use blocks.
    return [ToolCall(b["id"], b["name"], b["input"]) for b in content if b["type"] == "tool_use"]


def from_gemini(parts: list[dict]) -> list[ToolCall]:
    calls = []
    for part in parts:
        if "functionCall" in part:
            call = part["functionCall"]
            # A Gemini call may carry no id, so make one that is stable within this reply.
            calls.append(ToolCall(call.get("id", f"gemini-{len(calls) + 1}"), call["name"], call.get("args", {})))
    return calls


openai_reply = {
    "role": "assistant",
    "content": None,
    "tool_calls": [{
        "id": "call_7Hq2",
        "type": "function",
        "function": {"name": "find_booking", "arguments": "{\"booking_ref\": \"TP-4417\"}"},
    }],
}
anthropic_reply = [
    {"type": "text", "text": "I'll look that booking up."},
    {"type": "tool_use", "id": "toolu_01Xb", "name": "find_booking", "input": {"booking_ref": "TP-4417"}},
]
gemini_reply = [{"functionCall": {"name": "find_booking", "args": {"booking_ref": "TP-4417"}}}]

calls = from_openai(openai_reply) + from_anthropic(anthropic_reply) + from_gemini(gemini_reply)
for call in calls:
    print(f"{call.id:<10} {call.name}({call.arguments})")
print("same request every time:", len({(c.name, json.dumps(c.arguments)) for c in calls}) == 1)

# Our code ran the lookup. Each provider wants the answer pointed back at its call.
result = json.dumps({"train_id": "TP1042", "service_date": "2026-03-11"})
answers = {
    "openai": {"role": "tool", "tool_call_id": calls[0].id, "content": result},
    "anthropic": {"role": "user", "content": [{"type": "tool_result", "tool_use_id": calls[1].id, "content": result}]},
    "gemini": {"role": "user", "parts": [{"functionResponse": {"name": calls[2].name, "response": json.loads(result)}}]},
}
for provider, answer in answers.items():
    print(f"{provider}: {answer}")
```

Output:

```text
call_7Hq2  find_booking({'booking_ref': 'TP-4417'})
toolu_01Xb find_booking({'booking_ref': 'TP-4417'})
gemini-1   find_booking({'booking_ref': 'TP-4417'})
same request every time: True
openai: {'role': 'tool', 'tool_call_id': 'call_7Hq2', 'content': '{"train_id": "TP1042", "service_date": "2026-03-11"}'}
anthropic: {'role': 'user', 'content': [{'type': 'tool_result', 'tool_use_id': 'toolu_01Xb', 'content': '{"train_id": "TP1042", "service_date": "2026-03-11"}'}]}
gemini: {'role': 'user', 'parts': [{'functionResponse': {'name': 'find_booking', 'response': {'train_id': 'TP1042', 'service_date': '2026-03-11'}}}]}
```

Three things to notice. OpenAI's arguments arrived as a string and had to be parsed, and a parse can fail: that is the problem two lessons from now. Gemini's call carried no id, so the parser made one, and Gemini's answer repeats the tool's name because that is what it matches on. And the three answers differ only in packaging: the content is the same JSON, and it was produced by our code, not by the model.

## Common mistakes

- **Treating OpenAI's arguments as a dictionary.** They are a JSON string, and now and then not valid JSON. Parse them yourself and treat a failure as invalid arguments, not as a crash.
- **Losing the id.** Every answer must name the call it answers. Re-numbering calls, or answering by position, breaks the first time a reply contains two.
- **Answering only the first call.** A reply with three calls needs three answers before the next request.
- **Sending results back as ordinary user text.** The model then cannot tell your lookup from the passenger's claim - and a passenger can type something that looks exactly like a lookup.
- **Assuming an offered tool will be used.** The model may answer directly, or send text and calls in the same reply. Your code must handle all three.
- **Letting provider shapes leak.** If `tool_use` or `functionCall` appears outside the adapter, switching providers becomes a rewrite.

## Try it

OpenAI's newer Responses API puts each call in its own output item, `{"type": "function_call", "id": "fc_68a1", "call_id": "call_9Zt1", "name": "find_booking", "arguments": "{\"booking_ref\": \"TP-4417\"}"}`, and the answer is an item `{"type": "function_call_output", "call_id": ..., "output": ...}`. Write `from_openai_responses(output: list[dict])` and append its calls to `calls`.

**Expected result:** a fourth line, `call_9Zt1  find_booking({'booking_ref': 'TP-4417'})`, and `same request every time: True`. The id to keep is `call_id`, not `id`: the answer item points at `call_id`, so a parser that keeps the other one produces answers the provider cannot match to anything.

## Recap

- A tool call is a request your code may refuse, not an action the model has already taken.
- The round trip: offer tools, receive calls, answer every call by its id, call the model again.
- OpenAI, Anthropic and Gemini describe the same thing in different shapes; normalise them into one `ToolCall` inside the adapters.
- OpenAI's arguments are a string that may not parse; Gemini may send no id; Anthropic sends text and calls side by side.
- Send results back in the provider's result shape, never as ordinary user text.
