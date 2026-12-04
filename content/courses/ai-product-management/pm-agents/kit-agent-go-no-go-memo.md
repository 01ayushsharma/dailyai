> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end you have one page: an **agent go/no-go memo**. It says what a proposed agent would do, step by step; which rung of the autonomy dial each action would sit on; the eval it would have to pass before launch; the money at risk when it is wrong; how a wrong action is reversed; and a recommendation with the conditions that would change it. It takes about a working day to draft and an hour in the room to settle.

The memo is written for the person who decides, which at Pocketwise is Rukmini, and it is signed off by the people who own its hard parts: Arjun for the build and reversal, Tara for the eval, Shalini for consent and regulation. Below is the filled memo for the Pocketwise bill-payment helper and a blank to copy.

## Why this kit, not something heavier

A sceptical senior will say an agent decision deserves a full business case. It may, later. This page exists to stop two failures before anyone writes one.

**The agent approved on its demo.** A vendor's one good run becomes a roadmap line, and the questions about whole-run rates, reversal and consent arrive after the build has started. The memo forces those questions into the first meeting, where they are cheap.

**The "no" that quietly comes back.** A refused agent with no written conditions returns every quarter with a new sponsor, and each time the team re-argues it from scratch. A memo that says "no, and here is exactly what would change that" turns the next proposal into a check against named conditions.

## How to use it

- **Draft it when an agent is first proposed**, before any vendor trial, and before anyone has estimated a build.
- **Fill the action table first.** Every action gets its own rung; an agent is never "rung 3" as a whole.
- **Put each owner in the room for their row**: the eval line is Tara's, the reversal line Arjun's, consent and regulation Shalini's. You write the memo; you do not answer their rows for them.
- **Write the recommendation last**, and make every condition something that can be checked as met or not met.
- **Re-run it when a condition might have changed**, not on a calendar. If nothing in the conditions has moved between two versions, the answer has not moved either, whatever the sponsor says.
- **Keep refused memos.** The next proposal for the same agent starts from the old memo's conditions.

## The filled example: Pocketwise, December 2026

```text
AGENT GO/NO-GO MEMO                     Bill-payment helper, 18 Dec 2026
Author: you (AI PM)   Decider: Rukmini Deshpande
Sign-offs: Arjun Velayudhan (build, reversal), Tara Mukhopadhyay (eval),
           Shalini Iyer (consent, regulation)
```

**1. What it would do**

| Step | Action | Undoable? | Rung proposed by sponsor | Rung earned today |
|---|---|---|---|---|
| 1 | Find a recurring bill in the user's transactions | Nothing to undo | 5 unattended | 5 - read only |
| 2 | Read the amount and due date | Nothing to undo | 5 unattended | 5 - read only |
| 3 | Remind the user before the due date | Yes, delete reminder | 3 act with undo | 3 - being built as the reminder agent |
| 4 | Pay the bill from the user's account | **No complete undo** | 4 act and report | **None** - see hard stops |

**2. Hard stops (carried from module 1, unchanged)**

| Stop | Owner | Status, 18 Dec 2026 | Evidence |
|---|---|---|---|
| Payment consent does not exist | Shalini | Unmet | Module 1 suitability sheet, row D; no consent flow exists in the product |
| Payment initiation is regulated | Shalini | Unmet | Module 1 suitability sheet, row D; Pocketwise holds no route to initiate payments |

Separate from these: Pocketwise's consent position on using data for training remains scoped and conditional, with two conditions unmet. It is a different consent and this memo does not change it.

**3. The eval it would have to pass (if the stops were ever lifted)**

| Measure | Today's evidence | Bar | Owner |
|---|---|---|---|
| Bill identified correctly, whole run | Rules on the eval sheet: Bills and utilities 51 right of 58, 87.9% of 58; 3 wrong (5.2% of 58), 4 uncategorised | Tara to propose per action, worst case named; not set in this memo | Tara |
| Amount and due date read correctly | No labelled sample exists | A labelled sample must exist first | Tara |
| Whole runs, steps 1-4, on our data | Never measured | Measured on runs Pocketwise chooses, not a vendor demo | Tara, Arjun |

Evidence line: at the rules' current rate, 3 of every 58 bill transactions in the sample are filed as something else. At rung 3 a wrong category costs a tap; at step 4 the same error is a payment.

**4. Money at risk when it is wrong**

