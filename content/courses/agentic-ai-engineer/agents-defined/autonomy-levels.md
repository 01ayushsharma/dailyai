> **Before you start:** read the previous lesson, which defines agent, workflow and chatbot by asking who decides the next step.

## Why this matters

"Should the agent be allowed to refund people?" is the wrong first question, because it only has two answers and both are bad. "No" means a human reads every one of 2,000 claims a night. "Yes" means one bad afternoon costs more than the project saved.

The useful question is: *how far along the path from suggesting to doing* should this agent stand, for this kind of action, this month? That is a dial with several settings, not a switch. Teams that argue about the switch ship nothing. Teams that pick a setting, measure it and move up one notch ship something.

This lesson gives the dial five named settings, says what each one costs you in review work, test effort and worst case, and shows how to put the current setting in code so it is a fact rather than an opinion.

## The idea

**Autonomy** is how much of the decide-and-act work the software does without a person in the path. Here are five levels. The names are ours; what matters is the ladder, which you will meet again under other names.

**Level 0 - Suggest.** The agent produces a draft or a recommendation. A person reads it, decides, and acts in the normal system. The agent touches nothing. Worst case: a person wastes time on a bad draft.

**Level 1 - Prepare and ask.** The agent assembles the complete action - the exact amount, the exact seat, the exact email - and puts it in an approval queue. A person clicks approve and the agent then performs it. The difference from level 0 is that the person is approving a finished action, not re-doing the work. Worst case: an approver rubber-stamps something wrong.

**Level 2 - Act inside a fence.** The agent acts without asking, but only within limits enforced by your code: an amount cap, an allow-list of actions, a list of accounts it may touch. Anything outside the fence becomes a level 1 approval. Worst case: bounded by the fence, repeated as many times as the agent runs.

**Level 3 - Choose its own route.** The agent decides which steps to take and in which order, not just whether to take one prepared step. It still acts inside the fence, but it may now call three tools or nine, and escalate by rules it applies itself. Worst case: a surprising *sequence* of individually allowed actions.

**Level 4 - Run unattended.** The agent works a queue on its own, handles its own retries and recovery, and a person sees only exceptions and summaries. Worst case: a fault repeats across the whole queue before anyone looks.

The everyday version: a new colleague. In week one they draft replies for you (level 0). In month two they prepare refunds for your signature (level 1). Later they settle anything under fifty pounds themselves (level 2). Later still they decide how to handle each case, including when to involve you (level 3). Eventually they work the whole queue overnight and leave you a note (level 4). Nobody sane starts at level 4 on day one, and nobody claims the colleague is "autonomous" or "not autonomous" as though it were binary.

<figure class="diagram">
<svg viewBox="0 0 760 220" role="img" aria-labelledby="al-t al-d">
<title id="al-t">Five levels of autonomy and what rises with them</title><desc id="al-d">Five boxes left to right: level 0 suggest, level 1 prepare and ask, level 2 act inside a fence, level 3 choose its own route, level 4 run unattended. Below them, two arrows pointing right: human review falls as the level rises, and blast radius rises as the level rises. The fence, meaning limits enforced in code, starts at level 2.</desc>
<defs><marker id="ah-al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="22">THE AUTONOMY DIAL</text>
<rect class="d-box" x="20" y="40" width="132" height="58" rx="8"/><text class="d-txt" x="86" y="64">L0 Suggest</text><text class="d-sub" x="86" y="84">draft only</text>
<rect class="d-box" x="168" y="40" width="132" height="58" rx="8"/><text class="d-txt" x="234" y="64">L1 Prepare</text><text class="d-sub" x="234" y="84">human approves</text>
<rect class="d-box alt" x="316" y="40" width="132" height="58" rx="8"/><text class="d-txt" x="382" y="64">L2 Act in fence</text><text class="d-sub" x="382" y="84">caps in code</text>
<rect class="d-box warn" x="464" y="40" width="132" height="58" rx="8"/><text class="d-txt" x="530" y="64">L3 Own route</text><text class="d-sub" x="530" y="84">picks the steps</text>
<rect class="d-box warn" x="612" y="40" width="128" height="58" rx="8"/><text class="d-txt" x="676" y="64">L4 Unattended</text><text class="d-sub" x="676" y="84">works a queue</text>
<path class="d-line" d="M20 134H736" marker-end="url(#ah-al)"/>
<text class="d-sub" x="200" y="128" style="text-anchor:start">human review per request falls</text>
<path class="d-line" d="M20 176H736" marker-end="url(#ah-al)"/>
<text class="d-sub" x="200" y="170" style="text-anchor:start">blast radius of one mistake rises</text>
<text class="d-sub" x="382" y="208">the fence is code, not a prompt: it starts at L2 and never goes away</text>
</svg>
</figure>

### Three things the ladder tells you

**The level is per action, not per agent.** The Delay Desk reads bookings at level 4 from day one, because reading is cheap to undo. It issues vouchers under £50.00 at level 2. It issues refunds to a card at level 1 for the first quarter. One program, three settings. Deciding a single level for a whole agent is how teams end up pinned at level 0 by their riskiest action.

**What makes a level safe is reversibility, not size.** Sending an email is small and irreversible. Booking a seat is larger and trivially undone. Ask of each action: if this fires a thousand times wrongly tonight, what does Monday look like? Reversible actions can climb the ladder fast. Irreversible ones earn each step.

