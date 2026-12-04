> **Before you start:** the two previous lessons. The example uses only the standard library.

## Why this matters

The arguments in a tool call were written by a model. They are exactly as trustworthy as a query string typed into a browser: usually fine, sometimes wrong, occasionally hostile, and never verified. A Delay Desk that passes them straight into a function will one day look up `TP-1042` instead of `TP1042`, search for the 30th of February, or forward a field nobody defined to code that happens to accept it.

Providers now offer strict modes that constrain a model's output to your schema, and they are worth switching on where you have them. They are not the control. Not every model or provider supports them, a schema cannot say "this booking belongs to the passenger in this conversation", and the protection disappears the day you change providers. Validation in your own code is the part you own.

## The idea

**Validate in three layers, cheapest first.**

1. **Shape.** Did a JSON object arrive at all? OpenAI's arguments are a string, and a string can be malformed: a trailing comma, a reply cut off mid-object.
2. **Schema.** Required fields are present, there are no unknown fields, the types are right, values sit inside their `enum` and strings match their `pattern`.
3. **Meaning.** The checks a schema cannot express. Is `2026-02-30` a real date? Does the booking exist? Does it belong to this passenger? The first two layers are generic; this one is yours.

**Report every problem at once.** A model that is told "missing service_date" fixes that, calls again, and is then told about the unknown field. That is two round trips, each resending the whole conversation, for something one reply could have covered. List all the problems, each naming the field and the rule it broke.

**Word errors for the reader who will act on them.** `'train_id' has the wrong format: 'TP-1042'` is something a model can repair. A Python traceback is not, and it also tells whoever reads the transcript more about your code than they need to know.

**Do not coerce silently.** It is tempting to turn `"74"` into `74` and move on. Each silent repair hides drift in what the model sends, until the day the repair guesses wrong. Reject with a clear message; if you do decide to coerce, make it an explicit rule that is written down and logged.

**Never pass unchecked arguments with `**`.** `handler(**arguments)` before validation means an unexpected field becomes a `TypeError` at best - and at worst matches a parameter you never meant to expose, such as `skip_checks=True`.

**Python has one trap worth knowing.** `bool` is a subclass of `int`, so `isinstance(True, int)` is `True`. A validator that checks integers with `isinstance` alone accepts `true` for a whole-number field.

## Example

A validator for `find_disruption`, and six argument strings a model might really send.

```python
# validate_args.py - check a model's arguments before anything runs.
import json
import re
from datetime import date

SCHEMA = {
    "type": "object",
    "properties": {
        "train_id": {"type": "string", "pattern": r"^TP[0-9]{4}$"},
        "service_date": {"type": "string", "pattern": r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"},
        "max_results": {"type": "integer"},
    },
    "required": ["train_id", "service_date"],
    "additionalProperties": False,
}
TYPES = {"string": str, "integer": int, "boolean": bool}


def validate(raw: str) -> list[str]:
    try:
        args = json.loads(raw)
    except json.JSONDecodeError:
        return ["arguments are not valid JSON"]
    if not isinstance(args, dict):
        return ["arguments must be a JSON object"]
    rules = SCHEMA["properties"]
    problems = [f"missing '{name}'" for name in SCHEMA["required"] if name not in args]
    problems += [f"unknown field '{name}'" for name in args if name not in rules]
    for name, value in args.items():
        rule = rules.get(name)
        if rule is None:
            continue
        wanted = TYPES[rule["type"]]
        # bool is a subclass of int in Python, so True would pass a plain isinstance check.
        if not isinstance(value, wanted) or (wanted is int and isinstance(value, bool)):
            problems.append(f"'{name}' should be {rule['type']}, not {type(value).__name__}")
        elif "pattern" in rule and not re.fullmatch(rule["pattern"], value):
            problems.append(f"'{name}' has the wrong format: {value!r}")
    if not problems:  # the meaning layer: what a schema cannot express
        try:
            date.fromisoformat(args["service_date"])
        except ValueError:
            problems.append(f"'service_date' is not a real date: {args['service_date']}")
    return problems


attempts = [
    '{"train_id": "TP1042", "service_date": "2026-03-11"}',
    '{"train_id": "TP-1042", "date": "2026-03-11"}',
    '{"train_id": "TP1042", "service_date": "2026-02-30"}',
    '{"train_id": "TP1042", "service_date": "2026-03-11", "max_results": true}',
    '{"train_id": "TP1042", "service_date": "2026-03-11",}',
    '["TP1042", "2026-03-11"]',
]
for raw in attempts:
    problems = validate(raw)
    print(json.dumps({"error": "invalid_arguments", "problems": problems}) if problems else "ok")
```

Output:

```text
ok
{"error": "invalid_arguments", "problems": ["missing 'service_date'", "unknown field 'date'", "'train_id' has the wrong format: 'TP-1042'"]}
{"error": "invalid_arguments", "problems": ["'service_date' is not a real date: 2026-02-30"]}
{"error": "invalid_arguments", "problems": ["'max_results' should be integer, not bool"]}
{"error": "invalid_arguments", "problems": ["arguments are not valid JSON"]}
{"error": "invalid_arguments", "problems": ["arguments must be a JSON object"]}
```

Three things to notice. The second attempt has three separate problems and gets all three in one reply. The 30th of February passed every schema rule and was caught only by the meaning layer, which is why that layer exists. And `true` for a whole number would have slipped through a plain `isinstance` check: the explicit `bool` test is one line that saves a confusing bug later.

## Common mistakes

- **Trusting a strict mode as the only check.** Keep it switched on, and keep your validator.
- **Calling the handler first and catching the `TypeError`.** By then, a field you did not expect may already have done something.
- **Returning only the first problem.** Every missing detail costs another round trip.
- **Validating the format but not the meaning.** A well-formed booking reference can still belong to somebody else; *Guardrails, Permissions and Human Approval* builds that check properly.
- **Silent coercion.** `"74"` today, `"seventy-four"` next month.
- **Raising instead of returning.** Invalid arguments are the model's mistake to fix, so they go back as an error value, not up the stack as an exception that ends the run.

## Try it

Give `max_results` a range: add `"minimum": 1, "maximum": 10` to its rule and teach `validate` to enforce both for integers.

**Expected result:** `{"train_id": "TP1042", "service_date": "2026-03-11", "max_results": 0}` gives `["'max_results' must be between 1 and 10, got 0"]`, `"max_results": 5` gives no problems, and `"max_results": true` still reports `should be integer, not bool` rather than a range error. Type checks come first, because comparing the wrong type with a number tells the model nothing useful.

## Recap

- Tool arguments are untrusted input, however good the model.
- Validate the shape, then the schema, then the meaning; strict modes help but are not the control.
- Return every problem at once, worded so the model can repair the call.
- Do not coerce silently, and never pass unchecked arguments with `**`.
- In Python, `True` is an `int`: check for `bool` explicitly.
