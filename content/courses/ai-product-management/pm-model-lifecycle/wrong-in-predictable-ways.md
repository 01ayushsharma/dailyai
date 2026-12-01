> **Before you start:** read "Five ways to point a model at your problem" first. No maths beyond percentages and no code. Pocketwise, its eval sheet and every figure here are **fictional and illustrative**.

## Why this matters

"It is about 90 per cent accurate" is a sentence that ends conversations, and it should start one. A model is not wrong at random, sprinkled evenly over your users like rain. It is wrong in clumps, and the clumps are findable before launch, cheaply, by anyone who can read a table.

This is the best news in the course. If errors were random you could do nothing except improve the average. Because they cluster, you can look at where they cluster, decide which clusters you are willing to ship with, and put something in front of the rest. That is a product decision with evidence behind it, and it is available on day one.

## The idea

### The four places errors gather

**Rare answers.** A model gets good at what it saw often. Pocketwise's eval sheet is the demonstration: Food and dining is 81 right out of 96 and Transport 54 out of 63, while **Income is 0 right out of 20** and **Transfers to people is 15 out of 42**. Those are the current rules rather than a model, and a model trained on the same material inherits the same thin rows, because the corrections that would teach it come from the same place.

**Inputs unlike the training data.** A merchant that opened last month, a bank that changed its description format, a user writing in a different language. The model has no way to signal that it has never seen anything like this; it produces its best guess with the same machinery it uses for familiar input.

**Users who are unlike the average.** R2 in the module 1 research notes runs a business and a household through one card. A model learned mostly from salaried users will be worst exactly there, and that user pays for Plus. An overall score cannot show you this, because the people it is worst for are, by definition, a minority of the sample.

**Answers that look alike.** Groceries and Food and dining are genuinely hard to separate from a merchant string, and the eval sheet shows it: Groceries is wrong 9 times out of 74, the highest wrong count of any row. Confusions are not spread evenly across pairs of categories; a handful of pairs produce most of them.

### The shape, not the score

Read the same eval sheet two ways and you get two true sentences that lead to different decisions. **362 of 500 is 72.4 per cent** right overall. **362 of the 407 where a rule fired at all is 88.9 per cent** - never write it as 89.0 - and that gap is the 93 transactions where the rules said nothing.

Neither number tells you the thing that matters, which is that the product is nearly solved for Food, Transport and Bills and barely working for Income and Transfers. Module 8 turns this table into precision and recall properly. What belongs here is the habit that comes before any metric: **ask for the table, not the number**, and read down the rows for the ones that are thin.

### Why a confidence score is not a probability of being right

Most models can report how sure they are, and most product people read that number as "the chance this is correct". It is not. It is the model's internal score, and a model can be confidently wrong about input it has never seen - which is precisely the input you most want it to be unsure about.

The optional Deep Dive in this module makes this visible in about twenty lines: a transaction reading `APOLLO TYRES EMI` is matched to `APOLLO PHARMACY` and labelled Health, with every other category scoring zero, so the gap between first and second place is as wide as it ever gets. Maximum confidence, wrong answer. A confidence score is useful for ranking which answers to show and which to hold back, and it is not a statement about truth. Module 7 covers what to do with it on a screen.

### Explainability against accuracy, and who decides

Some model types let you see why. A decision tree or a handful of weighted rules can be printed and read; a deep network cannot. Usually the readable ones score a little lower, and you will be asked to choose.

The choice is not about taste, and it is not engineering's. It turns on one question: **does somebody have to justify this decision to the person it affects?**

- **Pocketwise categorisation: no.** The user sees the answer, disagrees in one tap, and the correction is the whole mechanism. Take the accuracy, and spend the effort on the correction path instead.
- **A declined or limited financial decision: yes.** If a product tells a person they cannot do something, somebody has to be able to say why, and in regulated territory that may be an obligation rather than a courtesy. Module 12 covers where the lines are and who answers them.
- **Anything a support analyst must explain daily: partly.** The analyst does not need the parameters. They need a true sentence they can say, and "we guessed from the merchant name and got it wrong; your correction teaches it" is one.

The trade is usually smaller than it is argued to be, because the question is rarely "explainable or accurate" and usually "explainable here, accurate there". Explainability is a requirement on specific decisions, not a property a whole product has.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| An eval result arrives | Read the headline number | Read down the rows and name the two worst, out loud |
| A category scores badly | Ask for more training on it | Ask whether the signal is in the input at all - some rows are not model problems |
| A confidence score is available | Show it to the user as a percentage | Use it to decide what to hold back, and decide the threshold yourself |
| Compliance asks for explainability | Promise an explainable model everywhere | Name the specific decisions that need a reason, and make those explainable |
| The model is better than the baseline overall | Ship it | Check no row got worse; a user whose category was right and is now wrong complains louder |
| A new bank feed is added | Treat it as an integration | Treat it as a new input distribution and re-measure before it reaches users |

The row people argue with is the fifth. Shipping something better overall is a defensible decision and often the right one. What it hides is that an improvement in the average can contain a regression for a group who were being served correctly - and those users generate the tickets, because losing something works on people differently from never having had it. Check the rows, then ship if you still want to.

## Example

