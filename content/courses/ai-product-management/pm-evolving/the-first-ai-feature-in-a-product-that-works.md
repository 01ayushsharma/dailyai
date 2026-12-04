> **Before you start:** this module assumes modules 1-13, or at least module 1's eight stages. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Pocketwise has done fine without a model for seven years. About 412,000 people open it each month to see where their money went, and the pattern table, maintained by two support analysts, gets 72.4 per cent of a hand-labelled sample right (362 of 500). Nobody at the company is asking for AI because the product is failing; they are asking because the board is. That changes what the first feature is for. In a new product, a bad first feature is a bad feature. In a product that works, a bad first feature is evidence - and the people who were sceptical will use it for a year to stop the second one.

## The idea

The first AI feature in an established product has two jobs. It must improve something users notice, and it must leave the organisation willing to build a second. The second job is the one most first features fail, and it fails in a small number of predictable ways.

### Pick a feature that cannot damage the core job

Every established product has a **core job**: the thing users came for and would leave over. For Pocketwise it is the total - R3 said it plainly, "I trust the total. I do not trust the breakdown." Before you choose a first feature, write down the core job and then ask, of each candidate, whether a wrong answer can reach it.

Smart categorisation passes this test. A wrong category moves a transaction from one heading to another; the total does not change, and the user undoes it in a tap. Bill reminders fail it: a model that guesses a due date can fire a reminder late, and "reminder fired late" is already 610 of November's 6,610 tickets (9.2 per cent of tickets) with no model involved. Ask Pocketwise fails it for a different reason: an answer about a user's own money is read as a statement about the total, and it already sits at "no road, this quarter" (module 5).

Call the area a wrong answer can reach the **blast radius**. A first feature has a blast radius smaller than the core job, and you can draw the line between them before anything is built.

### Sequence for permission, not only for value

A **sequence** is the order in which you ship AI features, chosen so that each one produces something the next one needs. Value matters, but in an organisation that has never shipped a model, the scarcer resource is permission: the willingness of the engineering lead, the compliance officer and the CEO to say yes again.

Categorisation earns that permission three ways. It produces data the next feature needs: users already make 541,000 manual recategorisations a month, and a feature that learns from them turns a cost into a supply. It produces a measured result against a baseline everyone already accepts (the 500-row eval sheet). And it gives Shalini Iyer one bounded consent question to answer, which she has, scoped and conditional with two conditions still unmet (module 4) - rather than an open-ended one about an assistant.

### Three mistakes that make a company swear off AI

Organisations that try AI once and stop for a year usually made one of three mistakes, and each is visible in advance.

**The first feature touched the core job.** One public wrong answer about money, and the sceptics have their example.

**It launched with no way back.** No fallback to the pattern table, no flag to turn it off, no owner awake when it misbehaves. The feature may have been fine; the first bad evening was not survivable.

**It was announced bigger than it was.** A launch post that says "Pocketwise now understands your money" sets a bar no categoriser meets. The feature then disappoints against the announcement, not against the 72.4 per cent it actually replaced.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing the first feature | The one the board slide asked for: "an AI assistant" | The candidate whose wrong answer cannot reach the total, written as one sentence |
| Writing the case for it | "Every competitor has AI now" | "4.5 million transactions a month are left uncategorised; this removes some of that work" |
| Planning the launch | Everyone on day one, the pattern table switched off | A flag, the pattern table as the fallback, and a named owner for the first week |
| Writing the announcement | "Pocketwise now understands your money" | "Fewer transactions left as Uncategorised. Wrong one? Tap to fix it." |
| Arjun asks what happens if it is worse | "It won't be; the vendor's demo was excellent" | "We turn the flag off and the pattern table answers, as it does today" |
| Deciding what comes second | Whatever the board asks for next | Whatever the first feature's corrections make possible |

The second row is the uncomfortable one, because "every competitor has AI" is probably true and Rukmini Deshpande will find it persuasive. It is still the bad column: it argues for doing something, not for this thing, and when the feature is judged later nobody can say what it was supposed to change. The good column names a number from the analytics table that the feature can move.

## Example

