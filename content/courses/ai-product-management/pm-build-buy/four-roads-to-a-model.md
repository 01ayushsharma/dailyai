> **Before you start:** read "Everything between your user and the model, in one page" first. Module 2 already explained what fine-tuning and retrieval are; this lesson decides between them and does not re-teach them. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Arjun Velayudhan sends one line at 11 p.m.: "We should run an open model ourselves. The API is a tax and our users' transactions should not leave our account."

Both halves of that sentence are serious and one of them is a compliance position, not an engineering preference. But it is also a decision that takes a four-week feature to twelve weeks, hires nobody to run it, and is extremely hard to undo once the categoriser has been tuned around it. The wrong move is to agree because he is the engineering lead, and the equally wrong move is to refuse because it sounds expensive.

What you need is a way to compare four genuinely different purchases on the same page, and a rule for which one a first feature gets.

## The idea

Module 2 asked what you do to a model - prompt it, give it retrieval, fine-tune it, let it act. This lesson asks a different question with the same cast of words: **where does the model come from, and who runs it.** You can prompt a hosted model or a self-hosted one; you can fine-tune either. The two decisions are independent, and people lose whole quarters by treating them as one.

### The four roads

**Road one: a hosted model API.** You send text over the network to somebody else's model and pay per request. You get a working answer the same afternoon, no machines, no capacity planning, and whatever the provider improves next quarter. You give up control of versions, of price changes, and of where your data is processed. What it forecloses: nothing much, which is the point.

**Road two: an open-weights model you run yourself.** You download published weights and serve them on your own rented machines. You get a fixed bill rather than a per-request one, data that never leaves your account, and a version that nobody deprecates on you. You take on serving, capacity, upgrades and an on-call rota for a thing your team has never operated. What it forecloses: the hours of the engineer who now owns it.

**Road three: a fine-tune, of a hosted model or of open weights.** You take an existing model and continue training it on examples of your own, so it behaves more like your data without being taught new facts. You get better behaviour on your specific task from a smaller, cheaper model. You take on producing the examples, measuring that it actually improved, and redoing the whole thing when the base model underneath changes. What it forecloses: the ability to change base models casually, because your examples are tied to the one you chose.

**Road four: training your own model.** You build a model from scratch on your own data. For a ten-category text classifier this is less exotic than it sounds and genuinely sometimes right; for anything resembling Ask Pocketwise it is a research programme, not a feature. You get complete control and a model that owes nothing to anyone. You take on data, training, evaluation and everything in road two as well. What it forecloses: the quarter.

> **For technical readers.** A fine-tune is bound to the specific base model version it was trained from. When a provider deprecates that version - and they do, on their own schedule, with a notice period written in their terms rather than yours - your fine-tune does not move across with it. You retrain from your stored examples against the new base and you re-measure, because the behaviour will not be identical. This matters to a product manager rather than an engineer because it converts a one-off build cost into a recurring one on somebody else's calendar, and because the thing you must keep is not the fine-tuned model, it is **the examples it was trained on** and the eval that proved it was better. Store those the way you store source code.

### The four roads on the lines that decide it

| | Hosted API | Open weights, self-run | Fine-tune | Train your own |
|---|---|---|---|---|
| Working demo in | an afternoon | a week or two | after the examples exist | a quarter, optimistically |
| Shape of the bill | per request, grows with use | fixed per month, flat with use | build cost, then per request | large, then fixed |
| Your data goes | to the provider, per their terms | nowhere | to the provider, during training | nowhere |
| Version changes | theirs, on their notice | yours, when you choose | yours, until the base moves | yours |
| Cost of changing your mind | low | an engineer and a month | the examples survive, the model does not | the quarter is gone |
| Needs a person who | reads a price list | operates a service | produces and keeps examples | does research |

The last row is the one to read first. Each road has a standing human requirement, and only the first one is satisfied by somebody you already have.

### Choose the cheapest road you can afford to be wrong on

