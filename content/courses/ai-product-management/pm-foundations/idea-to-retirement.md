> **Before you start:** read "What an AI product manager actually decides" first. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Most AI features that die do not die at the build. They die because a stage was skipped and nobody noticed until the next one made no sense. A team that never checked the data spends six weeks discovering the labels do not exist. A team that never wrote down the acceptance bar argues for three weeks about whether to ship. A team that never planned the retirement is still paying for an endpoint two hundred people use.

Eight stages, each ending in a decision. Knowing them is not process for its own sake: it lets you say in any meeting which stage you are in and what decision ends it, which is the fastest way to notice that you are being asked for stage five work with stage two information.

## The idea

### The eight stages, and the decision that ends each

<figure class="diagram">
<svg viewBox="0 0 760 228" role="img" aria-labelledby="lc-t lc-d">
<title id="lc-t">The eight stages of an AI feature</title><desc id="lc-d">Eight stages shown in two rows of four, connected left to right. Row one: opportunity, data check, build or buy, and specify. Row two: evaluate, launch, monitor, and retire. An arrow loops back from monitor to evaluate, showing that monitoring repeatedly sends the feature back for re-evaluation and retraining. Each stage ends in a decision rather than a deliverable.</desc>
<defs><marker id="ah-lc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">IDEA TO SWITCH-OFF</text>
<rect class="d-box" x="20" y="32" width="160" height="48" rx="8"/><text class="d-txt" x="100" y="52">1 opportunity</text><text class="d-sub" x="100" y="69">is it worth solving?</text>
<rect class="d-box" x="208" y="32" width="160" height="48" rx="8"/><text class="d-txt" x="288" y="52">2 data check</text><text class="d-sub" x="288" y="69">can we? go / fix / stop</text>
<rect class="d-box" x="396" y="32" width="160" height="48" rx="8"/><text class="d-txt" x="476" y="52">3 build or buy</text><text class="d-sub" x="476" y="69">which route, and exit</text>
<rect class="d-box alt" x="584" y="32" width="156" height="48" rx="8"/><text class="d-txt" x="662" y="52">4 specify</text><text class="d-sub" x="662" y="69">signed by four people</text>
<path class="d-line" d="M180 56H206" marker-end="url(#ah-lc)"/><path class="d-line" d="M368 56H394" marker-end="url(#ah-lc)"/><path class="d-line" d="M556 56H582" marker-end="url(#ah-lc)"/>
<rect class="d-box alt" x="20" y="124" width="160" height="48" rx="8"/><text class="d-txt" x="100" y="144">5 evaluate</text><text class="d-sub" x="100" y="161">good enough to ship?</text>
<rect class="d-box warn" x="208" y="124" width="160" height="48" rx="8"/><text class="d-txt" x="288" y="144">6 launch</text><text class="d-sub" x="288" y="161">open the next gate?</text>
<rect class="d-box warn" x="396" y="124" width="160" height="48" rx="8"/><text class="d-txt" x="476" y="144">7 monitor</text><text class="d-sub" x="476" y="161">leave, retrain or pull</text>
<rect class="d-box good" x="584" y="124" width="156" height="48" rx="8"/><text class="d-txt" x="662" y="144">8 retire</text><text class="d-sub" x="662" y="161">switch it off, and how</text>
<path class="d-line" d="M662 80V102H100V122" marker-end="url(#ah-lc)"/>
<path class="d-line" d="M180 148H206" marker-end="url(#ah-lc)"/><path class="d-line" d="M368 148H394" marker-end="url(#ah-lc)"/><path class="d-line" d="M556 148H582" marker-end="url(#ah-lc)"/>
<path class="d-line dash" d="M476 172V196H100V174" marker-end="url(#ah-lc)"/>
</svg>
</figure>

**1. Opportunity.** A real user problem, sized, with a reason to think AI is the right tool and a reason to think a rule is not. Ends with: **is this worth solving, and is it worth solving this way?** Pocketwise's version: 4.5 million transactions a month sit in Uncategorised and 74,000 users a month fix a category by hand, which is a sized problem; a pattern table has had six years to solve it and has not, which is the reason a rule is not enough. Module 3.

**2. Data check.** Do you have the examples, do they carry the signal, are they allowed to be used for this, and is there a stream of new ones. Ends with: **go, fix first, or stop.** This is the stage that most often returns "stop", and returning "stop" here is cheap. Returning it at stage five is not. Module 4.

