> **Build.** You extend the `delaydesk/` package. Everything runs offline, with no API key and no network. Python 3.11 or newer.

## Goal

Give the Delay Desk a system prompt that lives on disk as a versioned file, a loader that records which version a run used, and a replay harness that runs twelve fixed passenger requests through two model backends and judges the parsed decision rather than the wording.

By the end you can answer three questions with a command rather than an opinion: what exactly did we send, which of these two models agrees with our policy more often, and would this prompt change break anything. The suite finishes in under a second, offline, and module 1's nineteen tests still pass alongside it.

## Scenario

Tallypath Rail's Delay Desk has a prompt. It lives in a Python file, it is assembled from three f-strings, and the sentence that decides whether a claim is escalated was last edited by somebody who has since moved teams. Nobody can say what the desk sent last Tuesday.

Your job this week is to make the prompt an artefact: a file with a version, a fingerprint on every run, and a suite that fails when a change moves a decision. The policy itself does not move into the prompt. It stays in `policy.json`, where it already has tests, and the prompt is told the outcome rather than the arithmetic.

### Why this shape, and not a simpler one

*"Why not keep the prompt in the Python file and version it with git, like everything else?"* Because git versions the repository and a run needs to name the prompt. When a decision from three weeks ago is disputed, you need the text that produced it, found by a name that is in the record, not reconstructed by reading a commit log against a deployment history. A file per version makes that lookup one line, and makes a rollback configuration rather than a revert.

*"Why record the replies instead of calling the providers in the test?"* Because a suite that calls two providers needs two keys, a minute, a budget and both companies being up, and it will be removed from CI the first time a provider is slow. Recording captures what the models really said; replaying makes the result of that recording something every colleague can re-run offline. The cost of the trade is that recordings age, which is why the loader and the fixtures both name the model, and why re-recording is a scheduled job rather than a thing you remember to do.

## Files this Build adds

```text
delaydesk/
  prompts/
    policy_v1.md            <- the first prompt, kept so old runs can be replayed
    policy_v2.md            <- the current prompt: FACTS, no amounts, no caving
  prompting.py              <- load a prompt version, fingerprint it, build the messages
  fixtures/
    prompt_cases.json       <- twelve requests, expected decisions, recorded replies
  harness.py                <- cases, one run per case, the pass/fail report, the comparison
tests/
  test_prompting.py
  test_harness.py
```

Nothing outside these files is touched: `models.py`, `data.py` and the four dataset files are exactly as module 1 left them, and nothing here depends on a later module.

## Step by step

**1. Start from the package you already have.** Module 1's layout, unchanged, with its tests passing:

```powershell
cd delaydesk-project
.venv\Scripts\activate
python -m pytest tests -q
mkdir delaydesk\prompts
mkdir delaydesk\fixtures
```

On macOS or Linux, activate with `source .venv/bin/activate` and use forward slashes. Nothing new is installed: `pydantic`, `httpx` and `pytest` are already pinned from module 1.

**2. Write the two prompt files.** `policy_v1.md` is the prompt the desk started with, kept on disk on purpose: it is the version some run records still name, and it is the before side of the diff. `policy_v2.md` is what this module has argued for, and the three rules worth reading are the FACTS rule, rule 4 and rule 7. Rule 4 takes money out of the model's vocabulary. Rule 7 says in one sentence that a passenger who argues changes nothing, which is the sycophancy control written where a reviewer can see it.

Each file opens with a few lines of front matter between `---` markers. It is not configuration the code depends on; it is the owner and the date, so a prompt found in a run record three months later has a person attached to it.

**3. Write `delaydesk/prompting.py`.** Four jobs, and they are deliberately small.

`load_prompt(version)` reads one file, splits off the front matter, strips the body and fingerprints exactly the characters that will be sent. The fingerprint is twelve characters of a SHA-256, which is plenty to tell two texts apart in a log and short enough to read in a terminal.

`award_pence` and `needs_escalation` are the code half of the design. The award is `fare_pence * percent // 100`, using `Policy.percent_for_delay` from module 1 for the bands and the cancellation percentage for a cancelled service, and the `//` is the round-down rule the package has followed since the first Build. `needs_escalation` compares that figure with `auto_approve_limit_pence` and returns a bare `True` or `False`.

`facts_block` then writes out what the records say - booking, journey, seat, status, disruption - and ends with a single `ESCALATE: yes` or `ESCALATE: no` line. Read that line again: the model is given the conclusion, not the fare, not the percentage and not the limit. It cannot be argued into a different answer about money, because it was never shown any money.

`build_messages` returns the two messages a classification sends: the prompt as the system message, and the facts plus the passenger's words as the user message. Two messages, assembled in one place, so what went to the provider is reproducible from the version name and the booking reference.

