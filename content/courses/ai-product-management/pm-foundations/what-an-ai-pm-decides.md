> **Before you start:** read the three lessons of "The words, and what they cost you" first. Pocketwise, its team and its figures are **fictional and illustrative**.

## Why this matters

The most common way to fail in this job is to be useful in the wrong place. You learn enough about models to have opinions about them, you start reviewing Tara's approach, and within a quarter you are a slow second data scientist while the decisions that were actually yours go unmade. Nobody notices until launch, when it turns out nobody set the threshold, nobody wrote what happens when the model is unavailable, and nobody asked Shalini anything.

The decisions below are yours whether you make them or not. Left unmade, they get made by default - by an engineer picking a sensible-looking number, or by whatever the model happens to do.

## The idea

### The seven decisions that are yours

**1. Whether to build it at all.** Including whether a rule would do, and whether the problem is worth the error rate it comes with. The highest-return decision and the one most teams skip, because by the time anyone is in the room it feels already made. Module 3 is built around it.

**2. What the model is being asked to predict.** Not how - what. "The right category" is not a question anyone can answer. "One of these ten categories, for a transaction, given the merchant text and the amount, where the truth is what the user would pick" is. Every clause there is a product decision: the ten categories, the inputs you are willing to use, and who counts as right.

**3. The quality bar, and what each kind of error costs.** A model gets things wrong in more than one way, and the ways are not equally bad. Marking a legitimate transaction as a duplicate is different from missing a duplicate. Only you can say which is worse, because the answer comes from what the user does next, not from the data.

**4. What happens when it is wrong or unsure.** The fallback, the correction path, the wording on the screen, the threshold below which the product says nothing. The largest body of work in an AI feature, and entirely product and design. Engineering will ask you for it and will invent something if you do not supply it.

**5. Where a human stays in the loop.** Which cases go to review, who reviews them, how long the queue may get, and what happens when it is too long. It has a cost - ₹22 per reviewed item in our illustrative sheet - so it is a decision with a budget attached.

**6. The economics.** Cost per use, what the feature is worth, whether the free tier has a limit. Module 11.

**7. What you will not do.** The regulated answer, the irreversible action, the data you will not use even though you have it - written down, with the reason and whose line it is. The decision you will be most glad you made in writing.

### What is not yours

Said as plainly: **the model, the architecture, the training approach, the infrastructure and the evaluation methodology.** Those belong to Tara and Arjun. You have a right to understand them well enough to ask good questions - that is what module 2 is for - and no right to choose them.

The boundary that confuses people is the evaluation. The *method* is Tara's. The *sample* and the *bar* are yours, because the sample encodes which users matter and the bar encodes what quality is worth. Hand over the sample and you have handed over your product without noticing: a random 500-row sample quietly decides that Income, at 20 rows, is unimportant.

<figure class="diagram">
<svg viewBox="0 0 760 212" role="img" aria-labelledby="dm-t dm-d">
<title id="dm-t">Where the line sits between the AI PM and engineering</title><desc id="dm-d">Three columns. On the left, decisions owned by the product manager: whether to build it, what the model predicts, the quality bar and the cost of each error type, what happens when it is wrong, where a human reviews, the economics, and what we will not do. In the middle, decisions made jointly: the evaluation sample and the threshold, the rollout gates, and build versus buy. On the right, decisions owned by engineering and data science: the model and architecture, the training approach, the evaluation method, the infrastructure, and latency and serving.</desc>
<text class="d-label" x="20" y="20">WHO DECIDES WHAT</text>
<rect class="d-box good" x="20" y="32" width="228" height="166" rx="10"/>
<text class="d-txt" x="134" y="54">YOURS</text>
<text class="d-sub" x="134" y="76">build it at all?</text><text class="d-sub" x="134" y="94">what it predicts</text><text class="d-sub" x="134" y="112">the bar, and error costs</text><text class="d-sub" x="134" y="130">what happens when wrong</text><text class="d-sub" x="134" y="148">where a human reviews</text><text class="d-sub" x="134" y="166">the economics</text><text class="d-sub" x="134" y="184">what we will not do</text>
<rect class="d-box warn" x="266" y="32" width="228" height="166" rx="10"/>
<text class="d-txt" x="380" y="54">JOINT</text>
<text class="d-sub" x="380" y="80">the evaluation sample</text><text class="d-sub" x="380" y="100">the threshold</text><text class="d-sub" x="380" y="120">the rollout gates</text><text class="d-sub" x="380" y="140">build, buy or fine-tune</text><text class="d-sub" x="380" y="166">neither side decides</text><text class="d-sub" x="380" y="184">these alone</text>
<rect class="d-box alt" x="512" y="32" width="228" height="166" rx="10"/>
<text class="d-txt" x="626" y="54">NOT YOURS</text>
<text class="d-sub" x="626" y="80">the model, the architecture</text><text class="d-sub" x="626" y="100">the training approach</text><text class="d-sub" x="626" y="120">the evaluation method</text><text class="d-sub" x="626" y="140">infrastructure</text><text class="d-sub" x="626" y="160">latency and serving</text>
</svg>
</figure>

