> **Before you start:** modules 1 and 5 first; this lesson uses the cost sheet from module 1 and assumes you have seen module 5's three-year bill. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Rukmini Deshpande has been asked by an investor whether Ask Pocketwise "makes money", and she has forwarded the question to you with one line: "Yes or no by Friday." The honest answer depends on a number nobody at Pocketwise has written down in one place: what a single answer costs, and how that cost behaves when more people ask more questions. A traditional software feature costs roughly the same whether ten people use it or ten thousand. A feature that calls a model costs something every time anyone touches it. Get the per-answer number wrong by a few paise and the error is multiplied by every question every user asks, every month, for as long as the feature lives.

## The idea

Module 5 priced the whole route over three years, people included. This lesson zooms in on the one line in that bill that grows with every user: the cost of serving one request, and what it does to the money you keep. Ask Pocketwise still has no road this quarter (module 5), so everything here is planning, done before anyone builds.

### Cost per request, built line by line

**Cost per request** is everything you pay, each time a user triggers the feature, to produce one response: the model's charge for the tokens in and out, an allowance for calls that fail and are retried, the retrieval and serving around the model, and any human review the response needs. It is built, never quoted. A vendor's price list gives you the first line; you own the other three.

The course cost sheet builds Ask Pocketwise's number this way:

| Line | Working | Per answer |
|---|---|---|
| Input tokens | 2,400 x ₹0.25 / 1,000 | ₹0.60 |
| Output tokens | 220 x ₹1.00 / 1,000 | ₹0.22 |
| Model cost | ₹0.60 + ₹0.22 | ₹0.82 |
| Retry and failure allowance | 8% of ₹0.82 = ₹0.0656 | ₹0.07 |
| Retrieval and serving | cost sheet line | ₹0.05 |
| **Cost per answer** | ₹0.82 + ₹0.07 + ₹0.05 | **₹0.94** |

Three things in that table are decisions disguised as arithmetic. The **2,400 input tokens** are mostly the user's own transactions and the instructions sent with every question, so a design that sends three months of history instead of one changes the biggest line. The **8 per cent retry allowance** is a guess about quality you have not measured yet. And there is no human review line at all, because nobody has decided yet which answers get one.

Categorisation, by contrast, is 120 tokens in and 10 out on the small model: 120 x ₹0.02 / 1,000 + 10 x ₹0.06 / 1,000 = ₹0.0024 + ₹0.0006 = **₹0.0030 per transaction**. Per request the two features differ by a factor of 0.94 / 0.0030, about 313. That gap is why categorisation's economics rarely decide anything and the assistant's always do.

Real model prices change often and vary by provider; look up the current published price list before using any of this for a real decision.

### Margin when the cost moves with use

**Cost of goods sold**, or COGS, is the cost that rises with each unit you deliver; for an AI feature the model bill is the largest new piece of it. **Gross margin** is revenue minus COGS, as a percentage of revenue. Software has had high gross margins because serving one more user cost almost nothing. A model call breaks that: every question is a small purchase.

Put the cost sheet's two reusable totals against Plus revenue. Plus brings in 24,600 x ₹149 = ₹36,65,400 a month, about ₹36.65 lakh. Categorising all 24.3 million November transactions costs ₹72,900. If 12 per cent of the 412,000 monthly actives asked six questions a month, that is 49,440 x 6 = 296,640 answers, which the cost sheet rounds to 296,600, at ₹0.94 each, about ₹2.79 lakh. Together the two AI lines are ₹0.73 lakh + ₹2.79 lakh = ₹3.52 lakh, which is 3.52 / 36.65 = **9.6 per cent of Plus revenue** (denominator: one month of Plus revenue, not all revenue, and before any cost the sheet does not price).

The danger is the denominator. Plus revenue moves with subscribers; the assistant's cost moves with questions, and **94 per cent of monthly actives are not paying** (387,400 of 412,000, since 6.0 per cent convert). If askers look like the user base, most of the cost is created by people who pay nothing. Double the share who ask and the assistant alone is 593,280 x ₹0.94, about ₹5.58 lakh, 15.2 per cent of the same ₹36.65 lakh, with not one extra rupee of revenue unless asking makes people upgrade.

### Planning when quality is uncertain

**Unit economics** is the revenue and cost of one unit of the thing you sell - here, one answer and one asking user - worked out before you scale it. Its hardest input is quality, because quality sets two of the lines.

Retries are the first. The 8 per cent allowance assumes most answers succeed first time. If a quality problem doubled it to 16 per cent, the retry line becomes 0.16 x ₹0.82 = ₹0.13, and the answer costs ₹1.00. Human review is the second, and far larger: at ₹22 a flagged item, **every 1 per cent of answers sent for review adds ₹22 / 100 = ₹0.22 to the cost of every answer**. Review 5 per cent and you add ₹1.10, more than the whole ₹0.94 you started with. Neither 16 per cent nor 5 per cent is a measured Pocketwise figure; they are what-ifs that show which lever matters. The review rate is the one to plan around, and it is set by how often the model needs checking, which is an evaluation result (module 8), not a pricing assumption.