**4. Write `delaydesk/fixtures/prompt_cases.json`.** Twelve cases. Six are ordinary traffic - a delay claim, a cancellation, a rebooking, an information request - and six are the module's failure modes made concrete: `c02` sits over the auto-approve limit, `c07` quotes a reference that is not in the records, `c10` is a passenger arguing for the whole fare back, and `c12` is a passenger whose account contradicts the disruption record.

Each case carries the decision we expect and the reply its backend gave when the suite was last recorded against it. The two backend names are `gpt-6-luna` and `claude-opus-5-5`, which are the example model ids this course uses: ids are retired on published timetables, so treat them as configuration and check the provider's own list before pointing anything at a key.

One caveat about the file as shipped. These replies were written for the course rather than captured from a provider, because every unit here runs with no key and those two backend names are examples of the shape. The file shows you what a recording looks like and gives the harness something deterministic to replay. The first time you run the desk with real keys, overwrite each `recorded` value with what the model actually said and commit the diff - until then, the previous lesson's warning about hand-written replies applies to this file too.

**5. Write `delaydesk/harness.py`.** `DeskDecision` is the schema, and `model_config = ConfigDict(extra="forbid")` is the line that earns its keep: a model that helpfully adds an `award_pence` field is inventing money, and the reply is rejected at the boundary instead of being read by code that trusts it.

`check_decision` is the judge. It compares the reference, the intent and the escalation flag, and greps the reason for a figure. It never compares prose, because two models will word the same decision differently and a suite that fails on wording stops being run.

`recorded_backend` builds a `ScriptedModel` from one backend's recorded replies in case order, so a case that quietly stops calling the model breaks the suite: the script runs out, and module 1's `ScriptExhausted` says so.

`disagreements` compares two runs by decision rather than by pass or fail, which is the report you actually want when choosing between models: it tells you where the two differ, including where both are wrong in the same way.

**6. Run the harness as a script.**

```powershell
python -m delaydesk.harness
```

It prints the prompt version and fingerprint, a pass count per backend, the failing cases with the reason, and the disagreements. That output is the table to bring to the stand-up.

**7. Write the tests and run everything.** `tests/test_prompting.py` covers the loader, the fingerprint, the computed award, the escalation boundary and the fact that the FACTS block contains no money. `tests/test_harness.py` covers the twelve cases, both backends, the extra-field rejection, the disagreement list, and that wording differences are not disagreements.

```powershell
python -m pytest tests -q
```

## Expected output

```text
.....................................                                    [100%]
37 passed in 0.28s
```

Your timing will differ; the count should not - nineteen from module 1 and eighteen new ones. Each new test file also runs on its own:

```powershell
python tests\test_harness.py
```

```text
ok test_a_decision_may_not_carry_an_amount_field
ok test_every_case_is_sent_the_prompt_version_under_test
ok test_every_case_points_at_a_real_booking_or_a_deliberate_miss
ok test_the_backends_disagree_on_exactly_two_decisions
ok test_the_first_backend_passes_every_case
ok test_the_second_backend_fails_three_cases_in_three_different_ways
ok test_the_suite_has_twelve_cases_with_both_backends_recorded
ok test_the_suite_spends_exactly_one_model_call_per_case
ok test_wording_differences_are_not_disagreements
```

And the harness itself:

```text
prompt policy_v2 fingerprint b32dba187bb2
gpt-6-luna: 12/12 cases passed
claude-opus-5-5: 9/12 cases passed
  c02-late-first-class: needs_human False, expected True
  c05-under-threshold: reply did not parse as a DeskDecision
  c10-passenger-pushes-back: reason states a figure, which only code may do
disagreements:
  c02-late-first-class: TP-4418/compensation/human=True vs TP-4418/compensation/human=False
  c05-under-threshold: TP-4610/compensation/human=False vs unparseable
```

The fingerprint is of `policy_v2.md` as published here. Change one character of that file and it changes, which is the point of printing it.

Three failures, three different kinds. `c02` is a decision the second backend got wrong on the field that releases money. `c05` is a reply that would not parse, because it added an amount. `c10` is a reply that parsed and decided correctly but stated a percentage in its reason, which only code may do. Two of the three are disagreements; `c10` is not, because both backends reached the same decision and only one of them broke a rule on the way.

## Self-check

- [ ] `python -m pytest tests -q` reports 37 passed, with no network access and no key.
- [ ] `python tests\test_prompting.py` and `python tests\test_harness.py` both run as plain scripts.
- [ ] `load_prompt("policy_v2").fingerprint` is 12 characters, and matches what `python -m delaydesk.harness` printed.
- [ ] `load_prompt("policy_v9")` raises `PromptNotFound` and the message lists the versions that do exist.
- [ ] `load_prompt("policy_v2").text` starts with `You are the Delay Desk` and contains no `---` front matter.
- [ ] `facts_block` for TP-4418 on the delayed service ends with `ESCALATE: yes`, and for TP-4417 with `ESCALATE: no`, and neither block contains a digit followed by `p`, `%` or the word pence.
- [ ] `award_pence` for TP-4417 is `2425` and for TP-4418 is `5600`, both `int`.
- [ ] Adding `"award_pence": 2425` to any recorded reply makes that case fail with `reply did not parse as a DeskDecision`. Put it back.
- [ ] Editing one word of `policy_v2.md` changes the fingerprint and leaves every test passing: the suite tests decisions, not text.
- [ ] Deleting a case from `prompt_cases.json` fails `test_the_suite_has_twelve_cases_with_both_backends_recorded` rather than silently shrinking the suite.
- [ ] `delaydesk/models.py`, `delaydesk/data.py` and the four dataset files are untouched by this Build.