The rule that settles most of these arguments is not about cost or control. It is about reversibility. **Pick the road whose mistakes are cheapest to undo, until you have a measured reason to move.** A hosted API that turns out to be too expensive costs you a migration. A self-hosted service that turns out to be unnecessary costs you an engineer you have already hired and a year of their attention.

That rule has a second half, which is the half people skip: **write down what would move you.** Not "if it gets expensive" but "if the monthly model bill passes the cost of running it ourselves" - a crossover you will work out for yourself later in this module - or "if the latency at the ninety-fifth percentile goes above two seconds", or "if compliance refuses the processing terms". A trigger with a number in it turns a belief into a review date. Without one, the self-hosting argument comes back every quarter with the same force and no new evidence.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Arjun proposes self-hosting | Decide on the merits of the argument in the room | Ask what number would make it plainly right, then go and find out whether we are near it |
| Someone says "we should fine-tune" | Ask what we would fine-tune | Ask what the prompt-and-retrieval version scores first, since that is the baseline a fine-tune has to beat |
| A provider announces a deprecation | Schedule the upgrade | Check whether anything we run is a fine-tune of the version being retired, and what re-measuring costs |
| Shalini objects to data leaving our account | Treat it as a blocker on the whole plan | Ask which fields actually have to be in the request, because most of the objection is about the ones that do not |
| Picking the road for the first feature | Pick the one that is cheapest at scale | Pick the one that is cheapest to abandon, with the trigger for moving written down |
| Training your own classifier is proposed | Dismiss it as over-engineering | Ask for the three-week version against the eval sheet, because for ten categories it is a real option |

The uncomfortable row is the last one. Dismissing "let us train our own" is right nine times in ten and the tenth is this one: categorising short merchant strings into ten fixed classes is the kind of narrow, well-labelled problem a small purpose-built model has always been good at, and Pocketwise has 541,000 corrections a month. Saying no without asking for the measured version is how a team pays a language model's prices forever for a job a classifier does. Ask for the number; then say no, if the number says no.

## Example

This fictional exchange is the morning after Arjun's email, with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Per request, we pay forever. A machine is ₹110 an hour whether we send it one transaction or ten million.
>
> **You:** At our volume, how many transactions a month does it take before the fixed machine is cheaper?
>
> **Arjun:** I have not done it to the rupee. More than we send today.
>
> **You:** Then that is the first thing I want, because it decides this and nothing else does. What is the half of the argument that is not about money?
>
> **Arjun:** Transaction descriptions leave our account. I do not like it and I do not think Shalini will either.
>
> **You:** That one I will not argue with, and it is not an engineering question - it is hers. But notice it is about the fields, not the road. What do we actually have to send to categorise a transaction?
>
> **Arjun:** Merchant string and amount.
>
> **You:** No user id, no account number, no balance?
>
> **Arjun:** No. None of that helps the answer.
>
> **You:** Then the version Shalini reads is "merchant text and an amount, with no identifier attached", which is a different conversation from "our users' transactions". Run the crossover number, I will take the fields question to her this week, and if either comes back against us we self-host and I will say so in the review.
>
> **Arjun:** And if both come back fine, I drop it for six months.
>
> **You:** For six months or until the volume doubles, whichever is first. Put the number in the ticket.

Two things changed here. The privacy objection survived and got sharper, because separating the road from the fields turned an unanswerable worry into one question for one person. And the cost objection got a deadline and a threshold instead of a verdict, which is what lets Arjun raise it again without either of us re-arguing it from the beginning. Notice who conceded what: he dropped nothing, and neither did you.

## Common mistakes

