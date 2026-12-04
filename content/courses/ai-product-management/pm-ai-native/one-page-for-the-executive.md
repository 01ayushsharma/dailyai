> **Before you start:** read "Estimating work that might not work" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The board meets on a Thursday. On Tuesday Rukmini asks for "a slide on the AI work", and you send six pages: the eval sheet, a confusion table, three experiments, a risk list. She reads the first paragraph, which says the work is "progressing well, with some open questions", and tells the board it is on track. Three weeks later a gate says no, and the board hears for the first time that the work could fail at all. Nothing in your six pages was false. The page she read was the only one that counted, and it had no uncertainty on it. The same week, a board member forwards a video of a new model and asks why Pocketwise is not using it.

## The idea

An executive reads one page and repeats it to people who read less. Write that page so that what she repeats is true, including the parts that might not work.

### The update that survives a board meeting

Four blocks, in this order, on one page.

1. **The decision you need**, first line, with a date: "Approve one data-engineer hire by 28 February", or "No decision needed this month". An executive reads the top to find out whether this page asks her for anything.
2. **Where the work stands against the gates**, not against a percentage complete. "Transfers spike: gate on 14 February, three options agreed" tells her more than "60 per cent done", which on outcome-uncertain work means nothing.
3. **The numbers that moved**, at most three, each with its denominator and its comparison. "Rules right on 362 of 500 eval rows, 72.4 per cent; no model has been compared on this sample yet."
4. **What could still go wrong, and what you would do**: one line per risk, each with the trigger and the action. "If the spike says no, Transfers stays on rules and the March plan loses one item."

### Presenting uncertainty without losing the money

Executives do not cut funding for uncertainty; they cut it for surprises. Three habits keep uncertainty from becoming a surprise.

- **Name the range, not the hope.** "Between no improvement and a usable one; we will know on the fourteenth" is a statement she can repeat. "Promising" is not.
- **Attach every unknown to a date.** An unknown with a gate is a plan. An unknown without one is a worry she has to carry for you.
- **Report a stop as a saving.** A spike that says no after two weeks has saved the quarter the full build would have cost. Write it as what it is: a decision bought cheaply.

### The hype that arrives with it

**Hype**, in this lesson, is pressure to adopt a model or technique because it is new and visible, before anyone has tested it against your product's problem. It arrives as a forwarded video, a competitor's press release or a board member's question: "why can we not just use the new model everyone is posting about?"

The answer that works is neither "yes" nor "it's hype". It is the test every model already faces at Pocketwise.

- **Any new model takes the same exam.** It runs on the same 500 eval rows and must clear the same quality bar as the current approach. If it does, you switch; if it does not, the video is irrelevant to your users.
- **The cost of trying is small and known.** Running a candidate over the eval sheet is a spike, not a migration. Offering it turns a debate into a date.
- **The cost of switching is the real question.** A different model changes per-request costs (module 11), may move data to a new vendor (module 4) and resets every monitor (module 9). A demo shows none of that.

What you must not do is promise the board that the new model will be better. **You may promise the gate, never the model** (module 1): you can promise that every candidate is tested the same way, and you cannot promise how one will score.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| First line of the update | "Good progress on AI this month." | "Decision needed: one hire, by 28 February." |
| Reporting status | "Model work 60 per cent complete." | "Spike ends 14 February; three outcomes agreed." |
| Quoting the baseline | "Rules are about 72 per cent accurate." | "Rules right on 362 of 500 eval rows, 72.4 per cent." |
| A spike said no | Leave it off the page. | "Transfers spike stopped at two weeks; stays on rules." |
| A board member forwards a demo | "We'll look into it." | "It takes the same eval on Friday; result in next month's page." |
| Rukmini asks "will it be better?" | "Almost certainly - it's much bigger." | "I can tell you on Friday whether it clears the bar." |

The third row is the uncomfortable one. "About 72 per cent accurate" is close to true and easier to say. But it drops the denominator, and once it leaves your page it becomes "Pocketwise's AI is 72 per cent accurate" - about rules, not AI, on a sample nobody named. The longer sentence is the one that survives being repeated.

## Example

This fictional exchange is two days before the board, with Rukmini Deshpande.

> **Rukmini Deshpande:** One of the board sent me a video of a new model sorting bank statements perfectly. Why aren't we using that?
>
> **You:** We might. It takes the same test as everything else: the 500 eval rows, against the bar. Tara can run it by Friday.
>
> **Rukmini:** The board is on Thursday. I need something to say.
>
> **You:** Say that we test every candidate the same way and will have this one's result next week. That's true whatever it scores.
>
> **Rukmini:** That sounds like we're behind.
>
> **You:** It sounds like we have a test. The video shows statements it chose; ours has 42 Transfers rows the rules get 15 of.
>
> **Rukmini:** If it does clear the bar, how fast can we switch?
>
> **You:** I'll ask Arjun for that estimate after Friday, because before Friday it's a guess about something we may not do.
>
> **Rukmini:** Then put Friday's date on the page, and the question you're answering. I want it in their words, not ours.

Rukmini pushed for something to say before the evidence existed, and the reply gave her one that would still be true after Friday. Her last instruction changed the page: the update now states the board member's question in the board member's words, which makes the answer next month land as a reply rather than a correction.

## Common mistakes

- **Burying the decision.** An executive who has to read to the bottom to find the ask will not find it. Put it on line one, with a date.
- **Reporting percentage complete on model work.** It implies the result is known and only effort remains. Report against gates.
- **Dropping the denominator to sound simpler.** The short version is the one that gets repeated wrongly. Keep "of 500 eval rows".
- **Leaving out the stops.** A board that never hears "no" assumes nothing can fail. Report stops as decisions bought cheaply.
- **Answering hype with an opinion.** "It's overhyped" and "it looks great" are both guesses. Answer with the test and a date.
- **Promising a model's score.** You can keep a promise about the gate; you cannot keep one about the model.

## Try it

Dhruv sees a competitor launch "AI insights" and asks Rukmini to put spending insights on the board page as "launching next month" to keep pace. The insights evaluation has not yet run against the bar. Decide what the page says.

**Expected result:** the page states the competitor's launch as context, states that insights have not yet been evaluated, and gives the date of the gate at which they will be, with the decision that follows each outcome. It does not give a launch date. If you wrote "launching next month, subject to evaluation", the qualifier will not survive one retelling: the board will remember the month, and a no at the gate becomes a missed launch instead of a decision.

### The one-page update

```text
                                              <feature>, <month year>
DECISION    <what you need from the reader, by when> | "none this month"
GATES       <work item>  gate <date>  options agreed: <yes/no>
            <work item>  gate <date>  options agreed: <yes/no>
NUMBERS     <figure> of <denominator> = <per cent>; compared with <what>
            (at most three)
RISKS       If <trigger>, then <action>; owner <name>
ASKED       <a question someone raised, in their words> -> answer by <date>
STOPPED     <what was stopped this month, and what it saved>
```

## Recap

- An executive reads one page and repeats it; write it so what she repeats is true, with the decision needed on line one.
- Report model work against gates and dates, never as percentage complete, and keep every denominator.
- Uncertainty with a date is a plan; uncertainty without one is a surprise waiting to happen.
- Answer hype with the test: every new model takes the same eval and must clear the same bar, and you promise the gate, never the model.
- The Pocketwise figures are illustrative.
