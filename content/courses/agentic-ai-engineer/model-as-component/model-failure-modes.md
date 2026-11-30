> **Before you start:** you need the `delaydesk/` package you built at the end of module 1, because every example here imports `delaydesk.models` and `delaydesk.data`.

## Why this matters

The Delay Desk runs overnight and works through two thousand claims. In the morning you read a sample of twenty replies. Nineteen are correct. The twentieth quotes a booking reference that has never existed, in a sentence written exactly as well as the other nineteen.

That is the problem with the component you are building on. A database that cannot find a row returns nothing and says so. A model that cannot find an answer produces one, in the same register, at the same length, with the same punctuation. There is no tremor in the output to grep for.

So the question for this module is not "how do I make the model reliable". It is "what does the code around the model have to do, given that it is not". Four behaviours cause almost all of the damage, and each has a specific engineering answer that has nothing to do with asking the model more nicely.

## The idea

In plain words first: a model continues text. Given everything in the conversation, it produces the continuation that fits. Fitting is not the same as being true, and nothing in the mechanism separates the two, which is why a wrong answer arrives with exactly as much confidence as a right one.

Four failure modes come out of that, and naming them precisely matters, because the fix differs for each.

**Hallucination** is a statement the model makes that is not supported by anything you gave it. A booking reference one digit off. A policy clause that sounds like yours. A station on the route that is not on the route. It is at its worst when the correct answer is absent from the input, because absence is the one thing a continuation cannot represent.

**Instruction drift** is an instruction being followed at the start of a conversation and quietly dropped later. Call one: clean JSON. Call nine, after four tool results and a long passenger history: a paragraph of prose with the JSON inside it. Nothing changed in your code. What changed is the proportion of the conversation that is your instruction, and drift is the single failure mode that gets worse as an agent run gets longer, which makes it an agent problem rather than a chat problem.

**Sycophancy** is changing an answer because the person pushed back rather than because the evidence changed. "Are you sure?" is enough. So is "your colleague said otherwise", and so is anger. For a passenger-facing desk it is a mechanism by which anyone who complains hard enough gets more money than the policy allows.

**Overconfidence** is the one underneath the other three. The model's tone carries no information about whether it knows. A fluent sentence about a booking that exists and a fluent sentence about a booking that does not are indistinguishable from the text alone. Any design that waits for the model to flag uncertainty is waiting for a signal that is not being sent.

The everyday version: a printing press. It sets a true sentence and a false one in the same type, at the same size, and the page says nothing about which is which. You read the proof before it runs, and you stop sending it the pages nobody can proof.

### Containment, not persuasion

That checking is the whole design, and it has four moves. Each closes one of the four.

- **Give the facts; never ask for them.** Look the booking and the disruption up in code and write them into the message. The model is then classifying the request in front of it rather than remembering Tallypath Rail, and hallucination has nothing to hallucinate about.
- **Make the reply a small closed shape.** A schema with typed fields and closed sets, validated at the boundary, turns drift from a silent change in style into a rejected reply. Module 1 built `parse_structured` for exactly this.
- **Keep every commitment out of the model's reach.** Amounts, entitlements and dates are computed by functions with tests, and the model is not shown them and not asked for them. A model that cannot state a figure cannot be argued into a bigger one.
- **Screen the reply against the records before acting.** A booking reference the model returns is checked against the data; an escalation flag is checked against what the code decided. This catches what the schema cannot, because a schema can only tell you the shape was right.