### Three shapes of the job

The title is the same and the week is not. Knowing which one you are interviewing for saves you a bad year.

**Platform AI PM.** Your users are other product teams inside your company, or developers outside it: a model-serving platform, an evaluation harness, a feature store. Success is adoption by teams who could have built it themselves. Needs technical depth - engineers challenge you daily - developer-experience sense and patience for unglamorous reliability work. Least needed: consumer intuition.

**Applied AI PM.** You own a feature inside a product that exists, with users who did not ask for AI. The Pocketwise job, and the most common. Success is a measured improvement in a metric already being watched. Needs ordinary product craft plus enough model literacy to hold the quality bar and enough nerve to refuse the demo feature. Least needed: deep architecture knowledge.

**AI-first startup PM.** The model is the product. Often no established distribution, no existing metric, and a market that moves every few months. Success is finding a problem where today's capability is already good enough to pay for. Needs speed, evaluation instinct, and the willingness to kill your own feature when the underlying capability moves and makes it worthless. Least needed: process.

| | Platform | Applied | AI-first startup |
|---|---|---|---|
| Your user | other builders | your existing users | a market you are still finding |
| What you ship | capability and tooling | one feature inside a product | the product |
| The hard decision | what to support, and what not to | which feature earns the trust budget first | when to stop and change direction |
| Hardest skill to fake | technical depth | holding the quality bar under pressure | judging what the model can do *today* |
| How you fail | nobody adopts it | you ship the demo feature first | you build what will be free in six months |

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Tara proposes an approach | Ask why not a transformer | Ask what it will be worst at, and whether that matters to our users |
| The evaluation sample is being built | Leave it to data science | Say which slices must be represented, and why, in writing |
| Engineering asks for the threshold | "Whatever is standard" | Give a number, with the error cost argument behind it |
| Shalini raises a concern | Route it to legal and wait | Bring her the three wordings you are choosing between and ask which she can sign |
| A wrong answer reaches a user | Ask engineering to fix the model | Decide what the screen should have said, then ask whether the model or the gate should change |
| Asked what you do all day | "I manage the AI roadmap" | "I decide what we build, what quality is good enough, and what happens when it is wrong" |

The uncomfortable row is the first. Asking about the architecture is how a product manager demonstrates they have done the reading, and most data scientists will answer politely. It is still the wrong question, because you cannot act on the answer. "What will it be worst at" produces something you can act on that afternoon.

## Example

This fictional exchange is week three at Pocketwise, with Tara Mukhopadhyay.

> **Tara:** I can get you a categoriser. What accuracy do you want?
>
> **You:** I do not think I should answer that yet. Can I ask what it will be worst at?
>
> **Tara:** Anything where the merchant text does not carry the signal. Transfers to people, mostly - "UPI/9845xxxxxx/PAYMENT" tells you nothing. Income too, but Income is nearly all salary credits and those are regular, so that is a rules problem, not a model one.
>
> **You:** So if I ask for 90 per cent overall, what do you do?
>
> **Tara:** Ignore Transfers and Income, because together they are 62 rows out of 500. I would hit 90 and you would have a feature that is useless for exactly the thing people complain about.
>
> **You:** Then let us not do that. Give me 90 per cent across the eight categories where the text carries signal, with a floor of 75 on each, and we take Transfers and Income out of the model entirely. I will write the rule for salary credits with Arjun and I will decide what Transfers shows.
>
> **Tara:** What does it show?
>
> **You:** Uncategorised, with "tell us what this was" underneath. We get 42-ish rows of free labels per 500 transactions and we find out in a month whether it is worth modelling at all.

