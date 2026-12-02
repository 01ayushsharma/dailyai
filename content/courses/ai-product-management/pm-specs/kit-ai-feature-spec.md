> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one document: the AI feature spec for a single named feature, carrying six sections - problem, behaviour examples, acceptance thresholds, failure modes and fallbacks, human review and guardrails, and out of scope. What leaves the room is a document engineering can build from, design can draw from, compliance can object to specifically, and a data scientist can measure against twice.

It takes about a day once the behaviour table exists, plus two reviews: one with engineering and data science on the thresholds, one with compliance on the review clauses and guardrails. Add a day if the table does not exist yet, because it is built from tickets and research notes, not at a desk.

This is stage four of the eight stages made physical. The four kits before it asked whether a model belongs here, which candidate deserves the quarter, whether the data can carry it and where the model comes from. This one asks what is left: what exactly are we building, and what happens when it is wrong. Module 17 builds its pack around this spec.

## Why this kit, not something heavier

A senior engineer will say this is a design document with product vocabulary bolted on. A senior product manager will say the company already has a PRD template. Two failure modes answer both, and both are the product manager's to prevent.

**Failure one: the document that stops being true in March.** A normal PRD describes what the software does, and for software that guesses that description has a shelf life of one model version. The moment the provider retires a version - on their calendar, not yours - every output-shaped sentence becomes false and nobody can tell whether the replacement is acceptable. The acceptance and behaviour sections are the fix: they are the only parts of the document that can be re-run.

**Failure two: the safety promise nobody priced.** "A human reviews the low-confidence cases" and "we will never give financial advice" both sail through review and neither is a requirement. One is a headcount nobody costed and the other is a sentence in a prompt. This document makes the first a number of items a day with a named person, and the second a rule in code with a test, which is why compliance can sign it and why it still means something after the model changes.

## How to use it

- **One feature, named as an output a user sees.** "Smart categorisation" is a project. "The category shown for a transaction the pattern table leaves blank" is a feature you can specify.
- **Draft sections 2 and 4 before section 3.** Thresholds argued before the behaviour table and the failure list exist become arguments about adjectives. With the table in the room they become arguments about rows, which finish.
- **Take it to compliance after the guardrails are written.** A guardrail with an implementation site and a test gets a specific objection; an intention gets a general one, and a general objection cannot be closed.
- **Re-run section 3 on every model or prompt change, and date the result inside the document.** A spec with one dated measurement in it is a historical record; a spec with four is a control.
- **When nothing changes between versions, say what was re-measured anyway.** An unchanged acceptance section after a model swap is only reassuring if somebody re-ran it.
- **Expect at least one section to say "not approved".** A spec that cannot produce that outcome is a plan with headings.

## The filled example: Pocketwise, December 2026

### Section 1. Problem, user and scope

| Field | Value |
|---|---|
| Feature | The category shown for a transaction the pattern table leaves blank |
| The failure it addresses | 4.5 million transactions a month, 18.5 per cent of 24.3 million, show as Uncategorised |
| Who feels it | R3, who said "I trust the total. I do not trust the breakdown"; 74,000 users made 541,000 corrections in November |
| Today's baseline | Rules right on 362 of 500 sample rows (72.4 per cent); 45 wrong (9 per cent); 93 uncategorised |
| In scope | Predicting one of the ten eval-sheet categories for rows the rules leave blank |
| Out of scope | Changing a category a user has set; any category outside the ten; anything shown as advice |
| Evidence line | Analytics table and eval sheet, November 2026. Illustrative figures, course canon |

### Section 2. Behaviour examples

The twenty-row contract table from this module's behaviour lesson is attached and is part of the spec. Its rows are indexed here by kind, because that is what a reviewer reads:

| Kind | Rows | Owner who agreed | Date |
|---|---|---|---|
| The obvious | 1, 3, 4, 10, 15 | Arjun Velayudhan | 16 Dec 2026 |
| The genuinely ambiguous | 2, 6, 8, 11, 13, 16, 17 | Tara Mukhopadhyay | 16 Dec 2026 |
| The out of scope | 9, 12, 19 | Shalini Iyer | 18 Dec 2026 |
| The empty and the broken | 7, 20 | Arjun Velayudhan | 16 Dec 2026 |
| The costly confusion | 5, 14 | Felix Noronha, from ticket theme "wrong category", 1,180 in November | 17 Dec 2026 |
| The hostile | 18 | Shalini Iyer | 18 Dec 2026 |

That is all twenty rows accounted for, which is the point of indexing them. A separate held sample, built to cover the same six kinds, is owned by Tara Mukhopadhyay and is not published with this document. Any new contract row obliges a matching addition to the held sample in the same week.

### Section 3. Acceptance thresholds

