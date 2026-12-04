> **Before you start:** read "Adding AI to a product that already works" first; module 3's opportunity scorecard is assumed. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

By January you will have more AI ideas than Pocketwise can build. Rukmini Deshpande has asked for a ranked list for the steering committee - her, Arjun Velayudhan, Shalini Iyer and Dhruv Bhatia - and each of them will read it looking for their own risk. A list ranked by one weighted score invites the wrong argument: people fight the weights instead of the ideas, and the highest total wins even when it carries a problem no score can offset. Module 3 scored single opportunities. This lesson is about ranking several against each other in front of the people who must fund them, and about the flags that should end a project regardless of where it ranks.

## The idea

A **shortlist ranking** is an ordered list of candidate AI features, each with its value, effort and customer impact stated separately, read alongside what rivals already offer, and checked against a set of flags before any order is final. The flags come first in authority and last in the procedure.

### Three columns, kept apart

**Value** is what changes for the business if the feature works, written as a number from a table you already have. For smart categorisation it is the 4.5 million uncategorised transactions a month and the 541,000 manual recategorisations. For duplicate detection it is the 520 "duplicate transaction" tickets in November.

**Effort** is Arjun's estimate, in his form: a range he can defend, or a statement that it is a guess. "Two to three weeks" and "six weeks, unvalidated" are different kinds of number and the sheet says which.

**Customer impact** is who notices, named by research code where you can. Categorisation reaches R1's correction fatigue and R3's distrust of the breakdown. Duplicate detection reaches anyone whose total is wrong - which is R6's figure and the core job.

Keep the three apart. Adding them into one score hides the trade the committee should be making: a feature high on value and low on effort may reach almost nobody a user would notice.

### Read it against the landscape

A **landscape column** records, for each candidate, whether comparable finance apps already offer it and what that implies. It changes urgency, not rank. If every rival categorises automatically, categorisation is table stakes: late is costly, but being first earns little. If nobody offers an assistant that answers questions about your own money, ask why before you count it as an opening (module 11). Fill the column from what you have checked yourself - rivals' own product pages and app listings, dated - never from memory or a vendor's slide.

### Red flags and green flags

A **red flag** stops a candidate from being ranked at all until it is cleared. Five recur:

- A wrong answer can move money or cross a regulatory line, with no gate in front of it.
- There is no baseline to measure against.
- The data's use has not been cleared by the person who owns that question.
- Nobody inside the company could explain or fix the feature if the vendor left.
- Success is defined as usage of the feature rather than a change in the job.

A **green flag** is evidence that a candidate will be cheaper and safer than its score suggests, and worth doubling down on: an existing stream of corrections to learn from, an existing labelled sample, an undo in one tap, and a champion who already owns the metric it moves.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Presenting the list | One weighted total per idea, sorted | Value, effort and impact in three columns, flags listed above the order |
| Stating effort | "About a month" | "Two to three weeks, Arjun's estimate; the integration is a guess until the spike on 20 January" |
| Ask Pocketwise on the list | Ranked second, because its value is high | Listed separately as blocked: no road this quarter, open item due 15 January |
| Savings-goal maths (330 tickets) | Ranked as an AI candidate | Sent back to engineering as a rules defect, off the AI list |
| A rival launches an assistant | Move the assistant up | Record it in the landscape column; the flag still stands |
| Choosing what to double | The idea the CEO likes best | Categorisation, because it carries all four green flags |

The fourth row is easy to get wrong in the good direction. Savings-goal maths is a real problem with real tickets, and putting it on the AI list looks thorough. It is the bad column because arithmetic that should be exact is a deterministic job; a model there would add uncertainty to something that should have none. Taking it off the list is the honest move, and you still owe engineering the ticket evidence.

## Example

This fictional exchange is the January steering committee. Shalini Iyer, the compliance officer, has the draft ranking.

