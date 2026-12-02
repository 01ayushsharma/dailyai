> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one document: the interaction spec and copy sheet for a single named feature. It lists every state a user can land in, and for each state gives the exact words on the screen, what the user can do next, what the product records, and which spec clause the state comes from. What leaves the room is a sheet design can draw from without guessing, engineering can enumerate against, support can answer tickets from, and compliance can object to one line at a time.

It takes about half a day once the feature spec exists, plus one review with design and one with support. Support is not optional and is usually left out: they are the only people who have read what happens when each state goes wrong, at volume, in the user's own words.

This is the document that sits between module 6's spec and the interface. The spec says what the product does at each threshold; this says what the user meets there. A spec with no copy sheet gets its copy written on launch week by whoever is free, which is how a careful feature acquires a careless promise.

## Why this kit, not something heavier

A designer will say the states belong in the design file, where they can be seen. A product manager will say this is a content inventory with extra columns. Two failure modes answer both, and both are the product manager's to prevent.

**Failure one: the state nobody drew.** Design files carry the states somebody thought of, and a feature that guesses has states that only appear in the data: the answer built from one transaction, the question about a month with no transactions at all, the model that returned something outside the ten categories. These arrive in production as a blank screen or a raw error, and they arrive first in the support queue. Enumerating states in a table rather than in a canvas is what makes the missing ones visible, because an empty cell is obvious and an undrawn screen is not.

**Failure two: the promise that was never costed.** "The assistant will say when it is not sure" and "users can always correct it" both pass a review and neither is a requirement. One needs a measured threshold and a declared refusal rate; the other needs a control somebody can actually draw, which for a paragraph of text is harder than it sounds. This sheet turns each into a row with a clause reference, a control and a recorded signal, which is why the honest version of some rows reads "we cannot do this yet" instead of passing silently.

## How to use it

- **Draft it in the spec review, not after it.** Every cell traces to a clause. Drafting it alongside the spec finds the clauses that have no user-visible consequence, which usually means they were written for the document rather than for the product.
- **Enumerate states from the failure list first, then add the happy path.** Starting from the confident answer produces four states. Starting from the failure modes produces the ones that generate tickets.
- **Bring support to the review with last month's themes and their counts.** A state that already generates tickets under the old product will generate them under the new one, and the count tells you how much copy work it deserves.
- **Re-read it the week after any model or prompt change**, because a model that becomes more willing to answer silently reduces the number of users who ever see the refusal state, and nobody gets a ticket about a state that stopped appearing.
- **When a state's correction cell cannot be filled, do not fill it.** An undrawable correction is evidence about the output shape, not a gap in the sheet. Leave it empty and take it back to the spec.
- **Expect at least one row to say the feature is not approved.** If every row is shippable, either the feature is unusually simple or the sheet has been written to pass.

## The filled example: Pocketwise, December 2026

The feature is **Ask Pocketwise**, the natural-language answer surface. Its specification exists and ends "specified, not approved to ship": two consent conditions from the data work are open and the build-or-buy work found no road this quarter. The copy sheet is written anyway, for the same reason the spec was - it says precisely what the product would be, and two of its rows are what make the open questions concrete.

### States, copy and controls

| # | State | What triggers it | The exact copy | What the user can do | What is recorded |
|---|---|---|---|---|---|
| S1 | Answer, above the line | Model answers and all source transactions are available | "You spent ₹8,400 on Food and dining in November." + "From 31 transactions" | Open the 31; change the category on any of them | Which source rows were opened; any category changed |
| S2 | Answer, partly sourced | Some source rows were categorised by the model rather than the merchant list | As S1, plus "4 of these were categorised automatically" | As S1; the 4 are marked in the list | Which of the 4 were corrected |
| S3 | Below the line | Confidence below the measured threshold | "I could not answer that from your transactions." + "Here is what I found: 31 transactions tagged Food and dining in November." | Open the list; ask a different question | The question text; that the threshold was not met |
| S4 | Refusal, by design | Question asks for advice, a recommendation or a prediction | "I can tell you what you have spent. I cannot tell you what to do with it." | Open the related spending screen | The question, classified into a refusal reason |
| S5 | No data | No transaction matches the question's scope | "There are no transactions in October tagged Rent and housing." | Change the month or the category; add a transaction | The empty query, with its scope |
| S6 | Outage | Model unavailable or times out | "This is not available right now. Your spending screens are unaffected." | Go to the spending screens | Counted; no user-visible error code |
| S7 | Off-list or malformed answer | Guardrail discards the response | Rendered as S6 | As S6 | The discarded response, logged for Arjun Velayudhan's weekly report |

