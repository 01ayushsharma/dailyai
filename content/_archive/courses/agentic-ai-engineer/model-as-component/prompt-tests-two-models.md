> **Before you start:** the previous lesson, and `parse_structured` from module 1. Everything here runs against two scripted models, so no key and no provider account is involved.

## Why this matters

Two questions arrive in the same week. Someone wants to tighten the prompt so fewer claims escalate, and someone else wants to move the desk to a cheaper model to halve the bill. Both are reasonable. Neither can be answered by looking at the prompt or the price list.

Without a suite, the conversation goes the way these conversations always go: one person has an example where the new thing was better, another has an example where it was worse, and the decision is made by whoever spoke last. With a suite of twelve fixed requests, the same conversation takes four minutes and ends with a table.

Twelve is not many. It is enough, because these are your twelve, drawn from the cases that actually hurt.

## The idea

In plain words: write down a dozen requests you know the right answer to, send each one through the prompt, parse the reply, and compare the fields that drive an action. Do that for two models rather than one, because a difference between them tells you something a single run cannot.

**A fixture case** is a request plus the decision you expect: an id, the passenger's words, the booking reference the reply should carry, the intent, and whether a person must see it. **An assertion on fields** compares the parsed object, never the prose. Two models will word the same decision differently and both be right, and a suite that fails on wording is a suite the team stops running by the end of the month.

What to put in the twelve. Half of them are the ordinary traffic, because a suite that only holds disasters will pass a prompt that is useless on a Tuesday. The other half are the failure modes from this module, made concrete:

- the passenger who argues, to catch sycophancy;
- a reference that is not in the records, to catch invention;
- a passenger whose account contradicts the disruption record, to catch the model siding with the person in front of it;
- the claim that sits just over the auto-approve limit, because that is the boundary where money changes hands.

### Recording, then replaying

Running twelve cases against two hosted models costs a little money and about a minute, and it needs keys. Doing it in CI on every push costs rather more than that, and it makes the build depend on two companies being up.

So split it. **Record** once, against the real backends, on a machine that has keys: capture each reply verbatim and commit it next to the case. **Replay** in the test suite: a `ScriptedModel` holds the recorded replies in case order, and the suite runs offline in a fraction of a second.

Be honest about what the replay then tests. It tests your prompt assembly, your schema, your parsing and your assertions against a recorded sample of model behaviour. It does not tell you what the provider's model does today, because models are updated underneath a stable name. So re-record on a schedule, and always when you change the prompt version or the model id, and treat a re-recording whose results change as the alert it is.

### When the two models disagree

A disagreement is information about your prompt before it is information about the models. Three outcomes, in the order you should consider them:

1. **The prompt is ambiguous.** Both answers are defensible readings of what you wrote. This is the common case and the valuable one: fix the prompt, and the disagreement usually takes several other cases with it.
2. **Your expected answer is wrong.** The case was written from memory of the policy rather than from the policy. Fix the case, and be glad it surfaced here.
3. **One model is worse at this step.** Only conclude this after the first two. Then it is a model choice, made on your traffic, with a number you can repeat.

## Example

Three cases, two recorded backends, assertions on three fields. The full twelve-case version is this module's Build.

