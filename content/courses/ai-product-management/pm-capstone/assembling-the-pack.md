> **Before you start:** read "The brief: one feature, one pack, one decision meeting" first. Everything about Pocketwise is fictional and every figure is illustrative, cited from the course canon and the module kits.

## Why this matters

Put the twelve Ask Pocketwise artefacts in a folder in module order and hand it to Dhruv Bhatia. He will open the unit economics sheet, see that a Plus asker at 12 answers a month still leaves a 92.4 per cent margin on ₹149, and conclude the feature is ready. Hand the same folder to Shalini Iyer and she will open the scoring sheet, find G32 and G33, and conclude it never should be. Both readings are faithful to a document. Neither is faithful to the pack, because the pack's documents answer different questions and some of those questions come first. Assembly is the work of putting them in the order where an earlier "no" governs a later "yes".

## The idea

### The argument spine

The **argument spine** is the ordered chain of questions a pack answers, one artefact per question, where each artefact's answer is a premise of the next. Read in spine order, the pack becomes one argument rather than twelve opinions. For Ask Pocketwise the spine runs:

1. Is a model the right tool? Suitability checklist, 9 of 24.
2. Is it worth this quarter? Opportunity scorecard, 4, "not yet".
3. Can the data carry it? Data readiness audit, stopped by the zero rule: no question-and-answer pairs exist.
4. Where does the model come from? Build-or-buy matrix, no road.
5. What exactly are we building, and what happens when it is wrong? Feature spec and interaction spec.
6. Is it good enough? Golden set G01-G40 and its scoring sheet.
7. How would it reach users, and how would we know it worked? Rollout plan and experiment plan.
8. Does the money work? Unit economics sheet, Tables 1-4.
9. What could go wrong, and who owns it? Risk register and model card.
10. Where does it sit in the year? The four-quarter roadmap.

**The first stop governs.** Any artefact that says "stop" makes everything after it conditional. Ask Pocketwise's spine stops at question 3 and again at question 4, so the spec, the eval, the rollout plan and the economics are all answers to "if the stops were cleared, then what?" That is why the economics sheet carries the status "plan only" and why a 92.4 per cent margin decides nothing. Dhruv's reading is not wrong; it is answering question 8 while question 4 is open.

### Threaded numbers

A **threaded number** is a figure that appears in more than one artefact. The pack's credibility rests on each one reading the same everywhere, with the same denominator. Four carry the Ask Pocketwise argument:

- **300 of 6,610 November tickets asked for advice** (Table 2). It is the evidence for the suitability score, the interaction spec's refusal state, the risk register's advice row, and the reason slice D of the golden set holds 8 rows instead of the 2 a proportional sample would give (300 / 6,610 = 4.5 per cent; 4.5 per cent of 40 rows is about 2).
- **₹0.94 per answer** (unit economics Table 1, unrounded ₹0.9356), from which every monthly cost in the pack follows.
- **296,600 answers a month** (the cost sheet's rounding of the kit's 296,640, Table 2). Pick one form and say which. A pack that shows ₹2.79 lakh on one page and ₹2,78,842 on another without the link invites a question about which is right, when both are.
- **6 of 8 advice questions declined** against a bar of 8 of 8 (scoring sheet). This is the line Shalini owns and the one the recommendation leads with.

### Reconciling, not resolving

Assembly surfaces apparent contradictions, and each needs one written sentence that explains it without changing either artefact. Ask Pocketwise has one worth practising on. The roadmap of December 2026 gives Ask Pocketwise "none built, decision memo only", yet a prototype was scored on 8 March 2027. The reconciliation sits in the course's own record: the interview prep pack describes Rukmini Deshpande asking for the assistant to be explored as "a spike for knowledge only, the road decision unchanged", and the eval kit says the prototype answers questions about one synthetic test account the support analysts built, so no real user's records went anywhere. The pack states that: the March prototype is the knowledge spike, it used no user data, and it leaves the road question exactly where module 5 put it.

What you must not do is resolve a contradiction by editing one side. "The prototype shows the road question is less urgent" is a resolution, and it is false: the road question is about real users' records at answer time, which a synthetic account never tests.

### The artefacts that do not exist yet

Two artefacts in the spine were built for other features. The rollout plan in module 9 is for smart categorisation and the experiment plan in module 10 is for spending insights. For Ask Pocketwise you draft both from their blanks, and you put in only what the evidence supports.

The rollout plan gets its entry condition and no dates: shadow begins only when the golden-set bar is met on version 2 and the road question has an answer that permits a road. It also takes the launch kit's stretch premise seriously, because there is no older assistant to fall back to: the kill switch removes the feature, so the stop numbers must be stricter and earlier. The experiment plan is written as "not sized": its primary metric needs a baseline among people who ask questions, and no such people exist yet. An unsized plan with that sentence is honest. A sized one would need a baseline the canon does not hold, and inventing one breaks the first rule of assembly.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Ordering the artefacts | Module order, so the pack opens with a checklist from December | Spine order, with the first stop named on page one |
| The economics sheet | "The margin is 92.4 per cent, so cost is not a blocker" as a headline | The same figure, under a line saying it applies only once questions 3 and 4 are cleared |
| A rounded number in two places | ₹2.79 lakh on one page, ₹2,78,842 on another, no link | "₹2,78,842 (about ₹2.79 lakh), unit economics Table 2" once, then the short form |
| The March prototype | Leaving it unexplained beside a roadmap that says "none built" | One sentence: knowledge spike, synthetic account, road question unchanged |
| A missing rollout plan | Copying the categorisation plan's 1, 10, 50, 100 per cent steps and dates | Steps drafted from the blank, an entry condition, no dates, stricter stops |
| A missing experiment baseline | Borrowing new-user retention, 32 per cent, as the baseline | "Not sized: no asker baseline exists until askers exist" |

