> **Before you start:** nothing new is required, though the capability map helps. This lesson uses module 1's ticket sample, analytics table and research notes as the raw material. No maths beyond division. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Look at where the AI ideas on your roadmap came from. At most companies the honest answer is a competitor's release notes, a conference talk, a board member's weekend, and one engineer's prototype. None of those is a bad source of inspiration and all of them have the same defect: they describe somebody else's problem, and you are about to spend your only AI slot of the quarter on it.

The alternative is not brainstorming harder. It is a sweep across four sources you already own, run in a fixed order, that ends with written candidate problems rather than feature wishes. It takes an afternoon. The point of doing it deliberately is that the sweep finds the problems nobody has named yet, which is the only kind worth having first.

## The idea

### A feature wish is not a candidate problem

"Add AI categorisation" is a feature wish. It names a solution, hides who has the problem, and cannot be ranked against anything.

A **candidate problem** carries four parts, and will not be written without them:

1. **Who it happens to**, specifically enough to find them.
2. **How often**, with a number from your own data and its denominator.
3. **What they do today instead**, because that is your baseline and sometimes your answer.
4. **What one failure costs**, in something the business already measures.

The Pocketwise version of the same idea: *about 4,500,000 transactions a month show as Uncategorised, which is 18.5 per cent of the 24,300,000 seen in November 2026; 74,000 monthly active users fix at least one category by hand, making 541,000 corrections between them; R1 did that for two months and then stopped; and R6, who left, still remembers one wrong figure.* Nothing in that sentence is a solution, and every part of it can be checked.

### The four sources, and what each one cannot see

| Source | What it is good for | What it is blind to | The Pocketwise row that shows it |
|---|---|---|---|
| Support tickets | the wording people use, and which pain is loud | everyone who does not write in | 1,180 wrong-category tickets in a month |
| Product analytics | frequency and scale, without opinions | why, and anything the product never offered | 541,000 manual recategorisations |
| User research | the workaround, and what they would pay for | frequency - it is six people | R5 would pay for work removed, not intelligence |
| The correction log | the free signal, already labelled | the users who gave up correcting | 74,000 correcting users, out of 412,000 active |

There is a fifth source nobody lists: **what your own team already does by hand because the product cannot**. Two support analysts maintain about 4,000 merchant-name patterns at Pocketwise. Work that a colleague absorbs every week never appears in a ticket queue or an analytics dashboard, and it is the most reliable candidate generator in any company, because somebody is already paying for it.

### Read the sources against each other, not in turn

The finding is usually in the gap between two sources. Put the loudest ticket theme next to the analytics row that covers the same behaviour:

- **1,180** wrong-category tickets in November 2026, out of 6,610 tickets opened that month.
- **541,000** manual recategorisations in the same month.

Divide one by the other and you get roughly **458 silent corrections for every ticket**. That ratio is the useful object. It says the ticket queue is undercounting this problem by something close to three orders of magnitude, it gives you a number to apply to the next theme that has both a queue and a product action, and it tells you why a roadmap built from tickets alone is always a roadmap of the problems that make people angry rather than the problems that happen.

The same two sources give a second figure for free. Those 541,000 corrections come from 74,000 users, which is about **7.3 corrections each per month**, in a product where 18 per cent of monthly actives correct anything at all. A small, loyal group is doing a great deal of unpaid labelling, and R1 tells you what happens next: "I fixed them for two months and then stopped bothering."

### What the absence of a signal means

When a theme has tickets and no product action behind it, that is evidence too. Duplicates generated 520 tickets in November and there is no recategorisation-style number beside them, because Pocketwise offers no way to merge a duplicate. You are not looking at a rare problem. You are looking at a problem the product never gave anybody a way to fix, which means every occurrence either becomes a ticket or is silently tolerated, and you have no idea of the ratio.

Write that down as an open question with an owner rather than filling the cell with an estimate. A candidate problem with one honest blank beats one with four confident numbers and one invented one.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The quarterly idea list is assembled | Collect everyone's suggestions | Run the sweep first, then let suggestions compete with what it found |
| A ticket theme looks large | Size the feature from the ticket count | Find the product action that covers the same behaviour, and divide |
| Research produces a striking quote | Put the quote in the deck | Name which analytics row would confirm or refute it, and go and look |
| A candidate has no frequency number | Estimate it to keep the sheet tidy | Leave the cell blank with a named owner and a date |
| The team mentions manual work | Log it as technical debt | Treat it as the strongest candidate on the list and size the hours |
| A theme has tickets but no usage data | Conclude it is rare | Ask whether the product ever offered the action, then say so in the candidate |

The uncomfortable row is the fourth. Nobody thanks you for a blank cell, and the estimate would be defensible, and it would also be the number quoted back to you in a board deck six months later with your name on it. The blank is the honest artefact; the owner and the date are what stop it being an excuse.

## Example

This fictional exchange is the Thursday after the sweep, with Felix Noronha, the product designer.

> **You:** The sweep puts wrong categories first. It is the biggest ticket theme and the biggest product action, and the two agree.

> **Felix Noronha:** They agree because they are the same people. Everyone in that number is still here and still correcting.

