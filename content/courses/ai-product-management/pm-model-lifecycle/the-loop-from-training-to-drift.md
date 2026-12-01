> **Before you start:** read "Models are wrong in patterns, not at random" first. No maths and no code. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Module 1 said an AI feature is never done and ships with a named owner and a weekly number. This lesson is the machinery behind that sentence: what the loop actually is, which parts of it you own, and the three events that should make somebody retrain rather than wait.

The reason to learn it as a loop rather than a list is budgeting. Teams plan the build and forget that the model has a running cost in people, not only in rupees per request - somebody re-measures, somebody keeps the labels coming, somebody decides whether a drop is noise. If that work is nobody's, the first time anyone looks is when support volume says so, two months late. Module 9 teaches running this loop in production; what you need before then is to know what you are signing up to.

## The idea

### Five stages, and who holds each

<figure class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-labelledby="lp-t lp-d">
<title id="lp-t">The model loop and where it returns</title><desc id="lp-d">A cycle of five stages shown left to right. Training produces a model from examples. Evaluation measures it against a named sample and a bar set in advance. Deployment puts it behind a gate so it serves real requests, which is inference. Monitoring watches quality, cost and the weak rows while it is live. Retraining produces a new model from newer examples and returns to the start, and the new model must pass evaluation again before it is deployed. A dashed line runs back from monitoring to training. Below, a note records that evaluation is the only stage that can say no, and that it must be passed again after every retrain.</desc>
<defs><marker id="ah-lp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">THE LOOP</text>
<rect class="d-box" x="20" y="32" width="132" height="50" rx="8"/><text class="d-txt" x="86" y="53">1 train</text><text class="d-sub" x="86" y="70">from examples</text>
<rect class="d-box alt" x="170" y="32" width="132" height="50" rx="8"/><text class="d-txt" x="236" y="53">2 evaluate</text><text class="d-sub" x="236" y="70">sample + bar</text>
<rect class="d-box warn" x="320" y="32" width="132" height="50" rx="8"/><text class="d-txt" x="386" y="53">3 deploy</text><text class="d-sub" x="386" y="70">behind the gate</text>
<rect class="d-box warn" x="470" y="32" width="132" height="50" rx="8"/><text class="d-txt" x="536" y="53">4 monitor</text><text class="d-sub" x="536" y="70">quality, cost, rows</text>
<rect class="d-box good" x="620" y="32" width="120" height="50" rx="8"/><text class="d-txt" x="680" y="53">5 retrain</text><text class="d-sub" x="680" y="70">newer examples</text>
<path class="d-line" d="M152 57H168" marker-end="url(#ah-lp)"/><path class="d-line" d="M302 57H318" marker-end="url(#ah-lp)"/><path class="d-line" d="M452 57H468" marker-end="url(#ah-lp)"/><path class="d-line" d="M602 57H618" marker-end="url(#ah-lp)"/>
<path class="d-line dash" d="M680 82V110H86V84" marker-end="url(#ah-lp)"/>
<rect class="d-box alt" x="20" y="150" width="720" height="56" rx="10"/>
<text class="d-txt" x="380" y="174">stage 2 is the only one that can say no</text>
<text class="d-sub" x="380" y="194">and every retrained model must pass it again, against the same sample and the same bar, before it reaches a user</text>
</svg>
</figure>

**1. Train.** **Training** is the process that turns examples into a model, by adjusting its parameters until the output is more often right. It takes hours or weeks, costs money once per run, and is entirely Tara's. The product decision that reaches into it is which examples, which is the data question module 4 owns.

**2. Evaluate.** Measure the trained model against the sample and the bar agreed beforehand. This is the stage that can say no, which is why module 1 called it one of the two most commonly skipped. The method is Tara's; the sample and the bar are yours.

**3. Deploy.** The model starts answering real requests, which is called **inference** - one request, one answer, paid for every time, unlike training which is paid for once. Deployment at Pocketwise means the model sits inside the three-layer sandwich from module 1: rules in front of it, a gate behind it.

**4. Monitor.** Quality, cost, latency, how often the fallback fires, complaint volume, and the weak rows specifically. Monitoring is the stage with no end date, and the one that needs a name against it.