- **Treating the road as a company-wide decision.** Pocketwise can call a hosted API for Ask Pocketwise and run a small model of its own for categorisation. The unit of this decision is a feature, and it is re-made per feature.
- **Fine-tuning before there is a baseline.** A fine-tune has to beat prompting with retrieval, measured on the same sample. Without that number you cannot tell an improvement from an expensive way to stand still.
- **Costing self-hosting as the machine.** The machine is the small half. The person who operates it, upgrades it and is paged by it is the bill, and they are usually the engineer you most wanted on the feature.
- **Keeping the fine-tuned model and not the examples.** When the base model is retired, the model is worthless and the examples are everything. Store and version the examples and the eval, not the artefact.
- **Letting "we should own our stack" stand as a reason.** It is a preference until it has a number attached. Ask what would have to be true, then go and measure whether it is.
- **Refusing to price road four for a narrow problem.** Ten fixed categories, short text and hundreds of thousands of labelled corrections is the classic case for a small model you train. Ask for the measured version before you rule it out.

## Try it

Ask Pocketwise is being scoped. Rukmini Deshpande wants it this quarter. Tara Mukhopadhyay points out that the assistant has to answer questions about a specific user's own transactions, which no model has ever seen, and that she could fine-tune a model on Pocketwise language to make the answers sound right.

Pick the road, and say what the fine-tune proposal is actually solving.

**Expected result:** the road is a hosted API, and the fine-tune proposal is solving a problem the assistant does not have yet. The questions are about one user's private transactions, which cannot be trained into a model that serves everyone, so the facts have to be put in front of the model at the moment it answers - the retrieval route module 2 taught. Fine-tuning changes how a model behaves, not what it knows about a particular user, so tuning on Pocketwise language would buy tone and format and leave the hard part untouched. Hosted API, because the feature is unproven, nothing about it is yet measured, and if it is wrong you want the mistake to cost a migration rather than a year of an engineer's life. If you reached "fine-tune, because our language is specific", you have chosen a real benefit - the answers would read more like Pocketwise - and paid for it before establishing that the answers are correct, which is the only thing that decides whether this feature ships at all.

### The reversibility test

Four questions, asked before the road is chosen, not after. Any road can be right; this tells you what it costs to be wrong about it. Answer in writing, in one sitting, with the engineering lead in the room.

```text
REVERSIBILITY TEST                               <feature>, <date>
================================================================================
ROAD PROPOSED   hosted API / open weights, self-run / fine-tune / train our own
PROPOSED BY     <name>           SIGNED JOINTLY BY   <PM> + <eng lead>
================================================================================
1 WHAT DOES IT BUY US THAT THE CHEAPER ROAD DOES NOT
    "<one sentence, with a number in it if there is one>"
    measured? yes / no / not yet     if not yet: by <date>, by <name>
2 WHAT DOES IT COST EVERY MONTH, INCLUDING THE PERSON
    machines <amount>   licences <amount>   people <n> hours x <rate>
    the person who is paged for this: <name>   hours/month <n>
3 WHAT IS FORECLOSED - what gets harder the day after we commit
    <e.g. "changing base model", "an engineer's year", "the quarter">
    undoing it takes <n> engineer-weeks and <n> calendar weeks
4 WHAT WOULD MOVE US - the trigger, with a number
    we move to <other road> when <metric> passes <value>
    who watches that metric <name>      next review <date>
================================================================================
WHAT WE KEEP, WHATEVER HAPPENS TO THE MODEL
  the examples        stored at <where>     versioned: yes / no
  the eval sample     stored at <where>     versioned: yes / no
  the prompts/config  stored at <where>     versioned: yes / no
================================================================================
DECISION   road <...>   because the cost of being wrong is <n> weeks
           and the trigger that would change it is <metric> past <value>
```

## Recap

- Four roads lead to a model - a hosted API, open weights you run, a fine-tune of either, and training your own - and they differ most in who has to operate them, not in what they cost per request.
- Where the model comes from and what you do to it are separate decisions. You can prompt or fine-tune on any road, and conflating the two is how teams argue past each other.
- Choose the road whose mistakes are cheapest to undo, and write down the trigger - with a number - that would move you to another one.
- A fine-tune is tied to its base model version, so what you keep is the examples and the eval. When the base is retired you retrain from them and re-measure.
- The figures here are illustrative, and the ₹110 an hour for a machine comes from the course cost sheet; look up a provider's current published prices before deciding anything real.
