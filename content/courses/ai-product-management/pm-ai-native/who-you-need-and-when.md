> **Before you start:** this module assumes modules 1-12, or the equivalent experience. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

A company decides to "do AI properly" and approves four hires in one go: two machine learning engineers, a second data scientist and an AI lead. Six months later the engineers have built a training pipeline for a model nobody has agreed to ship, the data scientist is cleaning exports by hand because nobody owns the data, and the one person who knew which merchant names were wrong - a support analyst - was never asked. The money went on the most famous job titles instead of the missing work. At Pocketwise you have one data scientist, two support analysts who maintain about 4,000 merchant patterns, Arjun's engineering team, and a budget conversation coming. The order in which you ask for people decides what the next two quarters can deliver.

## The idea

Hire for the next decision the product has to make, not for the team you imagine having in two years. Each role below is defined by the work it does, because titles mean different things at different companies and you will be asked to compare candidates whose CVs use the same word for different jobs.

### The six roles, by the work they do

- A **data scientist** frames a question as something data can answer, builds the evaluation, and tells you what the numbers do and do not show. At Pocketwise that is Tara, and it is her method behind every figure on the eval sheet.
- A **machine learning engineer** turns a model that works on a laptop into one that runs in production: serving it, versioning it, watching it, rolling it back. Needed once something is going to be shipped and kept alive.
- A **data engineer** builds and owns the pipelines that move data from where it is created to where it is used, and makes them reliable. Usually the first gap in a company that has never trained anything.
- An **AI engineer** builds product features on top of models someone else trained - prompts, retrieval, calls to a vendor's model, the code around them. Closer to a product engineer than to a researcher.
- A **product designer** owns what the user sees when the model is wrong. Felix already does this; AI work adds to the load rather than creating a new role.
- A **domain expert** is the person who knows what the right answer is: which merchant is rent, what counts as advice. At Pocketwise the two support analysts are domain experts for categorisation, and Shalini is the domain expert on what the app may say.

### Three team shapes

A **team shape** is where the AI specialists sit relative to the product teams. There are three common ones.

1. **Embedded**: specialists sit inside the product team that ships the feature. Fast and close to users; isolating when there is only one specialist, because nobody reviews their work.
2. **Central**: one AI team serves every product team through a queue. Consistent methods and shared tools; slow, and the central team ends up choosing which product problems matter.
3. **Hub and spoke**: a small central group owns shared tooling, evaluation standards and vendor contracts, while specialists sit in product teams. The usual destination once a company has several AI features; heavy for a company with one.

Pocketwise today is embedded by accident: Tara sits with Arjun's team because there is nowhere else for her to sit. That is the right shape for one feature. The mistake would be designing a hub for a company that has not yet shipped its first model.

### The hiring order for a first AI feature

For a first feature like categorisation, the order follows the work that blocks shipping.

1. **Domain expertise and labels first**, usually from people already inside. The 500-row eval sheet exists because two analysts labelled it. Without them there is no quality bar to clear.
2. **A data scientist** to set up the evaluation and say whether the idea works at all. You have one.
3. **Data engineering** before modelling, because the most common blocker is that transactions, corrections and labels live in three places nobody joined.
4. **Machine learning or AI engineering** once a model has cleared the bar and has to run every day. Which of the two depends on the route module 5 chose: buying a vendor model needs an AI engineer; training your own needs an ML engineer.
5. **A second data scientist** last, when there are two features or Tara's work has become the queue.

### Growing the people already inside

The cheapest hire is often already on the payroll. The two support analysts know more about Indian merchant names than any candidate you could interview; teaching them to label to a written guide and read a confusion table turns them into the team's domain experts with titles to match. A backend engineer on Arjun's team who has built the integrations can become the AI engineer for a vendor model in a quarter. Growing someone costs their time and a training budget; hiring costs months of search and the risk of a wrong title.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini approves headcount | "Two ML engineers, so we look serious." | "One data engineer first; models wait for joined data." |
| Writing the job advert | "AI engineer, 5+ years in deep learning." | Lists the three tasks the person does in month one. |
| The analysts ask what changes for them | "Nothing, the model replaces the table." | "You write the labelling guide and own the eval sample with me." |
| Tara is the only reviewer of her own work | Leave it; she is good. | Arjun's team reviews the pipeline; you review the sample. |
| Choosing a team shape | A central AI team for one feature. | Embedded now, with a written trigger for revisiting at feature two. |
| A candidate's CV says "AI lead" | Hire on the title. | Ask which model they kept alive in production, and for how long. |

