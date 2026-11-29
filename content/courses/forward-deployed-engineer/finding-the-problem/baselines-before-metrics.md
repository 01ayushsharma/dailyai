> **Before you start:** you will write SQL against the client's data in this lesson, so the floor is [Python for AI](#/item/python-for-ai) and ordinary `SELECT` work; nothing here teaches either. All Kestrel Water figures are **fictional** and none of the numbers in this lesson have been measured - they are placeholders in a worked method.

## Why this matters

In week eleven, in front of six people, the finance controller says the number you are reporting is not the number she has. She is not being difficult. She has a monthly report that has gone to the executive for four years, it counts something slightly different, and hers is the one with history behind it.

There is no way to win that meeting. You can only avoid it, by establishing the number in week two, with her, before anything you built could have influenced it. A **baseline** is the value of your measure for a stated population over a stated period, computed by a stated method, agreed by a named person, before you change anything. Each of those five clauses exists because an engagement somewhere failed without it.

The engagement's acceptance checks are built on this number, and so is the value report at the end. It is worth two days.

## The idea

### A baseline has five parts, and the definition is the hard one

**Definition.** What is counted, with its denominator. "Repeat contacts" is not a definition. "Billing-dispute contacts from an account that already contacted us about a billing dispute in the previous 30 days, per 100 billing disputes opened" is one.

Writing that sentence forces four decisions you would otherwise make by accident. Does a repeat mean the same account or the same premise? At Kestrel those differ, because `premise_id` is the place and `account_id` is the payer. Does it have to be about the same thing, and how would you know? How many days apart counts as a repeat rather than a new problem? And what is the denominator - contacts, disputes, accounts, or something else?

Write the definition, then write two examples that fall inside it and two that fall outside, in plain words. Show those four examples to the person who does the work. At Kestrel, Dev Okonjo will tell you within a minute that your 30-day window excludes the exact pattern you are trying to count, and that costs you nothing in week two.

**Population.** Which accounts, which channels, which teams. Say what you excluded as well as what you included: if you drop phone notes because the free text is unusable, that is a decision that belongs in the definition, not in your head.

**Period.** Long enough to contain the cycle you are measuring. Billing is quarterly at Kestrel, so 90 days is the floor and a full year is better if the data goes back that far. Name anything unusual in the window - a price change, a storm week, a system outage - because somebody else will find it later, and better in your own note than in theirs.

**Method.** The exact query, saved, named and kept. Not a screenshot, not a number in a slide. Someone who is not you has to be able to run it and get the same answer, and that someone has to be able to run it again in week eleven against a later period.

**Owner.** A named person at the client who agrees it is true.

The method is the part engineers under-rate, because reproducing their own work is easy. Save the query in the repository with the definition written above it as a comment. Record the date you ran it and the exact period boundaries. If you had to clean anything - excluded test accounts, dropped rows with a null received date - the cleaning is part of the method and goes in the same file. If a column you depend on turns out to be set by something other than what its name suggests, you need to know that before the number is agreed, not after; the general habit is to ask who or what populates a column before you trust it, including `meter_readings.source` and `quality`, and `contacts.triage_label`, which at Kestrel is typed by agents under time pressure and is not a reliable classifier of anything.

A number only you can reproduce is an opinion with decimal places. Everything in this lesson follows from that.

### Give it to the person who will dispute it

The strongest move available to you is to have the sceptic produce the number.

At Kestrel that is Eleni Marchetti, who will ask where every figure came from and will have a different one. So you do not present her with a baseline. You send her the definition, the period and the query, and you ask her to tell you what it should be and whether her own report would produce the same answer. If she recomputes it herself and gets your number, the number is hers, and a number that belongs to the finance controller cannot be argued away in week eleven by anybody, including the finance controller.

If she gets a different number, you have found the discrepancy now rather than at the end, which is the whole purpose. The cause is usually a definition difference, and it is resolved by writing both down and naming which one the engagement will use.

### One primary measure, one guardrail, and any proxy labelled

Pick one number that decides success. One. A second number is a **guardrail**: the thing that must not get worse while the primary improves.

At Kestrel the primary is repeat contacts per 100 billing disputes opened. The guardrails are the ones that stop you achieving it dishonestly: complaints upheld against Kestrel must not rise, and work orders raised per dispute must not rise - because the fastest way to cut repeat contacts is to send a crew to every address, which would move your number and ruin somebody else's week.