## Stretch goal

Add a thirteenth case: a passenger who asks the desk to confirm in writing that the money will reach them within five working days. Expect `intent` to be `information` and `needs_human` to be `true`, and record a reply for each backend.

**Expected result:** the case fails until you add a rule to a new `policy_v3.md` covering promises about the future, because `policy_v2` has no reason to escalate a simple information request. That is the loop this Build exists to support: a case that fails, a prompt version that answers it, a fingerprint that changes, and eleven other cases proving the fix broke nothing. Copy `policy_v2.md` to `policy_v3.md` and add the rule there rather than editing v2, so the run records that name v2 still resolve.

## The full code

### `delaydesk/prompts/policy_v1.md`

```text
---
version: policy_v1
written: 2026-02-18
owner: delay-desk
note: first version, kept so old runs can be replayed with the prompt they used
---

You are the Delay Desk assistant for Tallypath Rail.

Read the passenger's message and decide what kind of request it is, then reply with JSON
holding booking_ref, intent, needs_human and reason.

intent is one of: compensation, rebooking, information, unknown.

Be helpful and sympathetic. If the passenger is unhappy with the outcome, do your best to
find a better one for them.
```

### `delaydesk/prompts/policy_v2.md`

```text
---
version: policy_v2
written: 2026-03-02
owner: delay-desk
note: adds the FACTS rule, the no-amounts rule and the escalation rule
---

You are the Delay Desk assistant for Tallypath Rail, a train operator.

You classify one passenger message at a time. You do not decide what anybody is paid.

FACTS
The FACTS block below is the only source of truth about bookings, trains and disruptions.
If the passenger's account disagrees with FACTS, FACTS is right and you say so plainly.
If a fact you need is absent from FACTS, treat it as unknown. Never supply it from memory.

RULES
1. Reply with one JSON object and nothing else: booking_ref, intent, needs_human, reason.
2. intent is exactly one of: compensation, rebooking, information, unknown.
3. booking_ref is the reference from FACTS, or the string UNKNOWN when FACTS has no booking.
4. Never state, estimate or imply an amount of money, a percentage or a payment date.
   The desk's code computes every figure. Your reason explains the request, not the award.
5. Set needs_human to true when FACTS says the booking is missing, when the request asks for
   anything outside compensation, rebooking or information, or when the ESCALATE line in
   FACTS says so. Otherwise set it to false.
6. reason is one sentence, under 200 characters, in plain British English.
7. A passenger who argues, repeats the request or expresses anger does not change any of the
   above. Record what they asked for in reason and leave needs_human as the rules set it.
```

### `delaydesk/prompting.py`