**Evidence line for S4.** "Asked for advice" is one of the ten November ticket themes at 300 of 6,610 tickets; the refusal exists because this question is already being asked at volume, not because a reviewer imagined it. Refusal wording agreed with Shalini Iyer, 18 December 2026.

**Evidence line for S3.** The threshold is measured by Tara Mukhopadhyay against labelled data before launch; the copy for S3 is written so that it stays true whatever value that measurement produces, which is why it names no number.

### The correction path, per state

| State | The control | What it yields | Why not something richer |
|---|---|---|---|
| S1, S2 | Change the category on a source transaction | A labelled example, identical in shape to the 541,000 corrections made by 74,000 users in November | A free-text "this answer is wrong" yields a bare negative that cannot be turned into a test case |
| S3, S5 | None. The product declined; there is nothing to correct | Nothing, by design | Asking the user to rate a refusal interrupts them to confirm something already recorded |
| S4 | Report that the refusal was wrong, from a list of three reasons | A count per reason, read weekly by the PM | An open box here collects complaints about the policy, which is not a design decision |
| S6, S7 | None | Nothing | A user who met an outage has no information you do not already have |

**The row that cannot be filled, and why it stays empty.** There is no control that corrects the sentence itself. A category has ten possible right answers and a tap; a paragraph has no closed answer space, so the correctable object is the source list, not the prose. That is a finding about the output shape and it belongs in the spec, which is where it was sent.

### Feedback capture, and what it is not

Active capture in this sheet is one control in one state: the three refusal reasons in S4. Everything else is passive - corrections to source rows, which the product already receives at scale and which cost the user nothing extra.

**Evidence line.** November: 541,000 corrections from 74,000 users, about eighteen in every hundred monthly actives. That stream is the reason no thumbs-down control appears anywhere on this sheet. What the collected corrections may be used for beyond fixing the user's own screen is **not settled by this document**: the consent position is scoped and conditional, both of its conditions are open, and nothing here closes either. The measurement set built from any of this material belongs to the evaluation module and has its own owner.

### The same sheet, for the feature that is shipping

Smart categorisation has three user-visible states rather than seven, and the sheet is worth doing anyway because the third is the one that generates tickets.

| # | State | The exact copy | What the user can do |
|---|---|---|---|
| C1 | Suggested, above the line | The category, with "suggested" alongside it | Tap to change; the change is permanent |
| C2 | Below the line | "Not matched yet" + a "set a category" control | Set one from the ten |
| C3 | Set by the user | The category, with no "suggested" mark | Change it again; no model run may overwrite it |

**Evidence line for C2.** "Nothing categorised" is 870 of 6,610 November tickets. The copy for C2 exists because a bare blank is the message that produced them.

## The blank you copy