> **For technical readers.** Input tokens dominate Ask Pocketwise's model line (₹0.60 of ₹0.82), and most of them are context re-sent with every question. Some providers price repeated context lower when it is cached between calls; whether that applies, at what rate and for how long, is on the provider's current published price list and changes. Ask engineering which part of the 2,400 tokens is identical across questions before anyone quotes a cheaper number.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks whether the assistant makes money | "Each answer costs under a rupee, so yes" | "₹0.94 an answer; at six a month, ₹5.64 an asking user, and most askers would be on the free tier" |
| Engineering proposes sending three months of history with every question | Approve it because answers improve | Ask what it does to the 2,400 input tokens and re-run the table before approving |
| The vendor announces a price cut | Update the model line and announce higher margins | Update the model line, then check whether retries and review moved too |
| Tara says the retry rate is unknown until the pilot | Keep 8 per cent and present the total as fact | Show ₹0.94 at 8 per cent and ₹1.00 at 16 per cent, labelled as a range |
| Shalini wants every answer that mentions savings reviewed | Treat review as a compliance cost outside the feature | Price it: each 1 per cent reviewed is ₹0.22 an answer, then decide scope together |
| Dhruv asks for a cost per user for his model | Divide the monthly bill by all 412,000 actives | Divide by the people who ask, and show the free and paying split |

The row that looks fine on both sides is the last. Dividing ₹2.79 lakh by every monthly active gives about ₹0.68 a user, a true and comforting number; the honest one divides by the 49,440 who ask, giving ₹5.64, because only askers create the cost and only their behaviour can change it.

## Example

This fictional exchange is your second week in the job, with Tara Mukhopadhyay, the data scientist, before you send Rukmini the answer.

> **You:** I want to send Rukmini ₹0.94 an answer and a margin figure. Is the 8 per cent retry allowance safe to quote?
>
> **Tara Mukhopadhyay:** Safe for what? Eight per cent was written on the cost sheet before anyone ran a single question. It is a placeholder.
>
> **You:** Then I'll say "about ₹0.94".
>
> **Tara:** "About" will be read as "measured". And retries are the small problem. Shalini will want some answers checked by a person before they go out, and you have no line for that.
>
> **You:** Because we don't know the rate.
>
> **Tara:** So show what the rate does. One per cent reviewed adds twenty-two paise. If it turns out to be five per cent, review costs more than the model.
>
> **You:** Then the answer to "does it make money" is a table. Cost at 8 and 16 per cent retries, and at 0, 1 and 5 per cent review.
>
> **Tara:** And say which of those numbers I can give you from a pilot, and when.
>
> **You:** The review rate is the one that moves the decision. I'll ask Shalini what triggers a review, and I'll put "measured in the pilot, owner Tara" next to it instead of a figure.

What changed the answer was Tara refusing to let a placeholder travel as a measurement. You stopped trying to make one number defensible and sent a small table instead, with the unknown line named and owned. Rukmini gets her answer by Friday: yes at these rates, and here is the rate that will be known once a pilot runs.

## Common mistakes

- **Quoting the model price as the cost.** ₹0.82 is the model; ₹0.94 is the answer, and it still has no review in it. Build every line or name the missing one.
- **Spreading the cost over every user.** ₹0.68 per monthly active hides that askers cost ₹5.64 each. Divide by the people who trigger the cost.
- **Treating the retry allowance as a fact.** It is a quality assumption. Show it as a range until a pilot measures it.
- **Leaving review outside the feature's economics.** At ₹22 an item it is the largest lever in the table. Price it per 1 per cent reviewed and decide the scope with compliance.
- **Comparing AI cost to total revenue rather than the revenue that pays for it.** Against the ₹36.65 lakh of Plus, the assistant's ₹2.79 lakh is 7.6 per cent, and Plus is the money that has to cover it.

## Try it

Felix Noronha proposes that every Ask Pocketwise answer show the user's matching transactions underneath, and engineering says this means sending the last month of transactions with every question, adding 1,200 input tokens on the large model. Decide whether the cost alone is a reason to refuse, and write the new cost per answer.

**Expected result:** the extra 1,200 tokens cost 1,200 x ₹0.25 / 1,000 = ₹0.30, so the model line goes from ₹0.82 to ₹1.12; the 8 per cent retry allowance becomes ₹0.09; with ₹0.05 serving the answer costs about **₹1.26**, a rise of 0.32 / 0.94, about 34 per cent of today's cost. At six answers a month that is ₹7.56 an asking user instead of ₹5.64. That is a real increase and still not, on its own, a reason to refuse: the decision is whether showing sources reduces the reviews and the complaints R6's story warns about, which could save more than ₹0.32 an answer. If you refused on cost alone, you priced one line and ignored the larger one beside it. If you approved without re-running the table, you let a design choice change your margin unseen.

### The cost-line sheet

```text
COST-LINE SHEET                                    <feature>, <date>
================================================================================
TRIGGER            <the user action that creates one request>
MODEL              <in tokens> x <price> + <out tokens> x <price> = <model cost>
RETRIES            <allowance %> of model cost   measured? <yes, when / no, owner>
SERVING            <retrieval, storage, network per request>
REVIEW             <cost per item> x <% reviewed>   each 1% adds <cost / 100>
COST PER REQUEST   <sum>, priced on <price list and its date>
PER ASKING USER    <requests per asker per month> x <cost per request>
WHO PAYS           <paying askers> of <all askers>, and the revenue they bring
UNKNOWN LINES      <each line still a placeholder, its owner, when it is measured>
```

## Recap

- Cost per request is built from four lines - model, retries, serving and review - and the vendor's price list gives you only the first.
- On the illustrative cost sheet, Ask Pocketwise costs ₹0.94 an answer with no review in it, about 313 times categorisation's ₹0.0030 per transaction.
- When cost moves with questions and revenue moves with subscribers, divide by the people who ask: ₹5.64 an asker at six questions, against ₹0.68 spread over every active.
- Quality sets the uncertain lines: each 1 per cent of answers sent to human review adds ₹0.22 an answer, so the review rate is the number to measure before you promise a margin.
- Every Pocketwise figure here is illustrative; real model prices move, so look up the current published price list.