**Every level above 1 needs its fence in code, not in the prompt.** A system prompt saying "never pay more than £50" is a wish. The model is the thing you are trying to constrain, so a constraint it can be talked out of is not a constraint. The fence is a function that rejects the action before it reaches the payment system, and that function has tests. Module 14 builds the real one.

### What each step up actually costs

Climbing is not free. Each notch moves work from "a person checks it" to "we proved it in advance":

- **Level 0 to 1:** you need an approval queue, a record of what was approved, and a way to re-run an approved action exactly once. Suddenly you own state (module 7).
- **Level 1 to 2:** you need limits enforced in code, and tests for them. You also need an audit trail, because nobody saw it happen.
- **Level 2 to 3:** you need step budgets, loop detection and trajectory tests, because you can no longer list the sequences in advance (modules 4 and 15).
- **Level 3 to 4:** you need checkpoints, crash recovery, exactly-once side effects, alerting and a kill switch (modules 7, 14 and 17).

That list is also the shape of this course. You are not learning agents and then learning operations; the operations work *is* what buys the autonomy.

## Example

Put the dial in code. The level is data, the fence is a function, and the decision to escalate is a return value rather than a hope.

```python
# autonomy.py - the current autonomy setting, expressed as code.
from dataclasses import dataclass

# Fictional Tallypath Rail settings, this quarter.
LEVELS: dict[str, int] = {
    "find_booking": 4,     # reading is reversible, so it runs unattended
    "rebook_seat": 2,      # inside a fence: only onto the same route, same day
    "issue_voucher": 2,    # inside a fence: under the cap below
    "refund_to_card": 1,   # irreversible: a person approves every one
}
AUTO_APPROVE_LIMIT_PENCE = 5000


@dataclass(frozen=True)
class Verdict:
    allowed: bool
    reason: str


def check(action: str, amount_pence: int = 0) -> Verdict:
    """Decide, in code, whether the agent may do this on its own."""
    level = LEVELS.get(action)
    if level is None:
        return Verdict(False, f"{action} is not an action this agent has")
    if level <= 1:
        return Verdict(False, f"{action} is level {level}: send to the approval queue")
    if amount_pence > AUTO_APPROVE_LIMIT_PENCE:
        return Verdict(
            False,
            f"{amount_pence}p is over the {AUTO_APPROVE_LIMIT_PENCE}p cap: escalate",
        )
    return Verdict(True, f"{action} is level {level} and within the cap")


for action, amount in [
    ("find_booking", 0),
    ("issue_voucher", 2425),
    ("issue_voucher", 5600),
    ("refund_to_card", 2425),
    ("delete_booking", 0),
]:
    verdict = check(action, amount)
    print(("ALLOW " if verdict.allowed else "HOLD  ") + verdict.reason)
```

Output:

```text
ALLOW find_booking is level 4 and within the cap
ALLOW issue_voucher is level 2 and within the cap
HOLD  5600p is over the 5000p cap: escalate
HOLD  refund_to_card is level 1: send to the approval queue
HOLD  delete_booking is not an action this agent has
```

Three things to notice. First, an action nobody granted is refused by default, which is what you want when a model invents a tool name. Second, the £56.00 voucher is held not because it is suspicious but because it is over a number written down and testable. Third, nothing here asks the model's opinion: the dial is the operator's, not the agent's.

## Common mistakes

- **Treating autonomy as one switch for the whole agent.** Set it per action. Reading climbs fast; paying climbs slowly.
- **Putting the fence in the system prompt.** "Never exceed £50" in a prompt is advice to the exact component you are trying to bound. Put the cap in a function with tests.
- **Confusing a confirmation dialog with level 1.** If the approver cannot see the exact action and its inputs, they are approving a vibe. An approval queue needs the finished action on it.
- **Climbing before you can see.** Moving to level 2 without an audit trail means mistakes are invisible until a customer complains. Tracing comes before autonomy, not after (module 16).
- **Never climbing.** Level 1 forever, with 2,000 approvals a night, is a rubber stamp with extra steps. If approvers are approving everything, you have level 2 without the fence.

## Try it

For the Delay Desk, place these four actions on the dial and justify each in one sentence using reversibility and blast radius: (a) reading a booking, (b) emailing the passenger a decision, (c) rebooking a seat on a later service the same day, (d) refunding £112.00 to the original card.

Then name the single piece of engineering you would have to build before moving (b) from level 1 to level 2.

**Expected result:** (a) level 4 - reading changes nothing and a wrong read is caught downstream. (b) level 1 or 2 - sending is irreversible once it lands in an inbox, so it climbs only with a fence on who may be emailed and what the message may contain. (c) level 2 - a seat booking is undone by cancelling it, so a fence of same-route-same-day is enough. (d) level 1 - a card refund is irreversible, and £112.00 is over any sensible auto-approve cap. The engineering needed for (b): a template or validator that proves the outgoing message contains only fields the code computed, so nothing the model invented reaches a passenger. If you answered "better prompting", re-read the fence rule.

## Recap

- Autonomy is a dial with five settings - suggest, prepare and ask, act inside a fence, choose its own route, run unattended - not a yes or no.
- Set the level per action, not per agent: cheap, reversible actions climb quickly; irreversible ones earn every step.
- From level 2 up, the fence must live in code with tests. A limit written in a system prompt binds nothing.
- Each notch up trades human review for engineering you must build first: approval queues, audit trails, budgets, checkpoints, a kill switch.
- Before climbing, make sure you can see what the agent did; tracing is a prerequisite for autonomy, not a follow-up.
