> **Before you start:** read "When you cannot describe the output, show twenty of them" first - the thresholds here are measured on material that lesson specified. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

A spec crosses your desk with a line in bold: **ships at 85 per cent accuracy**. It has been through three reviews. Nobody has asked what happens at 84.

That is not a pedantic question. At 84 the feature either ships anyway, which means the number was decoration, or it does not ship, which means a quarter of work is now sitting behind a decision nobody has been briefed to make. And neither answer has been written down, so it will be made at speed by whoever is in the room on the day, under a date Rukmini Deshpande has already given the board.

A threshold with no stated behaviour underneath it is not a specification. It is a hope with a number on it.

## The idea

Every probabilistic feature needs more than one threshold, because it can fail in more than one way, and each threshold needs two things attached: **what it is measured on**, and **what the product does when it is not met**.

### Five thresholds, not one

| Threshold | The question it answers | What a miss looks like |
|---|---|---|
| **Quality bar** | Is it right often enough to be worth showing? | The feature is wrong more often than users will tolerate |
| **Error ceiling** | Is it wrong in the expensive way too often? | It is right on average and catastrophic on one category |
| **Coverage** | How much of the problem does it actually touch? | It is excellent on the 10 per cent of cases that were never the problem |
| **Cost** | What does a month of this cost at real volume? | The margin disappears at the volume you were hoping for |
| **Availability** | What does the user see during the hour it is down? | A spinner, and a support ticket for every user who saw it |

The second one is the one teams leave out, and it is the one that makes the first honest. Pocketwise's current rules are right on 362 of 500 hand-labelled November transactions, which is 72.4 per cent, and wrong on 45 of 500, which is 9 per cent, leaving 93 uncategorised. **Being wrong and saying nothing are different failures with different costs**, and a single accuracy number cannot tell them apart. R6 left the product over one wrong figure and still remembers it; nobody has ever left over a blank.

So the quality bar gets a companion: a ceiling on the error that costs the most. For smart categorisation the quality bar is a floor on right answers and the error ceiling is a cap on wrong ones, and the gap between them is filled by saying nothing.

### The bar for smart categorisation, written properly

The feature predicts a category only for transactions the pattern table leaves uncategorised. In the 500-row November sample that is 93 rows, so here is the clause and here is its honest wrinkle:

> On the rows of the November sample that the pattern table leaves uncategorised, the feature is right on at least 70 per cent and wrong on no more than 10 per cent; the remainder stay Uncategorised. Measured by Tara Mukhopadhyay on the held sample, before launch and after every model or prompt change.

Seventy per cent of 93 is 66 rows and ten per cent is nine, so the clause is really "at least 66 right and at most nine wrong out of 93". Ninety-three rows is a thin basis for telling 70 per cent from 76 per cent. That is a real limit and the spec says so rather than hiding it: the clause names the sample it will actually be judged on, and module 8 is where a sample large enough to separate those two numbers gets built. Writing the bar against a sample you know is small is honest; writing it against no sample at all is not.

### Under every threshold, a behaviour

Here is the part that makes the document a specification. For each of the five, write the line underneath.

| Threshold | The number | Behaviour when it is not met |
|---|---|---|
| Quality bar | right on 70 per cent of the uncategorised rows | Does not launch. The pattern table continues exactly as today |
| Error ceiling | wrong on no more than 10 per cent of them | Does not launch, even if the quality bar passed |
| Coverage | predicts on at least 85 per cent of the rows it is offered | Launches, and the uncovered rows stay Uncategorised rather than being guessed |
| Cost | no more than ₹20,000 of model spend a month | Stops calling the model within the same day; the pattern table carries everything; the PM is paged |
| Availability | the model answers for 99 per cent of calls in a month | New transactions stay Uncategorised and are retried later. No spinner, no error state, no gap in the list |

Check the coverage row against the two above it. Right on 70 and wrong on at most 10 already means the feature predicts on at least 80 per cent of the rows, so a floor of 60 could never fail: a threshold that cannot be missed reads like a control and is not one.

