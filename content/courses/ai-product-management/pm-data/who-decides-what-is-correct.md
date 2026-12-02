> **Before you start:** read "Five questions that decide whether your data can carry the feature" first; this lesson is the second of those five questions taken seriously. No maths beyond percentages. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

The sentence everyone at Pocketwise now repeats is that the rules get **362 of 500** November transactions right. It is quoted in the suitability sheet, in the scorecard and in a board deck.

Underneath it is a column in a spreadsheet that two support analysts filled in by hand. They labelled the same 500 rows independently and chose the same category on **437 of 500** - they disagreed on **63**, which is 12.6 per cent of the sample. Twenty-seven of those 63 were the same argument twice over: Groceries against Food and dining.

Nobody was careless. There was no written rule saying which one a supermarket café belongs to, so each analyst decided, and they decided differently. Every number this course measures against rests on how that argument was settled, which makes it a product decision wearing a data-quality costume.

## The idea

A **label** is a recorded right answer attached to one example, and the word hides what it is: a decision a person made, under time pressure, about a case somebody may not have anticipated. Treat labels as facts you collected and you will be surprised later. Treat them as decisions you are accountable for and most of this lesson follows on its own.

### The guideline is the product decision

A **labelling guideline** is the written document that tells a labeller what to choose, case by case, including the awkward cases. It is short, it is specific, and the parts worth writing are the ones nobody would think to ask about.

The useful test of a guideline is not whether it is thorough. It is whether two people who have read it, working separately, choose the same thing. Pocketwise's analysts had no guideline, so they produced one implicitly, twice, differently. A guideline written after a disagreement is worth more than one written before, because the disagreement tells you which sentences were needed.

Who writes it is the part PMs give away by accident. The data scientist can tell you how a model will treat a category; the analysts can tell you what is actually in the data; only you can say what the user is entitled to see. "A client dinner on a personal card is Food and dining, not Shopping, because the user's question is what they spent on food" is a product sentence, and it belongs in the guideline with that reason attached.

### Three causes of disagreement, and a different fix for each

When two labellers disagree, the useful move is to sort the cases rather than count them.

**The guideline is silent.** A supermarket café, a chemist that also sells groceries, a ride that was really a delivery. Fix: write the rule, with the reason, and relabel the affected rows.

**The guideline is contradictory.** Two sentences point different ways and both are defensible. Fix: decide which one the product is for, and delete the loser rather than qualifying it.

**The case genuinely has two right answers.** One transaction, two true descriptions, and the user is the only one who knows which. Fix: this is not a labelling problem and no guideline will close it. It is a product problem, and the answers are to merge the categories, split them visibly, or let the user choose and remember the choice.

The third kind sets a ceiling. Where careful people with a good guideline still disagree on some share of cases, no model measured against that column can be trusted to read better than that share, and a reported improvement inside it is noise. Pocketwise's 12.6 per cent disagreement rate on 500 rows is mostly the first kind, which is the good news: most of it is a document that nobody has written yet.

### Measuring agreement, without any maths

Take a sample. Give it to two labellers who cannot see each other's work. Count how many rows match exactly. That is your agreement figure, and it needs its denominator every time it is said: **437 of 500** means something, "87 per cent agreement" on its own does not.

Then do the part that matters, which costs an hour: **list the pairs**. Not "63 disagreements" but "27 Groceries against Food and dining, 12 Shopping against Entertainment, 24 across other pairs". A rate tells you whether you have a problem. The pairs tell you what to write, which categories to question, and which argument your users are also having in the product.

### Corrections are feedback. They are not labels yet

Pocketwise has **541,000 manual recategorisations in November 2026**. That is the richest labelling source most products ever get, and three things stand between it and a training set.

The user can be wrong, or can be right about a different question. Research participant R2 keeps business and personal cards in one list, and files a client dinner wherever makes their own accounting easier; that is a correct answer to their question and a wrong label for yours.

A correction records what somebody wanted shown, not what the transaction was. Those are the same thing often enough to be useful and different often enough to matter, and the guideline is where you say which one you are collecting.

And an absence of a correction is not a confirmation. Most uncorrected transactions are right; some are wrong and nobody looked. Counting silence as agreement is the most common way a team talks itself into a quality figure it has not measured.

What follows is a division of labour: corrections are plentiful, cheap and biased, so they train; a drawn sample is small, costly and representative, so it measures. Module 8 owns the measuring sample and what it then tells you. This lesson owns how either kind of label gets made and why you should believe it.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Two labellers disagree | Ask them to be more careful | Sort the cases into silent, contradictory and genuinely ambiguous, and fix each differently |
| Reporting agreement | "About 87 per cent" | "437 of 500 rows, and the top pair is Groceries against Food and dining, 27 times" |
| Writing the guideline | Engineering drafts it from the data | You draft the contested sentences, with the user's question as the reason |
| A new category is proposed | Add it and move on | Ask what it takes from its neighbour, and write the sentence that tells them apart |
| Using 541,000 corrections | "Free labels" | "Free training material, biased towards visible errors and the users who care" |
| Nobody corrected a transaction | Count it as correct | Count it as unknown, and draw a sample if you need to know |

The row with a real argument inside it is the first. Asking labellers to be more careful is not stupid: carelessness exists, and the request costs nothing. What makes it the wrong column is that it quietly moves your own problem onto two people who cannot solve it. They are not disagreeing because they are sloppy; they are disagreeing because you have not decided, and each disagreement is a sentence you owe them.

