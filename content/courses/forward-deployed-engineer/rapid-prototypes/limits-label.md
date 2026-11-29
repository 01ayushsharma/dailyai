> **Before you start:** this lesson assumes the demo from the previous one exists and that you kept the written list of what you faked. The code is standard library only. All Kestrel Water data is **fictional**, and the label below is an artefact you can take to a real client.

## Why this matters

Two weeks after a demo that went well, somebody you have never met forwards a screenshot of your output to somebody else, with the sentence "this is already working". By then it has lost the room, the caveats you said out loud, and your face explaining them. What travels is the artefact.

That is not dishonesty by anyone. It is what happens to a convincing picture inside an organisation of several thousand people, and it is the mechanism by which an engineer who said nothing untrue ends up with a reputation for overpromising. The only defence is to make the caveats part of the artefact, so that they travel with it.

A **limits label** is a short, standard block attached to every prototype output, naming what the thing does, what it refuses to do, what data it ran on, what has not been checked, and who to ask. It costs twenty minutes to write and it is the cheapest piece of insurance on the engagement.

## The idea

### The eight fields, and why each one is there

The label is not a disclaimer. A disclaimer protects you; a label informs the reader, which is a different document with a different tone. Each field exists because leaving it out has caused a specific problem somewhere.

**What it does**, in one sentence, with the verb a user would use. Not the architecture.

**What it does not do.** The refusals, including the permanent ones. "Send anything to a customer, in this or any later release" is a non-goal from the scope note (module 8), and repeating it here is how a non-goal survives contact with an impressed audience.

**Data.** Which extract, whose, what date, how big, and whether it is real. A prototype that ran on three fictional accounts and one that ran on a month of live production data are different objects, and the difference is invisible in a screenshot.

**Model.** Which one, and whether it was called live or scripted. Say "scripted and offline" when it is, because the room will otherwise assume a provider was called and will carry that assumption into a security conversation you are not in.

**Decided in code.** What the program decides deterministically, as opposed to what the model wrote. At Kestrel this is the policy rule that applies and whether a person must review the outcome, and it matters because it is the answer to the question Eleni Marchetti will ask about money and the question Noor Abubakar will ask about control.

**Would break it.** The known failure conditions, in plain words, including what the prototype does when they happen. Naming them makes the behaviour a design decision rather than a bug waiting to be discovered.

**Not yet checked.** The dimensions nobody has measured: accuracy, security, load, cost. This is the field that keeps a prototype from being read as a pilot. "Nobody has scored these drafts against agent replies" is a factual sentence and it stops an entire category of misunderstanding.

**Ask.** A named role and the date the label was written. A label with no date is a label nobody can tell is stale.

### Generate it, do not retype it

Write the label once, as a structure in the code, and render it from there. The moment it exists only in a slide, it starts drifting away from what the program does, and the drift always runs in the flattering direction.

Two properties follow from generating it. A field that is empty should refuse to render, because a label with a blank "not yet checked" section is worse than no label: it reads as a completed assessment. And the label should appear in the output of every path, including the failure path, so that the page somebody forwards is never the one without it.

### Say it before anyone asks, in two sentences

The written label handles what happens after the room. In the room, you say two sentences, early, in your own voice, before the first question.

> "Two things before I run it. This is three accounts from Maja's extract, not live data, and the model is a scripted one running offline, so the words are the same every time I run it. Nothing here sends anything to a customer, and nothing here decides a refund, and neither of those changes later."

Saying it first is not modesty. It is the move that makes everything afterwards credible, because the room now knows you will tell them the boring part without being asked, which is the only reason they have to believe the interesting part. Volunteering a limitation before it is found is worth more than defending one after.

There is one thing to avoid, which is the apology. "It is only a rough prototype, sorry, it is quite hacky" tells the room nothing checkable and asks them to reassure you. The label is a set of facts, delivered flatly. What the thing does is impressive enough without you talking it down, and what it does not do is a decision you made on purpose.

## Example