Two of those five behaviours are "do not launch" and three are "degrade to something that already works", and that distinction is the whole design. A threshold measured before launch gates the launch. A threshold measured in production has to have a live fallback, because nobody is going to be standing there at the moment it is crossed.

The cost row re-derives from the course cost sheet: ₹0.0030 a transaction, 4.5 million uncategorised a month, ₹13,500. A ceiling of ₹20,000 leaves room for about a 50 per cent rise in volume, and the behaviour above it makes the crossing a review rather than an incident. Those model prices change often and vary by provider; look up a current published price list before using any of this for a real decision.

<figure class="diagram">
<svg viewBox="0 0 760 248" role="img" aria-labelledby="fb-t fb-d">
<title id="fb-t">What happens to one transaction, and where each fallback sits</title><desc id="fb-d">A left to right flow in five stages with three exits downward. A new transaction enters at the left into a box labelled the pattern table, the existing rules. From there one path goes directly to the exit labelled shown with a category, for the transactions the rules already handle. The unhandled transactions pass to a box labelled guardrails in, which checks the amount against the no-guess ceiling and treats the description as data only. From there they reach a box labelled the model call. Below the model call sit two downward exits: model unavailable, which goes to the box shown as uncategorised and retried, and above cost ceiling, which goes to the box pattern table only and the product manager paged. Transactions that get an answer continue to a box labelled guardrails out, which checks the answer is one of the ten categories and that the user has not already set one. Answers above the confidence threshold leave as shown with a category. Answers below it leave downward as shown as uncategorised. A note at the foot reads: every downward arrow is a clause in the spec.</desc>
<rect class="d-box" x="16" y="18" width="132" height="44" rx="8"/>
<text class="d-txt" x="82" y="38">PATTERN TABLE</text>
<text class="d-sub" x="82" y="54">the rules today</text>
<rect class="d-box alt" x="172" y="18" width="132" height="44" rx="8"/>
<text class="d-txt" x="238" y="38">GUARDRAILS IN</text>
<text class="d-sub" x="238" y="54">amount cap, inert text</text>
<rect class="d-box warn" x="328" y="18" width="132" height="44" rx="8"/>
<text class="d-txt" x="394" y="38">THE MODEL CALL</text>
<text class="d-sub" x="394" y="54">the only guess here</text>
<rect class="d-box alt" x="484" y="18" width="132" height="44" rx="8"/>
<text class="d-txt" x="550" y="38">GUARDRAILS OUT</text>
<text class="d-sub" x="550" y="54">one of ten only</text>
<rect class="d-box good" x="640" y="18" width="104" height="44" rx="8"/>
<text class="d-txt" x="692" y="38">SHOWN</text>
<text class="d-sub" x="692" y="54">with a category</text>
<line class="d-line" x1="148" y1="40" x2="172" y2="40"/>
<line class="d-line" x1="304" y1="40" x2="328" y2="40"/>
<line class="d-line" x1="460" y1="40" x2="484" y2="40"/>
<line class="d-line" x1="616" y1="40" x2="640" y2="40"/>
<line class="d-line dash" x1="394" y1="62" x2="394" y2="108"/>
<line class="d-line dash" x1="550" y1="62" x2="550" y2="172"/>
<rect class="d-box" x="276" y="108" width="236" height="44" rx="8"/>
<text class="d-txt" x="394" y="128">MODEL UNAVAILABLE</text>
<text class="d-sub" x="394" y="144">uncategorised, retried later</text>
<line class="d-line dash" x1="328" y1="152" x2="328" y2="180"/>
<rect class="d-box" x="200" y="180" width="312" height="44" rx="8"/>
<text class="d-txt" x="356" y="200">ABOVE THE COST CEILING</text>
<text class="d-sub" x="356" y="216">pattern table only, and the PM is paged</text>
<rect class="d-box warn" x="540" y="172" width="204" height="44" rx="8"/>
<text class="d-txt" x="642" y="192">BELOW THE CONFIDENCE LINE</text>
<text class="d-sub" x="642" y="208">shown as Uncategorised</text>
</svg>
</figure>

### A confidence score is a number, not a probability

