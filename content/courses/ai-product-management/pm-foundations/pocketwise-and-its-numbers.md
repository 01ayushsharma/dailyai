> **Before you start:** nothing new is required. This lesson introduces the product you work on for the rest of the course, the six people you will argue with, and the five sheets of data every later module reuses. **Pocketwise, its team and every figure here are fictional and illustrative.** They describe no real company, person, price or result.

## Why this matters

A course made of unrelated examples teaches vocabulary and no judgement. Judgement comes from the same constraints turning up again: the same compliance officer who will not let you say "advice", the same 18.5 per cent of transactions nobody has managed to label, the same CEO who has already told an investor that you are "an AI company now".

So this course has one product, carried from here to the capstone. Every scorecard, spec, eval sheet, cost model and risk register you fill in from now on is filled in for **Pocketwise**, and the tables below are the ones later modules cite by row. Read them once properly rather than skimming.

## The idea

### The product, in plain terms

**Pocketwise** is a fictional personal-finance app in India, launched in 2019, with about **one million registered users** and **412,000 monthly active users** as of November 2026. It does three things:

1. **Spending tracker.** With the user's permission it reads their bank and card transaction feed, sorts each transaction into a category - Groceries, Transport, Bills and utilities - and shows a monthly picture.
2. **Bill reminders.** It spots recurring payments and nudges the user two days before one is due.
3. **Savings goals.** A user names a goal, Pocketwise works out a monthly amount and tracks it.

The app is free. **Pocketwise Plus** costs ₹149 a month and adds unlimited history, custom categories and export. About 24,600 people pay for it.

There is **no machine learning anywhere in the product today**. Categorisation is a table of about 4,000 merchant-name patterns, written and maintained by two support analysts. When a merchant is not in the table, the transaction shows as **Uncategorised**, and 18.5 per cent of them do.

You joined in December 2026 as Pocketwise's **first AI product manager**. Nobody at the company has shipped a machine-learning feature before, including you if this is your first.

### What you will ship, and what you will refuse

Three things are on the table across the course, in a deliberate order.

- **Smart categorisation and spending insights.** Replace the pattern table with a model, and add short written insights ("your food spend is 38 per cent above your own three-month average"). High volume, low risk: a wrong category is annoying and reversible.
- **Ask Pocketwise.** A conversational assistant answering questions about the user's own money ("how much did I spend on fuel last quarter?"). Lower volume, much higher risk, and Shalini has opinions about where an answer stops being information and starts being regulated advice.
- **An agentic bill-payment helper** that would notice a due bill and pay it. Module 15 evaluates it and writes the go/no-go memo. It is on the list so you learn to say no to something concrete.

### The cast (all fictional)

These six people turn up in every module and behave consistently. Learn them now.

| Name | Role | What they want from you | How they argue |
|---|---|---|---|
| Rukmini Deshpande (she/her) | Co-founder and CEO | Something to announce before the next funding round | Asks for a date first and the detail second. Will accept "not yet" with a reason and a number |
| Arjun Velayudhan (he/him) | Engineering lead | A spec that is still true after the model changes | Refuses to give an estimate he cannot defend. Says "I can give you a two-week answer or a six-week guess" |
| Tara Mukhopadhyay (she/her) | Data scientist, the first and only one | A question precise enough to answer | Will not say "accuracy" until you tell her accuracy on what. Your most useful ally once you learn her language |
| Felix Noronha (they/them) | Product designer | To know what the screen says when the product is wrong | Opens every review with the failure state, not the happy path |
| Shalini Iyer (she/her) | Compliance officer, twelve years in retail banking | A product that never gives investment advice | Polite, specific, immovable. Asks what the user will do after reading the answer |
| Dhruv Bhatia (he/him) | Head of growth | Anything that moves activation and Plus conversion | Will ship fast and measure later unless you give him a guardrail he can see |

You, the AI PM, are the person between them. Nobody on this list reports to you.

### The product analytics table

Illustrative, three months to November 2026. Later modules compute from this table rather than inventing their own numbers.

