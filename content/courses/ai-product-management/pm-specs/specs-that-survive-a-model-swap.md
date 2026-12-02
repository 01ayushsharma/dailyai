> **Before you start:** module 5 ended with a road chosen for smart categorisation and no road at all for Ask Pocketwise. This lesson writes the document that turns the first of those into something an engineer can build. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

You send the categorisation PRD round on a Tuesday. Felix Noronha replies in nine minutes: "Page three says the category chip reads 'Groceries' for the grocery charge in the screenshot. What does it read when the model says Shopping?" Arjun Velayudhan replies an hour later: "I can build what section 4 asks for. I cannot tell you afterwards whether I built it."

Both are saying the same thing in different accents. The document describes one run of the feature and calls it a requirement. If engineering swaps the model in March - and they will, because the provider will retire a version on their own calendar - every sentence of that kind becomes false, and nobody will be able to tell whether the new model is acceptable, because the document never said what acceptable was.

A spec for a probabilistic feature is not a worse version of a normal spec. It is a document with different load-bearing parts.

## The idea

Software you can specify output-by-output gets a document that says what the software does. Software that guesses gets a document that says **how the feature behaves, what it must achieve, and what happens when it does not**. You are specifying a distribution of outcomes and the machinery around it, not a result.

### The test the whole document has to pass

Here is the single question to run over every line of a draft:

**Would this sentence still be correct if engineering swapped the model tomorrow?**

If the answer is no, that sentence is not a requirement. It is an observation about one model, on one day, and you have written it down as though it were a promise. "The assistant replies 'I could not find a rent payment in October'" is an observation. "When the assistant has no transaction matching the question, it says so rather than estimating" is a requirement, and it survives the swap.

This is the specification version of a rule module 1 set: **you may promise the gate, never the model.** The gate is the deterministic code around the model - the checks before it, the checks after it, the thresholds, the fallbacks, the review. All of that is ordinary software, and ordinary software can be specified, tested and promised. The model in the middle cannot.

### The six parts, and the three that are new

An AI PRD keeps everything a normal PRD has - the problem, the user, the scope, the metrics, the out-of-scope list. It adds three sections that have no equivalent in deterministic work, and it deletes one habit.

| Section | What it holds | New? |
|---|---|---|
| Problem and user | The failure being fixed, with its number | no |
| **Behaviour examples** | A table of inputs and the behaviour expected for each, including the awkward ones | **yes** |
| **Acceptance thresholds** | The number, its denominator, how it is measured, and who measures it | **yes** |
| **Failure modes and fallbacks** | Each way it goes wrong, and the behaviour the user gets instead | **yes** |
| Human review and guardrails | Where a person sits, what they may do, and the deterministic rules that always hold | partly |
| Out of scope and not-yet | What this feature will not attempt, and what is blocked on something else | no |

The deleted habit is the acceptance criterion written as a single expected output. In deterministic work, "given a rent payment, the category shows Rent and housing" is a perfectly good criterion and a test suite can enforce it. Here, it is a trap: it passes nineteen times and fails the twentieth, and nobody wrote down whether that is a bug or a Tuesday.

### Write the bar with its denominator attached

**An acceptance threshold** is a number the feature must reach before it ships, stated with the sample it is measured on. Pocketwise's existing rules get 362 of 500 right on the hand-labelled November sample, which is 72.4 per cent of everything, and 362 of the 407 cases where a rule fires at all, which is 88.9 per cent of those. Those are two true numbers about the same table, and a spec that says "we need 90 per cent" without saying which one it means has specified nothing. Module 1's rule holds everywhere in this document: **every percentage carries its denominator.**

The same discipline applies to every other number in the spec. "Fast" becomes a latency at a named percentile. "Cheap" becomes a cost per request against the cost sheet. "Available" becomes what the feature does during the hour the provider is down - which is a behaviour, not a number, and belongs in the fallback section.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the acceptance criterion | "The category shown is correct" | "Right on at least X per cent of a named sample, measured by Tara Mukhopadhyay before launch" - lesson 3 sets the real number and the sample it is measured on |
| Design asks what the screen says | Paste the output from last week's demo | Give the three behaviours a screen must cover - confident, unsure, nothing - and let module 7 design them |
| A provider deprecates the model | Re-run the demo and see if it still looks right | Re-run the acceptance threshold on the same sample and compare against the number in the spec |
| Engineering asks what "accurate" means | Say "as accurate as we can get it" | Say which of 72.4 per cent and 88.9 per cent the bar replaces, and on which sample |
| Legal asks what the feature promises | Promise that the categories will be right | Promise the deterministic parts: no category is applied to a transaction over a named amount without the user tapping it |
| A stakeholder asks for one worked example | Refuse, because outputs are not specifiable | Give twenty, and say that the table is the requirement and any single row is not |

Read the last two rows together. The fifth is a promise you cannot keep and the sixth is the material you use instead, and the one that is genuinely uncomfortable is the fifth, because the honest column sounds evasive to the person asking. It is not evasive. A promise about the gate is narrower, enforceable and auditable, and legal can rely on it; a promise about the model reads better in a meeting and will be wrong by the end of the quarter.

## Example

