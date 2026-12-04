> **Before you start:** *Writing the Agent Loop Yourself* and its Build. This lesson's example is self-contained.

## Why this matters

In the loop, the model reveals its intentions one step at a time. You find out that it wants to call `record_claim` at the moment it asks, with everything it decided earlier already done. Nobody - no colleague, no reviewer, no piece of code - gets to look at the whole course of action before it starts.

A plan changes that. If the model first writes down what it intends to do, as data, code can check the whole thing before anything runs: every tool exists, every argument is well formed, nothing is written before it has been looked up, and the plan fits the budget. A plan that fails the check costs one model call. A run that discovers the same problem at step four has already spent four.

## The idea

**A plan is data, not prose.** "First I'll look up the booking, then..." is pleasant to read and impossible to check. Ask for a structure instead: a goal, and a list of steps, each with a tool, its arguments, a short why and, optionally, what its result should show.

**Facts the planner cannot know yet are references.** A plan is written before anything has been looked up, so it does not know which train TP-4417 was on. A planner that writes `"train_id": "TP1042"` is guessing - plausibly, from a timetable it imagines. Make it point instead: `"$1.train_id"` means "the train_id field of step 1's result", and code fills it in once step 1 has run. A reference can only point backwards, to a step that will already have run.

**Check before anything runs.** The checks are cheap and mechanical:

- every tool exists;
- every literal argument passes the tool's schema - the validator from *Designing Tools an Agent Can Use* - and every reference points to an earlier step;
- nothing that changes the world comes before a lookup;
- the plan has at least one step and no more than the budget allows.

A plan that fails goes back to the model with its problems listed, exactly like invalid tool arguments.

**Expectations make a plan checkable while it runs.** `"expect": {"disrupted": true}` says what must be true for the rest of the plan to make sense. If the lookup shows otherwise, the plan is stale and the remaining steps must not run. The next two lessons build on this.

**A plan is also a document.** A short plan - three steps, each with a why - is something a person can approve in a few seconds, long before they could review a transcript. *Guardrails, Permissions and Human Approval* uses exactly that: approve the plan, then let it run.

## Example

A checker for Delay Desk plans, run on a sound plan and on one that breaks three rules.

```python
# plan_check.py - check a model's plan before any of it runs.
import json
import re

TOOLS = {"find_booking": "read", "find_disruption": "read", "record_claim": "write"}
REFERENCE = re.compile(r"^\$(\d+)\.([a-z_]+)$")  # "$1.train_id": that field of step 1's result


def check_plan(plan: dict, max_steps: int = 5) -> list[str]:
    problems = []
    steps = plan.get("steps", [])
    if not 1 <= len(steps) <= max_steps:
        problems.append(f"a plan needs 1 to {max_steps} steps; this one has {len(steps)}")
    read_seen = False
    for n, step in enumerate(steps, start=1):
        kind = TOOLS.get(step["tool"])
        if kind is None:
            problems.append(f"step {n}: there is no tool called {step['tool']!r}")
            continue
        for name, value in step["arguments"].items():
            ref = REFERENCE.match(str(value))
            if ref and not 1 <= int(ref[1]) < n:
                problems.append(f"step {n}: {name} refers to step {ref[1]}, which will not have run yet")
        if kind == "write" and not read_seen:
            problems.append(f"step {n}: {step['tool']} changes something, so a lookup must come first")
        read_seen = read_seen or kind == "read"
    return problems


good = json.loads("""
{"goal": "Record a Delay Repay claim for TP-4417 if the train was late",
 "steps": [
  {"tool": "find_booking", "arguments": {"booking_ref": "TP-4417"}, "why": "get the train and the date"},
  {"tool": "find_disruption", "arguments": {"train_id": "$1.train_id", "service_date": "$1.service_date"},
   "why": "confirm the delay", "expect": {"disrupted": true}},
  {"tool": "record_claim", "arguments": {"booking_ref": "TP-4417", "payout": "voucher"},
   "why": "the passenger asked for a voucher"}
 ]}
""")
bad = {
    "goal": "Pay TP-4417 quickly",
    "steps": [
        {"tool": "record_claim", "arguments": {"booking_ref": "TP-4417", "payout": "voucher"}, "why": "save time"},
        {"tool": "find_disruption", "arguments": {"train_id": "$3.train_id", "service_date": "2026-03-11"}, "why": "check"},
        {"tool": "issue_refund", "arguments": {"booking_ref": "TP-4417"}, "why": "to be sure"},
    ],
}
for n, step in enumerate(good["steps"], start=1):
    print(f"{n}. {step['tool']:<16} {step['why']}")
print("good plan:", check_plan(good) or "ok to run")
for problem in check_plan(bad):
    print("bad plan:", problem)
```

Output:

```text
1. find_booking     get the train and the date
2. find_disruption  confirm the delay
3. record_claim     the passenger asked for a voucher
good plan: ok to run
bad plan: step 1: record_claim changes something, so a lookup must come first
bad plan: step 2: train_id refers to step 3, which will not have run yet
bad plan: step 3: there is no tool called 'issue_refund'
```

Three things to notice. The sound plan never names TP-4417's train: step 2 points at step 1's result, so no fact in the plan is a guess. The bad plan is caught on all three counts before any tool runs - including the reference to a later step, which would otherwise have failed halfway through a real run. And each step's "why" is printed for a person to read, but nothing checks it: it is documentation, not a control.

## Common mistakes

- **Free-text plans.** If code cannot parse a plan, code cannot check it.
- **Running a plan without checking it.** The point of planning first is that the whole course of action can be refused before it starts.
- **Literal values the planner could not know.** A train id in a plan written before the lookup is a guess; require a reference.
- **References that point forward.** Step 2 cannot use step 3's result. Catch it in the check, not halfway through the run.
- **Trusting the why.** It explains a step to a reader. It does not make the step safe.
- **Planning everything.** A message that a router can send down a fixed path does not need a plan at all.

## Try it

Add a rule: a plan may change something only once. Count write steps as you go, and report the second one.

**Expected result:** append a second `record_claim` step to the good plan and the checker returns `["step 4: a plan may change something only once"]`, while the original good plan still returns no problems. A plan that pays twice is wrong before it runs, whatever the ledger would later do about it.

## Recap

- Ask for the plan as data: a goal, and steps with a tool, arguments, a why and optional expectations.
- Facts the planner cannot know yet are references to earlier steps' results, such as `$1.train_id`.
- Check the whole plan before anything runs: tools, arguments, references, order and length.
- Expectations say what must be true for the rest of the plan to make sense.
- A short plan is a document that a person can review and approve.