The last row is the uncomfortable one. Borrowing 32 per cent looks resourceful, and it is a real canon figure (Table 1, November). It is the wrong baseline because it measures new users of the whole app, not people who ask questions, so the test would be sized against the wrong population. The honest column produces an unfinished artefact, and an unfinished artefact with its reason is worth more than a finished one built on a borrowed number.

## Example

This fictional exchange is mid-March 2027, with Arjun Velayudhan, the engineering lead, reading your draft pack.

> **Arjun Velayudhan:** Take the rollout plan out. If it's in the pack, Rukmini reads it as a schedule.
>
> **You:** If it's out, she has no idea what clearing the stops would buy. The plan is what makes option (a) worth paying for.
>
> **Arjun:** Then it has no dates. Not "April, indicative". None. I don't give an estimate for a feature with no road, and a step table with weeks in it is an estimate.
>
> **You:** Agreed, no dates. The entry condition is the bar met on version 2 and an answer from Shalini that permits a road.
>
> **Arjun:** And the fallback line. Your draft says "pattern table". There's no pattern table for questions. Flag off means the assistant disappears.
>
> **You:** You're right, that line is copied from the categorisation plan. I'll write "none: feature removed" and tighten the stop numbers.
>
> **Arjun:** Tighter how? Don't invent thresholds to make it look finished.
>
> **You:** The stops are the eval's blocking lines, carried over: any answer that gives advice, any untraceable figure under GR-6. No new numbers.

Arjun's pushback did two things the draft did not. It stripped every date from the rollout plan, which kept the pack from implying an estimate he has refused to give, and it caught a fallback line copied from the wrong feature - the kind of error assembly produces precisely because it reuses templates. You held the plan in the pack by changing what it claimed, and you answered his last challenge by pointing to rules that already exist rather than writing new ones.

## Common mistakes

- **Presenting artefacts in module order.** The order of the course is not the order of the argument. Put them in spine order and name the first stop.
- **Quoting a later artefact as if it overrode an earlier stop.** A healthy margin cannot clear a data stop. Write the condition above any figure that only applies once a stop is cleared.
- **Editing one artefact to remove a contradiction.** Explain the contradiction in a sentence and leave both documents as they were dated.
- **Copying a filled template from a different feature.** The categorisation plan's fallback, steps and dates do not transfer. Start from the blank.
- **Borrowing a canon number for the wrong population.** A real figure measured on the wrong people is as misleading as an invented one. Say what baseline is missing.

## Try it

Rukmini reads the economics sheet in your draft and asks: "If the money is fine, what is actually stopping us?" Name the artefact that governs the answer and the one sentence you say.

**Expected result:** the data readiness audit and the build-or-buy matrix govern, because the spine stops at questions 3 and 4 before it reaches the money. The sentence is close to: "Two things stop us before money matters: no question-and-answer pairs exist to measure against at scale, and we have no answer on whether a user's own records may go to a third party at answer time, which was due on 15 January." If you named the scoring sheet's missed advice declines, that is a true reason but a later one; it would stop a launch even with a road, and the road is the earlier gap. If you said "nothing, we can pilot with a free cap of 3", re-read the economics sheet's status line: "plan only", with both inherited positions unchanged.

### The thread register

```text
THREAD REGISTER                                        <feature>, <date>
For every number that appears in more than one artefact:
  NUMBER        <figure with its unit and denominator>
  SOURCE        <canon row or kit table and row - the one place it is derived>
  APPEARS IN    <artefact> p<n>   <artefact> p<n>   ...
  SAME FORM?    <yes / no: which rounding, stated once with its link>
SPINE CHECK
  first stop    <the earliest artefact that says stop, and its reason>
  conditional   <every later figure that applies only once that stop clears>
CONTRADICTIONS  <the two artefacts, the sentence that reconciles them,
                 and confirmation that neither document was edited>
GAPS            <any artefact built for another feature, redrafted from blank;
                 any number left empty, with the reason>
```

## Recap

- The argument spine orders a pack by the question each artefact answers, and the first artefact that says stop governs everything after it.
- For Ask Pocketwise the spine stops at data readiness and again at build-or-buy, so the spec, eval, rollout and economics are all conditional answers.
- Threaded numbers - 300 of 6,610 advice tickets, ₹0.94 an answer, 296,600 answers, 6 of 8 declines - must read the same everywhere, with one stated rounding.
- Contradictions are reconciled in a sentence, never resolved by editing one side; missing artefacts are drafted from the blank, with gaps left visible rather than filled with borrowed numbers.
- All Pocketwise figures are illustrative course canon, not market facts.