Three of those clauses lean on a confidence line, so be careful what you think it is. A model emits a score; that score is not a measured probability that the answer is right until somebody has measured it against labelled data and shown that it behaves like one. Writing "flag everything below 80 per cent confidence" into a spec as though 0.8 meant eight-in-ten is the quiet error that makes a whole review queue meaningless. What the spec can require is that the line exists, that its value is set from measurement rather than taste, and that the measurement is repeated when the model changes. Module 8 owns the measuring.

### Ask Pocketwise needs the same five and gets different numbers

Smart categorisation is high volume and a wrong answer costs a tap. Ask Pocketwise answers questions about money, and a confident wrong answer about somebody's rent is the failure R6 left over. The five thresholds survive; the behaviours underneath them change shape.

Its quality bar is not a floor on right answers alone, because an assistant can reach a high score by answering easy questions and inventing on hard ones. It needs a floor on correct answers, a hard ceiling on **confidently wrong** ones, and a **declared refusal rate** - a share of questions it is expected to decline, which is a target rather than a failure. A spec that gives an assistant no permission to refuse has specified a feature that must guess.

It also has two clauses the categoriser does not: it does not ship until module 4's consent conditions close, and module 5's matrix found no road for it at all. Writing its spec anyway is not wasted work. A spec is the thing that says precisely what would have to be true, and this one says it in five numbered rows.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks for the ship criterion | "85 per cent accuracy" | "Right on 70 per cent and wrong on under 10 per cent of the uncategorised rows, measured on the held sample" |
| The measured number comes in at 68 | Decide in the room on the day | Read the clause written three months ago, which says it does not launch and the rules continue |
| Writing the availability line | Leave it to engineering's error handling | Name the behaviour the user sees, which is the existing rules and no error state at all |
| Someone proposes a confidence threshold | Set it at 0.8 because it sounds high | Ask what was measured at 0.8, and set the value after that measurement rather than before |
| Costing the feature | Quote the per-request price | Quote the month at real volume, set a ceiling, and write what happens on the day it is crossed |
| The bar is missed by one point | Ship, because it is close | Ship only if the clause allowed a band, and if it did not, find out why nobody could live with the clause |

The last row looks like inflexibility and the sixth column is still the honest one, with a sting in it. If the team cannot bear to honour the bar they wrote, the bar was never the real bar, and the useful question is not whether to ship at 69 - it is why a number nobody believed got into the document in the first place.

## Example

This fictional exchange is the specification review, with Rukmini Deshpande, the chief executive.

> **Rukmini Deshpande:** Give me the date.
>
> **You:** The feature is built by mid-February. Whether it launches depends on a number we measure in the first week of February.
>
> **Rukmini:** So if it comes in at 69 instead of 70, we lose the quarter over one point.
>
> **You:** That is what the clause as written says, yes.
>
> **Rukmini:** Then the clause is wrong, because I do not believe you would hold it and I will not plan around something I think you will break.
>
> **You:** That is fair, and the fix is not to lower the number. What is actually true is that there are three outcomes, and I have written one.
>
> **Rukmini:** Give me the three.
>
> **You:** At 70 or above with errors under 10 per cent, it launches to everyone. Between 60 and 70, it launches showing a category only where the model is above the confidence line and leaving the rest Uncategorised, which is strictly better than today and costs nobody a wrong answer. Below 60, or errors over 10 per cent at any score, it does not launch and the rules continue.
>
> **Rukmini:** And at 69 I get a feature, not a slip.
>
> **You:** You get a smaller feature with a date I can hold. The one thing I will not move is the error ceiling, because a wrong category is the complaint we already get 1,180 times a month and I am not shipping more of them.
>
> **Rukmini:** Keep that one fixed, then. Put the three bands in the board pack rather than the single number.

What her pushback produced was not a softer bar but a more useful one. A single pass-or-fail number forced a choice between slipping a quarter and quietly ignoring the document, and naming the middle band removed that choice by describing a real, shippable, smaller product. Notice which number stayed rigid: the ceiling on wrong answers did not move, because the band underneath it was already written and already honest.

