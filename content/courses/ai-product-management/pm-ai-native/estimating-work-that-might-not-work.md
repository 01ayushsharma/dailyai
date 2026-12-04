> **Before you start:** read "Who you need, in what order, and who you do not yet" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Dhruv asks when smarter categorisation will be ready, and you pass the question to Tara. She says "six weeks, maybe", because you asked for a date and she wanted to be helpful. Six weeks later she has learnt that the hard category does not improve, nobody planned for that outcome, and Dhruv has told the growth team a launch date. The estimate was never wrong in the way a software estimate is wrong; it answered a question nobody can answer. Ordinary engineering work is uncertain about how long it takes. Model work is uncertain about whether it works at all, and a date cannot carry that second uncertainty.

## The idea

Stop asking "when will it be done" about work whose outcome is unknown. Ask a question with a bounded cost, and agree in advance what each answer will make you do.

### Two kinds of uncertainty

Building a settings screen carries **effort uncertainty**: you know it can be built and are unsure how long it takes. Getting a model to categorise Transfers to people well carries **outcome uncertainty**: you do not know whether it can be done with the data you have, at any effort. On the eval sheet the rules get 15 of 42 Transfers right, 35.7 per cent of that category's rows, and 0 of 20 Income rows. Nobody can tell you in advance whether a model will do much better on 42 rows of person-to-person payments with names like "UPI-RAHUL". A date for that work is a guess wearing a deadline.

Effort uncertainty is estimated. Outcome uncertainty is bought down, a little at a time, with experiments.

### Questions a data scientist can answer

Tara can answer a question that names the data, the measure and the time. Compare:

- "How long will a better model take?" She cannot answer this honestly.
- "In two weeks, using the 500-row eval sheet and the November corrections, can you tell me whether any approach gets Transfers to people meaningfully above the rules' 15 of 42?" She can, because the question bounds her time and defines what she reports.

Asking well is your job, not hers. The second question also tells her what you will do with the answer, which changes what she bothers to measure.

### Spikes, time-boxes and decision gates

Three tools replace the date.

- A **spike** is a short piece of work whose output is knowledge, not a feature: "find out whether this can work". It ends with a finding and a recommendation, never with shipped code.
- A **time-box** is a fixed amount of time agreed in advance; when it runs out, the work stops and reports what it has, whatever state it is in. Effort is fixed and the result varies, the reverse of a date.
- A **decision gate** is a meeting at the end of a time-box where a named person decides between options written down before the work began: continue, change approach, or stop.

Together they make the two-week experiment: a spike, time-boxed to two weeks, ending at a gate whose options were written before day one. It replaces the six-week estimate because it promises something it can keep - a decision on a date - instead of a result it cannot.

### Writing the gate before the work

The gate only works if its options are written before anyone sees the results. Otherwise every result reads as "promising, two more weeks". For each experiment, write three outcomes and the action attached to each:

- **Clear win**: the measure moves past a threshold you named. Action: plan the build, now with effort uncertainty only, which Arjun can estimate.
- **Ambiguous**: some movement, below the threshold. Action: one more time-box with a named change, or stop. Never an open extension.
- **No**: nothing moves. Action: stop, and write down what you learnt - for Transfers, that may be that it is a rules problem or a carve-out, which module 1 already allowed.

A stop at a gate is a result, not a failure. It cost two weeks instead of a quarter.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Dhruv asks for a date | "Six weeks, roughly." | "A decision on 14 February; a ship date after that, if the answer is yes." |
| Briefing Tara | "See if a model can do better." | "Two weeks, the 500 rows, report Transfers right out of 42." |
| Two weeks end with a small gain | "Promising - two more weeks?" | Read the pre-written options; pick the one the gain falls under. |
| Arjun is asked for a build estimate | Before the experiment. | After a clear win, when only effort is uncertain. |
| The experiment says no | Bury it; try again next quarter. | Write it up, close the option, tell Dhruv the same day. |
| Planning the quarter | One six-week line called "model". | Gates on the calendar, with the work after each conditional. |