The row where honesty is hardest is the fourth. Leaving Tara unreviewed looks like respect for an expert, and she is probably right most of the time. But a data scientist with nobody checking her pipeline is a single point of failure for every number the company will quote, and the Good column costs one engineer an afternoon a fortnight. Asking for it is a statement about the system, not about her.

## Example

This fictional exchange is the headcount review in your second month, with Rukmini Deshpande, the CEO.

> **Rukmini Deshpande:** I can give you two hires this year. I'd assumed machine learning engineers. That's what the board hears as an AI team.
>
> **You:** I'd ask for a data engineer first. Tara spent most of last month joining transactions to corrections by hand before she could start evaluating.
>
> **Rukmini:** A data engineer doesn't ship a feature. What do I tell the board in March?
>
> **You:** That categorisation was evaluated on joined, repeatable data instead of a one-off export. An ML engineer hired now would wait for that pipeline anyway.
>
> **Rukmini:** And the second hire?
>
> **You:** Hold it until the build-or-buy decision lands. If we buy, it's an AI engineer; if we train, it's an ML engineer. Hiring before that guesses the answer.
>
> **Rukmini:** I'm not holding a hire for a decision with no date. Give me the date.
>
> **You:** End of February - Arjun and Tara agreed it as the decision gate. If it slips, you release the second hire as an AI engineer, because that role is useful under both routes.
>
> **Rukmini:** Fine. Put the fallback in writing.

Rukmini pushed on the one thing a CEO cannot accept, an open-ended hold, and that pushback improved the plan: a hold became a dated gate with a default. Naming the concrete waste - Tara's month of manual joins - did more than any argument about team design.

## Common mistakes

- **Hiring the famous title first.** Machine learning engineers with no joined data and no agreed bar build infrastructure for nothing. Hire for the work that is blocking.
- **Writing job adverts from titles.** "AI engineer" means a researcher at one company and an integrator at the next. List the month-one tasks instead.
- **Overlooking the domain experts you have.** The people who maintain the rules know where the rules fail. Give them the labelling guide and the eval sample.
- **Building a hub before there is a second spoke.** A central AI team for one feature adds a queue and a manager. Write down the trigger that would justify one.
- **Leaving a lone specialist unreviewed.** One data scientist checking her own pipeline is a risk to every number you report. Arrange the review even if she objects.

## Try it

Six months later, categorisation is live, Ask Pocketwise remains "no road, this quarter", and Tara tells you that most of her week now goes on answering ad hoc data questions from Dhruv's growth team. Rukmini offers one hire. Decide which role, and what you change before the person starts.

**Expected result:** a data engineer, or an analytics hire, who turns the growth team's recurring questions into pipelines and standing reports - not a second data scientist and not an ML engineer. The constraint is that Tara's evaluation work is being crowded out by queries a pipeline and a dashboard should answer; a second data scientist would be crowded out the same way. Before the hire starts, agree with Dhruv which of his questions become a standing report. If you reached for "a second data scientist, because Tara is overloaded", look at what she is overloaded with: it is not modelling work, and hiring a modeller to do reporting is the expensive version of the fix.

### The hiring-order card

```text
                                                   <feature>, <date>
For the next hire, answer in order.
1 BLOCKER   What work is blocking the next decision today?   <one task>
2 INSIDE    Could someone already here do it within a quarter?
            yes = grow them; name the training and the hours
3 ROLE      Which role does that work: domain expert, data engineer,
            data scientist, ML engineer, AI engineer, designer?
4 ROUTE     Does the answer depend on a decision not yet made?
            yes = date that decision and name the default hire
5 ADVERT    Three tasks the person does in month one     <1> <2> <3>
6 REVIEW    Who checks this person's work, and how often?
```

## Recap

- Hire for the work that blocks the next decision, in order: labels and domain expertise, evaluation, data pipelines, then engineering to run the model, then more specialists.
- Define roles by the work they do; titles do not travel between companies.
- Embedded is the right shape for a first feature; hub and spoke is a destination with a written trigger, not a starting point.
- The people who maintain your rules are your first domain experts; grow them before you hire around them.
- The Pocketwise team and figures are illustrative.
