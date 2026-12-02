> **Before you start:** this is stage two of the eight stages, the data check, and it follows the ranking you produced in module 3. No maths beyond percentages. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Smart categorisation has been chosen. Rukmini Deshpande has told the board it ships in March, Arjun Velayudhan has people free from the second week of January, and Tara Mukhopadhyay has asked for the training data.

The sentence that gets said next, in almost every company, is "we have six years of transactions". It is four claims wearing one coat: that the rows cover the cases the feature will meet, that something in them says which answer was right, that they still describe the world the model will be asked about, and that you are permitted to use them this way. Most teams have checked the first. The rest surface in month three, when the build is half done and every remaining option is expensive.

## The idea

The data check is the second of the two stages that can end a feature rather than delay it. It ends in a verdict - go, fix first, or stop - and the verdict is reached by answering five questions about data you can actually point at.

### Five questions, and the Pocketwise answer to each

**One: coverage.** Do you hold rows from the situations the feature will meet, in roughly the proportions it will meet them? Pocketwise sees **24,300,000 transactions** in November 2026 and leaves **4,500,000** Uncategorised, so rows are not the problem. The eval sheet holds **20 Income rows out of 500**, and Income is a category the feature must get right on payday for everyone. Coverage is counted slice by slice, not in total.

**Two: labels.** Does anything in your data say which answer was correct? A **label** is a recorded right answer attached to one example. Pocketwise is unusually well placed: **541,000 manual recategorisations in November 2026** from **74,000 users**, each one a person saying a category was wrong and what it should have been. That is a **feedback loop** - normal use of the product producing examples the next version can learn from - and it has run since 2019 without anyone calling it that.

**Three: freshness.** How long does one row stay true? Merchant naming conventions change, payment rails change, prices change, and spending changes for reasons that have nothing to do with your product. The answer you want is a number of months somebody is willing to say out loud, not an assurance that the data is recent.

**Four: consistency.** Does the same real-world thing look the same every time you see it? One Swiggy order can arrive as `SWIGGY BANGALORE` down the card feed and as `Swiggy*Order` down the UPI feed. Both are correct. They are two strings, and until something decides they are one merchant, the model sees two.

**Five: permission.** May you use this data for this purpose? Module 1's suitability sheet scored smart categorisation **1 of 2** on consent and recorded the reason: consent covers displaying a user's transactions back to them, and whether it covers training a model on them is a different question, with Shalini Iyer's name against it and a date.

### Ask the fifth question first

Four of those five are engineering problems with a price. Coverage can be sampled for, labels can be bought, freshness can be bought with a pipeline, consistency with a merchant-matching step. The data check's job is to convert each into a number you can put in a plan.

Permission is a yes or a no about which no amount of engineering has an opinion, it is cheap to establish, and it invalidates everything built on the other side of it. So it is asked first, in writing, of the person who owns it - at Pocketwise that means Shalini, not you reading the privacy notice and forming a view. The order in which you ask these five decides how much work you throw away when the answer is no.

### A data moat is a claim with four conditions, not an amount

"We have a million users' transaction data" is the sentence a founder says to an investor, and it is doing work that no quantity of rows can do. A **data moat** is an advantage a competitor cannot copy because they cannot assemble the data behind it. Four things have to be true at once, and a quantity of rows establishes none of them.

- **Exclusive.** Could a competitor get equivalent data another way? Bank and card transactions sit with every bank, every aggregator and every rival app's own users. Pocketwise's transactions are not rare. Its **corrections** are closer, because they exist only where a product offered a correction and a user bothered.
- **Permitted.** May you use it for the thing you are claiming? A moat you cannot lawfully use for that purpose is a storage bill.
- **Compounding.** Does more of it keep improving the product? The curve usually flattens early, and the categories where you hold least are the ones where more is hardest to get: **541,000 corrections a month** and **20 Income rows in a 500-row sample** are the same product producing a flood and a drought at once.
- **Fresh.** Does it decay? Merchant strings, prices and habits all go stale. Data that defended you in 2019 defends nothing in 2027 unless the loop is still running.

The honest version of the question is therefore **what can we do that a competitor with a general-purpose model and no data cannot?** Where the answer is something a bought model already does, your rows are a cost rather than a wall. Where it is a workflow, a distribution, a permission or a loop that keeps refilling, say that instead, and say which of the four conditions you have established.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Tara asks for the training data | "We have six years of transactions" | "24,300,000 rows a month, 541,000 corrections, 20 Income examples in the eval sample, and permission is open with Shalini" |
| The data check is scheduled | Last, after the build is scoped | First, and the permission question is sent the day the idea is ranked |
| A category has almost no examples | Train anyway and see what happens | Name the slice, count it, and decide now whether it is carved out or delayed |
| Rukmini asks what our moat is | "A million users' data" | "Take the four conditions one at a time. This is the one we have not established, who owns it and when it closes" |
| Two feeds name the same merchant differently | Treat it as a model problem the model will learn around | Treat it as a consistency problem and price the merchant-matching step |
| Permission comes back as a qualified yes | Read the qualification as a yes | Write down what it permits, in one sentence, and have the person who said it confirm that sentence |

The row worth arguing about is the third. Training on a category with 20 examples is not self-evidently wrong - models do learn from thin slices, and the feature has to handle payday either way. What makes "train anyway" the dishonest column is that it postpones a free decision. You already know the slice is thin, so you can choose today between carving Income out to a rule and funding a labelling run, and either beats discovering in April that the model's Income behaviour was never measurable.

## Example

