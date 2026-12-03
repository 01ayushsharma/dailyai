> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheets are the deliverable.

## Goal

Produce two documents for one named AI feature: a risk register and a one-page model card. The register lists what could go wrong, how likely and how bad each item is, who owns it and what is being done about it, including the items nobody can close this quarter. The model card says, on one page, what the model is for, what it is not for, what it was checked on and where it is known to be weak. What leaves the room is something compliance can sign against, support can read before a complaint lands, and the next PM can inherit without a handover meeting.

It takes about half a day if the earlier work exists: the slice sheet from lesson two, the safety review agenda from lesson three and the obligation map from lesson four. Add a day if it does not, because the register is built from those, not from a blank page.

## Why this kit, not something heavier

Large organisations run risk frameworks with dozens of controls and a committee. That is not wrong, but a team of fifteen will fill it in once and never open it again. A register that fits on one screen and gets read at every safety review does more work than a complete one in a shared drive. The model card is kept to one page for the same reason: the people who most need it, support and compliance, will not read four.

The register has one rule that the heavier versions often lose: an item that is open stays open, in writing, with the reason. A register where everything is green is a register nobody believes.

## How to use it

1. Pick one feature. A register for "our AI" is too vague to own.
2. Pull rows from the three earlier sheets: every failing slice, every hard line, every obligation marked "not settled".
3. Score likelihood and impact as High, Medium or Low, and write one sentence on why. Do not multiply them into a number; the sentence is what gets argued about.
4. Give every row a named owner, not a team.
5. Write the mitigation as something that will happen, with a date, or write "none this quarter" and the reason.
6. Review it at every safety review. Change the date at the top when you do.

## The filled example: Pocketwise, December 2026

### Risk register: Ask Pocketwise

Ask Pocketwise is the question-answering assistant. Its position is inherited from module 5: no road to build it this quarter. The register exists anyway, because the decision to wait is itself a risk decision and should be written down.

| Risk | Likelihood | Impact | Owner | Mitigation | Status |
|---|---|---|---|---|---|
| Answer reads as investment advice | Medium: 300 advice tickets show users ask for it | High: SEBI Investment Advisers rules; user acts on it | Shalini Iyer | Hard line: never recommends where to put, invest or move money; refusal tested on all 300 | Designed, not built |
| Training extract holds data the user deleted | Unknown: deletion path does not reach the extract | High: breaks the scoped consent | Arjun Velayudhan | None this quarter; deletion path is a condition of consent | Open (module 4) |
| Users not told their data trains the model | Certain until fixed | Medium | Dhruv Bhatia | Notice sentence, the second unmet consent condition | Open (module 4) |
| Answers worse for Income and Transfers questions | High: those categories fail the fairness line | Medium | Tara Mukhopadhyay | Slice sheet run on every eval; no launch while a slice fails | Open |
| Confident wrong figure in an answer | Medium | Medium | Tara Mukhopadhyay | Guardrails GR-1 to GR-6 from module 6 | Designed |
| No route to build this quarter | Certain | Low: nothing shipped, nothing harmed | Rukmini Deshpande | Revisit at next planning; no workaround build | Open (module 5) |

Three rows are open, and they stay open on this register until the conditions they depend on are met. A row is not closed because the meeting ran long.

### Model card: smart categorisation

| Field | Entry |
|---|---|
| Purpose | Suggest a spending category for each transaction; the user can correct it |
| Not for | Credit decisions, eligibility, any ranking of users |
| Inputs | Merchant text, amount, date; no language, city or other profile fields |
| Checked on | 500 labelled transactions; 362 right, 45 wrong, 93 uncategorised (72.4% right) |
| Label quality | Two labellers agreed on 437 of 500 (87.4%); 27 disagreements were Groceries vs Food |
| Known weak slices | Income 0 of 20 right; Transfers 15 of 42 (35.7%); both below the fairness line of 36.2% |
| Human role | User corrects; no gate before display |
| Owner and review | Tara Mukhopadhyay; re-run at every model change |
| Last updated | December 2026 |

The "Not for" line does the most work. It is what stops the categoriser quietly becoming an input to something the obligation map would call high risk.

Two things in the filled example are deliberate. First, the register is for a feature that is not being built. That looks odd until you notice that the open consent conditions and the advice line do not go away because the roadmap moved; whoever picks Ask Pocketwise up next quarter starts from these rows rather than from a blank page. Second, the model card states its weak slices in counts, not adjectives. "Weaker on income" invites a debate about how much weaker. "0 of 20" ends it, and tells the reader that 20 is a small slice, which is its own caveat.

Notice also what the card leaves out: accuracy on the whole set is there, but there is no claim that the model is fair. The card reports which slices failed the fairness line. Whether that is acceptable is a decision, and decisions belong on the register, with an owner.

## The blank you copy

```text
RISK REGISTER                                             Feature: ________________
Last reviewed: ____________                               Reviewed by: ____________

Risk | Likelihood (H/M/L + why) | Impact (H/M/L + why) | Owner | Mitigation + date | Status
-----|--------------------------|----------------------|-------|-------------------|-------
     |                          |                      |       |                   |
     |                          |                      |       |                   |
     |                          |                      |       |                   |
     |                          |                      |       |                   |
```

```text
MODEL CARD                                                  Model: ________________

Purpose:            ______________________________________________________________
Not for:            ______________________________________________________________
Inputs:             ______________________________________________________________
Checked on:         ______________________________________________________________
Label quality:      ______________________________________________________________
Known weak slices:  ______________________________________________________________
Human role:         ______________________________________________________________
Owner and review:   ______________________________________________________________
Last updated:       ______________________________________________________________
```

## Self-check

- Does every register row have a named person, not a team?
- Is every likelihood and impact backed by one sentence of reason?
- Does every failing slice from your slice sheet appear as a row?
- Does every hard line from your safety review appear as a row?
- Is anything marked closed that depends on a condition nobody has met?
- Is at least one row honestly open, with a reason?
- Does every mitigation have a date or say "none this quarter"?
- Does the model card name a "Not for" use that someone might plausibly try?
- Does the card list every input, so a reader can ask whether each is necessary?
- Would support understand the card without asking you?

## Stretch goal

Take one input listed on your model card and write the necessity sentence for it: what this field does for this purpose that nothing else does. If you cannot write it, raise a row on the register proposing to remove the field, owned by you, and bring it to the next safety review.
