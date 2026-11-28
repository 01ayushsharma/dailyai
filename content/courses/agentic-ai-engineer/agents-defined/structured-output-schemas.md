> **Before you start:** you need the previous lesson (what a model call carries) and a working knowledge of pydantic or dataclasses. Prompt wording itself belongs to the [Prompt Engineering](/courses/prompt-engineering) course; here we are interested in the contract between the model and your code.

## Why this matters

The Delay Desk has to turn this:

> "I was on the 07:15 to Dunnel Bay on 11 March, booking TP-4417, it was over an hour late, I'd rather have a voucher than the money."

into this (the shape, not runnable code yet):

```text
Claim(booking_ref="TP-4417", service_date="2026-03-11", preference="voucher")
```

A sentence is for a person. A record is for a program. Everything downstream - the database lookup, the policy calculation, the payment limit check - needs fields with types, not prose.

The tempting shortcut is to ask the model for JSON in the prompt and call `json.loads` on whatever comes back. That works most of the time, which is exactly the problem: it works in development, works in the demo, and fails on the eleventh request of the overnight batch, in the dark, with no one watching. This lesson is about making that boundary strict instead of hopeful.

## The idea

A **schema** is a machine-readable description of the shape your code will accept: which fields exist, what type each is, which are required, and what values are allowed. **Structured output** is the general name for getting the model to produce data in that shape.

Think of it as a form rather than a letter. A letter can say anything in any order. A form has labelled boxes, and some of them are mandatory. You are replacing free text with a form, and then checking the form before you act on it.

There are three ways to get there, in increasing order of strength.

**1. Ask in the prompt.** You describe the JSON you want in the system prompt and parse what returns. Weakest: nothing enforces it. The model may wrap the JSON in a code fence, add "Here you go:", or produce a field you never asked for. Always available, at every provider, for every model.

**2. Constrained decoding.** Most providers can take a JSON Schema and guarantee the output parses as that schema. Names differ - structured outputs, response format, JSON mode, response schema - but the idea is the same: the generation is restricted so invalid text cannot be produced. Much stronger, and the right default when it is available for your model. It is still worth validating on your side, because the API surface differs per provider and your code must work when you swap one for another.

**3. Tool calling.** Declare a tool whose parameters are your schema, and let the model "call" it. This is what module 3 builds on, and for agents it is usually the natural form because the same mechanism carries both actions and data.

Whichever you use, the rule is the same: **validate at the boundary**. The model's output is untrusted input. Parse it into a typed object, and from that line onward your code works with the object, never with the raw text.

<figure class="diagram">
<svg viewBox="0 0 760 200" role="img" aria-labelledby="sos-t sos-d">
<title id="sos-t">How a reply becomes a typed object</title><desc id="sos-d">Model text enters on the left. It passes a fence-stripping step, then JSON parsing, then schema validation. A valid result becomes a typed Claim object that the rest of the program uses. A failure at the JSON or validation stage goes to a repair path, which either asks the model once more with the error message, or escalates to a human after a second failure.</desc>
<defs><marker id="ah-sos" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">THE BOUNDARY</text>
<rect class="d-box" x="20" y="40" width="120" height="48" rx="8"/><text class="d-txt" x="80" y="62">model text</text><text class="d-sub" x="80" y="80">untrusted</text>
<rect class="d-box" x="170" y="40" width="120" height="48" rx="8"/><text class="d-txt" x="230" y="62">strip fences</text><text class="d-sub" x="230" y="80">find the JSON</text>
<rect class="d-box" x="320" y="40" width="120" height="48" rx="8"/><text class="d-txt" x="380" y="62">parse JSON</text><text class="d-sub" x="380" y="80">syntax</text>
<rect class="d-box alt" x="470" y="40" width="130" height="48" rx="8"/><text class="d-txt" x="535" y="62">validate schema</text><text class="d-sub" x="535" y="80">types, ranges</text>
<rect class="d-box good" x="630" y="40" width="110" height="48" rx="8"/><text class="d-txt" x="685" y="62">Claim object</text><text class="d-sub" x="685" y="80">trusted</text>
<path class="d-line" d="M140 64H168" marker-end="url(#ah-sos)"/><path class="d-line" d="M290 64H318" marker-end="url(#ah-sos)"/><path class="d-line" d="M440 64H468" marker-end="url(#ah-sos)"/><path class="d-line" d="M600 64H628" marker-end="url(#ah-sos)"/>
<rect class="d-box warn" x="320" y="128" width="280" height="44" rx="8"/><text class="d-txt" x="460" y="148">repair: retry once with the error</text><text class="d-sub" x="460" y="165">second failure, escalate to a human</text>
<path class="d-line dash" d="M380 88V126" marker-end="url(#ah-sos)"/><path class="d-line dash" d="M535 88V126" marker-end="url(#ah-sos)"/>
</svg>
</figure>

### Designing the schema

The schema is a prompt. The model reads your field names, types and descriptions, so they teach as much as your instructions do.

- **Name fields the way the domain does.** `booking_ref` beats `id`. `delay_minutes` beats `delay`, because the unit is in the name and nobody has to guess seconds.
- **Use enumerations for closed sets.** `preference: "voucher" | "refund" | "rebooking"` removes a whole class of near-miss values such as `"travel voucher"`.
- **Keep it flat and small.** Deeply nested optional objects produce more failures and cost more tokens. Three to eight fields is a good target per step.
- **Make a field required only if you would rather fail than guess.** Everything else gets a default or `None`.
- **Add a field for "I do not know".** If the passenger did not mention a booking reference, you want `booking_ref: None`, not an invented one. Give the model a legitimate way to say so and it will use it; leave no such way and it will fill the box.