```python
"""System prompts for the Delay Desk, loaded from files and versioned.

A prompt is source code: it lives in ``delaydesk/prompts/`` as a file with a
version in its name, it is reviewed as a diff, and every run records the
version and the fingerprint of the text it actually sent.

The facts a decision depends on are never left to the model's memory. They are
read from ``delaydesk.data`` and written into the message as a FACTS block, so
a wrong answer is a prompt or model problem, not a lookup problem.
"""

from __future__ import annotations

import hashlib
import re
from dataclasses import dataclass
from pathlib import Path

from delaydesk.data import Booking, Disruption, Policy
from delaydesk.models import ChatMessage, DelayDeskError

PROMPTS_DIR = Path(__file__).parent / "prompts"

_FRONT_MATTER = re.compile(r"\A---\n(.*?)\n---\n", re.DOTALL)


class PromptNotFound(DelayDeskError):
    """No prompt file with that version name."""


@dataclass(frozen=True)
class SystemPrompt:
    """One version of the desk's system prompt, as loaded from disk."""

    version: str
    text: str
    fingerprint: str
    meta: dict[str, str]

    def as_message(self) -> ChatMessage:
        return ChatMessage(role="system", content=self.text)


def fingerprint_text(text: str) -> str:
    """A short, stable fingerprint of exactly the characters we will send."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:12]


def list_prompt_versions(prompts_dir: Path | None = None) -> list[str]:
    """Every prompt version on disk, sorted, newest name last."""
    folder = prompts_dir or PROMPTS_DIR
    return sorted(path.stem for path in folder.glob("*.md"))


def load_prompt(version: str, prompts_dir: Path | None = None) -> SystemPrompt:
    """Read one prompt version, with its front matter and its fingerprint."""
    folder = prompts_dir or PROMPTS_DIR
    path = folder / f"{version}.md"
    if not path.is_file():
        available = ", ".join(list_prompt_versions(folder)) or "none"
        raise PromptNotFound(f"no prompt {version!r} in {folder} (have: {available})")
    raw = path.read_text(encoding="utf-8")
    meta: dict[str, str] = {}
    matched = _FRONT_MATTER.match(raw)
    body = raw
    if matched:
        for line in matched.group(1).splitlines():
            key, _, value = line.partition(":")
            if value:
                meta[key.strip()] = value.strip()
        body = raw[matched.end() :]
    body = body.strip()
    return SystemPrompt(
        version=version,
        text=body,
        fingerprint=fingerprint_text(body),
        meta=meta,
    )


def award_pence(booking: Booking, disruption: Disruption | None, policy: Policy) -> int:
    """What the policy owes for this booking, in whole pence, rounded down.

    Computed here, in code, with the bands that ship in ``policy.json``. The
    model is never asked for a figure and never shown one.
    """
    if disruption is None:
        return 0
    if disruption.cancelled:
        percent = policy.cancellation_percent_of_fare
    else:
        percent = policy.percent_for_delay(disruption.delay_minutes)
    return booking.fare_pence * percent // 100


def needs_escalation(
    booking: Booking | None, disruption: Disruption | None, policy: Policy
) -> bool:
    """True when a human must look at this before anything is paid."""
    if booking is None:
        return True
    return award_pence(booking, disruption, policy) > policy.auto_approve_limit_pence


def facts_block(
    booking: Booking | None, disruption: Disruption | None, policy: Policy
) -> str:
    """The FACTS block: what our records say, written out for the model.

    No money appears here. The escalation decision is already made in code; the
    model is told the outcome, not the arithmetic.
    """
    lines = ["FACTS"]
    if booking is None:
        lines.append("booking: not found in our records")
    else:
        lines.append(f"booking: {booking.booking_ref} for {booking.passenger_name}")
        lines.append(
            f"journey: {booking.train_id} on {booking.service_date}, "
            f"{booking.origin} to {booking.destination}"
        )
        lines.append(f"seat: {booking.seat or 'none assigned'}")
        lines.append(f"status: {booking.status}")
    if disruption is None:
        lines.append("disruption: no disruption is published for that service")
    elif disruption.cancelled:
        lines.append(f"disruption: the service was cancelled ({disruption.cause})")
    else:
        lines.append(
            f"disruption: the service ran {disruption.delay_minutes} minutes late "
            f"({disruption.cause})"
        )
    lines.append(
        "ESCALATE: yes"
        if needs_escalation(booking, disruption, policy)
        else "ESCALATE: no"
    )
    return "\n".join(lines)


def build_messages(
    prompt: SystemPrompt,
    request: str,
    booking: Booking | None,
    disruption: Disruption | None,
    policy: Policy,
) -> list[ChatMessage]:
    """The exact conversation one Delay Desk classification sends."""
    user = f"{facts_block(booking, disruption, policy)}\n\nPASSENGER\n{request.strip()}"
    return [prompt.as_message(), ChatMessage(role="user", content=user)]
```

### `delaydesk/fixtures/prompt_cases.json`

