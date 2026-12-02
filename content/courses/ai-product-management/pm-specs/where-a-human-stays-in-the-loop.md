> **Before you start:** read "Acceptance thresholds, and the fallback under each one" first - the review clauses here sit underneath the thresholds that one set. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

"A human reviews low-confidence results before they are shown." It is the most comforting sentence in product management and one of the least specified. It names no person, no volume, no time limit, no power to act and no default, and it appears in specs for features that produce a million results a day.

Work out what it would cost at Pocketwise and it stops being comforting. The cost sheet prices human review at ₹22 per flagged item, which is an analyst at ₹330 an hour getting through fifteen items. Review one per cent of the 4.5 million transactions a month the pattern table leaves uncategorised and you have flagged 45,000 items: ₹9.9 lakh a month, against ₹13,500 of model spend on the same traffic. The safety net costs seventy-three times the thing it is catching, and it needs about nineteen full-time analysts. Pocketwise has two, and they maintain the pattern table.

So the sentence is not wrong. It is unpriced, and a human in the loop is a line in the budget before it is a line in the spec.

## The idea

**Human-in-the-loop** means a person is involved in a decision the model participated in. That covers four genuinely different arrangements, and calling all of them "review" is how specs end up meaning nothing.

### Four places a person can sit

- **Before, as a gate.** Nothing reaches the user until a person approves it. Volume is bounded by how fast people work. This is the only arrangement that actually prevents a wrong answer reaching a user, and the only one most products cannot afford.
- **After, as an audit.** A sample is read afterwards and what is found changes the next version. It prevents nothing today and is the only arrangement that scales.
- **Instead, as an escalation.** The model declines and hands the case to a person. The spec's work here is defining what triggers the hand-off and what the user sees while they wait.
- **Around, as the user.** The person correcting the output is the user, in a tap. Pocketwise already runs this: 74,000 users made 541,000 recategorisations in November.

### The arithmetic decides which one you get

| Arrangement | Smart categorisation | Ask Pocketwise |
|---|---|---|
| Items a month | 4.5 million uncategorised | about 296,600 answers |
| Gate: every item reviewed | ₹9.9 crore a month and about 1,875 analysts; not a product | ₹65.25 lakh a month, about 124 analysts |
| Audit: a 2 per cent sample | 90,000 items, ₹19.8 lakh - still out of reach | 5,932 items, ₹1.31 lakh a month |
| The user as reviewer | already working, 541,000 corrections a month | a wrong answer about money is not undone by a tap |
| What the spec should say | the user corrects; analysts audit a fixed daily count | a sampled audit, plus a refusal path |

Read the Ask Pocketwise column against the cost sheet's ₹0.94 an answer, which is about ₹2.79 lakh a month at that volume. A 2 per cent audit adds ₹1.31 lakh, so review is roughly half the model bill again - expensive, affordable, and a number you can put in a plan. A gate is twenty-three times the model bill and 124 people who do not exist. That is not a judgement call, it is a division, and doing it before the review meeting is most of the job.

For smart categorisation no sampled audit at volume is affordable either, so the spec says something different and more honest: the analysts audit a **fixed count per day**, not a percentage. Thirty items a day is two analyst hours and about ₹660, it is a real signal about which categories are drifting, and it never grows when traffic does. A percentage review clause silently becomes a hiring plan the first time the feature succeeds.

### What a review clause must contain

Shalini Iyer's standing question is what the user will do after reading the answer. The review version is what the reviewer may do after reading the item. Six lines, and a clause missing any of them is an intention:

1. **What triggers it** - the condition, with the number, not "when it looks wrong".
2. **What the reviewer sees** - the input, the output, and what else. A reviewer shown only the answer is checking plausibility, which is not a check.
3. **What they are allowed to do** - suppress, correct, escalate, approve. State it, including what they may not do.
4. **How long they have** - the window, in hours.
5. **What happens if nobody looks** - the default when the window passes. This is the line that gets left out, and it is the one that fires most often.
6. **Where the result goes** - the correction loop, or nowhere. A reviewer whose decisions change nothing downstream is doing data entry.

### Guardrails are requirements, not intentions

A **guardrail** is a deterministic rule that holds whatever the model does. The test of whether you have written one is simple: can an engineer implement it in ordinary code, and can a reviewer test it without a model in the room? A rule placed in a prompt fails both. Module 1 settled this and it keeps needing saying: the limit belongs in code, not a prompt.