**5. Retrain.** A new model from newer examples, which then goes back to stage 2 - a retrain is a release, not a tweak, and it is evaluated against the same sample and the same bar as the model it replaces. A retrained model that scores better overall and worse on Transfers is a decision, not an upgrade.

### Drift, in a spending tracker

Module 1 named drift: quality decays by itself because the world the model learned from moves. In a product that reads transaction feeds it arrives in two different shapes, and they need different responses.

**The input changes.** A bank rewrites its transaction descriptions; a payment network changes a reference format; a new merchant category appears and is suddenly everywhere. The model is unchanged, the world it sees is not, and accuracy falls on the rows that changed. This is the common one, it can arrive overnight, and the giveaway is that the drop is concentrated rather than spread.

**What counts as the right answer changes.** Quiet food-delivery apps start selling groceries, and the honest category for the same merchant string moves from Food and dining to something arguable. Nobody changed the model and nobody changed the data format; the truth moved. These drops are slow, they look like gradual decay, and the fix is usually a labelling decision rather than a retrain.

Both are invisible from inside the product. The feature does not error, nothing goes red, and the first external signal is the support queue - which is why module 1's rule is a named owner and a weekly number rather than an alert.

### The three triggers that should start a retrain

A retrain on a calendar alone is wasteful and slow, and a retrain only when someone complains is too late. Three events are worth writing down in advance.

**1. A measured drop.** The monthly re-measure falls past a number you set beforehand - on the overall score, or on any weak row's floor. The value is in having written it down: a drop that crosses an agreed line starts work, and one that does not is noise you have already agreed to ignore.

**2. The input changed.** A new bank feed, a new description format, a new product category, a new market. This trigger fires before any quality number moves, which is the point - you do not wait for the damage to be measurable when you already know the cause arrived.

**3. Enough new examples.** Pocketwise collects about 541,000 corrections a month. At some volume of new, different examples, a retrain is worth its cost even with nothing wrong, because the model is out of date relative to what you now know. Name the volume.

A fourth is worth naming to refuse it: **"the vendor released a new version"** is not a retrain trigger. Newer is a claim; module 1 already ruled that it goes through the evaluation like anything else.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The feature ships | The ticket closes | A named person has a weekly number and a dated first re-measure |
| A new bank feed goes live | Treat it as an integration task | Fire the input trigger and re-measure before the feed reaches users |
| The monthly score drops two points | Debate whether it matters | Compare with the drop you agreed in advance would start work |
| A retrain is finished | Ship it, it is newer data | Evaluate it on the same sample and bar; check no row regressed |
| Asked what retraining costs | Quote the compute | Quote the compute, the labelling, the re-evaluation and whose week it is |
| A quality drop appears | Ask engineering what broke | Ask whether the input changed or the right answer changed; they have different fixes |

The honest row is the third. Debating whether two points matter is what a thoughtful team does and it is a debate that cannot be won in the room, because by then somebody has a reason to want each answer. The line written in advance is not more correct; it is agreed by people who did not yet know which way it would go, which is the only property that makes it useful.

## Example

This fictional exchange is six weeks after launch, with Arjun Velayudhan and Tara Mukhopadhyay.

> **Arjun Velayudhan:** The new bank partner goes live on the 14th. About 40,000 users will switch feeds.
>
> **You:** Then the 14th is a retrain trigger, or at least a re-measure trigger. Different descriptions, same model.
>
> **Tara Mukhopadhyay:** I cannot retrain on data I have not got. There are no corrections from a feed nobody is using yet.
>
> **You:** Agreed, so not a retrain. What I want is to know how bad it is before 40,000 people find out.
>
> **Arjun:** The partner gave us a sample file. Two thousand rows.
>
> **Tara:** Then I can run the model over those and show you the category distribution against our usual one. I cannot tell you accuracy, because nothing in that file is labelled.
>
> **You:** That is enough to decide with. If the distribution is wildly different - Uncategorised at 40 per cent instead of 18.5 - we hold the feed behind a flag and label a few hundred rows first.
>
> **Arjun:** And if it looks normal?
>
> **You:** We let it through, and the 14th goes in the monitoring calendar as a date to watch, with Transfers and Income checked weekly for a month. Normal-looking is not the same as measured.
>
> **Tara:** I will send you the distribution on the 9th.