This fictional exchange is your second week at Pocketwise, in a planning meeting with Rukmini Deshpande, the CEO.

> **Rukmini Deshpande:** The board wants to see AI by the March meeting. The assistant is what they mean.
>
> **You:** The assistant answers questions about people's own money. One wrong answer about a balance and we have damaged the thing they trust us for.
>
> **Rukmini:** So we never do it?
>
> **You:** We do categorisation first. A wrong category costs a tap and the total does not move. And it produces the corrections the assistant would need.
>
> **Rukmini:** "Better categories" is not something I can put in front of a board as AI.
>
> **You:** Then what would you need it to show?
>
> **Rukmini:** A number that moved, and a reason to believe the next thing is coming.
>
> **You:** Then the March slide is the uncategorised share against November's 18.5 per cent, on the flag cohort, and one line saying what the assistant needs before it can be considered: Shalini's answer on the third-party question, due 15 January.
>
> **Rukmini:** And if the number has not moved by March?
>
> **You:** Then the slide says so and the pattern table is still answering. That is a result too, and a cheap one.

Rukmini's objection was fair and it changed the plan: you had been treating categorisation as its own justification, and she needed it framed as the first step of a sequence with a visible next condition. What held was refusing to swap the feature to suit the slide. What moved was the slide - one measured number on a defined cohort, and the assistant's open item named with its date rather than promised.

## Common mistakes

- **Choosing the first feature from the board deck.** The board names what it has heard of. Start from the core job and the blast radius, then explain the choice in the board's terms.
- **Switching off the old system on launch day.** The pattern table is your fallback and your comparison. Keep it answering behind a flag until the new feature has beaten it on the same sample.
- **Treating the first feature as a standalone bet.** If it produces nothing the second feature needs, a success buys you one feature, not a programme. Ask what data, measurement or approval it leaves behind.
- **Announcing capability instead of the change.** Describe what users will notice and how to fix a mistake. An announcement sets the bar the feature is judged against.
- **Starting where the tickets are loudest.** "Missing transactions" (940 tickets) is a data-pipeline problem, not a model problem; a model aimed at it fails and takes the blame.

## Try it

Dhruv Bhatia proposes that the first AI feature should be "smart reminders": a model that predicts when each bill is really due and moves the reminder date, since late reminders already generate 610 tickets a month. Decide whether it should go first, second, or not yet, and write the sentence you would say to him.

**Expected result:** not first. A wrong prediction moves a reminder, and a late reminder can cost the user a late fee - money, which is the core job's territory and outside the blast radius a first feature may have. It may be a candidate later, behind a rule that never moves a reminder later than the date the user set. The sentence: "A wrong category costs a tap; a wrong reminder can cost a fee, so it can't be the feature that teaches us how this company ships models." If you reached "yes, because the tickets show demand", you ranked on how loud the problem is rather than on what a wrong answer costs. If you reached "never", you closed a door the evidence only asks you to defer.

### The first-feature blast-radius sheet

```text
FIRST-FEATURE BLAST-RADIUS SHEET                   <product>, <date>
================================================================================
CORE JOB           <the thing users would leave over, in their words>
CANDIDATE          <feature>
WORST WRONG ANSWER <one concrete example of it being wrong>
REACHES CORE JOB?  yes / no - because <one line>
UNDO               <what the user does to reverse it, how many taps>
FALLBACK           <what answers if the flag is off>
LEAVES BEHIND      <the data, measurement or approval the next feature needs>
ANNOUNCE AS        <what users will notice, and how to fix a mistake>
NUMBER THAT MOVES  <metric, today's value, its denominator>
VERDICT            first / later, behind <condition> / not yet
```

## Recap

- In a product that already works, the first AI feature must also leave the organisation willing to build a second.
- Write down the core job first; the first feature's blast radius - where a wrong answer can reach - must stay outside it.
- Sequence for permission: the first feature should leave behind data, a measured result and a bounded approval that the next one needs.
- Companies swear off AI after a first feature that touched the core job, had no way back, or was announced bigger than it was.
- Every Pocketwise figure is illustrative; categorisation's consent remains scoped and conditional, and the assistant has no road this quarter.