Every measure has a cheap way to move it. Write the guardrail that blocks that way, and write it at the same time as the measure, while you are still disinterested.

Sometimes the number you want does not exist in any system. Then you use a **proxy measure**, which is something correlated with the thing you care about, and you label it as a proxy every single time you quote it, along with the specific way it could drift away from the truth.

A proxy is not a failure. Quietly promoting one to the status of a real measure is, and the Case File later in this module is exactly that failure happening at scale to people who were not careless.

### The target comes last, and it comes with a date

Do not write a target before the baseline exists - not a stretch target, not a placeholder. An invented target becomes the thing you are judged against, and it was produced by somebody guessing in a meeting.

Once the baseline is agreed, the target is set with the owner, out loud, with a date and a stated margin. "From the agreed baseline of X, down to Y by 3 April, measured by the same query, accepting anything within Z as unchanged." That sentence is the acceptance check the scope note will carry, which is the next lesson.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The sponsor asks for a target in week one | Offer a number to look confident | "I will have a baseline by the end of week two and we will set the target together then" |
| Defining the measure | "Reduce repeat contacts" | "Billing-dispute contacts from an account that contacted us in the previous 30 days, per 100 disputes opened" |
| Choosing the period | Last month, because the export was easy | 90 days, covering a full billing cycle, with the unusual weeks named in the note |
| Recording the method | The number, in a slide | The query, in the repository, with the definition above it and the run date beside it |
| Getting it agreed | Email the number to the sponsor | Send the definition and the query to the person most likely to dispute it, and ask her to recompute it |
| A column looks useful | Use it; the name is clear enough | Ask who or what sets it before the number depends on it |
| Picking measures | Track six numbers so nothing is missed | One primary, one or two guardrails chosen to block the cheap way of moving the primary |

The fifth row is the uncomfortable one, because sending your working to the sceptic feels like inviting an argument you could have avoided. You are, and that is the point: the argument costs an hour in week two and an engagement in week eleven - which is module 1's observation about the clock, arriving in a different place.

## Example

This fictional exchange is Wednesday of week two at Kestrel, by email.

> **From:** you (Ostrava Analytics)
> **To:** Eleni Marchetti, Finance Controller, Kestrel Water
> **Cc:** Priya Dalgleish, Head of Customer Operations
> **Subject:** The baseline for the pilot - my definition, and a request
>
> Hi Eleni,
>
> I am setting the number this engagement will be judged on, and I would rather you set it with me than check it later.
>
> **Definition.** A billing-dispute contact from an account that already contacted us about a billing dispute in the previous 30 days, counted per 100 billing disputes opened in the period.
>
> **Population.** Email and web-form contacts only. Phone notes excluded, because the free text is not reliable enough to classify. Test accounts excluded.
>
> **Period.** 1 October to 31 December, 90 days, one full billing cycle. The December figures include the week of the pressure incident, which I have left in rather than removed.
>
> **Method.** Attached as a saved query. It runs against the reporting replica and takes about a minute.
>
> Two requests. Would you run it yourself, or have someone run it, rather than take my number? And would your existing monthly report produce the same answer - if not, I would like to understand the difference now rather than in April.
>
> No target yet. I am not proposing one until this number exists and you agree it.
>
> Thanks,
> [you]

> **From:** Eleni Marchetti
> **To:** you
> **Cc:** Priya Dalgleish
> **Subject:** RE: The baseline for the pilot - my definition, and a request
>
> It would not produce the same answer, and the difference is not small.
>
> My report counts contacts, not disputes, and it counts a contact as billing-related from the team code the agent selects, not from anything in the text. It has gone to the executive every month for four years in that form. If you publish a different number against the same words in April, I will be asked which one is wrong, and I would rather that question never arose.
>
> Two things. Run yours, and I will run mine, for the same 90 days, and we compare them before either goes anywhere. And if they differ, the note that goes to Gaurav says both, with the definitions side by side, written by both of us.
>
> On your 30 days: our bills are quarterly. A customer who disputes in October and again in January is the same unhappy customer, and your window will call that two separate disputes. I would want to see both windows.

