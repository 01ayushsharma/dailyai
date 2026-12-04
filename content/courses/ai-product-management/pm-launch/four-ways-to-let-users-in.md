> **Before you start:** modules 1, 6 and 8 first; this lesson assumes you have a quality bar and an evaluation to hold it against. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Smart categorisation has cleared its offline evaluation and Dhruv Bhatia wants it switched on for all 412,000 monthly active users on Monday. Nothing in the evaluation is wrong. It is small: a labelled sample is a few hundred transactions chosen by people, and Monday is 24,300,000 transactions a month chosen by nobody. The merchant strings nobody labelled, the user with business and personal cards in one list, the bank that changed its statement format last week - all of them arrive at once if the first exposure is everyone. A deterministic feature that breaks usually breaks the same way for everyone and shows up in the first hour. A probabilistic one breaks for a slice of users, quietly, and the first signal is a support ticket two weeks later.

## The idea

A **release shape** is the way a feature reaches real users: who sees it, how many of them, and what you can learn before the next step. You do not pick one. You pick an order, because each shape answers a question the others cannot, and each costs something the others do not.

### Shadow: the model runs, nobody sees it

**Shadow mode** means the new model runs on real traffic and its output is recorded but never shown; users keep seeing the old behaviour. For Pocketwise that means every transaction still gets its category from the pattern table, and the model's answer is written down next to it.

Shadow protects you from the gap between the labelled sample and real traffic. It tells you how often the model and the pattern table disagree, on which merchants and categories, and what the model does on the 4,500,000 transactions a month the table leaves uncategorised (18.5 per cent of 24,300,000). It cannot tell you anything about how users react, because no user sees anything. And disagreement is not error: where the two differ, you still need someone to say which is right. The two support analysts can label a sample of disagreements at ₹22 per item from the cost sheet, so 500 of them cost ₹11,000.

The running cost is the model bill. On the illustrative cost sheet, categorising all 24,300,000 transactions is 24,300,000 x ₹0.0030 = ₹72,900 a month. Real model prices change often and vary by provider; look up the current published price list before using this for a real decision.

> **For technical readers.** Shadow mode only protects users if the model call sits off the request path - run after the transaction is stored, or in a separate queue - so a slow or failing model cannot delay what the user sees. A shadow call made inline, with the result thrown away, still adds its latency and its failures to every request. Ask which one engineering has built before you call a week "shadow".

### Canary: a few real users, watched closely

A **canary** is the first small group of real users who see the new behaviour, chosen so that a breakage shows up quickly and can be reversed fast. It protects you from the failures only real use produces: users correcting categories the model got wrong, a screen that reads oddly when the model says something the pattern table never did, a support queue that fills. One per cent of Pocketwise's November active users is 412,000 / 100 = 4,120 people, enough to see a change in correction behaviour within days and few enough that the damage of a bad week is bounded.

A canary costs you exposure to real harm, which is why it comes after shadow, never instead of it.

### Staged rollout: steps with a gate between each

A **staged rollout** widens the canary in planned steps - for example 1, 10, 50 and 100 per cent of users - and each step has an entry condition and an exit condition written before it starts. The step is not a calendar date. "Ten per cent on Thursday" is a schedule; "ten per cent once the one per cent group has run seven days with the correction rate no higher than its comparison group" is a gate. Staging protects you from the failures that only appear at volume or in rare segments: Income was 20 of the 500 eval rows, 4 per cent, and a rare category at 50 per cent of users is a large absolute number of people.

### Flag: the switch you keep after launch

A **feature flag** is a setting, changed without a release, that decides per user or per segment whether the new behaviour is on. The flag is what makes the other three possible, and it outlives them. Its most important use is the **kill switch**: one flag that turns the model off for everyone and falls back to the previous behaviour, which for categorisation is the pattern table, in minutes, by a named person, without an engineer writing code. If no fallback exists, the kill switch turns off a feature and leaves a hole, which is a different decision.

The order for Pocketwise categorisation is shadow, then a one per cent canary behind a flag, then staged steps, with the kill switch tested before the canary starts. Ask Pocketwise is not in this plan; module 5 left it at "no road, this quarter", and nothing here reopens that.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Dhruv asks to launch to everyone | "Engineering says it is ready, so yes" | "Shadow for a week, then 4,120 users, then a gate at each step; here is the number that stops it" |
| Shadow week ends | "The model mostly agreed with the table, so it works" | "Here are the disagreements by category, and the analysts' labels on 500 of them" |
| Choosing the canary group | Staff and friends, because they will forgive mistakes | A random one per cent of active users, with the other 99 per cent as the comparison |
| Writing the 10 per cent step | "Go to 10 per cent on 15 January" | "Go to 10 per cent after seven days at one per cent with corrections no higher than the comparison group" |
| Testing the kill switch | "It is a flag, it will work" | Arjun turns it off in staging and you time how long the pattern table takes to reappear |
| Launch reaches 100 per cent | Delete the flag to tidy the code | Keep the kill switch for the life of the model |

