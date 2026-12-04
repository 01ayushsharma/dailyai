> **Before you start:** read "OKRs that survive a model change, and loops that run on AI" first. Pocketwise, its team and every figure here are **fictional and illustrative**, and no real tool price is quoted.

## Why this matters

The metric tree, the holdout and the trust signals in this module all assume something records the events they count. At most companies the first time a PM thinks hard about that is when a renewal quote arrives for a tool the team adopted on a free tier, priced on a number that grew without anyone watching it. The bill for measurement is set by choices made in the first week - what gets logged, to which tool, counted per what - and it lands before a single question has been answered. This lesson is about making those choices on purpose.

## The idea

A **measurement stack** is the set of tools that record what users do, store it, assign users to experiments and act on what was learned. There are five common layers. You will not need all five at Pocketwise's size, and each is billed on a different number, which is the part that decides the cost.

### The five layers, and what each is for

- **Product analytics** records user events - screens opened, insights tapped, categories corrected - and turns them into funnels, retention curves and the KPIs in the tree. It is where most PM questions are answered. It is usually billed on events or on tracked users per month.
- **An experimentation platform** assigns users to groups, holds the assignment steady, and computes results with the statistics done for you. Module 9's flags already do the assignment half. It is usually billed on tracked users or on events evaluated.
- **A customer data platform**, CDP, collects every user's events and attributes into one profile and sends them on to other tools. It is for companies with many tools that disagree about who a user is. It is usually billed on profiles, which means every user the company has ever recorded.
- **An engagement platform** sends push notifications, emails and in-app messages, triggered by what users did. It is billed on messages or on reachable users.
- **The data warehouse** is a central database the company owns, where raw events and product data sit together and anyone with access can query them. It is billed on storage and on the computing used to answer queries.

### The two numbers that set the bill

Two numbers from Table 1 decide most of what Pocketwise would pay, and neither is a price.

**Who is counted.** Monthly actives were 412,000 in November; registered users were 1,014,000. A tool billed on actives counts the first; a tool billed on profiles counts the second, including 1,014,000 - 412,000 = 602,000 people who did not open the app that month. The same company is a 412,000-user customer to one vendor and a million-user customer to another.

**What is logged.** Pocketwise saw 24,300,000 transactions in November, about 59 per monthly active. If the new model logs one prediction event per transaction into a tool billed per event, that one decision adds 24,300,000 events a month - more, almost certainly, than every screen view the app produces. Model predictions belong in the warehouse, where storage is cheap and Tara can join them to corrections; only the user-facing events, such as an insight opened or a category changed, belong in product analytics.

With those two numbers, the bill becomes a calculation you can do from a vendor's published price list: find the unit it bills on, apply your count, and check the tier boundary you are about to cross. Prices for these tools change often, vary by contract and are frequently negotiated, so **read the current published price list, or ask for a written quote on your own two numbers, before deciding anything**.

### What to skip at Pocketwise's size

With one data scientist and a few experiments a quarter, Pocketwise needs product analytics and a warehouse, and can skip the rest for now. The flags from module 9 assign users; Tara can analyse a few experiments a quarter in the warehouse. A CDP solves a problem the company does not have, at the most expensive count. And an engagement platform would duplicate the bill-reminder sender the app already runs.

The cost that arrives before you have measured anything is not only the invoice. Each tool needs someone to define its events, keep its names consistent and answer for it when two dashboards disagree. At a company with one data scientist, a third tool is a part-time job for her before it answers a single question.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing a tool | "This one has the best dashboards." | "It bills on monthly actives; we have 412,000 of those and 1,014,000 profiles." |
| Logging the model | Send every prediction to product analytics. | Predictions to the warehouse; user actions to analytics. |
| Running the first holdout | Buy an experimentation platform first. | Flags assign; Tara analyses in the warehouse. |
| Asked for a CDP | "We're at a million users, we need one." | "We have two tools. A CDP bills every dormant profile." |
| Renewal arrives at triple the price | Pay it; switching is hard. | Show the quote against your two numbers and the tier you crossed. |
| Defining events | Each engineer names their own. | One event list, owned by name, reviewed before release. |