**3. Build, buy or fine-tune.** Hosted model API, an open model you run, a fine-tune, or something bought whole. Ends with: **which route, at what three-year cost, and how we would leave.** The exit plan belongs in this decision, not in a later one. Module 5.

**4. Specify.** The product requirement for something whose output you cannot predict: behaviour by example, acceptance thresholds, failure modes, fallbacks, where humans review, what is out of scope. Ends with: **a document four people have signed** - engineering, design, compliance and you. Module 6, with the interface half in module 7.

**5. Evaluate.** Measure it against the sample and bar you set in stage four, before any user sees it. Ends with: **good enough to ship, to whom, or not yet.** The bar was set in stage four precisely so that this decision is not made by whoever is most tired. Module 8.

**6. Launch.** Shadow, then a small slice, then wider. Ends - repeatedly - with: **open the next gate, hold, or roll back.** This is the only stage whose decision is made several times. Module 9.

**7. Monitor.** Quality, cost, latency, fallback rate, complaint rate, and the slices. Ends with: **leave it, retrain it, or pull it.** This stage has no end date while the feature is live. Modules 9 and 10.

**8. Retire.** Features end. The model is superseded, the vendor deprecates it, the capability becomes a commodity, or nobody uses it. Ends with: **switch it off, and what the users who relied on it get instead.** The decision nobody plans for and everybody eventually faces.

### Three things about the stages that are not obvious

**Not a waterfall, but the order of the decisions is real.** You will loop: a stage five result sends you back to four to lower a threshold or carve out a category, and a stage seven signal sends you back to five. What you cannot do is make a later decision without the earlier one. Choosing a vendor before the data check is choosing a vendor for data you may not have.

**Most organisations skip two and five.** The data check goes because the data "obviously" exists; evaluation goes because by then there is a demo that looks fine and a date in a deck. These are the two stages that say no, which is exactly why they get skipped, and why modules 4 and 8 are the heaviest in this course.

**The stage sets what evidence is reasonable to ask for.** At stage one, an opinion plus a number from your analytics is enough. At stage five, an opinion is worth nothing and only the measurement counts. Half the friction between PMs and data scientists is one side demanding stage-five rigour about a stage-one question, or offering stage-one confidence about a stage-five one.

### How long each stage takes, illustratively

| Stage | Pocketwise categorisation, illustrative | The thing that makes it slip |
|---|---|---|
| 1 Opportunity | 1 week | Nobody has sized the problem, so it is argued rather than measured |
| 2 Data check | 2 weeks | Discovering consent does not cover this use |
| 3 Build or buy | 1 week | Procurement and security review of a vendor |
| 4 Specify | 2 weeks | Compliance sees the wording for the first time late |
| 5 Evaluate | 2 weeks | The labelled sample does not exist yet and has to be built |
| 6 Launch | 4 weeks of gates | A gate's exit criterion was never written down |
| 7 Monitor | forever | - |
| 8 Retire | 2 weeks when it comes | Nobody knows who still depends on it |

These are illustrative for a feature of this size at a company of this size. Your numbers will differ; what will not differ is that stages 2 and 5 are where the surprises live.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A new AI idea arrives | Ask engineering how hard it would be | Ask what stage it is at, and what decision the next two weeks would produce |
| The data check | "We have six years of transactions" | "We have 541,000 corrections a month, and here is what consent covers" |
| Choosing a vendor | Pick the best demo | Pick the route, and write how you would leave it, before signing |
| The spec review | Circulate for comment | Get four named signatures, compliance among them |
| The eval result is 88 against a bar of 90 | Debate whether 88 is fine | Apply the rule you wrote in stage four, then decide deliberately to change it or not |
| Six months after launch | The team has moved on | The monitor owner reports weekly and has a retrain trigger written down |

The uncomfortable row is the fifth. Debating whether 88 is fine feels like judgement and is usually rationalisation, because the room is tired and the date has been promised. The disciplined move is not "88 fails, stop" - it is to notice you are changing the bar, say so out loud, and record who changed it and why. Bars changed without anyone noticing are how a product ends up with no bar at all.

## Example

This fictional exchange is January at Pocketwise. Dhruv Bhatia has found a vendor.

