> **Before you start:** read module 1 first, especially the Pocketwise data tables. No maths and no code here. Pocketwise and every figure about it are **fictional and illustrative**.

## Why this matters

The first question a data scientist asks about any idea is some version of "what does a right answer look like, and do we already have a few thousand of them?" Tara Mukhopadhyay will ask it within a minute of you describing a feature, and the answer decides whether the work is six weeks or six months.

That question is really asking which of four ways of learning your idea needs. Each one sends you a different bill, payable in data, in time, or in somebody's attention. You do not need to know how any of them work internally. You do need to recognise which one you have just ordered, because the person who finds out late is the person who spends a month collecting the wrong thing.

## The idea

### A learning type is a statement about what you must supply

Everything a model knows, it got from examples. The four learning types differ in **what the examples look like** and therefore in **who has to produce them**. That is the whole reason a product manager cares. Pick the wrong one and you have not chosen a worse algorithm; you have committed your company to acquiring data it does not have.

### 1. Supervised learning: you supply the answers

**Supervised learning** means every training example comes with the right answer attached. Show the system a transaction and the category a person chose for it, a few hundred thousand times, and it learns the association. The everyday version is the spam filter from module 1: the examples are messages, the answers are the marks people made.

At Pocketwise this is smart categorisation, and the reason it is the first feature is sitting in the analytics table. **541,000 manual recategorisations in November 2026** are 541,000 examples where a human supplied the right answer, free, as a side effect of using the product. Nobody has to be paid to produce them.

**The bill:** labels. Either they already arrive from use, or somebody sits down and makes them. Two support analysts hand-labelling the 500-row eval sheet is what the paid version looks like, and 500 rows is a measuring instrument, not a training set.

### 2. Unsupervised learning: you supply the data and it supplies the groups

**Unsupervised learning** has no right answers in the examples. You hand over the raw data and the system reports structure it found: these transactions resemble each other, this one resembles nothing.

At Pocketwise it would find that a group of users has a spending shape nobody had named - heavy weekday fuel, no weekend food, monthly spikes - and group them without being told the group exists. Useful for discovery. The catch is that **nothing tells you the groups mean anything.** The system will return clusters from any data you give it, including noise, and naming them is a human job you then have to do.

**The bill:** interpretation, not labels. Cheap to run, expensive to act on, and it produces findings rather than a feature.

### 3. Semi-supervised learning: a few answers, a lot of data

**Semi-supervised learning** uses a small labelled set alongside a large unlabelled one. The labels anchor it; the unlabelled data gives it shape.

This is the realistic description of Pocketwise's position, and it is worth saying out loud in a meeting, because "we have no labels" and "we have 541,000 labels" are both heard regularly in the same room and neither is true. There are **24,300,000 transactions seen in November** and a much smaller set where a person said what the answer was. That ratio is normal, not a problem.

**The bill:** the same label bill as supervised, but smaller - and a harder conversation about whether the small labelled set represents the large unlabelled one. It usually does not. The users who correct categories are not a random sample of users; they are the ones who care enough to correct.

### 4. Reinforcement learning: you supply a reward, and a lot of attempts

**Reinforcement learning** has no answers and no fixed data. The system tries something, receives a score, and adjusts. It needs an environment it can act in repeatedly and cheaply, and a reward it can trust.

It is the right answer for games, for routing, for control problems - places where an attempt is safe and a score is obvious. It is the wrong answer for almost every product a PM reading this will ship, for one reason: **a Pocketwise attempt happens on a real person's money, once.** There is no safe sandbox in which to be wrong ten thousand times before getting good.

**The bill:** a simulator or a tolerance for failed attempts, plus a reward definition. The reward is the trap. Score the system on "user did not correct the category" and it learns to leave things Uncategorised, because nobody corrects a blank.

### The bill, side by side

| Learning type | What one example looks like | Who produces it | What it costs you |
|---|---|---|---|
| Supervised | input + the right answer | users, or paid labellers | labels, in volume, kept consistent |
| Unsupervised | input only | nobody - you already have it | human time naming and checking what it found |
| Semi-supervised | a few with answers, many without | a mix | the labels, plus an argument about whether they represent the rest |
| Reinforcement | an attempt, then a score | an environment you can act in | a safe place to fail, and a reward you can defend |

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Tara asks what the right answer looks like | "The correct category" | "The category the user would pick, from the eval sheet's ten" |
| Someone says "the model will learn from users" | Nod, it sounds like a feature | Ask what the signal is and what happens when nobody sends it |
| Sizing a new idea | Ask how long the build takes | Ask which learning type it needs and who produces one example |
| A clustering result arrives | Put the five clusters in the roadmap | Ask what changes for a user in each one, before naming any of them |
| Proposing a reward for a learning loop | "Fewer corrections" | "Fewer corrections, and Uncategorised counted as a wrong answer" |
| Being told the labels exist | Take it and plan the build | Ask to see a hundred of them and check two people agree |

The row that deserves a second look is the last one. Taking the claim and planning the build is what a trusting colleague does, and the claim is almost always true in the narrow sense: the rows exist. What is rarely checked is whether two people reading the same transaction would write the same label, and when they would not, your measured accuracy is partly a measurement of the disagreement. Module 4 owns the fix; the habit to install today is asking to see a hundred.

## Example

This fictional exchange is week three at Pocketwise, with Dhruv Bhatia and Tara Mukhopadhyay.