The third row is where a competent team can go either way. An experimentation platform does real work - assignment that cannot drift, statistics no one has to hand-check - and buying it is defensible. At a few experiments a quarter, with assignment already built, it is the tool you can add later at no loss; the warehouse is the one you cannot.

## Example

This fictional exchange is the planning week for the insights experiment, with Arjun Velayudhan, the engineering lead.

> **You:** For the insights experiment I'd like to buy a product analytics tool and an experimentation platform. Two contracts, one quarter.
>
> **Arjun Velayudhan:** The flags we built for the canary already assign users and keep them assigned. What does the second tool do that they don't?
>
> **You:** The statistics. Tara wouldn't have to compute results by hand.
>
> **Arjun:** Tara can tell you whether that's hard. I can tell you the integration isn't two days. It's two weeks to wire assignment events through a second system and prove the two agree, and a six-week guess if they don't.
>
> **You:** And if we skip it, the analysis is a warehouse query?
>
> **Arjun:** Assignment table and events, joined. She's written worse.
>
> **You:** Then one contract: product analytics, priced on monthly actives. The experimentation platform comes back when we run more tests a quarter than Tara can analyse in a week.
>
> **Arjun:** Write that trigger down. Otherwise it comes back next month.

Arjun's objection was about integration time, the cost no price list shows. The move that worked was turning "not now" into a written trigger - more experiments than Tara can analyse - so the decision can be revisited on evidence rather than on the next sales call.

## Common mistakes

- **Choosing on dashboards and finding the billing unit later.** Ask first what the tool counts, then apply your own two numbers.
- **Logging model predictions to a per-event tool.** At 24,300,000 transactions a month it dwarfs everything else. Send predictions to the warehouse.
- **Buying a CDP to look like a large company.** It bills every profile, including the dormant ones, and solves a many-tools problem you may not have.
- **Counting only the invoice.** Every tool needs an owner for its events; at a one-data-scientist company that owner is the data scientist.
- **Quoting a price from memory.** Tool prices change and are negotiated; quote the vendor's current list or a written quote.

## Try it

Dhruv wants a customer data platform before insights launches, so insights can trigger personalised push notifications. Decide.

**Expected result:** not now, for three reasons you can state. The bill: a CDP bills on profiles, so Pocketwise pays for 1,014,000 records to serve 412,000 monthly actives, with 602,000 dormant. The need: notifications can be triggered by the bill-reminder sender the app already runs. The permission: sending a user's spending-derived attributes to another third party is a new use, which Shalini answers, and module 4 left the consent position open with two conditions unmet. If you reached "yes, we have a million users", you counted registered users as if they were the customers the tool serves.

### The stack bill sheet

```text
                                                   <company>, <date>
OUR TWO NUMBERS     active users <n>     all profiles ever <n>
                    events per month <n>   of which model output <n>
FOR EACH TOOL
  Layer            analytics | experiments | CDP | engagement | warehouse
  Bills on         <the unit, from the vendor's current published list>
  Our count        <apply the right one of the numbers above>
  Next tier at     <count where the price steps>
  Owner of events  <a named person, not a team>
  Skip until       <the written trigger that would justify it>
```

## Recap

- A measurement stack has five common layers - product analytics, experimentation, CDP, engagement and the warehouse - each billed on a different count.
- Two of your own numbers set most of the bill: who is counted (actives or every profile) and what is logged (and whether model output goes to a per-event tool).
- At Pocketwise's size, product analytics and a warehouse are enough; the rest come back on a written trigger.
- No real price is quoted here; read the vendor's current published list or get a written quote. The Pocketwise figures are illustrative.