That last point is the one people skip, and it is the cheapest hallucination control in this course.

### When the model does not comply

Have a plan, written down, for a reply that will not validate:

1. **Repair once.** Send the validation error back and ask for a corrected object. One retry, not a loop.
2. **Fail loudly.** A second failure is an escalation, not an exception swallowed into a default value.
3. **Never patch with regular expressions.** Pulling a number out of broken JSON with a pattern is how you end up paying £485.00 instead of £48.50.

## Example

A schema, a validator, and four replies: one clean, one wrapped in prose and a code fence, one nearly right, one that cannot be saved. Runs offline against a scripted stand-in model.

```python
# structured.py - turning model text into a typed object, safely.
import json
import re
from typing import Literal

from pydantic import BaseModel, Field, ValidationError


class Claim(BaseModel):
    """What the desk needs extracted from one passenger message."""

    booking_ref: str | None = Field(
        default=None, description="e.g. TP-4417, or null if the passenger did not say"
    )
    service_date: str | None = Field(default=None, description="ISO date, YYYY-MM-DD")
    preference: Literal["voucher", "refund", "rebooking", "unstated"] = "unstated"
    claimed_delay_minutes: int | None = Field(
        default=None, ge=0, le=1440, description="only if the passenger states it"
    )


# Written as `{3} rather than three literal backticks so the pattern can live
# safely inside documentation and markdown files.
FENCE = re.compile(r"`{3}(?:json)?\s*(.*?)`{3}", re.DOTALL)


class ParseFailed(Exception):
    """The reply could not be turned into a Claim."""


def to_claim(reply: str) -> Claim:
    """Strip any fence, parse, validate. Raise ParseFailed with a usable message."""
    text = reply.strip()
    fenced = FENCE.search(text)
    if fenced:
        text = fenced.group(1).strip()
    try:
        payload = json.loads(text)
    except json.JSONDecodeError as error:
        raise ParseFailed(f"not JSON: {error.msg} at position {error.pos}") from error
    try:
        return Claim.model_validate(payload)
    except ValidationError as error:
        first = error.errors()[0]
        field = ".".join(str(p) for p in first["loc"]) or "(root)"
        raise ParseFailed(f"field {field}: {first['msg']}") from error


fence = "`" * 3  # one markdown code fence, built rather than typed

replies = [
    '{"booking_ref":"TP-4417","service_date":"2026-03-11","preference":"voucher"}',
    f'Sure! Here is the data:\n{fence}json\n'
    '{"booking_ref": "TP-4501", "preference": "refund"}\n' + fence,
    '{"booking_ref":"TP-4417","preference":"travel voucher"}',
    "I am sorry to hear about your journey. You may be owed around 50% of your fare.",
]

for number, reply in enumerate(replies, start=1):
    try:
        claim = to_claim(reply)
    except ParseFailed as error:
        print(f"{number}. REJECTED - {error}")
    else:
        print(f"{number}. OK - {claim.booking_ref} / {claim.preference}")
```

Output:

```text
1. OK - TP-4417 / voucher
2. OK - TP-4501 / refund
3. REJECTED - field preference: Input should be 'voucher', 'refund', 'rebooking' or 'unstated'
4. REJECTED - not JSON: Expecting value at position 0
```

Reply 2 is the common real-world case: correct data wrapped in politeness and a code fence. Stripping the fence is worth the four lines. Reply 3 is the one worth dwelling on - `"travel voucher"` is *nearly* right, and without the enumeration it would have sailed through and broken a comparison three functions later. Reply 4 is the honest failure, and the message it produces is exactly what you send back on the single repair attempt.

Notice also what the rejections give you: a short, specific sentence naming the field and the problem. That sentence is useful to the model, useful in a log and useful to a human reading an escalation.

## Common mistakes

- **Parsing with a regular expression.** It appears to work and then quietly mangles a number. Parse JSON, or fail.
- **Catching `ValidationError` and substituting a default.** You have just invented data. Fail, repair once, then escalate.
- **Letting the model return free-text amounts.** Money comes from your policy function, never from the model's arithmetic. Let the model extract intent and references; let your code compute values.
- **Huge nested schemas.** Every extra required field is another chance to fail. Split a big extraction into two small ones instead.
- **No "unknown" option.** Without `null` or `"unstated"`, a model that was not told the booking reference will produce a plausible one.
- **Assuming constrained decoding makes validation unnecessary.** It constrains syntax, not sense; and the day you swap providers it is gone. Validate anyway.

## Try it

Add a `requested_action` field to `Claim`, restricted to `"compensation"`, `"rebooking"` or `"complaint"`, required with no default. Then run the four replies again.

Predict first: which of the four still pass?

**Expected result:** none of them pass. Replies 1 and 2 now fail with `field requested_action: Field required`, because a required field with no default must appear in the payload; replies 3 and 4 still fail on their earlier problems, which pydantic reports first. That is the trade-off made concrete - requiring a field buys you certainty that it is present and costs you every reply that omits it. Decide which you want per field; for this one, a default of `"compensation"` with the enumeration kept is the better design, and it makes replies 1 and 2 pass again.

## Recap

- A schema is a form: named fields, types, closed sets of values, and a clear statement of what is required.
- Validate every model reply at the boundary and work with the typed object afterwards; raw model text should not travel into your business logic.
- Use constrained decoding or tool calling where the provider offers it, but keep your own validation so the code survives a provider swap.
- Field names, descriptions and enumerations are part of the prompt; give the model a legitimate way to say "not stated" or it will invent one.
- On a validation failure, repair once with the error message, then escalate. Never substitute a default and never rescue broken JSON with a pattern.
