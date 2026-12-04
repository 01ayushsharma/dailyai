> **Before you start:** the previous lesson. The example is self-contained and uses only the standard library.

## Why this matters

The loop from the last lesson has two endings: an answer, or an exception when the cap is reached. In production that is not enough. A run that ends in an exception leaves the passenger with nothing and leaves you guessing why. A run that never ends is worse.

Every way a run can stop should be a named outcome that the rest of the system can act on: send the answer, hand the case to a colleague with the transcript, try again later, or alert whoever owns the tools. The stop reason is the first field anyone reads when a run goes wrong, so it has to say what actually happened.

## The idea

**The Delay Desk's stop reasons.**

| Stop reason | What happened | What the desk does next |
|---|---|---|
| `answered` | the model replied without asking for a tool | check the reply, then send it |
| `step_limit` | too many model calls without an answer | hand the transcript to a colleague |
| `token_budget`, `time_limit` | the run would cost or take more than allowed | hand over; the next lesson sets the numbers |
| `repeated_call` | the same tool with the same arguments, again | hand over: the model is circling |
| `tool_defect` | a bug inside one of our tools | stop at once and alert the tool's owner |
| `model_error` | the provider failed after its own retries | hand over, or queue the request for later |
| `cancelled` | someone outside the run stopped it | record it; whoever stopped it knows why |

Only one of the seven ends with a message to the passenger written by the model. That is normal. A desk that answers ninety-five requests in a hundred, and hands the other five to a person with a transcript and a reason, is a good desk.

**Check before you spend.** Limits are checked at the top of every step, before the model call. The repeated-call check happens inside the step, before each tool runs, so a circling model is stopped before it costs another call.

**Fingerprint calls, not strings.** A repeated call is the same tool with the same arguments. Compare them as the tool name plus `json.dumps(arguments, sort_keys=True)`: a model may send the same arguments with the keys in a different order, and a plain string comparison would miss it.

**Repeated calls are the commonest loop.** A model told "unavailable" by the disruption feed often asks again, and again. Retrying belongs in code, as the last module argued; when the model asks a second time, the honest move is to stop and hand over.

**Return a result, never just a value.** The loop returns one record holding the stop reason, the steps, the usage and the transcript. A bare string - or `None` - cannot tell the caller whether to send it, and an exception can only say that something broke.

## Example

Three scripted runs: one that answers, one that circles on a dead feed, and one that wanders through bookings without ever answering.

```python
# stops.py - a loop that always ends with a named reason.
import json
from dataclasses import dataclass


@dataclass(frozen=True)
class ToolCall:
    id: str
    name: str
    arguments: dict


@dataclass(frozen=True)
class RunResult:
    stop_reason: str
    steps: int
    detail: str


class ScriptedModel:
    def __init__(self, script: list):
        self.script, self.calls = script, 0  # each entry: answer text, or a list of ToolCalls

    def complete(self, messages: list[dict]):
        self.calls += 1
        return self.script[self.calls - 1]


def run(request: str, model: ScriptedModel, tools: dict, max_steps: int = 4) -> RunResult:
    messages = [{"role": "user", "content": request}]
    asked: set[str] = set()
    for step in range(1, max_steps + 1):
        reply = model.complete(messages)
        if isinstance(reply, str):
            return RunResult("answered", step, reply)
        messages.append({"role": "assistant", "tool_calls": reply})
        for call in reply:
            # The same tool with the same arguments, whatever order the keys arrived in.
            fingerprint = f"{call.name}:{json.dumps(call.arguments, sort_keys=True)}"
            if fingerprint in asked:
                return RunResult("repeated_call", step, f"{call.name} asked for again with the same arguments")
            asked.add(fingerprint)
            result = tools[call.name](**call.arguments)
            messages.append({"role": "tool", "tool_call_id": call.id, "content": json.dumps(result)})
    return RunResult("step_limit", max_steps, f"no answer after {max_steps} model calls")


TOOLS = {
    "find_booking": lambda booking_ref: {"booking_ref": booking_ref, "train_id": "TP1042"},
    "find_disruption": lambda train_id, service_date: {"error": "unavailable", "message": "the feed is not responding"},
}
book = ToolCall("c1", "find_booking", {"booking_ref": "TP-4417"})
feed = {"train_id": "TP1042", "service_date": "2026-03-11"}
scenarios = {
    "answers": [[book], "Booking TP-4417 found. Which journey went wrong?"],
    "circles": [
        [book],
        [ToolCall("c2", "find_disruption", feed)],
        [ToolCall("c3", "find_disruption", {"service_date": "2026-03-11", "train_id": "TP1042"})],
    ],
    "wanders": [[ToolCall(f"c{n}", "find_booking", {"booking_ref": f"TP-44{n}"})] for n in range(10, 20)],
}
for name, script in scenarios.items():
    model = ScriptedModel(script)
    result = run("TP-4417 was late", model, TOOLS)
    print(f"{name:<8} {result.stop_reason:<14} steps={result.steps} calls={model.calls}  {result.detail}")
```

Output:

```text
answers  answered       steps=2 calls=2  Booking TP-4417 found. Which journey went wrong?
circles  repeated_call  steps=3 calls=3  find_disruption asked for again with the same arguments
wanders  step_limit     steps=4 calls=4  no answer after 4 model calls
```

Three things to notice. The circling run asked for the same lookup with its keys in a different order, and the sorted fingerprint still caught it. The wandering run never repeated itself, so only the step limit could stop it - which is why a loop needs both checks. And all three runs ended with a record, not an exception: the caller decides what each reason means without reading a stack trace.

## Common mistakes

- **One exception for every ending.** The caller cannot tell "the model wandered" from "our code crashed", so both get the same response - usually the wrong one.
- **Comparing raw argument strings.** The key order changes and the check misses the loop.
- **Stopping without the transcript.** A stop reason without the conversation that led to it cannot be reviewed.
- **Treating every repeat as a bug.** Looking a booking up again after a write may be legitimate. Fingerprint identical calls within one run, and widen the rule only when you have a real case for it.
- **Letting the model improvise around a tool defect.** Given an error it cannot explain, a model writes a plausible answer anyway. A bug in your code stops the run.
- **Mapping every stop to the same apology.** "Sorry, something went wrong" for a cancellation, a budget and a defect hides three different problems from the people who need to act on them.

## Try it

Add `tool_defect`. After each tool call, check the result: if it is `{"error": "internal_error", ...}`, return `RunResult("tool_defect", step, ...)` straight away. Add a fourth scenario, `broken`, whose second step calls a tool that returns that error value.

**Expected result:** a line beginning `broken   tool_defect    steps=2 calls=2`, and no third model call. If `calls` is 3, your check runs too late: the model was asked again, with a broken tool's error in front of it, before the run noticed.

## Recap

- Every run ends with a named stop reason that the rest of the system can act on.
- Check limits before each model call, and check for repeated calls before each tool runs.
- Fingerprint calls by tool name and canonical arguments, with the keys sorted.
- Return a result record holding the reason, the steps, the usage and the transcript - never a bare value.
- Most stop reasons end with a person rather than a model-written message, and that is by design.
