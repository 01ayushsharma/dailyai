> **Before you start:** the previous lessons in this module. The example uses `threading.Event` from the standard library without starting any threads, so its output is the same every time.

## Why this matters

Some mornings the right thing to do is to stop runs now. The compensation bands in the policy file turn out to be wrong. A provider starts returning nonsense. A passenger withdraws a claim while it is being processed. An operator watching the dashboard sees one run looping, or the whole desk has to drain before a deploy.

"Kill the process" is the tempting answer and the wrong one. A run killed halfway through `record_claim` may have written the claim without recording that it did, and a run killed anywhere leaves no transcript and no stop reason. Stopping a run is a feature you design, not an accident you allow.

## The idea

**Cooperative cancellation.** The run is handed a token - in Python a `threading.Event`, or a small object with a `cancelled` flag - that something outside the run can set. The run checks it at **safe points** and ends cleanly when it is set. Nothing interrupts the run in the middle of an action; the run notices at the next safe point and stops itself.

**Where the safe points are.**

- Before every model call, so a cancelled run stops spending.
- Before every tool call, and above all before every write, so a cancelled run changes nothing more.
- Never in the middle of a write. If a payment request is already in flight, let it finish and be recorded; an idempotent write makes the follow-up safe whatever happened.

**Cancellation is a stop reason.** The run returns `cancelled` with its transcript and what it had already done, exactly like any other ending. Whatever finished before the stop stays finished and recorded, and the runbook - not the loop - decides what happens next.

**Deadlines and cancellation are different.** A deadline is a budget the run carries from the start: the last lesson's `time_limit`. Cancellation is a decision taken by someone else while the run is going. Both stop the run at a safe point, and they go into the record as different reasons because they mean different things to whoever reads it.

**Async code needs the same care.** In `asyncio`, cancelling a task raises `CancelledError` at the next `await`, which may be inside a write. Check a token before writes, and shield a write that must not be interrupted, so that cancellation takes effect between actions rather than inside one.

**One switch for many runs.** A kill switch is the same idea, shared: one flag that every run checks, set from configuration, that stops all runs - or only their writes - in one move. *Guardrails, Permissions and Human Approval* builds the desk's version.

## Example

Three runs of the same two steps: one that nobody stops, one stopped while the model is producing its second reply, and one stopped before it starts.

```python
# cancel.py - cancellation checked at safe points, never in the middle of a write.
import threading
from dataclasses import dataclass


@dataclass(frozen=True)
class ToolCall:
    name: str
    arguments: dict


WRITES = {"record_claim"}
ledger: list[str] = []


def find_booking(booking_ref: str) -> dict:
    return {"booking_ref": booking_ref, "train_id": "TP1042"}


def record_claim(booking_ref: str) -> dict:
    ledger.append(booking_ref)
    return {"claim_id": f"CLM-{len(ledger):04d}"}


TOOLS = {"find_booking": find_booking, "record_claim": record_claim}


def run(script: list[list[ToolCall]], cancel: threading.Event, operator=None) -> tuple[str, list[str]]:
    done: list[str] = []
    for step, calls in enumerate(script, start=1):
        if cancel.is_set():  # safe point 1: before paying for another model call
            return f"cancelled before model call {step}", done
        if operator:
            operator(step)  # the model is "thinking": somebody may press stop now
        for call in calls:
            if cancel.is_set():  # safe point 2: before every tool, above all before a write
                kind = "write" if call.name in WRITES else "read"
                return f"cancelled before the {kind} {call.name}", done
            TOOLS[call.name](**call.arguments)
            done.append(call.name)
    return "answered", done


def press_stop_at(step_to_stop: int, event: threading.Event):
    return lambda step: event.set() if step == step_to_stop else None


script = [
    [ToolCall("find_booking", {"booking_ref": "TP-4417"})],
    [ToolCall("record_claim", {"booking_ref": "TP-4417"})],
]
scenarios = [("nobody stops it", False, None), ("stop while thinking", False, 2), ("stopped before it starts", True, None)]
for label, already_stopped, stop_at in scenarios:
    ledger.clear()
    event = threading.Event()
    if already_stopped:
        event.set()
    operator = press_stop_at(stop_at, event) if stop_at else None
    print(f"{label:<25} {run(script, event, operator)} claims={ledger}")
```

Output:

```text
nobody stops it           ('answered', ['find_booking', 'record_claim']) claims=['TP-4417']
stop while thinking       ('cancelled before the write record_claim', ['find_booking']) claims=[]
stopped before it starts  ('cancelled before model call 1', []) claims=[]
```

Three things to notice. The run stopped while the model was thinking still received the model's request for `record_claim`, and refused it at the safe point: the ledger is empty. The run that was stopped before it started spent nothing at all, not even one model call. And every run returned what it had done, so an operator can see that the cancelled run looked the booking up and paid nothing.

## Common mistakes

- **Killing the process or the thread.** There is no clean-up and no transcript, and there may be a half-finished write.
- **Checking only at the top of the loop.** A reply that asks for a lookup and a write runs both after the stop button was pressed.
- **Cancelling inside a write.** Let an in-flight write finish and be recorded; check before writes, not during them.
- **Losing what the run did.** A cancelled run must still return its transcript and the actions it completed.
- **No way to stop many runs at once.** One switch, checked by every run, is what an incident needs.
- **Counting cancellations as failures.** An operator's decision is not an error; give it its own reason in the metrics.

## Try it

Add a second, global event, `writes_paused`. Check it only before writes, so that reads carry on while writes are paused, and end the run with `"writes paused before record_claim"` when it stops one.

**Expected result:** with `writes_paused` set and nobody pressing stop, the run returns `('writes paused before record_claim', ['find_booking'])` and `claims=[]`. With it cleared again, the same script records one claim. That is the shape of a real kill switch: the desk keeps answering questions while nobody is paid.

## Recap

- Stop runs cooperatively: a token set from outside, checked by the run at safe points.
- The safe points are before every model call and before every tool, above all before writes.
- Never interrupt a write; let it finish, and rely on idempotency for whatever follows.
- Cancellation is a stop reason, returned with the transcript and the actions already completed.
- A shared switch, checked by every run, stops many runs - or only their writes - at once.
