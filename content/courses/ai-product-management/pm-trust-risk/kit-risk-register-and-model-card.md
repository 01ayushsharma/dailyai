> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheets are the deliverable.

## Goal

Produce two documents for one named AI feature: a risk register and a one-page model card. The register lists what could go wrong, how likely and how bad each item is, who owns it and what is being done about it, including the items nobody can close this quarter. The model card says, on one page, what the model is for, what it is not for, what it was checked on and where it is known to be weak. What leaves the room is something compliance can sign against, support can read before a complaint lands, and the next PM can inherit without a handover meeting.

It takes about half a day if the earlier work exists: the slice sheet from lesson two, the safety review agenda from lesson three and the obligation map from lesson four. Add a day if it does not, because the register is built from those, not from a blank page.

## Why this kit, not something heavier

Large organisations run risk frameworks with dozens of controls and a committee. That is not wrong, but a small product team will fill one in once and never open it again. A register that fits on one screen and gets read at every safety review does more work than a complete one in a shared drive. The model card is kept to one page for the same reason: the people who most need it, support and compliance, will not read four. Two failure modes are what the light version prevents.

**The risk that closed itself.** A row is marked done because the meeting moved on, not because the condition behind it was met, and six months later nobody can say who decided it was safe. The register's rule against that is simple: an item that is open stays open, in writing, with the reason and the condition that would close it. A register where everything is green is a register nobody believes.

**The model that drifted into a new job.** A categoriser built to sort a user's own spending becomes, a year later, an input to a ranking of users, and nobody re-asks the questions the first use answered. The model card's "Not for" line and its list of inputs are what a later reader trips over before that happens.

## How to use it

- Draft both documents for one feature, never for "our AI", once the slice sheet, the safety review agenda and the obligation map exist; pull a row from every failing slice, every hard line and every obligation marked "not settled".
- Have the line owners in the room when it is first filled: compliance for regulated rows, engineering for data rows, the data scientist for slices. A row whose owner was not there is not owned yet.
- Score likelihood and impact as High, Medium or Low, each with one sentence of reason; do not multiply them into a number, because the sentence is what gets argued about. Write every mitigation as an action with a date, or "none this quarter" with the reason, and give it one named person, never a team.
- Re-run it at every safety review and every model change, and change the date at the top when you do.
- If nothing moves between two reviews, read that as a finding: either the open rows have no real owner, or their conditions depend on a decision nobody has scheduled.

## The filled example: Pocketwise, December 2026

### Risk register: Ask Pocketwise

Ask Pocketwise is the question-answering assistant. Its position is inherited from module 5: no road to build it this quarter. The register exists anyway, because the decision to wait is itself a risk decision and should be written down. Last reviewed 18 December 2026 by you and Shalini Iyer; next review at January planning.

| Risk | Likelihood | Impact | Owner | Mitigation | Status |
|---|---|---|---|---|---|
| Answer reads as investment advice | Medium: 300 of November's 6,610 tickets already ask the app for advice | High: a user may act on it, and SEBI's Investment Advisers Regulations are where Shalini starts | Shalini Iyer | Hard line "never recommends where to put, invest or move money"; refusal to be red-teamed with the 300 advice tickets at the spec review | Designed, not built |
| Training extract holds data the user deleted | Unknown: the deletion path does not yet reach the extract, so nobody can count it | High: breaks the scoped consent | Arjun Velayudhan | None this quarter; the deletion path is a consent condition and must close before any training run | Open (module 4) |
| Users not told their corrections train the model | Certain until the notice sentence ships | Medium: no model trains on them yet, but nothing may until it ships | You | Notice sentence, the second unmet consent condition; before any training run | Open (module 4) |
| Answers weakest on Income and Transfers | High: the current rules fail the fairness line there today, 0 of 20 and 15 of 42 | Medium: these are the users with two financial lives, like R2 | Tara Mukhopadhyay | Slice sheet run on every eval; no launch while a slice fails | Open |
| Confident wrong figure in an answer | Medium: every figure in an answer is generated text until checked | Medium: R6 left over one wrong figure | Tara Mukhopadhyay | Guardrail GR-6 from module 6: an untraceable figure suppresses the answer | Designed |
| No route to build this quarter | Certain: module 5's matrix | Low: nothing shipped, nothing harmed | Rukmini Deshpande | Revisit at January planning; no workaround build | Open (module 5) |