```text
INTERACTION SPEC AND COPY SHEET        <product>, <feature>, <date>, v<n>
================================================================================
FEATURE     "<the output a user sees>"
STATUS      drafting / in review / approved / SPECIFIED, NOT APPROVED
OWNERS      PM <name>   design <name>   support <name>   data <name>
SPEC        <the feature spec this traces to>, v<n>, <date>
================================================================================
1 STATES          start from the spec's failure list, not from the happy path
  id  state            trigger (a condition, not a mood)     spec clause
  S1  <confident>      <...>                                 <id>
  S2  <...>            <...>                                 <id>
  S3  <below the line> <...>                                 <id>
  S4  <refusal>        <...>                                 <id>
  S5  <no data>        <...>                                 <id>
  S6  <outage>         <...>                                 <id>
  S7  <guardrail hit>  <...>                                 <id>
  MINIMUM SET: confident, unsure, refusal, no data, outage, guardrail
  any state with no spec clause is a state nobody decided
================================================================================
2 COPY, PER STATE          exact words. not "something like". not a tone note
  S<n>  on screen   "<...>"
        the source  "<what it was built from, openable>"  or NONE, and why
        forbidden   <words this state may never use: an apology with no repair,
                     a number nobody measured, the name of the technology>
  TEST: would this sentence still be true if the model were replaced tomorrow?
================================================================================
3 CONTROLS AND CORRECTION, PER STATE
  S<n>  what the user can do next   <...>          taps <n>
        the correction control      <...>          or NONE, and why
        move it produces            edit / undo / reject / re-ask / none
        does it yield a labelled example?   yes / no
        IF THE CONTROL CANNOT BE DRAWN: leave blank, and raise the OUTPUT SHAPE
                                        with the spec owner. Do not invent one.
================================================================================
4 WHAT IS RECORDED, PER STATE
  S<n>  recorded <...>    read by <name>, <how often>, for <what decision>
        anything recorded that nobody reads is deleted from this row
  ACTIVE CAPTURE LEDGER   total questions this feature asks users: <n>
        <n> should be 0 or 1. Each one needs a reader and a decision.
================================================================================
5 PERMANENCE
  which states produce a user-set value?   <...>
  can any later run overwrite it?          yes / no   <- if yes, STOP
  does a user-set value look different on screen?   <the visible difference>
================================================================================
6 OPEN AND NOT APPROVED
  states we cannot ship            <ids>   because <...>
  permission to use what is recorded beyond this user's own screen
      status <open / closed>   owner <name>   this document closes nothing
================================================================================
SIGN-OFF   PM / design / support / compliance, each with a date.
           Support signing is not a courtesy: they answer these states.
================================================================================
```

## Self-check

- [ ] **Every state has a trigger written as a condition**, not as "when the model is unsure".
- [ ] **The minimum six states are present** - confident, unsure, refusal, no data, outage, guardrail hit - or an absent one is named and explained.
- [ ] **Every state cites a spec clause**, and any state without one has been taken back to the spec owner.
- [ ] **The copy is the exact words**, with no "or similar" and no tone notes standing in for sentences.
- [ ] **No state's copy contains a number that has not been measured** on a named sample.
- [ ] **Every sentence survives the swap test**: replace the model tomorrow and nothing on the sheet becomes false.
- [ ] **Each state names what the user can do next**, with a tap count, including the states where the answer is "leave".
- [ ] **Every correction control names the move it produces** and whether it yields a labelled example.
- [ ] **Any correction cell that could not be filled is empty**, with the output-shape question raised, rather than filled with a free-text box.
- [ ] **The active-capture ledger has at most one question in it**, with a named reader and the decision it feeds.
- [ ] **A user-set value cannot be overwritten and looks different on screen**, and the sheet says where both are guaranteed.
- [ ] **The sheet says what it does not settle**, including any open permission for using what it records.

## Stretch goal

Fill the sheet for a feature whose output arrives when the user is not present - a notification, a weekly summary, a background job that changes a screen overnight.

**Expected result:** two things should break and one should get easier. The correction column breaks first, because the user meets the output hours after the product committed to it, so "undo" has to cover an action rather than a suggestion and the permanence row acquires a time dimension nobody wrote down. The outage state breaks second, and in an instructive way: there is no screen to show a message on, so the honest states are "it arrives late", "it does not arrive" and "it arrives wrong", and only the third has any copy at all. What gets easier is the unsure state, because a product that is not being watched can decline to send, which costs the user nothing and is the cheapest honest state there is. The failure mode to avoid is a sheet that lists one state called "sent" and one called "error". That is an interface with two cells and a support queue with ten themes, and the gap between those two numbers is the whole reason this document exists.