The canary row is the one where both columns are defensible. Staff and friends are a reasonable first audience for a demo and they report bugs kindly. They are also the users least like R2, whose business and personal cards share one list, and a canary chosen to forgive mistakes measures nothing about the users who will not. The honest column picks at random, even though the first complaints will come from strangers.

## Example

This fictional exchange is the second week of January at Pocketwise, with Arjun Velayudhan, the engineering lead, and Tara Mukhopadhyay, the data scientist.

> **You:** Plan is a week of shadow on all transactions, then one per cent.
>
> **Arjun Velayudhan:** Shadow on everything runs at ₹72,900 a month on the sheet's rate, for output nobody sees. Why not shadow only the 4.5 million the table leaves blank? That is ₹13,500.
>
> **You:** Because the table's blanks are where the model adds value, and the table's right answers are where it can do damage. If it overrides a correct rent category, I want to know before a user does.
>
> **Tara Mukhopadhyay:** Then be clear what shadow will tell you. On the transactions the table categorises, all you get is agreement. You do not get truth.
>
> **You:** The analysts label a sample of disagreements.
>
> **Tara:** Sampled how? Take the first 500 and you get whatever merchants come in on a Monday morning. Stratify by category, or Income and Transfers will barely appear.
>
> **You:** By category, then, with at least 40 from each of the ten. That is 400 of the 500 fixed before we look.
>
> **Arjun:** And the canary starts only after I have flipped the kill switch in staging and you have watched the table come back.
>
> **You:** Agreed. It goes into the exit condition for shadow week.

Arjun's cost question was reasonable, and the answer to it was about where harm sits rather than about money. Tara's pushback changed the plan: the disagreement sample is now stratified by category, because a convenience sample would have hidden the two categories the rules barely touch. Arjun's last line turned a test you meant to run into a condition the rollout cannot pass without.

## Common mistakes

- **Treating shadow agreement as accuracy.** Agreement with the pattern table only tells you the two match. Label a sample of disagreements before you claim anything about which one is right.
- **Choosing a friendly canary.** Staff and loyal users forgive, and they do not represent the users most likely to be hurt. Randomise the canary and keep the rest as the comparison.
- **Writing steps as dates.** A date moves the rollout whether or not the evidence arrived. Write each step's entry and exit condition, and let the date follow.
- **A kill switch with no fallback.** Turning the model off must restore something that works. Confirm what users see with the flag off, and time it.
- **Removing the flag after launch.** The model can change under you long after the rollout ends. The kill switch stays as long as the model does.
- **Shadowing inline.** A shadow call on the request path adds its latency and failures to every user. Check where it runs before you trust the week.

## Try it

Rukmini Deshpande asks you to skip shadow mode for spending insights - the lines that compare a user's spend in a category with their own recent average - because "it is only text, and categorisation already passed". Decide whether insights get a shadow phase, and what it would measure.

**Expected result:** they get one, and it measures something categorisation's shadow could not. An insight is built on categories, so every category error flows into it, and R3 already trusts the total and not the breakdown. Generate insights unseen for a week, and have Felix Noronha and the analysts read a stratified sample against the transactions behind each line, counting how many would have told a user something false about their own money. If you reached "skip it, the categories were already tested", you have assumed the output is only as wrong as its inputs; an insight can be wrong with correct inputs, by choosing a misleading period or comparison, and only reading them finds that.

### The release-shape sheet

```text
RELEASE-SHAPE SHEET                                      <feature>, <date>
================================================================================
FALLBACK         <what users see with the model off, and who confirmed it>
KILL SWITCH      <who can flip it>   <time to fallback, measured in staging>
--------------------------------------------------------------------------------
SHADOW           <traffic covered>   <days>   <model cost for the period>
  measures       <disagreement rate, by segment>
  truth from     <who labels disagreements, how sampled, how many per segment>
  exit when      <the condition, with its number and denominator>
CANARY           <per cent of users>  <how chosen: random?>  <comparison group>
  stops if       <the number that triggers the kill switch>
STEPS            <per cent>  entry: <condition>   exit: <condition>
                 <per cent>  entry: <condition>   exit: <condition>
AFTER 100%       kill switch kept?  yes   next review: <date>
================================================================================
```

## Recap

- Shadow, canary, staged rollout and flag each protect against a different failure; use them in that order, with the flag underneath all three.
- Shadow measures disagreement, not accuracy; label a stratified sample of disagreements so the categories the rules barely touch are counted.
- A rollout step is a gate with written entry and exit conditions, not a date, and the canary is a random group with a comparison, not a friendly one.
- The kill switch is tested before the canary, restores a working fallback, and stays for the life of the model.
- The Pocketwise figures - 412,000 active users, 24,300,000 transactions, ₹0.0030 per transaction, ₹22 per labelled item - are from the course's illustrative canon.
