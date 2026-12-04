> **Before you start:** *Designing Tools an Agent Can Use* and its Build. This lesson's example is self-contained; the Build at the end of this module puts the same loop into the `delaydesk` package.

## Why this matters

Every agent framework you will meet later in Part 4 - LangGraph, CrewAI, Google's ADK - contains the same loop, wrapped in its own vocabulary. When a run misbehaves, it is that loop you debug: which call was made, with which conversation, and why it did not stop. Write it once by hand and every framework becomes readable, because you know what it must be doing underneath.

It is also short. The core of an agent is about forty lines of ordinary code, and almost everything that makes an agent safe or expensive is decided in those lines.

## The idea

The loop has four moves, and you have already met all of them:

1. Start the conversation: the system prompt and the passenger's message.
2. Call the model with the conversation and the tools on offer.
3. If the reply asks for no tools, it is the answer: append it and stop.
4. Otherwise append the assistant turn with its calls, then run every call and append one result per call, each carrying its call's id. Go back to step 2.

Four facts follow from that shape.

**The conversation only grows.** Every call sends everything so far: the system prompt, the request, every tool request and every tool result. That is why *What one model call is made of* warned that cost compounds, and why the next lessons budget a whole run rather than a single call.

**The model chooses the step; your code decides what the step may do.** In the loop below, one line runs a tool. In the Delay Desk that line is `ToolBox.run`, and everything from the last module happens there: unknown tools refused, arguments validated, dependencies retried in code, writes made idempotent. The loop itself does not need to know any of it.

**A loop with no limit is a bug.** The example caps the number of model calls and raises when the cap is reached. That is the bare minimum. The next lesson replaces the exception with named stop reasons, because "the model wandered" and "the code crashed" deserve different handling.

**The transcript is the record.** The list of messages is not only the model's input. It is the account of what happened in the run, in order, and it is the first thing you read when a passenger disputes an answer.

## Example

The loop, against a scripted model that asks for two lookups and then answers.

```python
# loop.py - the agent loop by hand, against a scripted model.
import json
from dataclasses import dataclass, field


@dataclass(frozen=True)
class ToolCall:
    id: str
    name: str
    arguments: dict


@dataclass(frozen=True)
class Reply:
    text: str = ""
    tool_calls: tuple[ToolCall, ...] = ()


@dataclass
class ScriptedModel:
    script: list[Reply]
    sizes: list[int] = field(default_factory=list)  # messages sent on each call

    def complete(self, messages: list[dict], tools: list[str]) -> Reply:
        self.sizes.append(len(messages))
        return self.script[len(self.sizes) - 1]


BOOKINGS = {"TP-4417": {"passenger": "Rina Odell", "train_id": "TP1042", "service_date": "2026-03-11"}}
DISRUPTIONS = {("TP1042", "2026-03-11"): {"delay_minutes": 74, "cancelled": False}}


def find_booking(booking_ref: str) -> dict:
    return BOOKINGS.get(booking_ref, {"error": "booking_not_found"})


def find_disruption(train_id: str, service_date: str) -> dict:
    return DISRUPTIONS.get((train_id, service_date), {"disrupted": False})


TOOLS = {"find_booking": find_booking, "find_disruption": find_disruption}


def run(request: str, model: ScriptedModel, max_steps: int = 6) -> list[dict]:
    messages = [
        {"role": "system", "content": "You are Tallypath Rail's Delay Desk. Use the tools."},
        {"role": "user", "content": request},
    ]
    for _ in range(max_steps):
        reply = model.complete(messages, tools=list(TOOLS))
        if not reply.tool_calls:  # no request for a tool: this is the answer
            messages.append({"role": "assistant", "content": reply.text})
            return messages
        messages.append({"role": "assistant", "content": reply.text, "tool_calls": reply.tool_calls})
        for call in reply.tool_calls:  # answer every call, by its id
            tool = TOOLS.get(call.name)  # in the Delay Desk, this line is ToolBox.run
            result = tool(**call.arguments) if tool else {"error": "unknown_tool"}
            messages.append({"role": "tool", "tool_call_id": call.id, "content": json.dumps(result)})
    raise RuntimeError(f"no answer after {max_steps} model calls")


model = ScriptedModel([
    Reply(tool_calls=(ToolCall("c1", "find_booking", {"booking_ref": "TP-4417"}),)),
    Reply(tool_calls=(ToolCall("c2", "find_disruption", {"train_id": "TP1042", "service_date": "2026-03-11"}),)),
    Reply(text="Booking TP-4417: train TP1042 on 11 March ran 74 minutes late, so you can claim Delay Repay. Shall I record the claim?"),
])
for message in run("My train on 11 March was late. Booking TP-4417.", model):
    shown = message["content"] or ", ".join(f"{c.name}({c.arguments})" for c in message["tool_calls"])
    print(f"{message['role']:>9}: {shown}")
print("messages sent on each call:", model.sizes)
```

Output:

```text
   system: You are Tallypath Rail's Delay Desk. Use the tools.
     user: My train on 11 March was late. Booking TP-4417.
assistant: find_booking({'booking_ref': 'TP-4417'})
     tool: {"passenger": "Rina Odell", "train_id": "TP1042", "service_date": "2026-03-11"}
assistant: find_disruption({'train_id': 'TP1042', 'service_date': '2026-03-11'})
     tool: {"delay_minutes": 74, "cancelled": false}
assistant: Booking TP-4417: train TP1042 on 11 March ran 74 minutes late, so you can claim Delay Repay. Shall I record the claim?
messages sent on each call: [2, 4, 6]
```

Three things to notice. The model never touched a dictionary: it named tools, and the loop ran them. The answer contains only facts that tool results put into the conversation - the train, the date and the delay - which is the house rule from *The Model as a Component* working as intended. And the conversation sent to the model grew from two messages to four to six: the third call carried everything the first two produced, which is the compounding cost in miniature.

## Common mistakes

- **Appending results without the assistant turn that asked for them.** Providers reject a tool result that answers a call they never saw. The assistant's turn, with its calls, goes in first.
- **Running only the first call.** A reply may ask for several tools; each needs an answer with its own id before the next model call.
- **Treating any text as the answer.** Some providers send text and tool calls in the same reply ("I'll look that up"). The rule is about calls: if the reply asks for a tool, the run is not finished.
- **`while True` with no limit.** A model that never stops asking costs money until somebody notices.
- **Sharing one conversation between passengers.** Each run starts its own list; reusing one leaks one passenger's booking into another passenger's run.
- **Calling tool functions directly with `**arguments`.** Validation, retries and idempotency live in the toolbox; a loop that bypasses it bypasses all three.

## Try it

Let the model ask for both lookups at once. Change the script so that the first reply contains two calls - `find_booking` for TP-4417 and `find_disruption` for TP1042 on 2026-03-11, which the passenger could have given in the message - and the second reply is the answer.

**Expected result:** the transcript shows one assistant turn listing two calls, followed by two tool turns, and `messages sent on each call: [2, 5]`. If the second number is 4, your loop answered only one of the two calls - and a real provider would have rejected that request.

## Recap

- The agent loop: call the model; if it asks for tools, run them all and append the results by id; repeat until it answers.
- The conversation only grows, so every step costs more than the one before.
- The model chooses the next step; your toolbox decides what that step may do.
- Cap the loop from the first line you write; the next lesson names every way a run can stop.
- The transcript is both the model's input and the record of the run.