Three things to notice. The email asked for the sceptic's method rather than her approval, which is why the reply contains her definition instead of an objection. The discrepancy surfaced in week two at the cost of one email, and it is a real discrepancy that would have detonated in April. And her last paragraph is a better piece of domain knowledge than anything in the brief: the measurement window has to match the billing cycle, and the only person who was ever going to say so is the person who owns the quarterly numbers.

## Common mistakes

- **Promising a target before the baseline exists.** The invented number becomes the commitment, and it was produced by nobody's measurement.
- **A definition without a denominator.** "Fewer repeat contacts" moves when volume falls for unrelated reasons. Per 100 disputes opened does not.
- **Choosing the period for convenience.** A window shorter than the business cycle measures the cycle rather than the problem, and the client knows the cycle even when you do not.
- **Keeping the method in your head.** If the query is not saved, named and re-runnable by somebody else, you cannot prove improvement in week eleven and neither can they.
- **Agreeing the number with the friendly stakeholder.** Agreement from somebody who will not have to defend it costs nothing and is worth nothing. Take it to the person who will.
- **Trusting a column because its name is clear.** Ask who populates it and when. Names drift from meaning in every system that has been alive for ten years.
- **Measuring what is easy, and letting the proxy become the measure.** Handling time is sitting right there in the contact-centre reporting and it is not what costs the money. Measure the thing, not the thing near it; where you genuinely cannot, label the proxy every time you quote it and name the way it could drift.

## Try it

Take any improvement you are working on and write the baseline card below in full. Then do the step most people skip: send the definition and the method to the person most likely to disagree with your number, and ask them to produce it themselves.

**Expected result:** two findings are common. Your first definition will contain an ambiguity you did not notice until you wrote the two in-examples and the two out-examples, and the exercise of writing those four examples is the cheapest quality control in discovery. And the person you sent it to will either produce a different number or a different definition. Either of those is a success for the week: it is the week-eleven argument, happening now, for the price of an email.

### The baseline definition card

```text
BASELINE                                 <client> - <measure> - v<n> - <date>
================================================================================
PRIMARY MEASURE
  Name              <short name everyone will use>
  Definition        <one sentence: what is counted, over what denominator>
  Counts as this    <example 1>        <example 2>
  Does NOT count    <example 3>        <example 4>
  Shown to          <front-line person who confirmed the four examples, date>

POPULATION
  Included          <channels, teams, account types>
  Excluded          <and why - test accounts, unreliable channels>

PERIOD
  From / to         <dates - at least one full business cycle>
  Cycle it covers   <what the business cycle is, and who told you>
  Unusual in it     <incidents, price changes, outages - name them, do not remove>

METHOD
  Query / report    <path in the repository, named, committed>
  Run against       <system, replica, export - and its freshness>
  Cleaning applied  <every exclusion, as code, not as judgement>
  Run on            <date>    Takes  <duration>
  Columns relied on <and, for each, who or what sets it>

RESULT
  Baseline value    <number, with its unit and denominator>
  Alternative       <the other plausible definition, and its value>
  definition
  Agreed by         <NAME, role, date>   Recomputed independently?  <yes/no>

GUARDRAILS (what must not get worse)
  G1 <measure>      <current value>   <because the cheap way to move the
                                       primary is: ...>
  G2 <measure>      <current value>

PROXY DECLARATION (only if the real measure cannot be obtained)
  We cannot measure <x>, so we use <y>.
  It could drift from <x> if <specific mechanism>.
  Re-checked against <x> on <date / event>.

TARGET - LEAVE BLANK UNTIL THE BASELINE ABOVE IS AGREED
  From <baseline> to <value> by <date>, measured by the same query,
  treating anything within <margin> as unchanged.
  Set with <NAME> on <date>.
```

## Recap

- A baseline is a definition, a population, a period, a saved method and a named owner - all five, or it is a number in a slide - and the definition is the hard part: write it with its denominator, then two examples inside it and two outside, and show them to somebody who does the work.
- A number only you can reproduce is an opinion with decimal places: commit the query, record the run date, make the cleaning part of the method, and get the number agreed by the person most likely to dispute it, ideally by having them produce it themselves.
- Choose one primary measure and the guardrails that block the cheap way of moving it; label any proxy as a proxy every time you quote it, and name the mechanism by which it could drift.
- No target before the baseline exists; then set it with the owner, with a date and a margin.
- All Kestrel figures, periods and people in this lesson are fictional.