| Metric | Sep 2026 | Oct 2026 | Nov 2026 |
|---|---|---|---|
| Registered users | 968,000 | 991,000 | 1,014,000 |
| Monthly active users (MAU) | 404,000 | 409,000 | 412,000 |
| Transactions seen | 23,200,000 | 23,800,000 | 24,300,000 |
| Categorised by the pattern table | 18,900,000 | 19,400,000 | 19,800,000 |
| Left "Uncategorised" | 4,300,000 (18.5%) | 4,400,000 (18.5%) | 4,500,000 (18.5%) |
| Users who corrected at least one category | 71,000 | 73,000 | 74,000 |
| Manual recategorisations | 512,000 | 528,000 | 541,000 |
| Pocketwise Plus subscribers | 23,100 | 23,800 | 24,600 |
| Plus conversion (of MAU) | 5.7% | 5.8% | 6.0% |
| 30-day retention of new users | 31% | 31% | 32% |
| Support tickets opened | 6,200 | 6,450 | 6,610 |

Two things to notice, because they recur. About **59 transactions per active user per month** pass through the categoriser, so anything you charge per transaction is multiplied by a large number. And **18 per cent of active users correct a category every month**, which is both the problem and, later, the free supply of labelled data that makes the fix possible.

### The support-ticket sample

Every ticket opened in November 2026, grouped. The wording is illustrative, written to match what the themes look like.

| Ticket id | Theme | Representative wording | Tickets in Nov 2026 |
|---|---|---|---|
| PW-2026-11-0042 | Wrong category | "Why is my rent showing under Shopping every month?" | 1,180 |
| PW-2026-11-0233 | Missing transactions | "My card spends have not appeared since Tuesday" | 940 |
| PW-2026-11-0119 | Nothing categorised | "Half my list just says Uncategorised, what is the point" | 870 |
| PW-2026-11-0307 | Reminder fired late | "The reminder came the day after the due date" | 610 |
| PW-2026-11-0415 | Duplicate transaction | "The same payment is counted twice" | 520 |
| PW-2026-11-0506 | Savings goal maths | "It says I am behind but I paid in on time" | 330 |
| PW-2026-11-0588 | Asked for advice | "Where should I put the surplus?" | 300 |
| PW-2026-11-0644 | Privacy question | "Who at Pocketwise can see my transactions?" | 260 |
| PW-2026-11-0701 | Plus billing | "Charged for Plus after I cancelled" | 240 |
| PW-2026-11-0772 | Everything else | mixed | 1,360 |
| | **Total** | | **6,610** |

### The user research notes

Six interviews, 45 minutes each, November 2026, run by Felix. Participants are coded. Quotes are illustrative, not transcripts of real people.

| Code | Who | What they said | What it means for us |
|---|---|---|---|
| R1 | 29, salaried, Pune, free user | "I fixed the categories for two months and then stopped bothering" | The correction loop has a half-life. Measure corrections per user over time, not in total |
| R2 | 34, self-employed, Kochi, Plus | "My business and personal cards are in the same list and that is the whole problem" | One account, two financial lives. A category model that ignores this will be wrong for the highest-value users |
| R3 | 41, salaried, Delhi, free user | "I trust the total. I do not trust the breakdown" | Trust is per component. Being right about the total buys nothing if the pie chart is visibly wrong |
| R4 | 26, first job, Bengaluru, free user | "I want it to just tell me if I am okay this month" | The demand is for a judgement, which is exactly where Shalini's line sits |
| R5 | 37, salaried, Jaipur, Plus | "I would pay for it to read my statements so I do not have to" | Willingness to pay attaches to work removed, not to intelligence |
| R6 | 31, salaried, Hyderabad, lapsed | "It told me I spent 12,000 on groceries and I had not" | One wrong number, remembered a year later. This is the error cost you will keep arguing about |

### The cost sheet

Illustrative prices for the course, in Indian rupees. **Real model prices change often and vary by provider; look up the current published price list of whichever provider you are considering before you use any of this for a real decision.** Module 11 teaches the calculation; this sheet is the input.

| Line | Illustrative figure |
|---|---|
| Small model, input | ₹0.02 per 1,000 tokens |
| Small model, output | ₹0.06 per 1,000 tokens |
| Large model, input | ₹0.25 per 1,000 tokens |
| Large model, output | ₹1.00 per 1,000 tokens |
| Categorisation request | 120 input tokens, 10 output tokens, small model |
| **Cost per transaction categorised** | **₹0.0030** |
| Ask Pocketwise request | 2,400 input tokens, 220 output tokens, large model |
| Ask Pocketwise, model cost | ₹0.82 |
| Retry and failure allowance | 8% of model cost (₹0.07) |
| Retrieval and serving | ₹0.05 |
| **Cost per answer** | **₹0.94** |
| Human review of one flagged item | ₹22 (analyst at ₹330/hour, 15 items/hour) |
| One GPU instance, on demand | ₹110 per hour (₹80,300 for a 730-hour month) |
| Engineering time, fully loaded | ₹1,200 per hour (₹1.92 lakh for a 160-hour month) |
| Pocketwise Plus price | ₹149 per subscriber per month |