Three things to notice. You refused the first question on purpose: "what accuracy do you want" is unanswerable before you know where the errors fall, and answering it anyway is how teams ship a feature that scores well and helps nobody. The scope narrowed and the bar rose at the same time, the usual shape of a good AI scoping conversation. And what you decided at the end - what the screen says when there is no answer - is worth more than the threshold, and nobody else would have decided it.

## Common mistakes

- **Becoming the second data scientist.** Reviewing approach choices is interesting, unwelcome and not your job. Depth is for asking better questions, not for making the technical call.
- **Handing over the evaluation sample.** The sample is a statement about which users matter. A random sample says all users matter equally, which is a strong claim and almost never true.
- **Asking for an overall number.** Every overall number can be hit by abandoning a minority of cases. Ask for the breakdown and set a floor.
- **Taking "what threshold do you want?" as a technical question.** It is a trade between two kinds of wrong, and only product knows what each costs. Giving it back to engineering is abdication wearing humility.
- **Leaving the refusals verbal.** "We agreed we would not give investment advice" survives about one personnel change. Write it down, name whose line it is, and put it in the spec.
- **Applying for the wrong shape of the job.** Ask in the interview who the users are and what the last three decisions were; that tells you the shape faster than the title does.

## Try it

Dhruv Bhatia proposes that Ask Pocketwise should answer "can I afford this?" when a user is about to make a large purchase. He has mocked it up and it looks excellent.

Using the seven decisions, name the three you would make before anything is built, and say which one you would take to Shalini first.

**Expected result:** the three that must come first are decision 1 (build it at all), decision 7 (what we will not do) and decision 4 (what happens when it is wrong or unsure). Decision 7 goes to Shalini first, and not as a question about this feature - as a question about the sentence. "Can I afford this" invites an answer that is a judgement about someone's finances, and the gap between "you have ₹14,200 left in your budget this month" and "yes, you can afford it" is exactly the line she is paid to hold. Bring her two or three candidate wordings rather than the mock-up, because wordings are something she can sign and a mock-up is something she can only object to. If you went first to the quality bar or the model, notice the order you chose: you would be measuring how accurately the product does something nobody has yet agreed it should do.

### The decision card

Fill one in per AI feature, before the spec. Anything still blank is a decision that will be made by default.

```text
DECISION CARD                                    <feature>, <date>
================================================================================
1 BUILD IT?        why not a rule: <reason>   worth the error rate because:
2 PREDICTS         <output> for <input>, from <ten categories / a number / text>
                   "correct" is defined by: <whose judgement>
3 THE BAR          <metric> >= <value>, floor <value> on <slices>
                   error A (<name>) costs: <x>   error B (<name>) costs: <y>
                   the worse one is: <A or B>, because <reason>
4 WHEN WRONG       below <threshold> the screen says: "<exact words>"
                   the user corrects it by: <action>   and that correction goes:
5 HUMAN IN LOOP    which cases: <rule>   who: <name>   queue limit: <n>
                   at ₹<cost> each = ₹<total>/month
6 ECONOMICS        ₹<x> per use   <n> uses/user/month   free-tier limit: <n>
7 WE WILL NOT      <the thing>, because <reason>.  Whose line: <name>
================================================================================
NOT MINE: the model, the architecture, the training approach, the eval method,
          the infrastructure, latency and serving.  Ask, do not choose.
```

## Recap

- Seven decisions are yours: whether to build it, what the model predicts, the quality bar and the cost of each error type, what happens when it is wrong, where a human reviews, the economics, and what you will not do.
- The model, architecture, training approach, evaluation method and infrastructure are not yours. Understand them well enough to ask what the model will be worst at; do not choose them.
- The evaluation **sample** and **bar** are yours even though the evaluation **method** is not, because the sample decides which users count.
- Never accept an overall quality number without a per-slice breakdown and a floor; every overall number can be hit by quietly abandoning a minority of cases.
- The three shapes of the role - platform, applied and AI-first startup - need different skills and fail in different ways. Pocketwise is the applied job, the most common one.
