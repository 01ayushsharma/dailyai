> **Before you start:** read "What an agent can actually do today, and what it cannot" first. Module 3 sorted features into assistive, automated and agentic; this lesson splits that range finer. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The same agent can be safe or reckless depending on one setting nobody writes down: what it is allowed to do without asking. A reminder agent that suggests a due date is a convenience. The same agent setting the reminder silently, on a misread date, is the reason a user pays a late fee and opens one of the 610 "reminder fired late" tickets Pocketwise logged in November. The model did not change between those two products. The permission did, and permission is a product decision, which makes it yours.

## The idea

Autonomy is not a property of the model. It is a dial you set per action, and each step up the dial has to be paid for with evidence and machinery the step below did not need.

### Five rungs

Call the setting the **autonomy rung**: how far an agent may go on one action before a person is involved. Five rungs cover almost every product.

1. **Suggest.** The agent proposes; the user does the action themselves. A wrong suggestion is ignored.
2. **Draft and confirm.** The agent prepares the action in full; nothing happens until the user taps to confirm, every time.
3. **Act with undo.** The agent acts, tells the user, and the user can reverse it completely within a stated window.
4. **Act and report.** The agent acts and the user learns afterwards; reversal is possible but costs effort, time or money.
5. **Unattended.** The agent acts and nobody looks unless something else alerts them.

Module 3's assistive covers rungs 1 and 2, automated with undo is rung 3, and agentic is rungs 4 and 5. Pocketwise's categorisation sits on rung 3: it applies a category and a wrong one costs a tap.

### What each rung demands

Every rung up adds a requirement in four places.

- **Eval.** At rungs 1 and 2 a person catches errors, so the bar can sit lower. At rung 3 the bar must hold on its own for the share of users who never look. At rungs 4 and 5 you need the whole-run rate on your own data, measured per category of action, and a bar for the worst case, not the average.
- **Logging.** Rung 1 needs to know what was shown and taken. From rung 3 you need every action, its inputs and the reason the agent gave, kept long enough to answer a complaint. At rung 5 the log is the only witness.
- **Reversibility.** Rung 3 is defined by a complete undo. Rung 4 needs a written reversal path with an owner and a cost. Rung 5 is only defensible where nothing it does needs reversing, or where reversal is automatic.
- **Consent.** Rung 1 rests on the user choosing to act. From rung 3 the user must have agreed, in advance and specifically, to the agent acting for them on that kind of thing. What counts as valid consent is Shalini's call, not yours or the vendor's.

### Earning a rung

A product earns a rung; it is not granted one by a roadmap. The test is evidence, not ambition: start one rung lower than you want, measure the run rate and the failures there, and move up only when the four requirements for the next rung exist and the data says the step is safe. Moving down must be as easy as moving up, with a switch someone can flip the same day.

### Is an agent worth it at all

Three questions, asked before any rung discussion. Is there repeated multi-step work a user does today, which an agent would remove? At the rung you can actually earn, is enough of that work still removed - a rung-2 agent that makes the user confirm every step may save nothing. And is a wrong run cheaper than the work saved? If any answer is no, a rule, a single model call or nothing is the better product.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing the rung | "Start fully automatic; we'll add controls if needed." | "Start at draft and confirm; move up when the run data says so." |
| A vendor says it is safe | Accept their rung. | Ask for whole-run results on your data, per action type. |
| Designing undo | "Users can contact support." | "One tap reverses it, for a window we state, and we log the reversal." |
| Asking for consent | One line in the terms of service. | A specific prompt for this kind of action, which Shalini has approved. |
| The run rate drops | Fix it in the next release. | Flip it down one rung today; fix it behind that. |
| Confirming every step | Keep rung 2 forever because it is safest. | Ask whether rung 2 still removes any work; if not, stop. |

The last row is where good intentions mislead. Keeping an agent at draft-and-confirm forever looks like caution. If confirming takes as long as doing the task, the user has an extra screen and no saved effort, and the honest decision is to stop, not to stay safe.

## Example

This fictional exchange is a planning meeting, with Dhruv Bhatia, head of growth. You have proposed an agent that reads Pocketwise transactions for recurring bills and creates reminders.

> **You:** I'd start it at rung 2. It drafts each reminder, the user confirms.
>
> **Dhruv Bhatia:** Then nobody uses it. R1 stopped correcting categories after two months. You're asking for a tap per bill, for ever.
>
> **You:** A wrong reminder is how we got 610 late-reminder tickets.
>
> **Dhruv:** And a wrong reminder is undoable. Delete it. That's rung 3, isn't it?
>
> **You:** It is, if the undo is complete and we tell the user every time it adds one. And if Tara can show me the run rate on November's recurring bills first.
>
> **Dhruv:** Fine. What about reading their SMS for bills we can't see?
>
> **You:** Not on this rung or any other until Shalini says that consent exists. It reads what Pocketwise already sees.
>
> **Dhruv:** Rung 3 on transactions, then. I can sell that.

Dhruv's pushback was right: you had chosen rung 2 by instinct, not by the cost of a wrong reminder, and R1's fatigue is evidence that confirm-every-time would remove nothing. You moved to rung 3 and attached its price - a complete undo, a notice, a measured rate. You held the line where it belonged, on consent, which no rung buys.

## Common mistakes

- **Setting the rung for the whole agent.** Set it per action. Reading can sit at rung 5 while creating a reminder sits at rung 3.
- **Climbing because the vendor allows it.** A vendor's rung reflects their product, not your users or your regulator. Earn it on your data.
- **Calling a support ticket an undo.** If a user must ask someone, it is rung 4 with a reversal path, and needs its owner and cost written down.
- **Treating consent as a terms-of-service line.** From rung 3 the user agrees to that kind of action specifically. Ask compliance what that means for your product.
- **Building a ladder with no way down.** Write the switch that drops a rung, and who may flip it, before you climb.

## Try it

Rukmini asks which rung the bill-payment helper could launch on, given that the reminder agent is heading for rung 3. Decide, for the action "pay this bill", which rung Pocketwise has earned.

**Expected result:** none above rung 1, and arguably not that. Paying is a money movement with no complete undo, so rung 3 is not available by definition, and rungs 4 and 5 need consent and a regulated route that module 1 recorded as hard stops: payment consent does not exist, and payment initiation is regulated. A rung-1 suggestion - "this bill is due on the 5th; pay it in your bank app" - is a reminder, which you are already building. If you answered "rung 2, the user confirms every payment", you have assumed a confirmation solves a legal question it does not touch; the hard stops sit outside the dial.

### The rung ticket

```text
                                                   <action>, <date>
ACTION        <one verb the agent performs, e.g. "create reminder">
RUNG NOW      <1-5>        RUNG WANTED   <1-5>
EVAL          <whole-run rate / runs, on whose data, worst case named>
LOG           <what is kept per action, for how long, who can read it>
UNDO          <complete? window? or the reversal path, owner and cost>
CONSENT       <the specific agreement, and who approved its wording>
WORK REMOVED  <what the user no longer does at this rung>
WAY DOWN      <the switch, who may flip it, how fast>
```

## Recap

- Autonomy is a dial set per action, with five rungs: suggest, draft and confirm, act with undo, act and report, unattended.
- Each rung up demands more in eval, logging, reversibility and consent, and is earned with run data, never granted by a roadmap.
- An agent is worth building only if it removes repeated work at the rung you can earn, and a wrong run costs less than the work saved.
- Hard stops such as missing consent or a regulated action sit outside the dial; no rung buys past them.
- Pocketwise's figures are illustrative.