> **Dhruv Bhatia:** I had a demo this morning. They do transaction categorisation, Indian merchants, 94 per cent accuracy. We could have this live in three weeks.
>
> **You:** That is a stage three answer and we have not done stage two. Did they say 94 per cent on whose transactions?
>
> **Dhruv:** On their benchmark.
>
> **You:** Then it is 94 per cent on a sample we have not seen, with categories that may not be our ten, judged by someone whose definition of Groceries may not be ours. I am not saying they are wrong. I am saying the number is not comparable to our 72.4.
>
> **Dhruv:** So let us run their thing on our data and see.
>
> **You:** Yes - and that is the right move. Let us be precise about what it is: it is a stage two and stage five test at the same time, and it costs us one week. Send them 500 transactions under an agreement Shalini approves, with our category definitions attached, and ask for their output on our labels. If they come back above 85 with Transfers excluded, we have skipped straight to a shortlist of one. If they come back at 70, we have learned that this is harder than their benchmark suggests, which is worth knowing before Tara spends a month.
>
> **Dhruv:** And if they will not do it?
>
> **You:** Then that is also an answer, and it goes in the vendor notes.

Three things to notice. Naming the stage ended an argument that would otherwise have been about the vendor's credibility. Dhruv's instinct - run it on our data - was correct and you did not need to disagree with it, only to say what it would and would not prove. And the refusal was turned into a piece of evidence rather than a dead end, which is the cheapest way to make a vendor conversation informative.

## Common mistakes

- **Treating the stages as a document checklist.** Each stage ends in a decision, not a deliverable. A spec with four signatures where nobody actually agreed is not stage four complete.
- **Skipping the data check because the data obviously exists.** "We have the transactions" is not the same as "we have the labels, they are consistent, and consent covers this use". Those are four claims and most teams have checked one.
- **Letting a vendor's benchmark set your expectation.** Someone else's 94 per cent and your 72.4 per cent are not on the same scale and cannot be subtracted.
- **Setting the bar after seeing the result.** The bar exists so that the stage five decision is not made by whoever has the most to lose from a delay. If you change it, change it visibly.
- **Treating launch as one decision.** It is several, one per gate, each with an entry and exit criterion written before the gate opens.
- **Having no retirement plan.** Every feature is eventually superseded or abandoned. Knowing who depends on it and what they get instead turns a mess into a two-week piece of work.

## Try it

Rukmini Deshpande asks you, in late January: "We are six weeks from launching smart categorisation. What could still stop it?"

Name the stage each remaining risk belongs to, and say which single piece of evidence you would go and get this week.

**Expected result:** the honest list has at least three. Stage two: whether Pocketwise's user consent actually covers using transaction data to train a model, as opposed to displaying it - a legal question with a yes-or-no answer that Shalini can get. Stage five: whether the hand-labelled 500-row sample is consistent enough to measure against, because two analysts who disagree about Groceries versus Food and dining will produce a score that is partly noise. Stage six: whether anyone has written the exit criterion for the first rollout gate. The one to get this week is the **consent** answer, because it is the only one that can stop the feature entirely rather than delay it, it costs an afternoon of Shalini's time, and every other piece of work is wasted if the answer is no. If you chose the evaluation sample first, that is a reasonable second - but notice that you would be improving the measurement of a feature that might not be permitted to exist.

### The stage card

Pin this above the feature. One line per stage; a stage is not complete until its decision has a date and a name against it.

```text
STAGE CARD                                       <feature>, <date>
================================================================================
  STAGE          DECISION THAT ENDS IT             DECIDED  BY WHOM   DATE
1 opportunity    worth solving, this way?          [ ]
2 data check     go / fix first / stop             [ ]
3 build or buy   which route + how we leave it     [ ]
4 specify        signed by eng, design, legal, me  [ ]
5 evaluate       good enough, for whom             [ ]
6 launch         gate 1 / 2 / 3 / 4 opened         [ ][ ][ ][ ]
7 monitor        leave / retrain / pull            owner: ______ weekly
8 retire         switch off + what users get       [ ]
================================================================================
CURRENT STAGE: <n>.  The next decision is <what>, due <date>, made by <name>.
EVIDENCE I STILL OWE IT: <the one thing>
```

## Recap

- Eight stages, each ending in a decision rather than a document: opportunity, data check, build or buy, specify, evaluate, launch, monitor, retire.
- The stages loop, but the order of the decisions is real: you cannot pick a vendor before you know what data you have, or ship before you know what "good enough" means.
- Stages 2 and 5 - the data check and the evaluation - are the two that can say no, which is why they are the two most often skipped and the two with the heaviest modules in this course.
- The stage you are in sets what evidence is reasonable to ask for. Most PM and data-science friction is a mismatch between the two.
- Know which stage you are in and what decision ends it, and say it out loud in meetings. It is the fastest way to catch a stage-five question being answered with stage-one information.