This fictional exchange is the first data-check meeting, with Tara Mukhopadhyay, the data scientist.

> **Tara Mukhopadhyay:** Give me two years of transactions and the corrections and I can have a first model in three weeks.

> **You:** Before that - the corrections. Are they labels, or do they just look like labels?

> **Tara:** They are the best thing you have. A user changed Shopping to Groceries. That is a right answer, free, 541,000 times a month.

> **You:** And the transactions nobody corrected?

> **Tara:** Unknown. Most are right. Some are wrong and the user did not care enough to fix them, or never opened that screen.

> **You:** So the corrections are 541,000 examples of the rules being wrong, from 74,000 users out of 412,000 actives, concentrated in whatever is visibly annoying.

> **Tara:** Yes. Train only on those and you get a model that is excellent at the mistakes people complain about and unmeasured everywhere else. That is my problem, not yours.

> **You:** It is mine, because it decides what we buy. If the corrections are the training set, we still need a separately drawn sample to measure on, and nobody has budgeted for one.

> **Tara:** Then budget for it. Five hundred rows took the two analysts a week and the sample has 20 Income rows in it, which is not enough to say anything about Income.

> **You:** Agreed. Two asks in the plan: a drawn sample, and a decision on Income by the time the brief is written.

Tara's objection arrived as a technical aside and changed the plan. What worked was refusing to let "free labels" stand unexamined - corrections come from the people who noticed, which makes them a biased picture of reality and an excellent picture of complaints - and then turning her caveat into two funded line items, because a caveat nobody paid for is a caveat nobody acted on.

## Common mistakes

- **Counting rows and calling it coverage.** Twenty-four million transactions and twenty Income examples sit in the same table. Count per slice and name the thinnest one before anyone estimates.
- **Treating user corrections as a neutral sample.** They are evidence of the old system being visibly wrong, from the 18 per cent of monthly actives who correct anything: excellent training material, poor description of the world.
- **Asking the permission question last.** It is the only one of the five that can end the feature, it costs an afternoon of somebody else's time, and everything built before the answer is at risk.
- **Hearing a qualified yes as a yes.** "Probably fine for that" is not a permission. Write the sentence you think you were given and have the person who gave it confirm that sentence.
- **Claiming a moat made of rows.** Ask which of exclusive, permitted, compounding and fresh you have established. If none, you have an operating cost described as a wall.
- **Ending the data check in a document rather than a verdict.** The stage ends in go, fix first or stop, with a date on it.

## Try it

Dhruv Bhatia has read that a rival app launched categorisation last month and wants the Pocketwise board deck to say that six years of transaction history and 541,000 monthly corrections make the feature defensible.

Decide what the deck should say instead, and name the one thing you would establish this week to make it true.

**Expected result:** only the corrections come close to a moat, and they fail one condition today. Transaction history is not exclusive - a rival app's own users hand it the same feeds. The corrections are closer, and they are refilled by a loop that is already running, so the deck should claim **541,000 corrections a month from 74,000 users** rather than six years of history. What is not yet true is **permitted**: module 1's suitability sheet scored consent at 1 of 2 for this exact use, with Shalini Iyer's name on the open item. So the thing to establish this week is that permission, in writing, in one sentence naming the purpose. If your answer was to add the transaction volume to make the claim bigger, notice what that does: it hides the one unestablished condition, and the people it misleads first are your own board.

### The moat test

Run this before anyone writes "our data" in a deck, a plan or a business case. All four have to hold. Three out of four is a cost base.

```text
MOAT TEST                                        <the data asset>, <date>
================================================================================
WHAT WE CLAIM    "<the one sentence someone wants to say out loud>"
THE ASSET        <what, exactly - rows of what, produced by whom>
                 volume <n per month>   held since <date>
================================================================================
 1 EXCLUSIVE     could a competitor get equivalent data another way?
                 who else holds it: <named>      how they would get it: <how>
                 verdict  yes / no / partly, because <reason>
 2 PERMITTED     may we use it for THIS purpose?
                 confirmed by <name, role> on <date>, in these words: "<quote>"
                 verdict  yes / no / open - owner <name>, due <date>
 3 COMPOUNDING   does the hundred-thousandth row still improve the product?
                 where the curve flattened: <slice, evidence>
                 the slice we have least of: <name>  <n> examples
                 verdict  yes / no / unknown - measured how: <how>
 4 FRESH         how long does one row stay true?  <months>
                 what refills it: <the loop>  volume <n per month>
                 verdict  yes / no / decaying at <rate>
================================================================================
THE HONEST SENTENCE
  "a competitor with a bought model and no data could not <what>, because <which
   condition>"       <- if this cannot be completed, there is no moat to claim
WHAT WE SAY INSTEAD  <workflow / distribution / permission / the loop>
OPEN ITEM            <the condition not established>  owner <name>  due <date>
```

## Recap

- The data check asks five questions - coverage, labels, freshness, consistency and permission - and ends in go, fix first or stop, not in a document.
- Permission is asked first, because it is the only one of the five that no amount of engineering can change, and everything built before the answer is at risk.
- Volume is not coverage. Pocketwise holds 24,300,000 transactions a month and 20 Income rows in its 500-row sample, and both facts are about the same product. These figures are illustrative.
- Corrections are the best labels most products ever get and they are not a neutral sample: they come from the users who noticed, about the errors that were visible.
- A data moat needs four conditions at once - exclusive, permitted, compounding and fresh. Name which ones you have established, and say what you can do that a competitor with a bought model and no data cannot.
