> **Before you start:** read "Adding AI to a product that already works" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Two support analysts at Pocketwise maintain about 4,000 merchant-name patterns and hand-labelled the 500 transactions every quality claim in this course is measured against. Smart categorisation, if it works, absorbs the most visible part of what they do. They know that before anyone tells them. If the first they hear of the plan is a launch note, the people who understand the categories best become the people with the most reason to find fault with the model - and they will be right often enough to be believed. The first AI feature in an established company is also a change to somebody's job, and how you handle that decides who carries the second one.

## The idea

Two questions sit under every first AI feature in an established organisation: who drives it, and whose work it changes. They get answered whether or not you answer them on purpose.

### Who drives it

A **driver** is whoever is accountable for the feature reaching users and staying there. There are four common sources, and each is good at one thing.

An **internal champion** is a respected person inside the company, usually outside product, who wants the change and lends it their credibility. At Pocketwise the strongest candidate is whoever is closest to the cost of the problem - Dhruv Bhatia owns activation, and 18 per cent of monthly actives correct a category each month (74,000 of 412,000). A champion opens doors; they do not run the work.

An **adoption team** is a small group, often two or three people, given the explicit job of getting a new capability used across the company: templates, training, office hours. It makes sense when many teams will use AI. Pocketwise has one AI feature planned and one data scientist; an adoption team would be a structure with nothing to adopt.

A **consultant** is hired for a fixed scope and a fixed time. Consultants are good at the parts you will do once - setting up an evaluation harness, a first review of the data, an outside read of a vendor contract - and bad at the parts that must keep working after they leave.

A **vendor** sells you a component and supports it. Module 5 owns that decision. The point here is narrower: a vendor will happily drive your adoption for you, and its incentive is usage of its product, not the health of yours.

The rule that falls out: **the driver of a first AI feature is an employee who will still be there when it misbehaves**. For Pocketwise that is you, with Arjun Velayudhan accountable for the build. Everyone else is help with a defined scope and an end date.

### Whose job it changes

**Change management** is the work of telling people honestly how their job will change, before it does, and giving them a real part in the new version. The honest version has three parts.

**Say what goes.** If categorisation works, a large part of pattern-table maintenance stops being needed. Pretending otherwise is the fastest way to lose the analysts' trust, because they can read the eval sheet.

**Say what stays, and what is new.** The pattern table remains the fallback behind the flag and keeps answering Income, which module 1 ruled is a rules problem. Someone must review flagged items at ₹22 each on the cost sheet, rebuild and extend the labelled sample, and judge disputed corrections. Those are the analysts' skills, and the new work is more consequential than the old.

**Say what you do not know.** You cannot promise headcount; that is Rukmini Deshpande's call, not yours. You can say when you will know more and who will tell them.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing the driver | "The vendor's customer-success team will run the rollout" | "I own it, Arjun owns the build; the vendor supports the component" |
| Hiring outside help | A consultancy to "deliver the categoriser" end to end | A consultant for four weeks to set up the evaluation run, with a written handover to Tara |
| First conversation with the analysts | At launch, in the all-hands | Before the build, one to one, with the eval sheet on the table |
| Describing their future | "Nothing changes for you" | "Pattern maintenance shrinks; review, labelling and the fallback become yours" |
| They ask about their jobs | "Don't worry about that" | "That is Rukmini's decision; she will talk to you by 31 January, and I have asked her to" |
| They find the model's mistakes | Treat it as resistance | Route every mistake they find into the labelled sample |
| Choosing a champion | The most senior enthusiast | Dhruv, because the correction volume is his activation problem |

The fifth row is the hard one. "Don't worry about that" sounds kind and is the bad column, because it is a promise you are not entitled to make and the analysts know it. The good column is less comfortable to say and is honest: it names who decides and when, and it commits you only to what you control - asking.

## Example

This fictional exchange is week three at Pocketwise, with Arjun Velayudhan, the engineering lead.