The label built as a structure, rendered from the same values the code uses, and refusing to render when a field is empty.

```python
"""Build the limits label from structured fields, and refuse to print a blank one.

Fictional Kestrel Water engagement. The label is an artefact, so it is generated
from the same values the code uses rather than retyped into a slide.
"""
from dataclasses import dataclass, fields

WIDTH = 76


class LabelIncomplete(ValueError):
    """A limits label with an empty field is worse than no label."""


@dataclass(frozen=True)
class LimitsLabel:
    """Eight fields. Every one of them has cost somebody a conversation."""

    does: str
    does_not: tuple[str, ...]
    data: str
    model: str
    decided_in_code: str
    would_break_it: tuple[str, ...]
    not_yet_checked: tuple[str, ...]
    owner_and_date: str

    def __post_init__(self) -> None:
        empty = [f.name for f in fields(self) if not getattr(self, f.name)]
        if empty:
            raise LabelIncomplete(f"nothing written under: {', '.join(empty)}")

    def render(self) -> str:
        rule = "=" * WIDTH
        out = [rule, "LIMITS OF THIS DEMO", rule]
        out += [f"WHAT IT DOES      {self.does}"]
        out += [f"WHAT IT DOES NOT  {self.does_not[0]}"]
        out += [f"                  {line}" for line in self.does_not[1:]]
        out += [f"DATA              {self.data}"]
        out += [f"MODEL             {self.model}"]
        out += [f"DECIDED IN CODE   {self.decided_in_code}"]
        out += [f"WOULD BREAK IT    {self.would_break_it[0]}"]
        out += [f"                  {line}" for line in self.would_break_it[1:]]
        out += [f"NOT YET CHECKED   {self.not_yet_checked[0]}"]
        out += [f"                  {line}" for line in self.not_yet_checked[1:]]
        out += [f"ASK               {self.owner_and_date}", rule]
        return "\n".join(out)


WATERLINE_WEEK_THREE = LimitsLabel(
    does="Drafts a reply to one billing contact for an agent to approve.",
    does_not=(
        "Send anything to a customer, ever, in this or any later release.",
        "Decide a refund, a credit or a visit date.",
        "Read telephone notes, web chat or attachments.",
    ),
    data="Maja Thornbury's extract, 22 Jan 2026. 3 accounts, 5 bills, 6 reads.",
    model="Scripted and offline. No provider is called and no key exists.",
    decided_in_code="Which policy rule applies, and whether a person must review it.",
    would_break_it=(
        "An account not in the extract: it refuses and drafts nothing.",
        "A contact about two things at once: it picks one by keyword.",
        "Any topic other than billing, leaks or safety.",
    ),
    not_yet_checked=(
        "Accuracy. Nobody has scored these drafts against agent replies.",
        "Security. Not reviewed by Noor Abubakar's team.",
        "Load. One contact at a time on one laptop.",
    ),
    owner_and_date="Ostrava engineer on site Mon-Thu. Label written 29 Jan 2026.",
)

print(WATERLINE_WEEK_THREE.render())

try:
    LimitsLabel(
        does="Drafts a reply.", does_not=(), data="extract", model="scripted",
        decided_in_code="the rule", would_break_it=("unknown account",),
        not_yet_checked=(), owner_and_date="engineer, 29 Jan 2026")
except LabelIncomplete as exc:
    print(f"\nrefused: {exc}")
```

Output:

```text
============================================================================
LIMITS OF THIS DEMO
============================================================================
WHAT IT DOES      Drafts a reply to one billing contact for an agent to approve.
WHAT IT DOES NOT  Send anything to a customer, ever, in this or any later release.
                  Decide a refund, a credit or a visit date.
                  Read telephone notes, web chat or attachments.
DATA              Maja Thornbury's extract, 22 Jan 2026. 3 accounts, 5 bills, 6 reads.
MODEL             Scripted and offline. No provider is called and no key exists.
DECIDED IN CODE   Which policy rule applies, and whether a person must review it.
WOULD BREAK IT    An account not in the extract: it refuses and drafts nothing.
                  A contact about two things at once: it picks one by keyword.
                  Any topic other than billing, leaks or safety.
NOT YET CHECKED   Accuracy. Nobody has scored these drafts against agent replies.
                  Security. Not reviewed by Noor Abubakar's team.
                  Load. One contact at a time on one laptop.
ASK               Ostrava engineer on site Mon-Thu. Label written 29 Jan 2026.
============================================================================

refused: nothing written under: does_not, not_yet_checked
```

