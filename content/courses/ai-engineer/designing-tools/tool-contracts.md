> **Before you start:** the previous lesson. The specs here are plain dictionaries in the JSON Schema shape that every major provider accepts.

## Why this matters

The model never reads your code. Everything it knows about a tool is the spec you send: a name, a description and a schema for the arguments. When the desk picks the wrong tool, invents an argument or calls `record_claim` before it has looked anything up, the cause is usually a spec that left the question open.

Specs also cost money on every step. They travel with every request, so a sprawling description is paid for on every call of every run. The aim is a spec that is short, specific and hard to misread - written for a capable new colleague who cannot ask you a question.

## The idea

**One tool, one job, named as a verb and a noun.** `find_booking`, `find_disruption`, `record_claim`. Not `lookup`, which hides two jobs, and not both `get_booking` and `fetch_booking_details`, which makes the model choose between synonyms. When two tools overlap, the model sometimes picks the wrong one, and you will not see it in a demo.

**A description that answers four questions.** What does it do? When should it be used - and when not? What comes back? What does it never do? For example: "Look up one booking by its reference. Use it first whenever the passenger gives a reference. Returns the passenger, train, date, route, seat and status. It never returns money." Four sentences, each of which closes off one way to misuse the tool.

**A schema that says exactly what is allowed.**

- Every argument has a `type` and a `description`.
- Closed sets are an `enum`: `"payout": {"enum": ["bank_transfer", "voucher"]}`, not a free string the model fills with "BACS".
- Formats get a `pattern` and an example in the description: `^TP-[0-9]{4}$`, "for example TP-4417".
- `required` lists what must be present, and `"additionalProperties": false` says nothing else may be.
- No catch-all `query` string when you mean three separate fields.

**Results shaped for the next decision.** Return the handful of fields the model needs, not the whole database row. A smaller result is cheaper on every later step, and a field that is never returned cannot leak. For the Delay Desk this is not only about cost: the house rule from *The Model as a Component* is that the model never states, estimates or implies money, so no tool result contains a fare or an amount.

**Reads and writes are different tools.** A read can be repeated freely; a write changes the world. A write tool's description says when it may be called, and it never takes a figure from the model: `record_claim` takes the booking and how the passenger wants to be paid, and computes the amount itself.

**Fewer tools beat more tools.** Every spec is sent on every call and is one more option to choose between. Four sharp tools serve the Delay Desk better than twelve vague ones.

## Example

A small linter for tool specs, run against a spec that breaks most of the rules and against one that follows them.

```python
# spec_lint.py - catch the tool-spec mistakes that make a model misuse a tool.
import re

MONEY_WORDS = ("amount", "pence", "price", "percent", "refund")


def lint(spec: dict) -> list[str]:
    problems = []
    if not re.fullmatch(r"[a-z]+(_[a-z]+)+", spec["name"]):
        problems.append(f"name {spec['name']!r}: use verb_noun in snake_case, like find_booking")
    if len(spec["description"]) < 80:
        problems.append(f"description is {len(spec['description'])} characters: say what it does, when to use it, what it returns")
    params = spec["parameters"]
    if params.get("additionalProperties") is not False:
        problems.append("parameters: set additionalProperties to false")
    properties = params.get("properties", {})
    for name in params.get("required", []):
        if name not in properties:
            problems.append(f"required field {name!r} is not defined")
    for name, rule in properties.items():
        if "type" not in rule or "description" not in rule:
            problems.append(f"{name!r}: give it a type and a description")
        if any(word in name for word in MONEY_WORDS):
            problems.append(f"{name!r}: looks like money, and the model never sends a figure")
        if name.endswith("_date") and "pattern" not in rule:
            problems.append(f"{name!r}: dates need a pattern such as ^[0-9]{{4}}-[0-9]{{2}}-[0-9]{{2}}$")
    return problems


bad = {
    "name": "lookup",
    "description": "Gets data.",
    "parameters": {
        "type": "object",
        "properties": {
            "query": {"type": "string"},
            "travel_date": {"type": "string", "description": "When they travelled."},
            "amount": {"type": "integer", "description": "Compensation to pay."},
        },
        "required": ["query", "ref"],
    },
}

good = {
    "name": "find_disruption",
    "description": (
        "Check whether a train was delayed or cancelled on a date. Use it after find_booking, "
        "with that booking's train_id and service_date. Returns disrupted: false when nothing "
        "was published, which is an answer, not an error. It never returns money."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "train_id": {
                "type": "string",
                "pattern": "^TP[0-9]{4}$",
                "description": "Train number without a dash, for example TP1042.",
            },
            "service_date": {
                "type": "string",
                "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
                "description": "Date of travel as YYYY-MM-DD, for example 2026-03-11.",
            },
        },
        "required": ["train_id", "service_date"],
        "additionalProperties": False,
    },
}

for problem in lint(bad):
    print("bad: ", problem)
print("good:", lint(good) or "no problems")
```

Output:

```text
bad:  name 'lookup': use verb_noun in snake_case, like find_booking
bad:  description is 10 characters: say what it does, when to use it, what it returns
bad:  parameters: set additionalProperties to false
bad:  required field 'ref' is not defined
bad:  'query': give it a type and a description
bad:  'travel_date': dates need a pattern such as ^[0-9]{4}-[0-9]{2}-[0-9]{2}$
bad:  'amount': looks like money, and the model never sends a figure
good: no problems
```

Three things to notice. Every problem names the field and the fix, which is what makes a linter worth running on every change. The `amount` rule is a policy decision written as code: the desk's figures come from the policy file, so an argument that carries money is a design error, not a matter of style. And the good spec passes without being long - most of its length is the description, which is where the model learns when to use the tool.

## Common mistakes

- **Describing the implementation instead of the use.** "Queries the bookings table" tells the model nothing about when to call it.
- **Free-text arguments for structured things.** A `date` string with no pattern invites "11th March", "yesterday" and "2026-3-11".
- **Leaving `additionalProperties` open.** The model will eventually send a field you did not define, and code that passes arguments straight through will forward it.
- **Returning everything.** A whole booking row includes the fare, and the fare is exactly what the model must never see.
- **Near-duplicate tools.** Two tools that both "get booking information" split the model's choice for no gain.
- **Letting the model supply a commitment.** An `amount`, a `refund_percent` or a `discount` argument puts the decision in the model's hands.

## Try it

Write the spec for `record_claim`: two arguments, `booking_ref` and `payout`, where `payout` is either `bank_transfer` or `voucher`. Run `lint` on it until it returns no problems. Then add an `amount_pence` integer property, with a type and a description, and run it again.

**Expected result:** an empty list for your first version, then exactly one problem: `'amount_pence': looks like money, and the model never sends a figure`. If you see more than one, your new property is missing its type or its description; if you see none, your linter is not checking property names at all.

## Recap

- The spec is everything the model knows about a tool: its name, its description and its argument schema.
- Give each tool one job and a verb_noun name, and avoid near-duplicates.
- Descriptions say what the tool does, when to use it, what it returns and what it never does.
- Schemas type every field, use `enum` for closed sets and `pattern` for formats, and set `additionalProperties` to false.
- Results carry only what the next decision needs - and on the Delay Desk, never money.
- Write tools compute commitments themselves; the model never sends an amount.