The fifth row is the uncomfortable one. Quietly shelving a failed spike feels kind to the person who ran it and avoids an awkward update. It is still the dishonest column: an unwritten "no" gets rerun by someone else in six months, and the growth team keeps planning on a feature that has already been tested and stopped.

## Example

This fictional exchange is the January planning meeting, with Arjun Velayudhan, the engineering lead.

> **You:** I'd like to put Transfers on the roadmap for this quarter. Can your team give me an estimate?
>
> **Arjun Velayudhan:** For what? You don't know whether a model can do it. I can give you a two-week answer or a six-week guess.
>
> **You:** Then I'll take the two-week answer. Tara runs a spike on the 500 rows, and we meet on the fourteenth.
>
> **Arjun:** And if she finds something, you'll want it shipped by March.
>
> **You:** If she finds something above the threshold we write down today, I'll ask you for an estimate then, and not before.
>
> **Arjun:** What threshold?
>
> **You:** Tara proposes it; Shalini and I agree it. I'd rather not invent it in this room.
>
> **Arjun:** Fine. But I want the "no" option written down too. Last company I was at, nothing ever stopped.
>
> **You:** Stop is option three, and Rukmini signs the page.

Arjun refused to estimate the unknowable, and that forced the plan into a shape that could be kept. His second push, demanding a written stop, was the more valuable one: you had planned the win and the ambiguous case, and he made the failure case as concrete as both.

## Common mistakes

- **Asking for a date on outcome uncertainty.** The date absorbs a question nobody can answer. Ask for a decision date instead.
- **Briefing a data scientist without a measure.** "See if it works" ends in an opinion. Name the data, the measure and the time-box.
- **Writing the gate after the results.** Every result then looks like "keep going". Write the three outcomes and actions first.
- **Extending a time-box open-endedly.** Two more weeks, twice, is a six-week estimate by instalments. Allow one named change, or stop.
- **Getting a build estimate before the experiment.** Arjun is then estimating something that may never be built. Ask after a clear win.

## Try it

Rukmini wants Ask Pocketwise "explored" this quarter, though it remains "no road, this quarter". Tara offers a two-week spike: measure how often a large model answers 50 typical user questions without saying anything that, in Shalini's judgement, crosses into advice. Decide whether to approve the spike, and write the three gate options.

**Expected result:** approve it only as knowledge, with the road decision unchanged. A spike buys down outcome uncertainty without committing to a build, so it is compatible with "no road, this quarter". The options might read: clear win - the answers pass Shalini's review at a rate she names before the spike, and the result goes into next quarter's road discussion; ambiguous - record it and stop until the consent and compliance questions move; no - close the option and say so to Rukmini in writing. If you wrote "clear win: start building in March", you have used a spike to reopen a decision that was closed for reasons the spike does not test.

### The experiment brief

```text
                                                   <question>, <date>
QUESTION     Can <approach> move <measure> on <data>?
TIME-BOX     <n> weeks, ending <date>.  Gate owner: <name>
MEASURE      <one number, its unit and its denominator>
THRESHOLD    Named by <who>, agreed by <who>, before day one: <value>
OUTCOMES     WIN        above threshold -> ask for a build estimate
             AMBIGUOUS  below it, moving -> one named change, or stop
             NO         nothing moves   -> stop, write it up, tell <who>
NOT TESTED   What this spike does not decide: <the decision it leaves alone>
```

## Recap

- Model work carries outcome uncertainty - whether it works at all - which a date cannot carry; estimate effort, buy down outcome uncertainty with experiments.
- Ask a data scientist a question that names the data, the measure and the time-box.
- A spike time-boxed to two weeks and ending at a decision gate replaces a six-week estimate because it promises a decision, not a result.
- Write the gate's three outcomes and actions before the work starts, and treat a stop as a result.
- The Pocketwise figures are illustrative.