The last two lines price a route you run yourself, and the people behind any route; module 5 uses both.

Two numbers that fall out of it and that later modules reuse. Categorising **all** 24.3 million November transactions costs about **₹72,900 a month**; categorising only the 4.5 million the pattern table misses costs about **₹13,500**. And if 12 per cent of monthly actives asked six questions a month, Ask Pocketwise would serve about **296,600 answers** and cost about **₹2.79 lakh a month**, against Plus revenue of about **₹36.7 lakh a month**.

### The eval sheet

Illustrative. The current rules-based categoriser, measured against a sample of **500 November 2026 transactions** that two support analysts labelled by hand. This is your baseline for the whole course: every improvement is measured against it.

| True category | In sample | Rule gave the right category | Rule gave a wrong category | Rule gave nothing |
|---|---|---|---|---|
| Food and dining | 96 | 81 | 7 | 8 |
| Groceries | 74 | 59 | 9 | 6 |
| Transport | 63 | 54 | 4 | 5 |
| Bills and utilities | 58 | 51 | 3 | 4 |
| Shopping | 61 | 44 | 8 | 9 |
| Rent and housing | 23 | 15 | 3 | 5 |
| Health | 29 | 19 | 4 | 6 |
| Entertainment | 34 | 24 | 3 | 7 |
| Transfers to people | 42 | 15 | 3 | 24 |
| Income | 20 | 0 | 1 | 19 |
| **Total** | **500** | **362** | **45** | **93** |

**The double-labelling check.** Illustrative. Both analysts labelled all 500 rows independently. They agreed on **437 of 500** (87.4 per cent) and disagreed on **63** - 27 Groceries against Food and dining, 12 Shopping against Entertainment, 24 across other pairs. The 63 were settled in review, and the "True category" column above is that settled answer.

Read it three ways and you get three different arguments, all true at once. **72.4 per cent** of transactions get the right category (362 of 500). When the rules do fire, they are right **88.9 per cent** of the time (362 of 407, the rows where the rule gave any answer at all). And the failure is not spread evenly: Food, Transport and Bills are nearly solved, while Transfers to people and Income are barely touched. Module 2 explains why that pattern is the normal shape of a model's errors, and module 8 turns this table into precision and recall.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks for an AI feature by March | "Yes" or "that is not realistic" | "Here is what we can measure by March, and what we would have to be true to ship by then" |
| Choosing the first feature | Ask Pocketwise, because it demos well | Categorisation, because a wrong answer costs a tap to fix |
| Quoting the baseline | "Categorisation is about 72 per cent accurate" | "72.4 per cent of 500 hand-labelled November transactions, and 0 of 20 Income rows" |
| Dhruv wants to ship to everyone on day one | Agree, and add a monitoring ticket | Agree the rollout gates and the number that stops it, before the build starts |
| Tara asks what you want her to predict | "The right category" | "The category for a transaction, from the ten in the eval sheet, given merchant text and amount" |
| Shalini flags the insights copy | Soften the wording and move on | Ask her what the user would do after reading it, then write the line you are both willing to sign |

The uncomfortable row is the last one. Softening the wording is not dishonest and sometimes it is the right answer - but it only works if you know which sentence crossed the line and why, and the only way to know that is to ask Shalini's question, which is what the user will do after reading it.

## Example

This fictional exchange is your second day, in Rukmini's office.

> **Rukmini Deshpande:** I have told two investors we will have AI in the app by March. Can we?
>
> **You:** Which part of it? There are three things we could mean, and they are not the same size.
>
> **Rukmini:** The assistant. The one you ask questions.
>
> **You:** That is the slowest of the three and the one that can hurt us. If it tells a user like R6 that they spent 12,000 on groceries and they did not, we lose them and they tell people. Can I offer you something you can actually show in March instead?
>
> **Rukmini:** Go on.
>
> **You:** Right now 18.5 per cent of every user's transactions say Uncategorised, and 74,000 people a month fix a category by hand. If we replace the pattern table with a model, that number falls and people see it on the screen they already open. It is visible, it is measurable, and if it is wrong the user taps twice.
>
> **Rukmini:** That is not an AI announcement. That is a bug fix.
>
> **You:** It is the same technology and it is the version where being wrong is survivable. And it gives us the one thing the assistant needs and we do not have: hundreds of thousands of corrections a month, which is what teaches the assistant what a category means. If we do the assistant first we do it with no data and no practice.
>
> **Rukmini:** March for the categories. When do I get a date for the assistant?
>
> **You:** When we have shipped the first one and measured it. I will give you the date in April, with the evidence behind it.