> **Dhruv Bhatia:** Make it learn from users. It shows a category, the user fixes it, it gets better. That is how these things work.
>
> **Tara Mukhopadhyay:** That is two different systems and you have described the easy one as though it were the hard one.
>
> **Dhruv:** It is one sentence.
>
> **Tara:** The easy one is supervised: corrections become labelled examples, we retrain on a schedule, quality moves. The sentence you said is a loop that adjusts itself from whether users corrected it, which is reinforcement learning on live users, and the reward would be "nobody corrected it".
>
> **You:** Which it can win by showing Uncategorised to everybody, because nobody corrects a blank.
>
> **Dhruv:** Then make the reward "nobody corrected it, and it was not blank".
>
> **Tara:** Now the reward is a thing you are inventing in a meeting, and it runs against real people's statements while we find out whether it was right.
>
> **Dhruv:** Fine. What do I get?
>
> **You:** The thing you actually asked for. Corrections become training examples, we retrain on a cadence we agree, and you get the quality number every month instead of a system quietly optimising a proxy. I will show you the first retrain's before-and-after in the same meeting as the Plus conversion number.

What worked there was separating the mechanism from the sentence. Dhruv's request was reasonable and his words described something nobody should ship; Tara named which learning type each half was, which is what let the three of you choose. And the alternative offered back was not smaller than what he asked for, it was the same outcome on a cadence - which is usually the only version of "no" a head of growth will accept.

## Common mistakes

- **Saying "it learns from users" without naming the loop.** The phrase covers both a retrain on collected corrections and a live self-adjusting system. Ask which, every time, because one is a scheduled release and the other is an experiment on customers.
- **Counting rows and calling them labels.** A label is an answer somebody stands behind. Transactions where the pattern table guessed and nobody disagreed are not labels; they are unreviewed output, and training on them teaches the model to reproduce the rules you were replacing.
- **Treating unsupervised results as findings.** A clustering always returns clusters. Before any of them enters a roadmap, say what a user in that group would see differently and what you would do if the group turned out to be an artefact of how the data was collected.
- **Assuming the labelled set represents the unlabelled one.** Pocketwise's corrections come from the 18 per cent of actives who correct anything. Model quality measured on their transactions tells you about them.
- **Reaching for reinforcement learning because it sounds advanced.** The question is not whether it is powerful. It is whether you have somewhere safe to be wrong thousands of times, and in a finance app you do not.
- **Letting the reward be invented in the meeting.** A reward is a specification of what the system will maximise at your expense. It gets written down, argued over and signed, or it is not used.

## Try it

Felix Noronha proposes a new Pocketwise feature: when a user opens the app, it shows one line at the top - "you have spent more on Transport this month than in any month this year". Rukmini likes it.

Decide which learning type this feature needs, and name the one piece of data you would go and check before agreeing to anything.

**Expected result:** it needs **none of the four**. "More than any month this year" is a comparison between twelve numbers you already hold, computed in code, correct every time and free per use - the same finding module 1's suitability checklist produced for spending insights. The piece of data to check is not about learning at all: it is **whether the Transport total is trustworthy for this user**, and the eval sheet says Transport is one of the strong rows at 54 right out of 63, so for most users it is. Income is 0 right out of 20 and Transfers 15 out of 42, so the identical sentence about those two categories would be built on a number the product cannot currently produce. If you answered "supervised, because it needs to learn what is unusual", notice what happened: you were offered arithmetic and ordered a model. That is the most expensive reflex in this job, and it is why the question "which learning type" is worth asking even when the answer is "no learning".

### The label bill

Fill this in before you agree to any feature that involves learning. If three lines are blank, you are estimating a data collection project, not a build.

```text
LABEL BILL                                       <feature>, <date>
================================================================================
ONE EXAMPLE LOOKS LIKE   input: <what the model sees>
                         answer: <what a right answer is, in one sentence>
WHO PRODUCES IT          <users, free, as a side effect>  /  <paid, ₹<x> each>
                         /  <nobody yet - this is the project>
HOW MANY EXIST TODAY     <number>, of which <number> are answers a person
                         stood behind rather than unreviewed output
HOW MANY ARRIVE A MONTH  <number>, and from which users: <who corrects things>
DO TWO PEOPLE AGREE      checked on <n> examples: <yes / no / not checked>
IF THE ANSWER IS A SCORE reward: <what is maximised>
                         how it can be won dishonestly: <the cheap way out>
LEARNING TYPE ORDERED    supervised / unsupervised / semi-supervised /
                         reinforcement / none - this is arithmetic
```

## Recap

- Four ways of learning differ in what an example looks like and therefore in who has to produce it: supervised supplies the answers, unsupervised supplies none, semi-supervised mixes a few with many, reinforcement supplies a reward and a place to fail.
- The learning type is a data bill, not a technical preference. Choosing it commits your company to acquiring something, so name it before you estimate anything.
- Pocketwise is semi-supervised in practice: 24,300,000 transactions a month against a far smaller set of human corrections. That ratio is normal and the corrections come from a self-selected 18 per cent of actives, which is the thing to say out loud.
- Reinforcement learning needs somewhere safe to be wrong thousands of times, and a reward that cannot be won dishonestly. A finance app offers neither.
- All Pocketwise figures here are illustrative. Before agreeing to a learning feature, write down what one example looks like, who produces it, how many exist, and whether two people would label it the same way.
