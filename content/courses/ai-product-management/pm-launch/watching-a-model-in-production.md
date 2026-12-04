> **Before you start:** read "Shadow, canary, staged and flagged: four ways to let users in" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Six weeks after categorisation reaches every user, nobody is looking at it. The launch dashboard still exists, with eleven charts nobody chose, and the first sign of trouble arrives as a Slack message from support: "lots of category complaints this week?". You take that to Arjun Velayudhan as "I think the model got worse", and he asks what got worse, for whom, since when, and compared with what. You have no answer to any of the four, so the conversation ends with him promising to "take a look" and both of you guessing. A model in production needs a short list of numbers someone reads every week, and a way to bring a problem to engineering that is already halfway to a diagnosis.

## The idea

**Monitoring** is the regular reading of a small set of numbers that would move if the feature stopped doing its job, by a named person, on a fixed day. The word that matters is small. A PM's dashboard has six lines, each with a baseline and a line that triggers action; the hundred technical metrics behind it belong to engineering.

### The six lines

1. **Quality** - is it still right? You cannot label everything, so quality in production is two numbers: a small labelled sample each week, read by category, and a behavioural proxy. For Pocketwise the proxy is corrections: 541,000 manual recategorisations in November on 24,300,000 transactions, which is 2.2 per cent of transactions, and 74,000 of 412,000 active users correcting at least once, 18 per cent of actives. Those are the pattern table's figures, the baseline the model must not be worse than.
2. **Coverage** - how much does it answer at all? The table categorised 19,800,000 of 24,300,000 transactions in November, 81.5 per cent, and left 4,500,000 uncategorised. Coverage rising while quality holds is the point of the feature; coverage rising while quality falls is the model guessing more.
3. **Fallback rate** - how often does the system give up on the model and use the pattern table instead, because the model timed out, errored or returned something outside the ten categories? A rising fallback rate is the model failing politely.
4. **Latency** - how long the user waits. Arjun sets the line from shadow week; your job is to know which number he chose and what users see when it is crossed.
5. **Cost** - the bill, against plan. At the illustrative ₹0.0030 a transaction, the full 24,300,000 is ₹72,900 a month; a jump with no traffic change means retries, longer inputs or a price change. Real model prices change often and vary by provider; check the current published price list.
6. **Complaints** - what users say. In November, 1,180 of 6,610 support tickets were about a wrong category, 17.9 per cent. Read the count and the share: a rise in the count with a flat share means more tickets overall, not a categorisation problem.

Each line has three columns on the dashboard: this week, the baseline, and the value that makes you act. A line without the third column is decoration.

### Consistency checks before conclusions

A **consistency check** is a sum that must hold if the data is whole. Model-categorised plus table-categorised plus uncategorised must equal transactions seen; this week's transactions should sit near last week's. When a check fails, stop reading the quality lines, because a dashboard built on missing data reports a broken pipeline as a model problem or the reverse. Missing transactions were already 940 of the 6,610 November tickets, so the pipeline is a known weak point.

### Bringing it to engineering

Take four things, every time: **what** moved, with its number and denominator; **for whom**, by slice; **since when**, with the nearest change logged in the model version, prompt, data source or release; and **compared with what**, the baseline. Then ask engineering what else changed on that date. You are not diagnosing; you are narrowing the search so that their first hour is spent on the right system.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Building the dashboard | Every metric engineering can export | Six lines, each with this week, baseline and action value |
| Corrections fall sharply | "Quality is up" | "Corrections fell; this week's labelled sample says whether errors fell too" |
| Support says complaints are up | "The model got worse" | "Wrong-category tickets rose from X to Y, share of all tickets rose from A to B, since Tuesday" |
| Coverage jumps one week | Celebrate | Check the labelled sample for the newly covered transactions before reporting it |
| Transactions seen drop sharply | Read the quality lines anyway | Stop; the consistency check failed, and the pipeline is the first suspect |
| Monday review | Whoever has time looks | You read it at 10:00 every Monday and write one line in the log, even "no change" |