Three things to notice. You did not say yes and you did not say no; you replaced one commitment with a smaller one that has a date. You used a number from the analytics table rather than an opinion, which is why the conversation moved. And you did not promise the assistant - you promised the date of the promise, which is the only honest thing available in December.

## Common mistakes

- **Starting with the feature that demos best.** Ask Pocketwise is the better demo and the worse first project: no labelled data, the highest error cost and a compliance line through the middle of it.
- **Quoting a single accuracy number.** "72 per cent" hides that Income is at zero. A number that does not name what it was measured on is one you cannot defend in the meeting where it matters.
- **Treating the corrections as a support cost.** The 541,000 recategorisations a month are the most valuable asset Pocketwise has. Module 4 shows how a correction becomes a label.
- **Assuming one user has one financial life.** R2's business and personal cards sit in the same list. Models trained on an average user are worst for the users who pay you.
- **Inventing a figure to fill a cell.** Write "unknown, measured by whom, by when" rather than a plausible-looking guess: the guess will be quoted back to you in a board deck.
- **Learning the cast as decoration.** Shalini's line about advice and Arjun's refusal to guess are the constraints that make most of the later decisions decide themselves.

## Try it

Using only the tables above, answer this: Dhruv wants to launch smart categorisation to all 412,000 monthly active users at once, in March, and argues that the cost is trivial. Decide whether to agree, and write the two numbers you would put in front of him.

**Expected result:** the cost argument is correct and irrelevant. Running the model over every transaction costs about ₹72,900 a month, roughly ₹0.18 per monthly active user, which is small against ₹149 Plus. The two numbers that decide it are elsewhere. First, **45 wrong categories in 500**: today's rules are wrong on 9 per cent of all transactions, and on 11 per cent of the ones where a rule fires at all, and a model wrong in different places generates complaints from users whose categories were previously right - worse than Uncategorised. Second, **1,180 wrong-category tickets in November**; if a launch to everyone moves that number you find out from the support queue a week later rather than from a gate you set. So: yes to the feature, no to the shape. Ship to a slice, with the ticket count and the correction rate as the numbers that open the next gate. If you reached "no, too expensive", re-read the cost sheet - cost almost never stops a categorisation feature, and arguing it loses you the argument you should be having.

### The product card

Fill this in for your own product before you plan any AI feature. It takes twenty minutes and it is what every kit in this course builds on.

```text
PRODUCT CARD                                      <product>, <date>
================================================================================
WHAT IT DOES        <three things, in the user's words>
SCALE               <registered> / <active> / <the unit you process per month>
MONEY               <how revenue arrives, and the price>
THE TEAM            <the five or six people who can block or unblock you>
TODAY'S BASELINE    <the number the AI feature would have to beat, measured how,
                     on what sample, by whom, on what date>
THE FREE SIGNAL     <the correction, rating or choice users already give you>
THE HARD LINE       <the thing this product must never say or do, and whose
                     line it is>
FIRST, SECOND, NO   <the feature where being wrong is cheap> /
                    <the one that needs the first one's data> /
                    <the one you will refuse, and when you will say so>
```

## Recap

- Pocketwise is a fictional Indian personal-finance app: about 1,014,000 registered users, 412,000 monthly active, 24.3 million transactions a month, ₹149 Plus, 24,600 subscribers. Every figure in this course is illustrative.
- The cast is Rukmini (CEO), Arjun (engineering), Tara (data science), Felix (design), Shalini (compliance) and Dhruv (growth). They behave consistently in every module.
- Five sheets are now fixed and reused by every later module: the product analytics table, the support-ticket sample, the research notes, the cost sheet and the eval sheet.
- The baseline to beat is **362 right, 45 wrong and 93 uncategorised out of 500 hand-labelled transactions** - 72.4 per cent right overall, and nearly nothing on Income and Transfers.
- You ship smart categorisation first because a wrong answer costs a tap, Ask Pocketwise second because it needs the first one's corrections, and you will be asked to refuse the bill-payment agent in module 15.