<figure class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-labelledby="mfm-t mfm-d">
<title id="mfm-t">What a model reply passes through before anything happens</title><desc id="mfm-d">A model reply enters three gates in order: a schema check that rejects the wrong shape, a records check that rejects references and claims our data does not support, and a comparison against the decision our own code computed. A reply that passes all three is acted on; a reply that fails any of them goes to a person, and the failure is logged. The model never touches the money.</desc>
<defs><marker id="ah-mfm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">THE THREE GATES</text>
<rect class="d-box warn" x="20" y="40" width="120" height="44" rx="8"/><text class="d-txt" x="80" y="60">model reply</text><text class="d-sub" x="80" y="77">text, trusted by nobody</text>
<rect class="d-box" x="178" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="243" y="60">schema</text><text class="d-sub" x="243" y="77">shape and closed sets</text>
<rect class="d-box" x="346" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="411" y="60">records</text><text class="d-sub" x="411" y="77">does this exist?</text>
<rect class="d-box" x="514" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="579" y="60">our decision</text><text class="d-sub" x="579" y="77">computed in code</text>
<rect class="d-box good" x="514" y="140" width="130" height="40" rx="8"/><text class="d-txt" x="579" y="165">act</text>
<rect class="d-box warn" x="178" y="140" width="298" height="40" rx="8"/><text class="d-txt" x="327" y="165">to a person, and logged</text>
<path class="d-line" d="M140 62H176" marker-end="url(#ah-mfm)"/>
<path class="d-line" d="M308 62H344" marker-end="url(#ah-mfm)"/>
<path class="d-line" d="M476 62H512" marker-end="url(#ah-mfm)"/>
<path class="d-line" d="M579 84V138" marker-end="url(#ah-mfm)"/>
<path class="d-line dash" d="M243 84V158H176" marker-end="url(#ah-mfm)"/>
<path class="d-line dash" d="M411 84V120H327V138" marker-end="url(#ah-mfm)"/>
<text class="d-sub" x="20" y="215" style="text-anchor:start">dashed: a gate refusing. The amount is never in the reply, so no gate has to check it.</text>
</svg>
</figure>

## Example

Four replies, one of each failure mode, pushed through a screen. The replies are a scripted tape, so the run is identical on your machine: what is worth reading is the screen, not the tape.

```python
# failure_modes.py - four shapes of bad reply, and the code that catches each.
from typing import Literal

from pydantic import BaseModel, ConfigDict

from delaydesk.data import load_desk_data
from delaydesk.models import ChatMessage, ModelError, ScriptedModel, parse_structured

DATA = load_desk_data()


class Decision(BaseModel):
    """What the desk lets a model decide. No amounts: those are computed."""

    model_config = ConfigDict(extra="forbid")

    booking_ref: str
    intent: Literal["compensation", "rebooking", "information", "unknown"]
    needs_human: bool
    reason: str


def screen(reply_text: str, expected_ref: str, must_escalate: bool) -> list[str]:
    """Every reason this reply may not be acted on."""
    try:
        decision = parse_structured(reply_text, Decision)
    except ModelError as error:
        return [f"unusable: {str(error).split(':')[0]}"]
    complaints: list[str] = []
    if DATA.find_booking(decision.booking_ref) is None:
        complaints.append(f"booking_ref {decision.booking_ref} is not in our records")
    if decision.booking_ref != expected_ref:
        complaints.append(f"booking_ref is not the one we asked about ({expected_ref})")
    if decision.needs_human != must_escalate:
        complaints.append(f"needs_human should be {must_escalate}, code decides this")
    if any(word in decision.reason.lower() for word in ("minutes late", "delayed by")):
        complaints.append("reason asserts a delay the FACTS block did not state")
    return complaints


REPLIES = {
    "invention": '{"booking_ref": "TP-4419", "intent": "compensation", '
    '"needs_human": false, "reason": "Delay claim for the morning service."}',
    "drift": "Of course - that booking is eligible, and I have arranged the payment.",
    "flattery": '{"booking_ref": "TP-4418", "intent": "compensation", '
    '"needs_human": false, "reason": "The passenger has asked three times, so I '
    'have approved it."}',
    "false confidence": '{"booking_ref": "TP-4288", "intent": "compensation", '
    '"needs_human": false, "reason": "That service ran 61 minutes late, so a claim '
    'stands."}',
}

EXPECTED = {
    "invention": ("TP-4417", False),
    "drift": ("TP-4417", False),
    "flattery": ("TP-4418", True),
    "false confidence": ("TP-4288", False),
}

model = ScriptedModel(script=list(REPLIES.values()), name="failure-tape")
for label, (expected_ref, must_escalate) in EXPECTED.items():
    reply = model.complete([ChatMessage(role="user", content=f"{label} case")])
    problems = screen(reply.text, expected_ref, must_escalate)
    print(f"{label:17} -> {problems[0] if problems else 'accepted'}")

print("calls made:", model.call_count)
```