This fictional exchange is the evaluation review, with Tara Mukhopadhyay and Arjun Velayudhan.

> **Tara Mukhopadhyay:** First model result. About 91 per cent on the 500-row sample, against 72.4 for the rules.
>
> **You:** Lovely. Can I see it by row before we tell anyone?
>
> **Tara:** Every row improved. The two that matter: Income goes from nothing at all to most of them, and Transfers is still the worst row in the table by some way.
>
> **You:** Then that is the story and the headline buries it. Two rows that were broken are now merely weak.
>
> **Arjun Velayudhan:** Weak is shippable. It also means we can stop talking about carving Transfers out.
>
> **Tara:** Careful. The sample is 500 rows of a month that looked like November, and the two weak rows are the ones a different month moves most. December has salary credits and festival gifts in it, and I have measured neither.
>
> **You:** So I will not quote 91 anywhere on its own. What I will say is: better on every row, two rows still weak, and we do not know how those two behave in a month that is not November.
>
> **Arjun:** What does that change?
>
> **You:** The launch shape. We ship to a slice, we watch Transfers and Income weekly rather than monthly, and the gate for widening is those two rows holding, not the average.

Tara's warning is the part to copy: she argued against her own result, because the sample is a statement about one month and the weak rows are the ones a different month would move. And the decision that came out of it was not about the model at all - it was which numbers open the next gate, which is yours.

## Common mistakes

- **Accepting an overall number.** Every average can be bought by abandoning a minority of cases. Ask for the breakdown before you repeat the headline anywhere.
- **Reading a confidence score as a probability of being right.** It is the model's internal score. It can be highest exactly where the input is most unfamiliar.
- **Treating a weak row as a training problem.** Sometimes the signal is not in the input: no model reads a person's intent from `UPI/9845xxxxxx/PAYMENT`. The fix may be more input, a rule, or showing nothing.
- **Shipping on an improved average without checking for regressions.** Users who lose a correct answer complain louder than users who never had one.
- **Promising explainability as a product property.** Name the decisions that need a reason. Making those explainable is achievable; making everything explainable costs accuracy you did not need to spend.
- **Measuring once.** A model is wrong in patterns, and the patterns move when the input moves. A single pre-launch breakdown is a photograph, not a monitor.

## Try it

Pocketwise's first model is live to 10 per cent of users. After three weeks, overall accuracy on the monthly re-measure is unchanged, Transfers has improved slightly, and wrong-category support tickets have risen from 1,180 a month to 1,430.

Decide what has most likely happened, and name the one breakdown you would ask for first.

**Expected result:** an unchanged overall score with rising complaints means the errors have **moved**, not increased - and moving is enough, because a user whose rent was correctly categorised for two years and is now wrong is a complaint, while a user whose Uncategorised transaction is still Uncategorised is not. The breakdown to ask for first is not by category: it is **the transactions the rules got right and the model now gets wrong**, counted, by category. That set is the complaint generator and it is invisible in any aggregate, because every row can be net better while that set is large. If you answered "re-run the evaluation on recent transactions to check for drift", that is a reasonable instinct and it is the wrong month for it - drift would usually show as a falling score, and the score has not fallen. Module 9 owns what you do about it; the point here is that the shape of the error, not its size, is what produced the tickets.

### The error map

Fill this in from the first evaluation, before anybody quotes a headline number, and update it at every re-measure.

```text
ERROR MAP                                   <feature>, <sample>, <date>
================================================================================
HEADLINE              <metric> <value> on <n> rows, measured <date>
                      <- this line is for the record, not for decisions
THE ROWS              worst:  <row> <right>/<total>   <row> <right>/<total>
                      best:   <row> <right>/<total>
                      thinnest: <row> has only <n> rows in the sample
THE CONFUSIONS        <answer A> mistaken for <answer B>: <n> times
                      is the signal even in the input for this pair? <y/n>
THE USERS             worst group: <who>, <value> vs <value> overall
                      how we know: <the slice, and how many rows in it>
NEW REGRESSIONS       right before, wrong now: <n> cases
                      <- the complaint generator; count it every time
CONFIDENCE            at <threshold>, we hold back <n>% of answers
                      of the held-back ones, <n>% would have been right
                      threshold decided by: <name>, because <the error cost>
WHAT WE SHIP WITH     rows we accept as weak: <list>, watched <weekly/monthly>
                      rows that do not go to the model at all: <list>
                      gate for widening: <which rows, at what value>
```

## Recap

- Errors cluster in four places: rare answers, unfamiliar inputs, users unlike the average, and pairs of answers that genuinely look alike. All four are findable before launch.
- Ask for the table, not the number. Pocketwise's baseline is 362 of 500 right overall and 362 of 407 - 88.9 per cent - when a rule fires, and neither figure shows that Income is 0 of 20 and Transfers 15 of 42.
- A confidence score is the model's internal score, not the chance the answer is right. A model can be most confident on input it has never seen before.
- Explainability is a requirement on particular decisions - the ones somebody must justify to the person affected - not a property a whole product has. Where a user can undo an answer in a tap, buy the accuracy and spend the effort on the correction path.
- Pocketwise figures are illustrative. An improved average can hide a regression for people who were being served correctly, so count what was right before and is wrong now, every time.