The move worth stealing is Tara's refusal. She would not give an accuracy figure because nothing was labelled, and offering the distribution instead gave a decision-grade signal from unlabelled data in an afternoon. The second one is smaller and matters as much: a known-risky date went into a calendar rather than into somebody's memory.

## Common mistakes

- **Treating a retrain as a tweak.** It is a release. Same sample, same bar, same check for rows that went backwards, and the same decision about who it ships to first.
- **Retraining on a calendar only.** Monthly retrains with nothing to learn from cost money and reviewer time; a quarterly cadence misses the week a bank changed its format. Use triggers, with a calendar as the floor.
- **Confusing the two drifts.** An input change is sudden and concentrated and needs new examples. A change in what counts as right is slow and needs a labelling decision. The same falling line on a chart has both causes.
- **Letting "the vendor released a new model" start a deploy.** Newer is a claim. It goes through evaluation like any other change, and sometimes it is worse on the rows you care about.
- **Budgeting the compute and not the people.** The expensive part of a retrain is usually the labelling and the re-evaluation, and both are somebody's week.
- **Having no agreed drop.** Without a number written in advance, every fall becomes a negotiation held by people who now have reasons to prefer an answer.

## Try it

It is August. Pocketwise categorisation has been live for five months. The monthly re-measure has fallen from 91 to 88 per cent over three months, in small steps, with no single sharp drop. The input formats have not changed, no new feed has been added, and corrections per user are falling.

Decide which of the three triggers has fired, and say what you would ask for before approving a retrain.

**Expected result:** the **measured drop** trigger has fired, and the shape of the fall says which drift it is: slow and even, with no input change, points at the right answer moving rather than the input moving - merchants whose honest category has shifted over five months. What to ask for before approving a retrain is a **sample of the new errors, read by a person**, forty or fifty of them. If most are merchants that genuinely sit between two categories now, a retrain on current corrections will not fix it, because the corrections themselves disagree, and the real work is a labelling decision about where the line sits. If your answer was to approve the retrain because three points is a lot, notice the second fact in the question: corrections per user are falling, which is R1's correction fatigue in the module 1 research notes, and a retrain fed by a thinning, more self-selected stream of labels can make the next measurement worse. Module 9 owns what you then do in production; the decision here is to read the errors before spending the week.

### The retrain trigger sheet

Agreed once, before launch, by the people who do not yet know which way the numbers will go. Reviewed at every re-measure.

```text
RETRAIN TRIGGERS                                 <feature>, <date>
================================================================================
THE NUMBERS WE WATCH   overall <metric> on <named sample>, re-measured <cadence>
                       floors:  <row> >= <value>   <row> >= <value>
                       owner: <name>   reports to: <where>   first date: <date>
TRIGGER 1  A DROP      overall falls below <value>, or any floor is breached
                       agreed on <date> by <names>, before any result was seen
TRIGGER 2  THE INPUT   <list the events: new feed, new format, new market,
                       new partner, new product category>
                       each one: re-measure within <n days> of go-live
TRIGGER 3  NEW DATA    <n> new examples since the last train, of which at least
                       <n> are in rows we are weak on
NOT A TRIGGER          a newer model from a vendor; a senior person's hunch;
                       a single loud complaint   <- each goes to evaluation first
BEFORE ANY RETRAIN     read <n> of the new errors by hand
                       is this the input changing or the right answer changing?
AFTER ANY RETRAIN      same sample, same bar, and the count of cases that were
                       right before and are wrong now:  must be under <n>
WHAT IT COSTS          compute ₹<x>  |  labelling <n> items at ₹<y>
                       re-evaluation <n> days of <name>'s week
```

## Recap

- The loop is train, evaluate, deploy, monitor, retrain, and back to evaluate. Evaluation is the only stage that can say no, and a retrained model goes through it again against the same sample and the same bar.
- Training is paid for once; inference is paid for every request. That difference is why a design decision about answer length is also a cost decision.
- Drift arrives in two shapes: the input changes, which is sudden and concentrated, or what counts as a right answer changes, which is slow and is a labelling decision rather than a retrain.
- Write three retrain triggers down before launch - a measured drop past an agreed line, a named input change, and a volume of new examples - and record that a vendor's newer model is not one of them.
- Pocketwise figures are illustrative. Budget a retrain as compute plus labelling plus re-evaluation plus somebody's week, and always count what was right before and is wrong now.