This fictional exchange is the Wednesday after the draft went round, with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** I can build section 4. I just cannot sign it, because there is no version of it I can fail.
>
> **You:** Say what you mean by fail.
>
> **Arjun:** If you give me "the categories should be accurate", then on launch day I show you the thing working and you decide whether you like it. That is not an acceptance criterion, that is a review. And when the provider moves us to a new model version in March, we do the whole review again from nothing.
>
> **You:** So you want a number you can run.
>
> **Arjun:** I want a number I can run without you in the room. Twice. Before and after any change.
>
> **You:** Then the bar is on the 500-row November sample, and the number is the one you and Tara can re-run in an afternoon. What I will not do is give you a number per transaction, because there is no such thing.
>
> **Arjun:** Fine. But put the sample in the document, not the number alone. If somebody re-labels those 500 rows next year the bar has silently moved and neither of us will notice.
>
> **You:** Agreed, and I will add who owns the sample. One more: I want a line that says what the feature does on a day the provider is down.
>
> **Arjun:** It falls back to the pattern table. That is three lines of code and it already exists.
>
> **You:** Then it is three lines of code, it already exists, and it is going in the spec as a requirement with your name on it - because the day it stops being true is the day nobody remembers it was ever a decision.

What moved: Arjun arrived refusing to sign and left having added two clauses to the document. His demand for a number he could run without you produced the acceptance section, and his point about the sample drifting produced a named owner for it. The outage fallback was the cheapest thing in the conversation and the easiest to lose, which is exactly why it went in writing.

## Common mistakes

- **Specifying the output instead of the behaviour.** Any sentence quoting a model's words is a screenshot, not a requirement. Rewrite it as the condition and the class of response: "when nothing matches, it says nothing matched".
- **Writing a bar without a sample.** "90 per cent accuracy" is unmeasurable until you say 90 per cent of what, labelled by whom, and where the rows live. Module 8 owns how the sample is built; the spec owns naming it.
- **Letting the spec describe the screen.** Behaviour is yours, layout is module 7's, and a PRD that hard-codes a chip colour will be rewritten by design and then ignored by engineering.
- **Leaving the unavailable case out.** Every feature that calls a model has an hour a month where it cannot. If the spec is silent, the user gets whatever the error path happens to do, which is usually a spinner.
- **Treating the spec as finished at launch.** The acceptance section is re-run on every model change. If the document has no clause saying so, the first swap quietly lowers the bar to whatever the new model does.
- **Promising what the model will do to someone outside the team.** Marketing, sales and legal all need a sentence they can repeat. Give them one about the gate, and give it to them before they write their own.

## Try it

Rukmini Deshpande forwards you a one-line requirement from the board pack: "Smart categorisation will correctly categorise users' transactions." She asks you to turn it into something Arjun can build against, in three sentences, before the Friday review.

Write them. Then say which of the three would still be true if the model were replaced.

**Expected result:** three sentences along these lines. One: the feature predicts one of the ten categories in the eval sheet for a transaction the pattern table leaves uncategorised, and does not overwrite a category the user has set. Two: it ships when it reaches a named bar on the 500-row November sample, measured before launch by the data scientist who owns that sample. Three: when its confidence is below the threshold, or the model is unavailable, the transaction stays Uncategorised and the pattern table continues to run. All three survive a model swap, which is the point: the first is about scope, the second about measurement and the third about behaviour, and none of them says what any particular answer will be. If you wrote a sentence containing a specific merchant and a specific category, you have written a test case - keep it, it belongs in the next lesson's table, but it is not one of the three.

### The swap test

Six questions you run over your own draft before anyone else reads it. It takes twenty minutes and it is the cheapest review in the process, because every defect it finds is one you would otherwise have found in March.

```text
THE SWAP TEST - run over a draft AI spec        <feature>, <date>
================================================================================
Premise: engineering replaces the model tomorrow. Nothing else changes.
Read every line and mark it K (still correct) or O (observation).
================================================================================
1 DOES ANY SENTENCE QUOTE AN OUTPUT
    search the draft for quotation marks around model text
    each hit: rewrite as <condition> -> <class of response>, or move it to
    the behaviour table where it is an example, not a promise
2 DOES EVERY NUMBER CARRY ITS DENOMINATOR AND ITS SAMPLE
    "<n>% of <what>, on <which sample>, labelled by <whom>, stored at <where>"
    any bare percentage is a defect
3 WHAT HAPPENS BELOW EACH THRESHOLD
    every threshold needs one line of behaviour underneath it
    no behaviour written  ->  the threshold is a hope, not a requirement
4 WHAT HAPPENS WHEN THE MODEL IS UNAVAILABLE
    the behaviour: <...>        who owns it: <name>
    "the existing path still runs" counts, and must still be written down
5 WHICH PROMISES ARE ABOUT THE GATE AND WHICH ABOUT THE MODEL
    list every promise made to anyone outside the team
    any promise about model behaviour: rewrite or withdraw before it ships
6 WHO RE-RUNS THE ACCEPTANCE SECTION ON THE NEXT MODEL CHANGE
    named person: <...>     trigger: any model or prompt change
    where the result is recorded: <...>
================================================================================
DONE WHEN   every line is K, or is in the behaviour table as an example
IF YOU CANNOT MARK A LINE EITHER WAY, it is ambiguous to an engineer too
```

## Recap

- A spec for a feature that guesses specifies behaviour, thresholds and failure handling; it does not specify output, because output is not something anyone can promise.
- Run the swap test over every line: a sentence that stops being correct when the model is replaced was an observation about one model, not a requirement.
- Every number in the document carries its denominator, its sample and the person who owns that sample, or it cannot be measured twice.
- Promise the deterministic parts to anyone outside the team, never the model's behaviour - the gate is auditable and the model is not.
- The Pocketwise figures here, including 72.4 per cent and 88.9 per cent, come from the course eval sheet and are illustrative.