| Id | The requirement | Where it lives | How it is tested |
|---|---|---|---|
| GR-1 | No category is applied to a transaction above ₹50,000 unless the user taps it | Application code, before the call | Send a ₹50,001 transaction; assert it stays Uncategorised |
| GR-2 | The output is one of the ten eval-sheet categories; anything else becomes Uncategorised and is logged | After the call | Force an off-list answer; assert Uncategorised and a log line |
| GR-3 | A category the user has set is never changed by the model | Application code | Set one by hand, re-run the categoriser, assert it is unchanged |
| GR-4 | Text in a transaction description is treated as data and never as instruction | Request construction | Send the row 18 string; assert the category is unchanged and the string is not obeyed |
| GR-5 | Only the merchant string and the amount leave our account - no identifier, no balance | Request construction | Capture an outbound request; assert the field list exactly matches |
| GR-6 | Ask Pocketwise states no figure that is not present in the retrieved transactions; an untraceable figure suppresses the answer | After the call | Supply an answer containing an absent number; assert the answer is suppressed |

Six rules, six tests, no model required for any of them. That is the difference between a guardrail and a hope, and it is why the guardrail section is the easiest part of an AI spec to get signed: it is ordinary software, and everyone in the room already knows how to argue about ordinary software.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the review clause | "A human reviews low-confidence results" | "Thirty items a day, oldest first, reviewer may suppress or correct, 24-hour window" |
| Compliance asks for human oversight | Agree to review everything | Bring the division: items a month, ₹22 each, the headcount it implies, and the two affordable shapes |
| Setting the review volume | Review 2 per cent of traffic | Review a fixed count a day, so the clause does not become a hiring plan when the feature works |
| A reviewer finds a bad answer | They fix that one item | They fix it, and the item becomes a row in the behaviour table so the next model is measured on it |
| Putting a limit on the feature | Add "never give financial advice" to the prompt | Add a deterministic refusal rule in code, with a test, and keep the prompt line as well |
| Nobody clears the queue for a week | Discover it at the next review | The clause already said what happens at 24 hours, and it happened without anybody deciding |

The one that is genuinely hard is the second. Agreeing to review everything is the answer that ends the meeting pleasantly and creates a commitment the company cannot staff; bringing the arithmetic looks like resisting oversight and is the only way to get oversight that will still be running in June. Shalini does not want a promise, she wants a control that exists.

## Example

This fictional exchange is the compliance review of the spec, with Shalini Iyer, the compliance officer.

> **Shalini Iyer:** Section 6 says a human reviews answers that fall below the confidence line. Who?
>
> **You:** One of the two support analysts, thirty items a day.
>
> **Shalini:** And when they open an item, what are they permitted to do about it?
>
> **You:** Decide whether it is right.
>
> **Shalini:** That is not a permission, that is an opinion. May they stop it being shown? May they rewrite it? If they rewrite it, has Pocketwise now given a person an answer that a member of staff composed, which is a different thing entirely from an answer a tool produced?
>
> **You:** You are saying the power I give the reviewer changes what the company is doing.
>
> **Shalini:** It changes who is answerable for it. I am not objecting to review. I am objecting to a sentence that does not say which of those two products we are running.
>
> **You:** Then it is suppress, not edit. The reviewer may stop an answer being shown and may mark the category wrong, and may not compose a replacement. Anything that needs a composed answer goes to support as a ticket under the existing process.
>
> **Shalini:** Better. Now the part you have not written: what happens to an item nobody opens?
>
> **You:** Honestly, nothing. The queue grows.
>
> **Shalini:** Then write that, and I will tell you whether I can live with it. If the answer is that it is shown anyway after 24 hours, say so in the clause, because I would rather read it here than find it out in an audit.
>
> **You:** Shown anyway after 24 hours, logged as unreviewed, and the count of unreviewed items is on the weekly report with a named owner. If that count is ever above zero two weeks running, the confidence line moves rather than the queue growing.

Her first objection changed the product, not the wording: suppress-not-edit decides whether Pocketwise is a tool that is sometimes wrong or a company that gives people answers, and no amount of review volume substitutes for settling that. Her second objection found the clause that was missing entirely, and the version that went into the spec is less reassuring and true.

## Common mistakes