> **You:** I want a consultancy for the categoriser. Eight weeks, fixed price, we get a working model.
>
> **Arjun Velayudhan:** And in week nine, when it puts every food-delivery order under Shopping, who fixes it?
>
> **You:** We would have a support period.
>
> **Arjun:** A support period is a ticket queue at someone else's company. I need people here who understand why it does what it does.
>
> **You:** Tara does. She can't build it alone in eight weeks.
>
> **Arjun:** Then don't buy the build. Buy the part Tara does least often. And talk to the analysts this week - they've already heard.
>
> **You:** Heard what?
>
> **Arjun:** That a model is replacing the pattern table. Whoever told them didn't say what happens to them.
>
> **You:** Then the consultant's scope is the evaluation setup, four weeks, handed over to Tara. And I meet the analysts tomorrow with the plan for review and labelling, and with a date for Rukmini's answer on roles.

Arjun's pushback replaced a build-and-leave contract with a bounded one, which is the right use of a consultant. It also surfaced something you had not seen: the change had reached the analysts as rumour. What worked was accepting both points the same day and turning each into a scope and a date.

## Common mistakes

- **Letting the vendor run the rollout.** Its success measure is how much of its product you use. Keep the driver inside the company, with the vendor's scope written down.
- **Hiring a consultant to own something permanent.** A model that must be retrained, monitored and explained needs an owner who stays. Buy consultants for one-off work with a handover.
- **Telling affected staff at launch.** By then the rumour has done the telling. Talk to them before the build, with the evidence, and say what you do not know.
- **Promising what is not yours to promise.** Headcount and roles belong to whoever owns them. Commit to asking, by a date.
- **Reading criticism from the people whose work changes as resistance.** They know where the categories are hard. Their objections are labelled examples; put them in the sample.
- **Creating an adoption team for one feature.** Structure follows volume. One feature needs an owner, not a programme office.

## Try it

Six weeks into the build, Rukmini forwards an offer from the categorisation vendor: its "AI adoption services" team will run Pocketwise's rollout, user communications and internal training for free for three months. Decide what you accept, what you decline, and what you say to the two analysts about it.

**Expected result:** accept narrowly, decline the rest. Training Tara and Arjun on the vendor's own component is useful and fits a vendor's scope. User communications and the rollout stay with Pocketwise: the vendor's incentive is usage, and the announcement must describe the change honestly, including how to fix a wrong category. To the analysts, say the offer changes nothing about their part - review, labelling and the fallback remain theirs - and repeat the date for Rukmini's answer on roles. If you reached "accept it all, it's free", you handed the driver's seat to the party whose interest is volume. If you reached "decline everything", you refused help the vendor is best placed to give.

### The change-impact sheet

```text
CHANGE-IMPACT SHEET                                <feature>, <date>
================================================================================
DRIVER             <employee accountable after launch>  BUILD OWNER <name>
OUTSIDE HELP       <consultant / vendor / none>: scope <what>, ends <date>,
                   hands over to <name>
CHAMPION           <person>, because <the problem they already own>
AFFECTED ROLE      <role, not a name>
  WHAT GOES        <the work the feature absorbs>
  WHAT STAYS       <the work that remains>
  WHAT IS NEW      <review / labelling / fallback / other>
  NOT MINE TO SAY  <the decision, its owner, the date they will answer>
  TOLD BY / WHEN   <who tells them, before which milestone>
THEIR OBJECTIONS   routed to <the labelled sample / the risk log / owner>
```

## Recap

- In an established company, the first AI feature changes somebody's job, and how you handle that decides who backs the second feature.
- The driver is an employee who will still be there when the feature misbehaves; consultants, vendors and champions help within a written scope.
- Buy consultants for one-off work with a handover, never for something that must keep working after they leave.
- Honest change management says what goes, what stays and is new, and what is not yours to promise, with its owner and a date.
- Every Pocketwise figure is illustrative, including the ₹22 review cost and the 74,000 users who correct a category each month.