| Item | Figure | Source |
|---|---|---|
| Size of a single wrong payment | **Unknown** | The canon holds no bill amounts; Tara would size it from Bills and utilities transactions only if the stops lift |
| Late-reminder pain today | 610 tickets of 6,610 in Nov 2026, 9.2% of 6,610 | Support-ticket sample, Nov 2026 |
| Cost of reviewing each flagged payment by hand | ₹22 per item | Cost sheet: ₹330 an hour / 15 items an hour |

Evidence line: the 610 tickets are the case for step 3, not step 4. They show users want to know in time; they do not show users want Pocketwise to pay.

**5. Reversal path**

| Action | Reversal | Owner | Cost |
|---|---|---|---|
| Step 3 reminder | One-tap delete; agent drops to draft-and-confirm by a switch | Arjun | Engineering time only |
| Step 4 payment | No path Pocketwise controls; depends on the payee and the user's bank | Nobody at Pocketwise | Unknown |

**6. Recommendation**

```text
DECISION     NO-GO for step 4 (payment).  GO for steps 1-3 as the
             reminder agent at rung 3, already in build.
WHY          Two hard stops unmet; no reversal path we control; no
             labelled sample for amount or due date.
REOPEN ONLY  1. Shalini confirms a payment consent design she approves.
IF ALL OF    2. Shalini confirms a lawful route to payments, as its own
                project.
             3. Tara has a labelled sample for amount and due date and a
                measured whole-run rate on our data.
             4. Arjun has a reversal path with an owner and a cost.
NOT A REASON The vendor demo; a competitor's launch; a trend report.
NEXT REVIEW  When condition 1 or 2 changes.  Not before.
```

## The blank you copy

```text
AGENT GO/NO-GO MEMO                         <agent name>, <date>
Author: <you>   Decider: <the one person who says yes or no>
Sign-offs: <name> (build, reversal)  <name> (eval)
           <name> (consent, regulation)

1. WHAT IT WOULD DO - one row per action, never one rung for the agent
Step | Action (one verb) | Undoable? (complete / partial / no)
     | Rung the sponsor wants (1-5) | Rung earned today, with the reason

2. HARD STOPS - things no eval or rung can fix
Stop | Owner | Met / unmet, with date | <the document or person that says so>

3. EVAL BEFORE LAUNCH
Measure | Today's evidence <number, its unit and its denominator>
        | Bar <set by whom, worst case named> | Owner

4. MONEY AT RISK
<size of one wrong action, or "unknown" and who would size it>
<the user pain the agent is meant to remove, with its denominator>
<cost of a human check per item, from your own cost sheet>

5. REVERSAL
Action | How it is reversed | Owner | Cost | <or "no path we control">

6. RECOMMENDATION
DECISION     <GO / NO-GO / GO for named actions only>
WHY          <the two or three facts above that decided it>
REOPEN ONLY  <numbered conditions, each checkable as met or unmet,
IF ALL OF     each with an owner>
NOT A REASON <the arguments you expect, named in advance>
NEXT REVIEW  <the condition that triggers it, not a calendar date>
```

## Self-check

- [ ] Every action in section 1 has its own rung; no line gives the whole agent a single rung.
- [ ] Every action marked "no complete undo" has a rung of 3 or below, or none.
- [ ] Every hard stop names its owner and a dated status.
- [ ] Every number in section 3 or 4 states its unit and its denominator.
- [ ] Where a figure does not exist, the memo says "unknown" and names who would produce it, instead of estimating.
- [ ] The eval names whole runs measured on your own data, not step rates or a demo.
- [ ] Section 5 has an owner for every reversal, or says plainly that nobody owns one.
- [ ] Every reopening condition can be checked as met or unmet by someone other than you.
- [ ] The "not a reason" line names at least one argument you expect to hear.
- [ ] The next review is triggered by a condition, not a calendar date.

## Stretch goal

Change one premise: a licensed payment partner offers Pocketwise an integration in which the user approves each payment inside their own bank app, and Pocketwise only prepares the request. Re-run the memo. Which rows move, which do not, and what is your recommendation?

**Expected result:** section 1 changes most: step 4 becomes "prepare a payment request", which at best sits on rung 2, because the user confirms every payment in their bank. Section 2 does not move on your say-so: whether preparing a request through a partner is still regulated payment activity, and what consent it needs, are Shalini's questions, and until she answers, both stops stay unmet. A reasonable recommendation is "no-go, with a specific question sent to Shalini about this partner model, and the memo re-run when she answers". The failure mode to avoid is writing "go at rung 4" because a partner exists: the partner changes who moves the money, not who answers for the request Pocketwise prepared.
