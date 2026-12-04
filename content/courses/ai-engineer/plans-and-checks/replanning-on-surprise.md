> **Before you start:** the two previous lessons. The example is self-contained, with a small function standing in for the planning model.

## Why this matters

A plan is written before the facts arrive, and sometimes the facts disagree. The passenger said the train was cancelled; the feed says it ran 74 minutes late. The plan assumed a booked journey; the booking was already travelled. The plan expected a booking; the reference was mistyped.

At that moment the rest of the plan is stale. It was written for a world that turned out not to exist, and executing it anyway is how an agent does confident damage: a cancellation refund for a delay, a rebooking for a journey already made. The plan has to notice, stop before its next action, and ask again - with what it now knows.

## The idea

**Write the assumption down as an expectation.** A step's `expect` holds what must be true for the steps after it to make sense: `{"cancelled": true}` if the plan goes on to treat the journey as cancelled. Code compares the result with the expectation as soon as the step has run. A mismatch is a **surprise**, and so is a step that fails with an error value.

**What the passenger says is an expectation, never a fact.** Samuel Breck writes that his train was cancelled and asks for a refund. A good plan does not build on that; it records it as the expectation on the lookup that will confirm it. If the feed disagrees, the feed wins - the same rule the FACTS block enforced in *The Model as a Component*.

**Stop at the first surprise.** Nothing after the surprising step runs. The write at the end of the old plan never starts.

**Replan from where you are, not from the start.** Completed steps stay completed: their results are known, and some of them may have changed the world. Ask the planner for a revised plan for *the remaining work only*, and give it three things: the surprise in one sentence, the results so far, and the original request. Re-running completed steps wastes calls at best and, for a write that is not idempotent, repeats it.

**Bound it.** Allow one or two revised plans, then hand the case to a person with the record. A request that surprises the planner three times will not be solved by a fourth plan.

**Check the revised plan too.** It goes through the same checks as the first; a revision is not a licence to skip them. Its references may point back to steps from the earlier plan, because their results are still part of the run.

## Example

Samuel Breck's request, planned on his word, executed against the record, and revised once.

```python
# replan.py - stop at the first surprise, then plan only the remaining work.
import re

TOOLS = {
    "find_booking": lambda booking_ref: {"booking_ref": booking_ref, "train_id": "TP1042", "service_date": "2026-03-11"},
    "find_disruption": lambda train_id, service_date: {"disrupted": True, "cancelled": False, "delay_minutes": 74},
    "record_claim": lambda booking_ref, payout: {"claim_id": "CLM-0001", "status": "needs_human"},
}
REF = re.compile(r"^\$(\d+)\.(\w+)$")


def resolve(value, results: list[dict]):
    """'$1.train_id' means: the train_id field of step 1's result."""
    match = REF.match(str(value))
    return results[int(match[1]) - 1][match[2]] if match else value


def execute(plan: list[dict], results: list[dict], log: list[str]) -> str | None:
    """Run the steps in order. Return the first surprise, or None if all went as expected."""
    for step in plan:
        arguments = {k: resolve(v, results) for k, v in step["arguments"].items()}
        result = TOOLS[step["tool"]](**arguments)
        results.append(result)
        log.append(f"step {len(results)}: {step['tool']} -> {result}")
        expected = step.get("expect", {})
        if any(result.get(k) != v for k, v in expected.items()):
            return f"step {len(results)} expected {expected}, found {result}"
    return None


def run(planner, max_replans: int = 1) -> tuple[str, list[str]]:
    results: list[dict] = []
    log: list[str] = []
    for attempt in range(max_replans + 1):
        surprise = execute(planner(attempt, results), results, log)
        if surprise is None:
            return "completed", log
        log.append(f"SURPRISE: {surprise}")
    return "handed to a colleague", log


def planner(attempt: int, results: list[dict]) -> list[dict]:
    """Stands in for the model. Plan 1 takes the passenger at their word; plan 2 uses what was found."""
    if attempt == 0:  # Samuel Breck: "My train was cancelled, refund me. Booking TP-4418."
        return [
            {"tool": "find_booking", "arguments": {"booking_ref": "TP-4418"}},
            {"tool": "find_disruption", "arguments": {"train_id": "$1.train_id", "service_date": "$1.service_date"},
             "expect": {"cancelled": True}},
            {"tool": "record_claim", "arguments": {"booking_ref": "TP-4418", "payout": "bank_transfer"}},
        ]
    # Revised with steps 1 and 2 in hand: delayed 74 minutes, not cancelled - still worth a claim.
    return [{"tool": "record_claim", "arguments": {"booking_ref": "$1.booking_ref", "payout": "bank_transfer"}}]


outcome, log = run(planner)
print("\n".join(log))
print("outcome:", outcome)
```

Output:

```text
step 1: find_booking -> {'booking_ref': 'TP-4418', 'train_id': 'TP1042', 'service_date': '2026-03-11'}
step 2: find_disruption -> {'disrupted': True, 'cancelled': False, 'delay_minutes': 74}
SURPRISE: step 2 expected {'cancelled': True}, found {'disrupted': True, 'cancelled': False, 'delay_minutes': 74}
step 3: record_claim -> {'claim_id': 'CLM-0001', 'status': 'needs_human'}
outcome: completed
```

Three things to notice. The original plan's write never ran: the surprise at step 2 stopped it, so no claim was ever recorded on the grounds of a cancellation that did not happen. The revised plan is one step long, and its reference points back to step 1 of the *earlier* plan, because those results are still part of the run. And the claim still ended as `needs_human`: the revision changed the grounds for the claim, not the rule that a large award waits for a colleague.

## Common mistakes

- **No expectations.** A plan that cannot notice it is stale runs straight into its write.
- **Treating the passenger's account as a fact.** Put it in an expectation and let a lookup confirm or contradict it.
- **Replanning from scratch.** Completed steps are re-run, calls are wasted, and a write may happen twice.
- **Unbounded replanning.** Set a limit, then hand over with the record.
- **Feeding the planner the whole transcript.** Give it the surprise, the results so far and the request; a short, specific prompt gets a better revision.
- **Skipping the checks on a revision.** The second plan can be wrong in every way the first could.

## Try it

Run the same request with `max_replans=0`.

**Expected result:** `outcome: handed to a colleague`, and a log that ends with the `SURPRISE` line - two steps, no `record_claim`. Nothing was paid and nothing was guessed, and the colleague who picks the case up sees exactly what the passenger claimed and what the record says.

## Recap

- Give each step an expectation: what must be true for the rest of the plan to make sense.
- What the passenger says belongs in an expectation, to be confirmed by a lookup.
- Stop at the first surprise, before the next action and above all before a write.
- Replan only the remaining work, from the results so far, and check the revision like any plan.
- Bound the number of revisions, then hand the case to a person with the record.