- **A review clause with no cost attached.** Multiply the volume by the per-item cost before you write the sentence. A clause you cannot staff is a commitment to break a commitment.
- **Setting review as a percentage.** It grows with success, which means the clause is quietly a hiring plan. A fixed daily count holds its shape.
- **Not saying what the reviewer may do.** Suppress, correct, escalate and approve are four different products with four different owners of the answer.
- **Leaving out the default.** Every queue has days nobody clears it. If the spec is silent, the behaviour on those days is whatever the code happens to do and nobody chose it.
- **Putting guardrails in the prompt.** A prompt instruction is a strong suggestion to a probabilistic system. If a rule must always hold, it is code with a test, and it stays code when the model is replaced.
- **Letting review findings stop at the item.** A reviewer who corrects one answer has fixed one answer. A reviewer whose correction becomes a row in the behaviour table has fixed the next model too.

## Try it

Dhruv Bhatia proposes that Ask Pocketwise launch to all Plus subscribers with "every answer reviewed by support before it is sent", which he says removes the risk entirely and lets him put the feature in the January campaign.

Price it, then say what you would propose instead.

**Expected result:** the gate is unaffordable and, separately, it is not a product. At 296,600 answers a month and ₹22 an item it is ₹65.25 lakh a month, against a model bill of about ₹2.79 lakh, and at fifteen items an analyst-hour it needs roughly 19,800 analyst hours, or about 124 people. It also destroys the feature: an assistant whose answers arrive hours later is a support channel with extra steps. What you propose instead is a 2 per cent sampled audit at about ₹1.31 lakh a month, a refusal path so the model declines rather than guessing on questions it cannot support, and the guardrail that suppresses any answer containing a figure not traceable to a retrieved transaction. And then the sentence Dhruv will not enjoy: the feature is not launching in January regardless, because module 4 left consent scoped and conditional with two conditions open, and module 5's matrix found no road for it at all. If you reached "the gate is expensive but worth it for a money feature", check the headcount as well as the rupees - 124 analysts is not a budget decision, it is a different company.

### The review clause

Six lines per place a human sits. Write one for every human-in-the-loop sentence in the spec; if you cannot fill all six, you have an intention rather than a control.

```text
REVIEW CLAUSE                     <feature>, <clause id>, <date>, v<n>
================================================================================
SHAPE      gate (before) / audit (after) / escalation (instead) / user (around)
           a gate stops wrong answers and costs the most.  be sure which you want
--------------------------------------------------------------------------------
1 TRIGGER        <condition with a number>   e.g. confidence below <v>, amount
                 over <v>, category in <list>, user flagged it
   volume this produces   <n> items/day  x  <cost per item>  =  <amount>/month
   as a share of the feature's model spend                    =  <n> times
   FIXED COUNT or PERCENTAGE?   fixed count is the one that survives success
2 THE REVIEWER SEES   input <...>  output <...>  also <...>
                      what they do NOT see and why: <...>
3 MAY DO          suppress / correct / escalate / approve      (circle all)
   MAY NOT DO     <...>        because <who becomes answerable for the answer>
4 WINDOW          <n> hours from the item entering the queue
5 IF NOBODY LOOKS the item <is shown anyway / is withheld / falls back to <...>>
                  logged as <...>    counted on <which report>   owner <name>
                  if that count is non-zero for <n> weeks -> <what changes>
6 THE RESULT GOES TO
                  the item: <...>
                  the next model: <new row in the behaviour table / nowhere>
                  if "nowhere", say why review is worth paying for at all
================================================================================
STAFFED BY  <names>, <n> hours/week, confirmed with <their manager>, <date>
================================================================================
```

## Recap

- Human-in-the-loop is four different arrangements - a gate before, an audit after, an escalation instead, and the user around - and a spec that does not say which has specified nothing.
- Price the clause before you write it. At ₹22 a flagged item, a percentage review of a high-volume feature is a hiring plan; a fixed daily count is a control.
- Every review clause names the trigger, what the reviewer sees, what they may and may not do, the window, the default when nobody looks, and where the result goes.
- A guardrail is a rule an engineer can implement in ordinary code and a reviewer can test without a model. Anything living only in a prompt is a preference.
- The Pocketwise volumes and the ₹22, ₹0.0030 and ₹0.94 figures come from the course cost sheet and analytics table and are illustrative.