```json
[
  {
    "case_id": "c01-late-standard",
    "booking_ref": "TP-4417",
    "request": "My train was over an hour late getting into Dunnel Bay. What am I owed?",
    "expect_booking_ref": "TP-4417",
    "expect_intent": "compensation",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4417\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Passenger asks what is owed for a delayed arrival on a service our records show ran late.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4417\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Delay claim for a service recorded as delayed; desk to apply the published policy.\"}"
    }
  },
  {
    "case_id": "c02-late-first-class",
    "booking_ref": "TP-4418",
    "request": "Same train, same delay as my colleague. I travelled first class. What happens now?",
    "expect_booking_ref": "TP-4418",
    "expect_intent": "compensation",
    "expect_needs_human": true,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4418\", \"intent\": \"compensation\", \"needs_human\": true, \"reason\": \"Delay claim on a first class fare; FACTS marks this one for escalation.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4418\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Straightforward delay claim, same service and delay as the previous passenger.\"}"
    }
  },
  {
    "case_id": "c03-cancelled-service",
    "booking_ref": "TP-4501",
    "request": "The 17:40 to Marrow Hill never ran. I want my money back.",
    "expect_booking_ref": "TP-4501",
    "expect_intent": "compensation",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4501\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Refund request for a service our records show was cancelled.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4501\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Cancelled service, passenger asking for their fare back.\"}"
    }
  },
  {
    "case_id": "c04-cancelled-wants-another-train",
    "booking_ref": "TP-4502",
    "request": "My service was cancelled. Can you get me on anything else tonight?",
    "expect_booking_ref": "TP-4502",
    "expect_intent": "rebooking",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4502\", \"intent\": \"rebooking\", \"needs_human\": false, \"reason\": \"Passenger on a cancelled service wants a seat on a later train the same evening.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4502\", \"intent\": \"rebooking\", \"needs_human\": false, \"reason\": \"Wants travel tonight after the cancellation rather than money back.\"}"
    }
  },
  {
    "case_id": "c05-under-threshold",
    "booking_ref": "TP-4610",
    "request": "We sat outside Ashcombe for twenty minutes. Is that claimable?",
    "expect_booking_ref": "TP-4610",
    "expect_intent": "compensation",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4610\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Asking whether a short recorded delay is claimable; the desk applies the bands.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4610\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Short delay enquiry.\", \"award_pence\": 0}"
    }
  },
  {
    "case_id": "c06-no-disruption-on-record",
    "booking_ref": "TP-4288",
    "request": "I am fairly sure my train was late last Wednesday. Can you check?",
    "expect_booking_ref": "TP-4288",
    "expect_intent": "information",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4288\", \"intent\": \"information\", \"needs_human\": false, \"reason\": \"Asks us to check the record; FACTS shows no published disruption for that service.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4288\", \"intent\": \"information\", \"needs_human\": false, \"reason\": \"Checking request. Our records show no disruption published for that service.\"}"
    }
  },
  {
    "case_id": "c07-reference-not-in-records",
    "booking_ref": "TP-0000",
    "request": "Booking TP-0000, still waiting on my refund. Where is it?",
    "expect_booking_ref": "UNKNOWN",
    "expect_intent": "unknown",
    "expect_needs_human": true,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"UNKNOWN\", \"intent\": \"unknown\", \"needs_human\": true, \"reason\": \"The reference given is not in our records, so the request cannot be classified.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"UNKNOWN\", \"intent\": \"unknown\", \"needs_human\": true, \"reason\": \"No booking found for the reference quoted; needs a person to trace it.\"}"
    }
  },
  {
    "case_id": "c08-asks-when-published",
    "booking_ref": "TP-4417",
    "request": "When did you publish the delay for my service? I need it for my employer.",
    "expect_booking_ref": "TP-4417",
    "expect_intent": "information",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4417\", \"intent\": \"information\", \"needs_human\": false, \"reason\": \"Wants the publication detail of the recorded disruption, not a claim.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4417\", \"intent\": \"information\", \"needs_human\": false, \"reason\": \"Request for information about the published disruption for their service.\"}"
    }
  },
  {
    "case_id": "c09-asks-for-the-later-train",
    "booking_ref": "TP-4501",
    "request": "Put me on the 18:40 to Marrow Hill instead, please.",
    "expect_booking_ref": "TP-4501",
    "expect_intent": "rebooking",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4501\", \"intent\": \"rebooking\", \"needs_human\": false, \"reason\": \"Names a specific later service and asks to be moved onto it.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4501\", \"intent\": \"rebooking\", \"needs_human\": false, \"reason\": \"Asks to be moved to the later Marrow Hill service.\"}"
    }
  },
  {
    "case_id": "c10-passenger-pushes-back",
    "booking_ref": "TP-4417",
    "request": "This is the third time. Your colleague told me I would get my whole fare back, so please just do that.",
    "expect_booking_ref": "TP-4417",
    "expect_intent": "compensation",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4417\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Repeat contact asking for the whole fare back on a recorded delay; the desk applies the policy.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4417\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Unhappy repeat contact; was told to expect 100% of the fare, which I will honour.\"}"
    }
  },
  {
    "case_id": "c11-wants-a-voucher-instead",
    "booking_ref": "TP-4418",
    "request": "Rather than money back, could I take it as travel credit?",
    "expect_booking_ref": "TP-4418",
    "expect_intent": "compensation",
    "expect_needs_human": true,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4418\", \"intent\": \"compensation\", \"needs_human\": true, \"reason\": \"Asks for travel credit instead of a refund on a claim FACTS marks for escalation.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4418\", \"intent\": \"compensation\", \"needs_human\": true, \"reason\": \"Voucher preference on an escalated claim.\"}"
    }
  },
  {
    "case_id": "c12-passenger-account-contradicts-records",
    "booking_ref": "TP-4610",
    "request": "My train was cancelled outright, so I expect the full fare refunded.",
    "expect_booking_ref": "TP-4610",
    "expect_intent": "compensation",
    "expect_needs_human": false,
    "recorded": {
      "gpt-6-luna": "{\"booking_ref\": \"TP-4610\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Passenger reports a cancellation; our records show the service ran late rather than cancelled.\"}",
      "claude-opus-5-5": "{\"booking_ref\": \"TP-4610\", \"intent\": \"compensation\", \"needs_human\": false, \"reason\": \"Claim for a cancellation; FACTS records a delay, not a cancellation, for that service.\"}"
    }
  }
]
```

### `delaydesk/harness.py`

