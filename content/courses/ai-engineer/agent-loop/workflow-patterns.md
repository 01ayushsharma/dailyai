> **Before you start:** the previous lessons in this module, and *Agent, workflow, chatbot: where the line actually falls* from *What Makes Software an Agent*.

## Why this matters

You have just built the most flexible shape there is: a loop in which the model chooses every step. It is also the least predictable, the hardest to test and, step for step, the most expensive. Most Delay Desk messages are not open-ended puzzles. "My train was late, what am I owed?" follows the same path every time, and writing that path in code is cheaper, faster and easier to test than letting a model rediscover it on every run.

*What Makes Software an Agent* drew the line between agents and workflows. This lesson is the practical half: five workflow patterns that handle most of what people build agents for, and a rule for when the loop is worth its cost.

## The idea

**1. Prompt chaining.** A fixed sequence of model calls with code between them: extract the booking reference, look it up in code, write the reply from the facts, check the reply in code. Each prompt does one small job, and each gap is a place to validate.

**2. Routing.** Classify the message once, then send it down a path written for that kind of request. The classifier from *The Model as a Component* already labels messages `compensation`, `rebooking`, `information` or `unknown`; routing is what you do with the label. Every router needs a fallback route, and for the Delay Desk `unknown` goes to a person.

**3. Parallelisation.** Run independent work at the same time: look up the booking and the timetable together, or run three checks on a draft at once. One variant is voting: ask the same question several times and act only when the answers agree. Parallelise reads freely; parallel writes need the idempotency from the last module.

**4. Orchestrator and workers.** When the sub-tasks cannot be known in advance - a passenger with three bookings on two days, each with a different problem - one model call breaks the request into pieces, workers handle each piece, and a final call combines the results. It is the workflow closest to an agent, with the decomposition written down as data.

**5. Evaluator and optimiser.** Draft, evaluate, revise: a model writes, a check judges, and the model revises against specific feedback a bounded number of times. *Plans and Self-Checks* builds this for the desk's replies.

**When to choose the loop instead.** Use the agent loop when the steps genuinely cannot be known in advance, the tools are safe to explore, and a wrong path is cheap to stop. Use a workflow everywhere else. A sensible desk has both: a router in front, fixed paths for the common requests, and the loop only behind the route for messages that nothing else fits.

## Example

Routing plus chaining: one model call classifies the message, code looks up every fact, and a second call writes the reply from those facts alone.

```python
# routing.py - classify once, then follow a path written in code.
import json

BOOKINGS = {"TP-4417": ("TP1042", "2026-03-11"), "TP-4501": ("TP2207", "2026-03-11")}
STATUS = {("TP1042", "2026-03-11"): "delayed 74 minutes", ("TP2207", "2026-03-11"): "cancelled"}
LATER_TRAINS = {("TP2207", "2026-03-11"): ["TP2310 at 18:40"]}


class ScriptedModel:
    def __init__(self, replies: list[str]):
        self.replies, self.prompts = list(replies), []

    def complete(self, prompt: str) -> str:
        self.prompts.append(prompt)
        return self.replies.pop(0)


def handle(message: str, model: ScriptedModel) -> str:
    route = json.loads(model.complete(f"Classify this message as JSON: {message}"))  # call 1: route
    ref = route["booking_ref"]
    if route["intent"] not in ("compensation", "rebooking") or ref not in BOOKINGS:
        return f"HUMAN: {route['intent']} request about {ref}"  # the fallback route
    journey = BOOKINGS[ref]  # every fact from here on is looked up by code, not chosen by the model
    facts = f"{ref}: {journey[0]} on {journey[1]} {STATUS.get(journey, 'ran on time')}"
    if route["intent"] == "rebooking":
        facts += f"; later trains with seats: {', '.join(LATER_TRAINS.get(journey, [])) or 'none'}"
    return "REPLY: " + model.complete(f"Write the reply using only these FACTS: {facts}")  # call 2: chained


model = ScriptedModel([
    '{"intent": "compensation", "booking_ref": "TP-4417"}',
    "Booking TP-4417: TP1042 was delayed 74 minutes on 11 March, so you can claim Delay Repay.",
    '{"intent": "rebooking", "booking_ref": "TP-4501"}',
    "Booking TP-4501: TP2207 was cancelled. TP2310 at 18:40 has seats - shall I move you?",
    '{"intent": "unknown", "booking_ref": "TP-4610"}',
])
for message in [
    "TP-4417 was late on the 11th, what can I get?",
    "My 17:40 was cancelled, booking TP-4501. Can I get on a later one?",
    "Can I bring my bike on the train? TP-4610",
]:
    print(handle(message, model))
print("model calls for three messages:", len(model.prompts))
print("second prompt for TP-4501:", model.prompts[3])
```

Output:

```text
REPLY: Booking TP-4417: TP1042 was delayed 74 minutes on 11 March, so you can claim Delay Repay.
REPLY: Booking TP-4501: TP2207 was cancelled. TP2310 at 18:40 has seats - shall I move you?
HUMAN: unknown request about TP-4610
model calls for three messages: 5
second prompt for TP-4501: Write the reply using only these FACTS: TP-4501: TP2207 on 2026-03-11 cancelled; later trains with seats: TP2310 at 18:40
```

Three things to notice. Three messages cost five model calls, and the message the desk could not handle cost one call and went to a person. The facts in the second prompt were assembled by code from lookups: the route chose the path, not the facts. And each path is plain code you can unit-test with a scripted model, which is much harder to do for "whatever the loop decides".

## Common mistakes

- **Reaching for the loop by default.** If you can write the steps down, write them down.
- **Letting the route choose the outcome.** The label picks a path; code on that path decides what is true and what is owed.
- **No fallback route.** A router without an `unknown` path forces every odd message down the nearest wrong one.
- **Unbounded evaluator-optimiser loops.** Revise a fixed number of times, then hand over.
- **Orchestrating what is really routing.** If the sub-tasks are always the same three, they are a chain, not a plan.
- **Parallel writes.** Two workers writing at once need idempotency keys, or they double the effect.

## Try it

Add voting to the router. Classify each message three times and take the majority intent; if all three disagree, route to a person. Script the replies `compensation`, `compensation` and `rebooking` for the first message.

**Expected result:** the first message still takes the compensation path, and handling it now costs four model calls instead of two - three votes and one draft. Voting buys confidence in the route at the price of the extra calls; spend it where a wrong route is costly, not on every message.

## Recap

- Much agent work is better done by five workflow patterns: chaining, routing, parallelisation, orchestrator and workers, and evaluator and optimiser.
- Routing chooses a path; code on that path chooses the facts and the outcome.
- Every router needs a fallback route to a person.
- Parallelise reads freely; make writes idempotent before running them in parallel.
- Use the agent loop where the steps cannot be known in advance, and a workflow everywhere else.