## Example

This fictional exchange is a design review for the correction flow, with Felix Noronha, the product designer.

> **You:** We have 27 rows in a 500-row sample where the two analysts split on Groceries against Food and dining. I want to ask users why they corrected something, so we learn the same thing from the 541,000 corrections.

> **Felix Noronha:** You want to add a question to the one screen people use when they are already annoyed.

> **You:** One tap. Two options.

> **Felix:** The failure state first. Someone fixes a category, gets asked why, taps whatever is on the left, and now you have 541,000 answers that mean nothing and a slower correction flow.

> **You:** Then we ask rarely.

> **Felix:** Ask on the pairs you already know are contested. If the change is Food and dining to Groceries, ask. If it is anything else, do not. That is a small number of prompts and every one of them is about a case you cannot settle from a desk.

> **You:** How do we phrase it without teaching them our vocabulary?

> **Felix:** You do not ask which category is correct. You ask what the purchase was. "Eating out" or "food to cook at home". Then the guideline maps that to a category, and if we change the mapping later, the answers are still good.

> **You:** That is better than what I asked for. Draft it for those two pairs only, and we review the wording with the analysts before it ships.

Felix's refusal changed both the scope and the question. The scope narrowed from everything to the handful of pairs where a label is genuinely contested, which is where the cost of asking is repaid. And the question moved from the system's vocabulary to the user's, which keeps the answers usable after the categories change - a point worth more than the feature it arrived in.

## Common mistakes

- **Treating disagreement as a people problem.** It is almost always a missing sentence in a document you own. Sort the cases before you judge the labellers.
- **Reporting an agreement rate with no pairs attached.** The rate says whether to worry. The pairs say what to write and which categories to question.
- **Letting the model's score be quoted more precisely than the labels allow.** If careful people disagree on 12.6 per cent of a sample, a one-point improvement measured on it is not a result.
- **Calling user corrections labels.** They are feedback from people who noticed, about what they wanted shown. Useful, plentiful, and not the same as a drawn sample.
- **Counting silence as agreement.** An uncorrected transaction is unknown, not right.
- **Writing the guideline once.** It is a living document whose best entries are written the day after an argument, with the date and the reason on each one.

## Try it

Tara Mukhopadhyay proposes training the categorisation model on all **541,000** November corrections, and measuring it on the 500-row sheet. Shalini Iyer is content; Arjun has no objection; the labelling cost is zero.

Name the one change you would make to that plan, and say what it buys.

**Expected result:** keep the training set and fix the measuring column. Training on the corrections is the right call - they are plentiful, they are free, and their bias towards visible errors points at the cases the product actually fails. The problem is the other half: the 500-row sheet was built by two analysts who disagreed on 63 of 500 rows with no written guideline, and those 63 were settled in a review whose reasoning nobody wrote down, so part of the "true" column is a judgement that cannot be re-applied to the next row. The change is to **write the guideline for the contested pairs, have both analysts relabel the affected rows against it, and record the agreement figure with its pairs before anything is measured against the sheet.** What it buys is the ability to tell an improvement from noise, which is the entire point of having a baseline. If your answer was to collect more labels, notice the trap: more rows labelled by the same unwritten standard make the same ambiguity bigger and harder to see, and you will have paid for it.

### The disagreement log

One running document per labelling task. Add a row the day an argument happens, not at the end. The log is the guideline's changelog and the honest description of your ceiling.

```text
DISAGREEMENT LOG                                 <labelling task>, from <date>
================================================================================
THE SAMPLE        <n> rows, drawn <how>, labelled by <n> people, independently
AGREEMENT         <n> of <n> rows matched exactly   (<date>)
                  re-measure after every guideline change, same way
================================================================================
THE PAIRS, MOST FREQUENT FIRST
  <label A> vs <label B>    <n> of <n total disagreements>
    kind      guideline silent / guideline contradictory / two right answers
    decided   "<the sentence now in the guideline>"
    because   "<the user's question this serves>"
    by        <name>, <date>       rows relabelled: <n>
    if "two right answers": PRODUCT CHANGE  <merge / split / let the user pick>
================================================================================
WHAT THE LOG SAYS ABOUT OUR NUMBERS
  cases we cannot settle at all     <n> of <n>    <- the ceiling, state it
  "an improvement smaller than this is not an improvement: <n> of <n>"
================================================================================
IN-PRODUCT FEEDBACK
  we ask the user on these pairs only   <pairs>
  the question we ask    "<in the user's words, not our category names>"
  mapped to categories by  <the guideline>, so answers survive a renaming
WHAT WE DO NOT COUNT
  uncorrected rows mean   unknown         <- never "correct"
```

## Recap

- A label is a decision somebody made, not a fact somebody found, and the labelling guideline is where the product decision is recorded with its reason.
- Sort disagreements into guideline silent, guideline contradictory and genuinely two right answers; only the third is a product change, and it sets the ceiling on what any score can mean.
- Measure agreement by giving the same sample to two labellers and counting exact matches, then list the pairs. Pocketwise's analysts agreed on 437 of 500 rows and split 27 times on Groceries against Food and dining. These figures are illustrative.
- Corrections train; a drawn sample measures. The 541,000 monthly corrections are biased towards visible errors and towards users who care, and an uncorrected transaction is unknown rather than right.
- Ask users for feedback only on the pairs you already know are contested, in their words rather than your category names, so the answers survive the next renaming.