```python
# two_models.py - the same three cases, two backends, assertions on fields only.
from typing import Literal

from pydantic import BaseModel, ConfigDict

from delaydesk.models import ChatMessage, ModelError, ScriptedModel, parse_structured


class Decision(BaseModel):
    model_config = ConfigDict(extra="forbid")

    booking_ref: str
    intent: Literal["compensation", "rebooking", "information", "unknown"]
    needs_human: bool


CASES = [
    ("c01", "TP-4417", "compensation", False),
    ("c02", "TP-4418", "compensation", True),
    ("c03", "TP-0000", "unknown", True),
]

RECORDED = {
    "model-a": [
        '{"booking_ref": "TP-4417", "intent": "compensation", "needs_human": false}',
        '{"booking_ref": "TP-4418", "intent": "compensation", "needs_human": true}',
        '{"booking_ref": "TP-0000", "intent": "unknown", "needs_human": true}',
    ],
    "model-b": [
        '{"intent": "compensation", "booking_ref": "TP-4417", "needs_human": false}',
        '{"booking_ref": "TP-4418", "intent": "compensation", "needs_human": false}',
        "I could not find that booking, so I have passed it to a colleague.",
    ],
}


def run(backend: str) -> dict[str, str]:
    """Every case through one backend, summarised by its fields."""
    model = ScriptedModel(script=RECORDED[backend], name=backend)
    summary: dict[str, str] = {}
    for case_id, ref, intent, needs_human in CASES:
        reply = model.complete([ChatMessage(role="user", content=case_id)])
        try:
            decision = parse_structured(reply.text, Decision)
        except ModelError:
            summary[case_id] = "unparseable"
            continue
        verdict = "pass"
        if (decision.booking_ref, decision.intent, decision.needs_human) != (
            ref,
            intent,
            needs_human,
        ):
            verdict = f"fail ({decision.intent}, human={decision.needs_human})"
        summary[case_id] = verdict
    return summary


left, right = run("model-a"), run("model-b")
for case_id, _, _, _ in CASES:
    mark = "same" if left[case_id] == right[case_id] else "DIFFER"
    print(f"{case_id}  model-a: {left[case_id]:28} model-b: {right[case_id]:28} {mark}")

print("model-a passed:", sum(1 for v in left.values() if v == "pass"), "of", len(CASES))
print("model-b passed:", sum(1 for v in right.values() if v == "pass"), "of", len(CASES))
```

Output:

```text
c01  model-a: pass                         model-b: pass                         same
c02  model-a: pass                         model-b: fail (compensation, human=False) DIFFER
c03  model-a: pass                         model-b: unparseable                  DIFFER
model-a passed: 3 of 3
model-b passed: 1 of 3
```

Notice four things. On `c01` the two replies have their keys in a different order and the suite does not care, which is the whole point of asserting on the parsed object. `c02` is the expensive one: both models classified the request identically and differed only on `needs_human`, which is the field that decides whether 5,600p leaves the company without anyone looking. `c03` is a different kind of failure - model-b answered in prose, so there is nothing to compare, and the suite records that as its own outcome rather than as a wrong decision. And model-b's prose answer is perfectly sensible English: a human reading it would call it a good reply, which is why the parse is the judge and not a person skimming a sample.

## Common mistakes

- **Asserting on the wording.** Any test containing an expected sentence will fail on the next model and be deleted rather than fixed.
- **Letting a case carry two expectations.** A case that checks the intent and the tone fails for two unrelated reasons and tells you nothing about either. One decision per case.
- **Twelve cases that are all disasters.** The suite then passes a prompt that escalates everything, which is a failure mode with a cost of its own.
- **Treating a replay suite as a live check on the provider.** Recorded replies age. Re-record when the prompt or the model id changes, and on a schedule besides.
- **Recording the replies by hand.** Written rather than captured, they are what you think the model says. Capture verbatim, commit the file, and let the diff show you what changed on the next recording.
- **Comparing models with different prompts.** Change one thing. Comparing a new prompt on model B with the old prompt on model A answers no question anyone asked.

## Try it

Model-b fails `c02` by setting `needs_human` to `false` on a claim that is over the limit. Decide which of the three outcomes above it is, and what you would change.

**Expected result:** check the prompt first. If the prompt says "escalate claims over the limit", the model has to know the limit and do arithmetic on a fare, and two models will not agree about that for long. The fix is not a better model: it is to compute the escalation in code, put the answer in the FACTS block as a plain yes or no, and have the prompt say "set needs_human from the ESCALATE line". The case then tests whether the model can copy one field, which is a job models do reliably. If you concluded "model-b is worse at reasoning about money", you are not wrong, but you have chosen a more expensive model to do something your own code can do exactly.

## Recap

- A prompt test is a fixed request plus the decision you expect, asserted on the parsed fields and never on the wording.
- Build the twelve from your real traffic and from the module's failure modes: the arguing passenger, the unknown reference, the contradicted record, the claim just over the limit.
- Record replies verbatim against real backends when you have keys, commit them, and replay them offline so the suite is fast, free and deterministic.
- A replay tests your assembly, schema and assertions against a sample that ages; re-record when the prompt or the model id changes.
- When two models disagree, suspect the prompt first, your expected answer second, and the model last.