Three things to notice. The refusal names the fields that were left blank, so the failure mode of this code is a label that does not exist rather than a label that quietly understates. The "would break it" entries each say what the program does in that case rather than only that it is a problem, which turns three admissions into three described behaviours. And the data line carries a date and a count, which is what lets somebody reading a forwarded copy in March work out that it is two months stale without asking anybody.

## Common mistakes

- **Writing the label after the demo.** By then you are writing what you remember rather than what the program does, and you are writing it to a room you are trying to keep happy. Write it on the morning of day four, before the rehearsal.
- **Caveats in speech only.** The spoken version lasts as long as the meeting. Attach the label to the artefact so it travels with the screenshot.
- **The apology instead of the label.** "It is a bit hacky, do not judge it" is not information. Replace every sentence of it with a field.
- **No "not yet checked" field.** Without it, a prototype that works is read as a pilot that passed, and the next question in the organisation is about rollout dates rather than about evaluation.
- **A label that outlives its truth.** Once the thing changes, the label is wrong in the direction that flatters you. Date it, generate it from the code, and treat a stale label as a broken build.
- **Leaving the label off the failure path.** The output somebody forwards is usually the interesting one, which is often the refusal. Every path prints it.

## Try it

Write the limits label for something you have built in the last month, using the template below, and then do one specific thing with it: send it to the person most likely to repeat your work to somebody senior, and ask them whether anything in it surprises them.

**Expected result:** the surprising field is almost always "not yet checked", and the surprise is usually that accuracy has not been measured, because a system that produces plausible output is assumed to have been evaluated. If nothing in your label surprises anybody, check whether you have written only the things you were already comfortable saying. A common wrong answer is a "would break it" field full of engineering conditions - timeouts, encodings, large inputs - and none of the conditions a user would hit, such as a request about two things at once or an account the extract does not contain.

### The limits label

```text
LIMITS OF THIS DEMO
================================================================================
  WHAT IT DOES       <one sentence, the verb a user would use, not the design>
  WHAT IT DOES NOT   <the refusals, including the permanent ones from the scope
                      note - name them even if nobody asked>
  DATA               <whose extract, what date, how many rows, real or not>
  MODEL              <which one, and live or scripted and offline>
  DECIDED IN CODE    <what the program decides deterministically, as opposed to
                      what the model wrote - this is the money and safety line>
  WOULD BREAK IT     <known failure conditions in a user's words, each with what
                      the program actually does when it happens>
  NOT YET CHECKED    <accuracy, security, load, cost - say which of these nobody
                      has measured, in those words>
  ASK                <role, and the date this label was written>
================================================================================

  Rules for this block
    1. It is generated from the code, not retyped into a slide.
    2. An empty field refuses to render. No field is dropped for being awkward.
    3. It appears on every output path, including the one that refuses.
    4. The two sentences you say out loud before running it are the DATA line
       and the MODEL line, followed by the first WHAT IT DOES NOT entry.
```

## Recap

- A limits label is a short block attached to every prototype output, with eight fields: what it does, what it does not, data, model, what is decided in code, what would break it, what has not been checked, and who to ask with a date.
- It exists because the artefact outlives the meeting; spoken caveats do not survive a forwarded screenshot.
- Generate it from the code, refuse to render it with an empty field, and print it on the failure path as well as the happy one.
- Say the data line, the model line and the first refusal out loud before you run anything, flatly, without apologising for the prototype.
- The Kestrel extract, people and figures used here are fictional; the template is not, and is meant to be used at a real client.