| # | Threshold | The number, with its denominator | Measured | Behaviour below |
|---|---|---|---|---|
| T1 | Quality bar | right on at least 70 per cent of the sample rows the rules leave blank | Tara, held sample, before launch | Does not launch; the pattern table continues |
| T2 | Error ceiling | wrong on no more than 10 per cent of those rows | Tara, held sample, before launch | Does not launch, even if T1 passed. **This number does not move** |
| T3 | Coverage | predicts on at least 85 per cent of rows offered | Tara, held sample, before launch | Launches; uncovered rows stay Uncategorised |
| T4 | Cost | no more than ₹20,000 of model spend a month | Live, weekly, Arjun | Stops calling the model same day; rules carry everything; PM paged |
| T5 | Availability | the model answers 99 per cent of calls in a month | Live, weekly, Arjun | New transactions stay Uncategorised and are retried. No error state |

**Bands, written before the measurement.** At 70 per cent or above with T2 met, it launches to everyone. Between 60 and 70 with T2 met, it launches showing a category only above the confidence line and leaving the rest Uncategorised. Below 60, or T2 missed at any score, it does not launch. Agreed with Rukmini Deshpande, 19 Dec 2026, and in the board pack as three bands rather than one number.

**Evidence line for T4:** 4.5 million transactions at ₹0.0030 each is ₹13,500 a month on the course cost sheet, so the ceiling allows roughly a 50 per cent rise in volume before anyone decides anything. Illustrative; published model prices change often and vary by provider.

### Section 4. Failure modes and fallbacks

| Failure mode | What the user gets instead | Who is told |
|---|---|---|
| Model confidence below the line | Transaction stays Uncategorised, as today | Nobody; counted daily |
| Model returns a category outside the ten | Uncategorised, and the response is logged | Arjun, on the weekly report |
| Model unavailable or times out | Uncategorised, retried within 24 hours | Nobody below 1 per cent of calls; Arjun above |
| Cost ceiling crossed | Pattern table only, model calls stop the same day | PM paged |
| Confident and wrong | The user corrects it in a tap; the correction is never overwritten | The correction loop, and the daily audit sample |
| Transaction above ₹50,000 | Never auto-categorised at all. GR-1 | Nobody; by design |

### Section 5. Human review and guardrails

**Review clause RC-1.** Shape: audit, after. Trigger: the thirty oldest items below the confidence line each day - a fixed count, not a percentage, so the clause does not become a hiring plan when the feature succeeds. Reviewer: one of the two support analysts, 2 hours a day, about ₹660 at ₹22 an item. They see the merchant string, the amount, the model's category and the user's correction if there is one. They may mark a category wrong and may suppress it; they may not compose a replacement category outside the ten. Window: 24 hours. If nobody looks, items stay as shown and are counted as unreviewed on the weekly report, owner Arjun Velayudhan; if that count is non-zero two weeks running, the confidence line moves rather than the queue growing. Result goes to the correction loop and, for anything novel, to a new row in the contract table.

**Guardrails.** GR-1 to GR-5 as written in this module's human-in-the-loop lesson, each with an implementation site and a test, and each re-tested on every model change. Agreed with Shalini Iyer on 18 December 2026. GR-5 - merchant string and amount only, no identifier, no balance - narrows what leaves the account to the two fields the feature needs, and is recorded as doing exactly that and no more: module 4's consent position stays scoped and conditional, both of its conditions are open, and this clause closes neither of them.

### Section 6. Out of scope, and not yet

Ask Pocketwise is specified on the same six sections and reaches a different end. Its behaviour table needs a refusal shape the categoriser does not have; its thresholds carry a ceiling on confidently wrong answers and a declared refusal rate; its review clause is a 2 per cent sampled audit at about ₹1.31 lakh a month against ₹2.79 lakh of model spend, because a gate at 296,600 answers a month would be ₹65.25 lakh and about 124 analysts. All of that is written. The spec then ends:

> **Status: specified, not approved to ship.** Two conditions from the data work are open - a notice sentence and a deletion path that reaches the training extract - and the build/buy matrix found no road, because no one has yet asked whether a user's own transaction records may be sent to a third party at answer time. Owner: you. Due 15 January 2027. No estimate is given for this feature until both are closed.

That is the section people skip and the one that earns the document: a spec whose honest output is "not yet, and here is precisely what would have to be true" has done more work than one that produces a date.

## The blank you copy