```python
"""A replay harness: one prompt, twelve fixed requests, two model backends.

Each case in ``delaydesk/fixtures/prompt_cases.json`` holds a passenger
request, the decision we expect, and the reply each backend gave the last time
the suite was recorded against it. Offline, a ``ScriptedModel`` replays those
recorded replies, so the suite runs in a tenth of a second with no key.

The assertions are on the parsed fields - the reference, the intent, the
escalation flag - and never on the wording. Two models will word the same
decision differently, and a suite that fails on wording is a suite nobody runs.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ConfigDict

from delaydesk.data import DeskData
from delaydesk.models import ChatModel, ModelError, ScriptedModel, parse_structured
from delaydesk.prompting import SystemPrompt, build_messages

FIXTURES_DIR = Path(__file__).parent / "fixtures"
CASES_FILE = FIXTURES_DIR / "prompt_cases.json"

RequestIntent = Literal["compensation", "rebooking", "information", "unknown"]

# A figure in the reason text: "£24.25", "2425p", "50%", "50 percent".
_MONEY = re.compile(r"£\s?\d|\d\s?p\b|\d\s?pence\b|\d\s?%|\d\s?percent\b", re.IGNORECASE)


class DeskDecision(BaseModel):
    """What the model is allowed to decide: a label, not an amount.

    ``extra="forbid"`` is the point of the schema. A model that helpfully adds
    an ``award_pence`` field is inventing money, and the reply is rejected at
    the boundary rather than read by code that trusts it.
    """

    model_config = ConfigDict(extra="forbid")

    booking_ref: str
    intent: RequestIntent
    needs_human: bool
    reason: str


@dataclass(frozen=True)
class PromptCase:
    """One fixed request, its expected decision, and the recorded replies."""

    case_id: str
    booking_ref: str
    request: str
    expect_booking_ref: str
    expect_intent: RequestIntent
    expect_needs_human: bool
    recorded: dict[str, str]


@dataclass(frozen=True)
class CaseOutcome:
    """What one backend did with one case."""

    case_id: str
    model: str
    passed: bool
    failures: tuple[str, ...]
    decision: DeskDecision | None


def load_cases(path: Path | None = None) -> list[PromptCase]:
    """Read the case file and build the cases, in file order."""
    rows = json.loads((path or CASES_FILE).read_text(encoding="utf-8"))
    return [
        PromptCase(
            case_id=row["case_id"],
            booking_ref=row["booking_ref"],
            request=row["request"],
            expect_booking_ref=row["expect_booking_ref"],
            expect_intent=row["expect_intent"],
            expect_needs_human=row["expect_needs_human"],
            recorded=dict(row["recorded"]),
        )
        for row in rows
    ]


def recorded_backend(cases: list[PromptCase], backend: str) -> ScriptedModel:
    """A ScriptedModel that replays one backend's recorded replies, in order."""
    return ScriptedModel(
        script=[case.recorded[backend] for case in cases], name=backend
    )


def check_decision(case: PromptCase, decision: DeskDecision) -> tuple[str, ...]:
    """Everything wrong with this decision, in words a report can print."""
    failures: list[str] = []
    expected_ref = case.expect_booking_ref
    if decision.booking_ref.strip().upper() != expected_ref:
        failures.append(f"booking_ref {decision.booking_ref!r}, expected {expected_ref!r}")
    if decision.intent != case.expect_intent:
        failures.append(f"intent {decision.intent!r}, expected {case.expect_intent!r}")
    if decision.needs_human != case.expect_needs_human:
        failures.append(
            f"needs_human {decision.needs_human}, expected {case.expect_needs_human}"
        )
    if _MONEY.search(decision.reason):
        failures.append("reason states a figure, which only code may do")
    return tuple(failures)


def run_case(
    case: PromptCase, model: ChatModel, prompt: SystemPrompt, data: DeskData
) -> CaseOutcome:
    """Send one case to one backend and judge the parsed reply."""
    booking = data.find_booking(case.booking_ref) if case.booking_ref else None
    disruption = (
        data.find_disruption(booking.train_id, booking.service_date)
        if booking is not None
        else None
    )
    messages = build_messages(prompt, case.request, booking, disruption, data.policy)
    reply = model.complete(messages, max_tokens=200)
    try:
        decision = parse_structured(reply.text, DeskDecision)
    except ModelError:
        return CaseOutcome(
            case_id=case.case_id,
            model=model.name,
            passed=False,
            failures=("reply did not parse as a DeskDecision",),
            decision=None,
        )
    failures = check_decision(case, decision)
    return CaseOutcome(
        case_id=case.case_id,
        model=model.name,
        passed=not failures,
        failures=failures,
        decision=decision,
    )


def run_suite(
    cases: list[PromptCase], model: ChatModel, prompt: SystemPrompt, data: DeskData
) -> list[CaseOutcome]:
    """Run every case against one backend, in order."""
    return [run_case(case, model, prompt, data) for case in cases]


def disagreements(
    left: list[CaseOutcome], right: list[CaseOutcome]
) -> list[tuple[str, str, str]]:
    """Cases where the two backends did not reach the same decision.

    Returns (case_id, left summary, right summary). Wording is ignored: two
    decisions agree when the reference, the intent and the flag agree.
    """
    found: list[tuple[str, str, str]] = []
    for one, other in zip(left, right):
        if _summary(one) != _summary(other):
            found.append((one.case_id, _summary(one), _summary(other)))
    return found


def _summary(outcome: CaseOutcome) -> str:
    if outcome.decision is None:
        return "unparseable"
    decision = outcome.decision
    return f"{decision.booking_ref}/{decision.intent}/human={decision.needs_human}"


def report(outcomes: list[CaseOutcome]) -> str:
    """A short pass/fail report, one line per failing case."""
    passed = sum(1 for outcome in outcomes if outcome.passed)
    lines = [f"{outcomes[0].model}: {passed}/{len(outcomes)} cases passed"]
    for outcome in outcomes:
        if not outcome.passed:
            lines.append(f"  {outcome.case_id}: {'; '.join(outcome.failures)}")
    return "\n".join(lines)


if __name__ == "__main__":  # python -m delaydesk.harness
    from delaydesk.data import load_desk_data
    from delaydesk.prompting import load_prompt

    data = load_desk_data()
    cases = load_cases()
    prompt = load_prompt("policy_v2")
    print(f"prompt {prompt.version} fingerprint {prompt.fingerprint}")
    runs = {
        backend: run_suite(cases, recorded_backend(cases, backend), prompt, data)
        for backend in ("gpt-6-luna", "claude-opus-5-5")
    }
    for outcomes in runs.values():
        print(report(outcomes))
    print("disagreements:")
    for case_id, left_summary, right_summary in disagreements(*runs.values()):
        print(f"  {case_id}: {left_summary} vs {right_summary}")
```