> **You:** Say more.

> **Felix:** R6 is not in either number. She left. She never wrote a ticket and she never corrected anything, and the one thing she remembers about this product is a figure that was wrong. Your sweep cannot see her at all.

> **You:** So the frequency is right and the cost is wrong.

> **Felix:** The cost is missing. You have got cost measured in taps, because taps are what the people who stayed do.

> **You:** Then the candidate needs a second cost line, and we have nowhere to get it. Can we interview lapsed users?

> **Felix:** Six of them, in January. I will ask what the last thing they remember seeing was.

> **You:** Then the candidate goes to the scorecard with the frequency filled in and the cost marked open, owner Felix, due January.

What moved here was not the ranking. Felix did not dispute that wrong categories are the biggest problem; he attacked the cost line, which is the part every sweep gets wrong in the same direction, because all four sources over-sample the people who are still using the product. Note also what the exchange produced: not a conclusion, but a dated, owned gap on a sheet.

## Common mistakes

- **Sizing a problem from the ticket queue.** Tickets measure anger, not frequency. Find the product action that covers the same behaviour, divide, and keep the ratio; at Pocketwise it is about 458 to one.
- **Reading one source at a time.** Each of the four is blind in a different direction and the finding lives in the disagreement. A sweep that produces one ranked list per source has not finished.
- **Collecting quotes without a denominator.** Six interviews can tell you what a workaround looks like and can never tell you how many people do it. Pair every research finding with the analytics row that would confirm it.
- **Ignoring work your own colleagues absorb.** Two analysts maintaining 4,000 patterns is a running cost that no dashboard shows and no user complains about, and it is the candidate with the clearest owner and the easiest baseline.
- **Treating a missing signal as a small problem.** No data often means the product never offered the action. Say which it is in the candidate line, because the two lead to opposite decisions.
- **Letting the sweep output a feature.** If what comes out is "AI categorisation", go back: a candidate names who, how often, what they do today, and what failure costs. The solution comes later and from somebody else.

## Try it

Take the duplicate-transaction theme: **520 tickets in November 2026**, out of 6,610 opened, and R3's line from the research notes: "I trust the total. I do not trust the breakdown."

Write the candidate problem in the four parts, and name the part you cannot fill honestly.

**Expected result:** who and what-it-costs are answerable; how often is not. *Who*: users whose transactions arrive from more than one feed, so the same payment lands twice. *What they do today*: nothing in the product, because there is no merge action - which is why the only evidence is the ticket. *What failure costs*: the total, and R3 says the total is the one thing users still trust, so a duplicate attacks the number that is holding the rest of the product up. *How often* is the blank: 520 is a count of complaints, not of duplicates, and the 458-to-one ratio from the wrong-category theme cannot be borrowed here, because that ratio was produced by a product action that exists for categories and does not exist for duplicates. The correct entry is "unknown; needs a one-week count of same-amount, same-merchant pairs in the feed; owner Tara Mukhopadhyay". If you filled the frequency cell by multiplying 520 by anything, you have invented the most quotable number on the sheet.

### The evidence sweep

One afternoon, four sources plus the fifth, in this order. The order matters: start with the numbers so the quotes cannot set the agenda.

```text
EVIDENCE SWEEP                                   <product>, <month year>
================================================================================
1 ANALYTICS      the three rows that moved, and the three that should have
                 <row>  <value>  <denominator>  <what it would mean if real>
2 TICKETS        top five themes by count, out of <total tickets this month>
                 <theme>  <count>  <the product action that covers it, if any>
3 THE RATIO      for each theme with a product action:
                 <silent actions> / <tickets> = <ratio>  <- how badly we undercount
4 RESEARCH       per finding: <what they said>  <which analytics row tests it>
5 OUR OWN HANDS  work colleagues do manually: <task>  <hours/month>  <who>
================================================================================
CANDIDATE PROBLEMS  (never a solution, never a feature name)
  WHO         <specific enough to find them>
  HOW OFTEN   <number>  of  <denominator>  <period>   [or BLANK + owner + date]
  TODAY       <what they do instead; this is the baseline to beat>
  COST        <one failure, in something the business already measures>
  BLIND SPOT  <which of the five sources could not see this, and who is missing>
================================================================================
WHO THE SWEEP CANNOT SEE   <lapsed users / non-writers / people who gave up>
  how we will reach them: <method>  owner: <name>  due: <date>
```

## Recap

- A candidate problem names who, how often with its denominator, what they do today, and what one failure costs. Anything missing those is a feature wish and cannot be ranked.
- The four sources - tickets, analytics, research and the correction log - are each blind in a different direction, so read them against each other. At Pocketwise there are about 458 silent corrections for every wrong-category ticket.
- A fifth source beats all four: the work your own colleagues already do by hand, such as two analysts maintaining about 4,000 merchant patterns.
- A missing signal usually means the product never offered the action. Record which it is, because "rare" and "impossible to do" lead to opposite decisions.
- Pocketwise's figures are illustrative. Every sweep over-samples the users who stayed, so name who it could not see and give that gap an owner and a date.