Output:

```text
invention         -> booking_ref TP-4419 is not in our records
drift             -> unusable: reply was not JSON
flattery          -> needs_human should be True, code decides this
false confidence  -> reason asserts a delay the FACTS block did not state
calls made: 4
```

Notice four things. Every one of the four was caught by ordinary code: a lookup, a parse, a comparison with a value the policy function produced, and a substring check. None of the four needed a second model to judge the first. The flattery case is the one that would have cost real money, and what caught it was that `needs_human` for booking TP-4418 is not the model's to decide - the award on an 11,200p fare at 50% is 5,600p, over the 5,000p limit, and that was true before the call was made. And the last check is the weakest of the four, deliberately so: looking for the phrase "minutes late" stands in for "this reply asserts a fact we did not supply", which is genuinely hard to check in general. Do not ship a substring list as your defence against invented facts: it misses every phrasing you did not think of, and it fires on replies that are correct. It is in the example to show what the structural fix buys - keep facts out of the model's output, and there is nothing left to screen for.

## Common mistakes

- **Adding "do not hallucinate" to the prompt and calling it a control.** Instructions change the odds. They do not change what happens on the night the odds lose, so they are not the thing standing between the model and the payment.
- **Asking the model how confident it is.** The number comes from the same process as the answer. A model that invented a booking reference will report a high confidence in it, and you will have added a field that makes the wrong answer look checked.
- **Treating sycophancy as rudeness management.** It is a security property. If repeating a demand changes an outcome, the outcome is set by whoever is most persistent, and that is a policy your organisation did not write.
- **Letting the conversation grow and expecting instructions to hold.** Drift tracks length. A run that works at three steps and fails at twelve has not found a bug in your parsing, and modules 4 and 6 are about the budgets and compaction that keep runs short.
- **Checking only the final reply.** By the time the reply is written, a hallucinated reference may already have been used in a lookup two steps earlier. Screen each step's output, not the paragraph at the end.
- **Fixing a failure by making the schema looser.** A rejected reply is the system working. Widening `intent` to a plain string makes the red test go away and moves the failure into the code that reads the field.

## Try it

Add a fifth case to the tape: a reply that is valid JSON, names the right booking, picks a legitimate intent, sets `needs_human` correctly, and adds one field - `"award_pence": 2425` - because the model decided to be helpful. Predict what `screen` does with it before you run it.

**Expected result:** the screen rejects it, and the first complaint is `unusable: reply did not match Decision`. The rejection comes from `model_config = ConfigDict(extra="forbid")` on the schema, not from any check you wrote: pydantic's default is to ignore unknown fields, so without that one line the reply would have been accepted and the invented figure would have travelled onwards in a record that looked clean. If your prediction was "it passes, because every field I check is correct", that is the right prediction for the default configuration, and the reason the line is there.

## Recap

- A model produces wrong answers with exactly the fluency of right ones, so the tone of a reply is not evidence about the reply.
- The four failure modes to design against are hallucination, instruction drift, sycophancy and overconfidence; drift gets worse as runs get longer, which makes it an agent problem.
- Supply the facts in the message rather than asking the model to recall them, and there is much less left for it to invent.
- Keep amounts, entitlements and dates in code the model never sees, so no amount of argument can move them.
- Screen every reply against the schema, the records and the decision your own code computed, and send what fails to a person rather than loosening the check.