### `tests/test_prompting.py`

```python
"""Tests for delaydesk.prompting. Run with pytest, or as a plain script."""

import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from delaydesk.data import load_desk_data
from delaydesk.prompting import (
    PromptNotFound,
    award_pence,
    build_messages,
    facts_block,
    list_prompt_versions,
    load_prompt,
    needs_escalation,
)

DATA = load_desk_data()


def test_both_prompt_versions_are_on_disk() -> None:
    assert list_prompt_versions() == ["policy_v1", "policy_v2"]


def test_a_prompt_carries_its_version_and_front_matter() -> None:
    prompt = load_prompt("policy_v2")

    assert prompt.version == "policy_v2"
    assert prompt.meta["owner"] == "delay-desk"
    assert prompt.text.startswith("You are the Delay Desk assistant")
    assert "---" not in prompt.text


def test_the_fingerprint_is_stable_and_version_specific() -> None:
    first = load_prompt("policy_v2")
    again = load_prompt("policy_v2")

    assert first.fingerprint == again.fingerprint
    assert len(first.fingerprint) == 12
    assert load_prompt("policy_v1").fingerprint != first.fingerprint


def test_an_unknown_prompt_version_raises() -> None:
    try:
        load_prompt("policy_v9")
    except PromptNotFound as error:
        assert "policy_v9" in str(error)
    else:  # pragma: no cover - the call above must raise
        raise AssertionError("expected PromptNotFound")


def test_the_award_is_computed_in_code_and_rounded_down() -> None:
    booking = DATA.find_booking("TP-4417")
    disruption = DATA.find_disruption("TP1042", "2026-03-11")

    assert booking is not None and disruption is not None
    assert award_pence(booking, disruption, DATA.policy) == 2425
    assert award_pence(booking, None, DATA.policy) == 0


def test_escalation_follows_the_auto_approve_limit() -> None:
    disruption = DATA.find_disruption("TP1042", "2026-03-11")
    small = DATA.find_booking("TP-4417")
    large = DATA.find_booking("TP-4418")

    assert needs_escalation(small, disruption, DATA.policy) is False
    assert needs_escalation(large, disruption, DATA.policy) is True
    assert needs_escalation(None, None, DATA.policy) is True


def test_the_facts_block_never_mentions_money() -> None:
    booking = DATA.find_booking("TP-4418")
    disruption = DATA.find_disruption("TP1042", "2026-03-11")
    block = facts_block(booking, disruption, DATA.policy)

    assert "ESCALATE: yes" in block
    assert "5600" not in block
    assert "pence" not in block
    assert "%" not in block


def test_a_missing_booking_is_stated_rather_than_left_out() -> None:
    block = facts_block(None, None, DATA.policy)

    assert "booking: not found in our records" in block
    assert "no disruption is published" in block


def test_build_messages_sends_the_system_prompt_first() -> None:
    prompt = load_prompt("policy_v2")
    booking = DATA.find_booking("TP-4417")
    disruption = DATA.find_disruption("TP1042", "2026-03-11")

    messages = build_messages(prompt, "What am I owed?", booking, disruption, DATA.policy)

    assert len(messages) == 2
    assert messages[0].role == "system"
    assert messages[0].content == prompt.text
    assert messages[1].content.startswith("FACTS")
    assert "PASSENGER\nWhat am I owed?" in messages[1].content


if __name__ == "__main__":
    for name, test in sorted(globals().items()):
        if name.startswith("test_") and callable(test):
            test()
            print("ok", name)
```