The corrections row is where both columns sound sensible. Fewer corrections is what success would look like, and saying so is not wrong. It is also what correction fatigue looks like, as R1 showed, so the honest column reports the drop and withholds the conclusion until the labelled sample agrees.

## Example

This fictional exchange is a Monday in February at Pocketwise, with Arjun Velayudhan, the engineering lead.

> **You:** Wrong-category tickets are up this week, and the share of all tickets is up with them. I think the model has drifted.
>
> **Arjun Velayudhan:** For which banks?
>
> **You:** I have not sliced it by bank.
>
> **Arjun:** Then slice it before we call it drift. Drift is the slowest explanation and the most expensive to fix. What does the consistency check say?
>
> **You:** Transactions seen this week are down on last week, and I had not read that line because quality was the alarm.
>
> **Arjun:** If one bank's feed changed format, its transactions would arrive late or arrive with merchant text the model has never seen. Both look like quality.
>
> **You:** Then I will come back with tickets and corrections by bank, and transactions seen by bank, for the last three weeks.
>
> **Arjun:** And the date each bank's feed last changed. I will pull that from our side.

You arrived with a conclusion and Arjun turned it back into a question with four parts. The consistency line you skipped was the cheapest check on the page, and he was right that it comes first; drift is a real thing, and it is still the last explanation you reach for rather than the first.

## Common mistakes

- **A dashboard with no action values.** A line without the number that makes you act gets looked at and ignored. Give every line a baseline and a trigger.
- **Skipping the consistency check.** A missing feed looks like a quality drop. Check the sums before reading the quality lines.
- **Calling a fall in corrections a quality gain.** It can be fatigue. Hold the claim until the weekly labelled sample agrees.
- **Reading counts without shares.** Ticket counts rise with users. Read wrong-category tickets as a share of all tickets as well as a count.
- **Arriving at engineering with a feeling.** "I think it got worse" starts a guessing game. Bring what, for whom, since when and compared with what.
- **Nobody owns Monday.** A dashboard read by whoever has time is read by nobody. Name the reader and the hour.

## Try it

Two Mondays in a row, coverage has risen and corrections per user have fallen, wrong-category tickets are flat as a share of all tickets, cost is flat, and the consistency check holds. Dhruv Bhatia wants to announce "categorisation keeps getting smarter". Decide what you can say this week.

**Expected result:** say what the numbers support and nothing wider. Coverage up with the sums holding is real; corrections down is a behavioural signal that may be fatigue; tickets flat as a share says users are not complaining more. Before "smarter" is true, the weekly labelled sample has to show errors falling on the newly covered transactions, by category, including Income and Transfers. If you reached "yes, every line is green", note that no line on that list measures correctness directly; green on proxies is permission to look, not to announce.

### The Monday six

```text
THE MONDAY SIX                                           <feature>, <date>
================================================================================
READER       <name>       DAY AND HOUR  <...>       LOG  <where the line goes>
CONSISTENCY  <the sum that must hold>       holds this week?  yes / no
             if no: stop here, raise with engineering, read nothing below
--------------------------------------------------------------------------------
LINE         THIS WEEK        BASELINE           ACT WHEN
QUALITY      <labelled sample> <from eval>        <...>
  proxy      <behaviour>      <baseline + denom>  <...>
COVERAGE     <share answered> <baseline + denom>  <...>
FALLBACK     <share>          <...>               <...>
LATENCY      <engineering's number>  <...>        <...>
COST         <per period>     <plan>              <...>
COMPLAINTS   <count and share> <baseline>         <...>
--------------------------------------------------------------------------------
IF SOMETHING MOVED:  what / for whom / since when / compared with what
================================================================================
```

## Recap

- A PM's production dashboard is six lines - quality, coverage, fallback rate, latency, cost and complaints - each with this week, a baseline and the value that triggers action.
- Run the consistency check before the quality lines, because a broken pipeline looks like a model problem.
- Pair every behavioural proxy with a weekly labelled sample, and read counts alongside shares.
- Bring engineering what moved, for whom, since when and compared with what, and ask what else changed that day.
- The Pocketwise baselines - 541,000 corrections on 24,300,000 transactions, 1,180 of 6,610 tickets, ₹72,900 a month - are illustrative canon.