Four rows are open, and they stay open on this register until the conditions they depend on are met. A row is not closed because the meeting ran long.

### Model card: smart categorisation

The model has not been evaluated yet; module 8 does that. Until it is, the card carries the baseline it has to beat, labelled as the current rules' numbers, not the model's.

| Field | Entry |
|---|---|
| Purpose | Suggest a spending category for each transaction; the user can correct it |
| Not for | Credit decisions, eligibility, any ranking of users |
| Inputs | Merchant text and amount only (GR-5); no language, city or other profile fields |
| Baseline to beat | Current pattern-table rules on 500 labelled November transactions: 362 right, 45 wrong, 93 uncategorised (72.4% right) |
| Label quality | Two labellers agreed on 437 of 500 (87.4%); 27 disagreements were Groceries vs Food and dining |
| Known weak slices (rules) | Income 0 of 20 right; Transfers 15 of 42 (35.7%); both below the fairness line of 36.2% |
| Human role | User corrects; a category the user set is never changed (GR-3) |
| Owner and review | Tara Mukhopadhyay; re-run at every model change |
| Last updated | 18 December 2026 |

The "Not for" line does the most work. It is what stops the categoriser quietly becoming an input to something the obligation map would call high risk.

Two things in the filled example are deliberate. First, the register is for a feature that is not being built. That looks odd until you notice that the open consent conditions and the advice line do not go away because the roadmap moved; whoever picks Ask Pocketwise up next quarter starts from these rows rather than from a blank page. Second, the model card states its weak slices in counts, not adjectives. "Weaker on income" invites a debate about how much weaker. "0 of 20" ends it, and tells the reader that 20 is a small slice, which is its own caveat.

Notice also what the card leaves out: the baseline's overall figure is there, but there is no claim that anything is fair. The card reports which slices failed the fairness line. Whether that is acceptable is a decision, and decisions belong on the register, with an owner.

## The blank you copy

```text
RISK REGISTER                                             Feature: <one feature, never "our AI">
Last reviewed: <date>                                     Reviewed by: <named people>

Risk | Likelihood (H/M/L + why) | Impact (H/M/L + why) | Owner | Mitigation + date | Status
-----|--------------------------|----------------------|-------|-------------------|-------
<risk, one line> | <H/M/L: one sentence why> | <H/M/L: one sentence why> | <one named person> | <action + date, or "none this quarter" + reason> | <open / designed / closed + condition>
```

```text
MODEL CARD                                                  Model: <model and version>

Purpose:            <what it suggests or decides, and who can override it>
Not for:            <a use someone might plausibly try>
Inputs:             <every field, each one you can defend as necessary>
Checked on:         <the set, its size and date; say whether these are the model's numbers or a baseline's>
Label quality:      <agreement between labellers, as a count>
Known weak slices:  <slice: right of total, against the fairness line>
Human role:         <who corrects or gates, and when>
Owner and review:   <one named person; what triggers a re-run>
Last updated:       <date>
```

## Self-check

- [ ] Every register row names one person, not a team.
- [ ] Every likelihood and every impact carries one sentence of reason.
- [ ] Every failing slice from your slice sheet appears as a row.
- [ ] Every hard line from your safety review appears as a row.
- [ ] Nothing is marked closed that depends on a condition nobody has met.
- [ ] At least one row is honestly open, with its reason and the condition that would close it.
- [ ] Every mitigation has a date or says "none this quarter" with the reason.
- [ ] The model card names a "Not for" use that someone might plausibly try.
- [ ] The card lists every input, and each matches what your guardrails let leave the account.
- [ ] Any figure on the card says whether it is the model's or a baseline's.
- [ ] Support can read the card without asking you a question.

## Stretch goal

Take one input listed on your model card and write the necessity sentence for it: what this field does for this purpose that nothing else does. If you cannot write it, raise a row on the register proposing to remove the field, owned by you, and bring it to the next safety review.

**Expected result:** one sentence per input, or one new open row with a date. The failure mode to avoid is the model that drifted into a new job: a field kept "because it might help" is how a categoriser later becomes a ranking of users.