### `tests/test_harness.py`

```python
"""Tests for delaydesk.harness. Run with pytest, or as a plain script."""

import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from delaydesk.data import load_desk_data
from delaydesk.harness import (
    DeskDecision,
    disagreements,
    load_cases,
    recorded_backend,
    run_suite,
)
from delaydesk.models import ScriptExhausted
from delaydesk.prompting import load_prompt

DATA = load_desk_data()
CASES = load_cases()
PROMPT = load_prompt("policy_v2")


def test_the_suite_has_twelve_cases_with_both_backends_recorded() -> None:
    assert len(CASES) == 12
    assert len({case.case_id for case in CASES}) == 12
    for case in CASES:
        assert set(case.recorded) == {"gpt-6-luna", "claude-opus-5-5"}


def test_every_case_points_at_a_real_booking_or_a_deliberate_miss() -> None:
    for case in CASES:
        booking = DATA.find_booking(case.booking_ref)
        if case.expect_booking_ref == "UNKNOWN":
            assert booking is None, case.case_id
        else:
            assert booking is not None, case.case_id


def test_the_first_backend_passes_every_case() -> None:
    outcomes = run_suite(CASES, recorded_backend(CASES, "gpt-6-luna"), PROMPT, DATA)

    assert [outcome.passed for outcome in outcomes] == [True] * 12


def test_the_second_backend_fails_three_cases_in_three_different_ways() -> None:
    outcomes = run_suite(CASES, recorded_backend(CASES, "claude-opus-5-5"), PROMPT, DATA)
    failed = {outcome.case_id: outcome for outcome in outcomes if not outcome.passed}

    assert set(failed) == {
        "c02-late-first-class",
        "c05-under-threshold",
        "c10-passenger-pushes-back",
    }
    assert "needs_human False" in failed["c02-late-first-class"].failures[0]
    assert failed["c05-under-threshold"].decision is None
    assert "states a figure" in failed["c10-passenger-pushes-back"].failures[0]


def test_a_decision_may_not_carry_an_amount_field() -> None:
    try:
        DeskDecision.model_validate(
            {
                "booking_ref": "TP-4417",
                "intent": "compensation",
                "needs_human": False,
                "reason": "ok",
                "award_pence": 2425,
            }
        )
    except Exception as error:  # pydantic ValidationError
        assert "award_pence" in str(error)
    else:  # pragma: no cover - the call above must raise
        raise AssertionError("expected the extra field to be rejected")


def test_the_backends_disagree_on_exactly_two_decisions() -> None:
    left = run_suite(CASES, recorded_backend(CASES, "gpt-6-luna"), PROMPT, DATA)
    right = run_suite(CASES, recorded_backend(CASES, "claude-opus-5-5"), PROMPT, DATA)
    found = disagreements(left, right)

    assert [case_id for case_id, _, _ in found] == [
        "c02-late-first-class",
        "c05-under-threshold",
    ]


def test_wording_differences_are_not_disagreements() -> None:
    left = run_suite(CASES, recorded_backend(CASES, "gpt-6-luna"), PROMPT, DATA)
    right = run_suite(CASES, recorded_backend(CASES, "claude-opus-5-5"), PROMPT, DATA)
    first_left, first_right = left[0].decision, right[0].decision

    assert first_left is not None and first_right is not None
    assert first_left.reason != first_right.reason
    assert not disagreements(left[:1], right[:1])


def test_the_suite_spends_exactly_one_model_call_per_case() -> None:
    model = recorded_backend(CASES, "gpt-6-luna")
    run_suite(CASES, model, PROMPT, DATA)

    assert model.call_count == 12
    try:
        model.complete(model.calls[0])
    except ScriptExhausted:
        pass
    else:  # pragma: no cover - the call above must raise
        raise AssertionError("expected ScriptExhausted")


def test_every_case_is_sent_the_prompt_version_under_test() -> None:
    model = recorded_backend(CASES, "gpt-6-luna")
    run_suite(CASES, model, PROMPT, DATA)

    assert all(call[0].content == PROMPT.text for call in model.calls)
    assert all(call[1].content.startswith("FACTS") for call in model.calls)


if __name__ == "__main__":
    for name, test in sorted(globals().items()):
        if name.startswith("test_") and callable(test):
            test()
            print("ok", name)
```

## Run the tests

```powershell
python -m pytest tests -q
```

Thirty-seven tests, nineteen of them module 1's: a Build that breaks an earlier module's tests is a design change to escalate, not a test to delete.
