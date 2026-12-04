> **Before you start:** read "The dashboard you check on a Monday morning" first; the gate below leans on module 8's golden set. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

On a Tuesday morning the Monday six shows wrong-category tickets climbing, and the first ones read like November's worst: "Why is my rent showing under Shopping every month?". By lunch three people have opinions, nobody has turned anything off, and Dhruv Bhatia is asking whether to post something. Two days later, Tara Mukhopadhyay has a prompt change that fixes the problem, and wants it live by the evening. The first situation needs a path that someone follows without a meeting. The second needs a gate, because the fastest way to cause the next incident is to ship the fix for this one untested.

## The idea

An **incident** is a period when the feature is harming users or the business enough that normal work stops until it is contained. For an AI feature, the harm is usually a wrong answer at scale rather than an outage, which is why it is noticed late and argued about early. The path below has five steps, and the first two are the ones teams skip.

### The five steps

1. **Detect.** Something crosses an action value on the Monday six, or support raises a pattern. The rule is that crossing the line opens an incident; it does not open a discussion about whether to open one. Name the **incident lead** for each one - the single person who decides the next step until it closes. For a product-behaviour incident that is usually you.
2. **Contain.** Stop the harm growing before you understand it. For categorisation the kill switch returns everyone, or one segment, to the pattern table, which was 72.4 per cent right on the 500-row eval sheet (362 of 500) and has been the product for years. Containment costs coverage, not correctness, and it is reversible in minutes. Do it first, then investigate.
3. **Communicate.** Three audiences, three messages. Support gets a script by the first hour: what users are seeing, what to say, what not to promise. Leadership gets a short note on what is contained and when the next update comes. Users get a message only if the harm reached something they rely on, and any wording that touches money goes past Shalini Iyer before it goes out.
4. **Fix.** Find the cause with engineering using what, for whom, since when and compared with what. The fix is a change to the model, prompt, data or code, and it goes through the gate below like any other change.
5. **Review.** Within a week, a written review: the timeline, the cause, what made it slow to detect or contain, and one to three changes with owners and dates. It is **blameless** - it asks which system let a person's mistake reach users, not who made it - because people who expect blame hide the details the review needs.

### The Thursday: changing the model on purpose

A model changes more often than a pattern table: a new prompt, a new provider version, a retrained model, a provider retiring the version you used. Every one of them is a release, even when nobody writes code. A **regression run** re-scores the new version on the same labelled set as the current one and compares them category by category, so a change that fixes Transfers and breaks Rent and housing is caught before users find it.

The **model-change gate** is the rule that no model, prompt or version change reaches users until a regression run has been read and signed off by a named person. It covers changes you did not choose: a provider deprecation notice starts the gate with a deadline, not a panic. After the gate, a change follows the same release shapes as the first launch - shadow if it is large, a canary always - because the labelled set is still smaller than real traffic.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Tickets cross the action value | "Let us see if it settles by Thursday" | Incident opened, lead named, kill switch decision within the hour |
| Containing | Wait until the cause is known | Flip the affected segment to the pattern table now, investigate after |
| Support asks what to say | "Tell them it is being looked at" | A script: what users see, that their data is safe, that corrections still work |
| Tara's fix is ready | Ship it tonight, the problem is urgent | Regression run first, then a canary behind the flag |
| A provider emails a deprecation notice | Swap the version on the deadline day | Open the gate the day the email arrives, with the deadline as its end date |
| The review | "Engineering pushed a bad prompt" | "Our gate did not cover prompt edits; from today it does, owner Arjun" |

The fix row is where the bad column has the stronger argument in the moment. Users are being hurt, the fix exists, and waiting looks like bureaucracy. But the kill switch has already contained the harm, so the urgency belongs to the incident, not the fix, and an untested fix is how one incident becomes two.

## Example

This fictional exchange is the Thursday, with Tara Mukhopadhyay, the data scientist.

> **Tara Mukhopadhyay:** The prompt change fixes the rent problem. It is one sentence. Can it go out this evening?
>
> **You:** After the regression run. Gate says no category worse than the current version on the labelled set.
>
> **Tara:** Then the gate will block every change I ever make. Income is 20 rows. One row flipping is five points on that category. Your rule cannot tell noise from damage on a slice that small.
>
> **You:** So what would you have it say?
>
> **Tara:** On the big categories, a margin we agree in advance. On the small ones, every row that was right and is now wrong gets read by a person before sign-off, and we write down why it flipped.
>
> **You:** That is better than my version. And the fix still goes to a canary after the run, because the labelled set did not catch the rent problem the first time.
>
> **Tara:** Agreed. I will have the run and the flipped rows by tomorrow noon.

Tara's objection was about the arithmetic of small slices: on a 20-row category, one row is 5 per cent of that category, and a percentage rule there measures luck. The gate changed from a single threshold to a margin on large categories and a row-by-row read on small ones. You held the part that mattered, which was that nothing ships before the run is read.

## Common mistakes

- **Debating whether it is an incident.** Crossing an action value opens one. The debate happens in the review.
- **Investigating before containing.** The kill switch is reversible and the harm is not. Contain first.
- **Skipping support.** Support hears from users before anyone else does. Give them a script in the first hour.
- **Treating a prompt edit as not a release.** A prompt changes behaviour as much as a model does. Put every change through the same gate.
- **A gate with one threshold for every category.** Small slices swing on a single row. Read flipped rows by hand where the slice is small.
- **A review that names a person.** Blame hides detail. Name the gap in the system and give the fix an owner and a date.

## Try it

A provider emails on 1 March to say the model version behind categorisation is retired on 31 March, and the replacement is "better on every benchmark". Arjun Velayudhan says the swap is a one-line config change. Decide what happens between 1 and 31 March.

**Expected result:** the gate opens on 1 March. Tara runs the regression on the labelled set in the first week, reading flipped rows on Income and Transfers by hand; the new version shadows real traffic for a week to compare against the current one; then a canary behind the flag, with the kill switch tested on the new version, all before the 31st, leaving time to escalate to the provider or another route if the run fails. If you reached "swap it, the provider says it is better", the provider's benchmarks are not your categories, your merchants or your users, and "better on average" is the claim the slice reading exists to test.

### The model-change gate

```text
MODEL-CHANGE GATE                                        <feature>, <date>
================================================================================
CHANGE         <model / prompt / provider version / data>   chosen by us? y / n
DEADLINE       <date, if forced>          GATE OPENED  <date>
--------------------------------------------------------------------------------
REGRESSION RUN on <labelled set, size>       run by <name>   on <date>
LARGE SLICES   <slice>: old <count/denom>  new <count/denom>  margin ok? y / n
SMALL SLICES   rows right before, wrong now: <count>  read by <name>
               why each flipped: <note>
SHADOW         needed?  y / n   <days>
CANARY         <per cent>   kill switch tested on new version?  y / n
SIGNED OFF     <name>   <date>
================================================================================
```

## Recap

- An AI incident is usually a wrong answer at scale; follow detect, contain, communicate, fix and review, with a named incident lead and containment before investigation.
- For categorisation, containment is the kill switch back to the pattern table, which costs coverage and keeps a known baseline (362 of 500 eval rows right).
- Every model, prompt or version change is a release and passes a regression run read by a named person, including changes a provider forces on you.
- On small slices, read flipped rows by hand rather than trusting a percentage threshold, then send the change through a canary.
- The Pocketwise figures are illustrative canon.