## Common mistakes

- **One number for the whole feature.** Right-often-enough and wrong-rarely-enough are separate questions with separate costs. A single accuracy figure hides the second one completely.
- **A threshold with no line underneath it.** If the document does not say what happens at one point below, the decision gets made under time pressure by whoever is available.
- **Setting a confidence threshold before anything has been measured.** The score is the model's number, not a probability. Require that the line be set from measurement, and do not pick its value in the spec review.
- **Forgetting the production thresholds need live fallbacks.** Pre-launch bars are gates somebody stands at. Cost and availability are crossed at 2 a.m. and need behaviour in code, not a person.
- **Writing availability as an error message.** The fallback for a model being unavailable is usually the thing that worked last year. Name it, and have engineering confirm it still runs.
- **Letting a missed bar be renegotiated downwards.** Moving the number after seeing the result makes every future threshold decorative. Move the scope instead, into a band you wrote beforehand.

## Try it

The February measurement comes back: on the held sample the model is right on 74 per cent of the rows the rules leave uncategorised and wrong on 12 per cent. Dhruv Bhatia points out that 74 is comfortably over the 70 in the spec and that activation is behind for the quarter.

Say what ships.

**Expected result:** nothing ships, and the reason is the second number. The quality bar passed and the error ceiling did not, and the clause was written so that failing the ceiling blocks the launch even when the bar is met - because a wrong category is the top support theme at 1,180 tickets in the November sample, and 12 per cent of 4.5 million transactions a month is a great many new ones. The next move is not a negotiation about 12 versus 10; it is to find out where the errors are concentrated, since an error rate driven by two confusable categories can be fixed by refusing to predict those two, which lowers coverage rather than lowering the bar. If you reached "ship it, 74 beats 70", you read the document the way it will be read under pressure, which is exactly why the ceiling was written as a separate clause with its own behaviour rather than as a note under the accuracy number.

### The threshold ladder

One of these per threshold, and a feature has five. A threshold without the bottom half filled in is not ready to be reviewed, let alone signed.

```text
THRESHOLD LADDER                        <feature>, <threshold name>, <date>
================================================================================
WHAT IT PROTECTS      "<the failure this exists to prevent, in one sentence>"
KIND                  quality / error ceiling / coverage / cost / availability
--------------------------------------------------------------------------------
THE NUMBER            <value> <unit>
    of what           <numerator> out of <denominator>  - never a bare percentage
    on which sample   <name, size, who labelled it, where it is stored>
    measured by       <name>        measured when   <before launch / live>
    re-measured on    any model change, any prompt change, any sample change
--------------------------------------------------------------------------------
ABOVE THE LINE        the product does: <...>
BELOW THE LINE        the product does: <...>          <- if blank, STOP HERE
    is that behaviour already built?   yes / no / it is the existing path
    who is told            <name / nobody, it is silent and logged>
    how long until a human looks   <n> hours      default if nobody does <...>
--------------------------------------------------------------------------------
WHO MAY MOVE THIS NUMBER   <name>, and only before a measurement, never after
WHAT WE DO INSTEAD OF MOVING IT   narrow the scope into a band written in advance
================================================================================
BANDS - write these BEFORE the measurement, not after
  <value> and above      -> <full behaviour>
  <value> to <value>     -> <the smaller, honest product>
  below <value>          -> <does not launch; what runs instead>
  AND, regardless of band: <the ceiling that never moves>  because <reason>
================================================================================
```

## Recap

- A feature that guesses needs five thresholds - quality, error ceiling, coverage, cost and availability - because it can fail in five unrelated ways.
- Every threshold carries a behaviour underneath it. Without that line it is a hope, and the decision is made under pressure by whoever is in the room.
- Pre-launch bars gate a launch; cost and availability are crossed in production and need a fallback that is built, not a person who is available.
- Write the bands before the measurement. A number moved after seeing the result makes every later threshold in the document decorative.
- The Pocketwise figures here come from the course eval sheet, ticket sample and cost sheet and are illustrative; published model prices change often, so look up a current one before deciding anything real.