> **Shalini Iyer:** Ask Pocketwise is second on your list.
>
> **You:** On value. The effort is high and it is flagged.
>
> **Shalini:** A flag in a footnote, under a number two. What will Dhruv say in the corridor afterwards?
>
> **Dhruv Bhatia:** That we are building the assistant second.
>
> **Shalini:** Exactly. My question is not answered. Until it is, that idea has no position.
>
> **You:** If I take it off the list, people will assume it is dead.
>
> **Shalini:** Then put it somewhere that says what it is waiting for. Not in the order.
>
> **You:** A separate lane: blocked, the open item, its owner and the date. The ranked list starts with categorisation, then duplicate detection.
>
> **Dhruv:** Duplicates moves up? That's a small number of tickets.
>
> **You:** 520 tickets, and every one is a wrong total - R6's problem. Arjun, is that still a guess?
>
> **Arjun Velayudhan:** A guess until I've looked at how duplicates arrive. Give me two weeks for the spike.

Shalini's point was not that the assistant was ranked too high; it was that a rank is read as a commitment, whatever the footnote says. You had treated the flag as information; she made you treat it as a gate, which is what the definition says. Dhruv's challenge on duplicates was answered by impact, not volume, and Arjun kept his estimate labelled as a guess rather than letting it harden in the room.

## Common mistakes

- **Collapsing the columns into one score.** The committee then argues about weights. Show value, effort and impact separately and let the trade be visible.
- **Ranking a flagged idea "with a note".** A rank is read as a commitment. Put blocked ideas in their own lane with the item that clears them.
- **Letting a competitor's launch reorder the list.** The landscape changes urgency. It does not clear a red flag.
- **Putting deterministic problems on the AI list.** If the right answer is exact and known, it is a rules or engineering task.
- **Ranking by ticket volume.** Volume is one input. A smaller problem that reaches the core job can outrank a larger one that costs a tap.
- **Ignoring green flags.** The cheapest wins are the ideas with a correction stream, a baseline and an undo already in place.

## Try it

Before the committee, Dhruv adds a sixth idea: "AI spending tips" - a weekly message suggesting where each user could cut back. He points out that 300 November tickets were users asking for advice. Decide where it goes on the sheet and why.

**Expected result:** it goes in the blocked lane, not the ranking. A tip about where to cut spending is a judgement about the user's money, which is R4's request and exactly where Shalini's line sits; the red flag is a regulatory one with no gate yet designed, and its owner is Shalini. The 300 tickets are real value evidence and go in the value column so the idea is not lost. If you reached "rank it high, the demand is proven", you let value outrun a flag. If you reached "delete it", you threw away demand evidence the blocked lane exists to keep.

### The shortlist ranking sheet

```text
SHORTLIST RANKING SHEET                            <programme>, <date>
================================================================================
RED FLAGS CHECKED  money/regulation without a gate | no baseline | data use
                   not cleared | nobody inside can fix it | success = usage
--------------------------------------------------------------------------------
RANKED   idea | value <number, source> | effort <range or "guess"> |
         impact <who notices> | landscape <checked, dated> | green flags <n>
1.
2.
3.
--------------------------------------------------------------------------------
BLOCKED  idea | flag | what clears it | owner | date
--------------------------------------------------------------------------------
OFF LIST idea | why it is not an AI problem | sent to <team>
DOUBLE   <the idea with the most green flags, and what doubling means>
```

## Recap

- A shortlist ranking keeps value, effort and customer impact in separate columns so the steering committee argues about trades, not weights.
- The landscape column changes urgency, never rank, and is filled from dated checks you made yourself.
- Red flags gate before ranking: a flagged idea goes in a blocked lane with what clears it, an owner and a date.
- Green flags - a correction stream, a baseline, an undo, a champion who owns the metric - mark the idea to double.
- Every Pocketwise figure is illustrative, and Ask Pocketwise stays blocked with no road this quarter.