```text
AI FEATURE SPEC                        <product>, <feature>, <date>, v<n>
================================================================================
FEATURE     "<the output a user sees, never a project name>"
STATUS      drafting / in review / approved / SPECIFIED, NOT APPROVED
OWNERS      PM <name>   eng <name>   data <name>   design <name>   risk <name>
================================================================================
1 PROBLEM, USER AND SCOPE
  the failure        <one sentence with a number and its denominator in it>
  who feels it       <research participant code or ticket theme + count>
  today's baseline   <what the non-model path achieves now, on what sample>
  in scope           <the one output, and the inputs it is offered>
  out of scope       <what it will not attempt - at least three lines>
================================================================================
2 BEHAVIOUR EXAMPLES                       (the table is attached and is part
                                            of this spec; this is the index)
  kind                    rows      agreed by          date
  the obvious             <...>     <name>             <...>
  the genuinely ambiguous <...>     <name>             <...>
  the out of scope        <...>     <name>             <...>
  the empty / broken      <...>     <name>             <...>
  the costly confusion    <...>     <name>             <...>
  the hostile             <...>     <name>             <...>
  ROW SHAPES ARE         MUST / SHOULD / ACCEPTABLE SET / MUST NOT
  HELD SAMPLE            owner <name>   not published   covers the same kinds
================================================================================
3 ACCEPTANCE THRESHOLDS                    (one row per threshold; five is
                                            the usual number)
  id  kind          number + denominator     measured by/when   below the line
  T1  quality       <n>% of <what>, <sample> <name>, <when>     <behaviour>
  T2  error ceiling <n>% of <what>, <sample> <name>, <when>     <behaviour>
  T3  coverage      <n>% of <what>           <name>, <when>     <behaviour>
  T4  cost          <amount>/month at <vol>  <name>, live       <behaviour>
  T5  availability  <n>% of calls            <name>, live       <behaviour>
  BANDS, WRITTEN BEFORE THE MEASUREMENT
    <value>+        -> <full behaviour>
    <value>-<value> -> <the smaller, honest product>
    below <value>   -> <does not launch; what runs instead>
    NEVER MOVES     <which threshold, and the reason it is fixed>
  RE-RUN TRIGGER    any model change, prompt change or sample change
  LAST RUN          <date>   result <...>   by <name>
================================================================================
4 FAILURE MODES AND FALLBACKS
  failure mode              what the user gets instead        who is told
  <condition>               <behaviour, not an error message> <name/nobody>
  ... one row per mode.  AT MINIMUM: below the line, off-list output, model
  unavailable, cost ceiling crossed, confident and wrong, out-of-bounds input
================================================================================
5 HUMAN REVIEW AND GUARDRAILS
  RC-<n>  shape  gate / audit / escalation / user
          trigger <condition with a number>   volume <n>/day  cost <amount>/mo
          sees <...>   may do <...>   MAY NOT do <...>
          window <n> hours   if nobody looks <...>   escalates to <name>
          result goes to <...>
  GR-<n>  <the rule, in one sentence, always true>
          lives in <application code / request construction / after the call>
          tested by <the test, runnable without a model>
          NOT a prompt line.  a prompt line may exist as well, and is not this
================================================================================
6 OUT OF SCOPE, AND NOT YET
  not attempted      <...>
  blocked on         <the open question>  owner <name>  due <date>
  "no estimate is given for this feature until the above are closed"
================================================================================
SIGN-OFF   <name>/<role>/<date> for each owner above.  A missing signature is
           an open item, not a formality.
================================================================================
```

## Self-check

- [ ] **The feature is named as an output a user sees**, and the failure sentence contains a number with its denominator.
- [ ] **No sentence in the document quotes a model output** as a requirement. Search the draft for quotation marks.
- [ ] **Every row of the behaviour table carries a shape** - must, should, acceptable set or must not - and a named person who agreed or refused it.
- [ ] **All six kinds of row are present**, or an empty kind is named and explained.
- [ ] **A held sample exists, has an owner, and is not published** with the document.
- [ ] **Every threshold states its denominator and its sample**, not a bare percentage.
- [ ] **Every threshold has a behaviour written underneath it**, including the two that are crossed in production rather than before launch.
- [ ] **The bands were written before the measurement**, and the document says which threshold never moves and why.
- [ ] **Every review clause names what the reviewer may not do**, the window, and what happens when nobody looks.
- [ ] **Review volume is a fixed count with a cost**, not a percentage, for any feature whose traffic can grow.
- [ ] **Every guardrail names where it lives and the test that proves it**, and no guardrail exists only as a prompt line.
- [ ] **The out-of-scope section can produce "not approved"**, with the open question, its owner and its date.

## Stretch goal

Write section 3 for a second feature on the same product where a wrong answer cannot be undone in a tap - a bill the product pays, a message it sends, a figure it files. Keep the same five thresholds and change only the numbers and the behaviours underneath them.

**Expected result:** two things should move a long way and one should not move at all. The error ceiling becomes the governing threshold and the quality bar becomes secondary, because an unrecoverable wrong answer is not traded off against a higher average; and the behaviour below the line stops being "show nothing" and becomes "a person decides", which drags the review clause from an audit to a gate and puts a real headcount in section 5. What must not move is the method: still a number with a denominator, still a named sample, still a behaviour written underneath. The failure mode to avoid is a section 3 reaching for a very high quality bar - 99 per cent of something - with nothing written below the line. It reads as caution and specifies nothing: at 98.6 per cent on the day, the document is silent and the decision is made by whoever is in the room.
