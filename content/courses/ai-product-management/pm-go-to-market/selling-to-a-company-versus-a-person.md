> **Before you start:** read the two economics lessons in this module first. This lesson leans on module 4's consent position and module 1's rule about promising the gate. Pocketwise, its team and every figure here are **fictional and illustrative**, including the bank in the example.

## Why this matters

A fictional mid-sized private bank has seen Pocketwise's categorisation in a demo and wants to put it inside its own app, for its own customers. Rukmini Deshpande forwards the email with "this could be bigger than Plus". It might be. It is also a different business wearing the same model. The person who decides is not the person who uses it, the proof they want is not the proof a consumer wants, and the bank's security team will send a questionnaire before anyone discusses price. A team that sells to a company the way it sells to a person loses six months and, often, the deal.

## The idea

**Business-to-business** (B2B) means the customer is an organisation that buys on behalf of its users; **business-to-consumer** (B2C) means the customer is the person who uses the product and pays, or does not, themselves. The model can be identical. Five things are not.

### The buyer

In B2C the buyer and the user are the same person, deciding in seconds, usually on the strength of one screen. In B2B there is a **buying group**: the people inside a customer organisation who must each agree before a purchase happens - a business owner who wants the outcome, a technical evaluator, security, legal, procurement, and someone who signs. Each can stop the deal and few can start it. For AI features the group often adds a risk or model-governance reviewer who did not exist in software deals a few years ago.

### The proof

A consumer is persuaded by what they experience: an Uncategorised list that shrinks. Pocketwise's proof is behavioural - corrections falling, Plus conversion holding at or above 6.0 per cent of monthly actives.

A company wants evidence on its own data before it commits. The bank will ask how well categorisation performs on its customers' transactions, not on Pocketwise's. The honest offer is a **paid pilot**: a bounded trial on the customer's data with an evaluation agreed in advance - the sample, the bar and who labels. Pocketwise's own baseline, 362 right of 500 hand-labelled transactions (72.4 per cent), says nothing about the bank's merchant mix. And module 1's boundary holds harder here than anywhere: you may promise the gate, never the model. A contract can commit to the fallback, the review path and the measurement; it must not commit to an accuracy figure on traffic nobody has measured.

### The sales cycle and the security review

A consumer decision takes a session. A bank's takes months, and the longest part is usually the **security review**: the customer's assessment of how you store, process and protect their data, normally a long questionnaire followed by evidence and calls. For an AI feature it adds questions consumer apps rarely face in writing: which model provider sees the data, whether the data trains anyone's model, where it is processed, how long it is kept, and how a deletion request reaches every copy.

Pocketwise cannot answer the last two cleanly today. Module 4 left consent for categorisation **scoped and conditional, with two conditions unmet**: the notice sentence saying corrections improve categorisation, and a deletion path that reaches the training extract. Neither condition covers a bank's customers at all. That is not a sales objection to handle; it is a gap a buyer's security team will find.

### Support and the economics

Consumer support is a queue: 6,610 tickets in November, answered one at a time. Company support is an account: named contacts, an agreed response time, a commitment about uptime, and someone who explains a bad week. The PM owns what goes in that commitment.

The economics change shape too. A consumer feature's cost per request is spread over a subscription. A company pays per unit or per seat under a contract, which makes usage pricing natural: the bank already thinks in cost per transaction. On the cost sheet categorisation costs ₹0.0030 a transaction before any person touches it. Any per-transaction price has to cover that plus the pilot, the security review, the account management and the evaluation on the bank's own data, which module 5's lesson on total cost already showed are larger than the model line.

### What the PM owns in each

In B2C you own the experience, the conversion and the free-tier limit. In B2B you also own the pilot's evaluation design with Tara, the answers to the security review's product questions with Arjun and Shalini, the commitments the contract makes about behaviour, and the line between what a salesperson may say and what the product does.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The bank asks for accuracy | "72.4 per cent" | "72.4 per cent of 500 of our transactions; we will measure yours in a pilot with a bar we agree first" |
| Drafting the contract | Commit to an accuracy figure to close the deal | Commit to the fallback, the review path and the monthly measurement |
| Security questionnaire arrives | Engineering fills it in alone | You, Arjun and Shalini own the data-use and deletion answers together |
| The bank wants a free trial | Agree; it is only a pilot | Price the pilot, because it costs evaluation and analyst time |
| Consumer growth team asks for the bank's logo on the site | Agree; it builds trust | Only after the contract permits it, and only for what was delivered |
| Support | Bank tickets go into the consumer queue | A named contact, a response time and a monthly review |

The pilot row is the uncomfortable one. A free trial is common and builds goodwill, and the good column's real reason is scope: a pilot nobody pays for has no agreed scope, so it has no agreed end and no agreed definition of success.

## Example

This fictional exchange is the morning after the bank's email, with Shalini Iyer, the compliance officer, and Rukmini.

> **Rukmini Deshpande:** They want a proposal by the end of the month. Can we send one?
>
> **You:** We can send a pilot proposal: their data, a bar agreed up front, priced per transaction.
>
> **Shalini Iyer:** Whose data, exactly? Our consent covers improving categorisation for Pocketwise users, on two conditions we have not met yet. Their customers never saw our notice.
>
> **You:** The bank would be the one with the customer relationship. Their notice, their consent.
>
> **Shalini:** Then the proposal says so, and it says what we do with their customers' corrections. Do they train our model for our users?
>
> **Rukmini:** Does it matter? The model gets better for everyone.
>
> **Shalini:** It matters because a bank's security team will ask that exact question, and "better for everyone" is the answer that ends the deal.
>
> **You:** Then the proposal keeps the bank's data separate: used only for their pilot, not for our model, deleted at the end, and we say how.
>
> **Rukmini:** Does that slow us down?
>
> **You:** It slows the proposal by a week and saves the security review a month. And it does not touch our own two open conditions, which we still have to close for Pocketwise users.

Shalini's question moved the proposal from "we will improve with your data" to a separation you can describe and audit. Rukmini got her date, a week later than she wanted, with the question most likely to sink the deal already answered.

## Common mistakes

- **Leading a company sale with consumer proof.** Pocketwise's conversion figures tell a bank nothing about its own customers. Offer a measured pilot on their data.
- **Writing an accuracy number into a contract.** You cannot keep a promise about a model on traffic you have not seen. Commit to the gate, the fallback and the measurement.
- **Treating the security review as paperwork.** For an AI feature it asks where data goes and whether it trains anything, and the PM owns those answers with engineering and compliance.
- **Reusing consumer consent for a company's customers.** Pocketwise's consent is scoped to its own users and conditional; a partner's customers need the partner's notice.
- **Pricing a company deal from the model line.** ₹0.0030 a transaction is the smallest cost in a B2B deal; pilots, reviews and account work are the larger ones.

## Try it

Dhruv Bhatia suggests a shortcut: launch a "Pocketwise for Business" self-serve plan for small firms, sign-up by card, ₹149 a month, so the company market can be served "the consumer way". Decide whether it is B2B or B2C in the sense that matters, and name the one thing you would check first.

**Expected result:** it is closer to B2C. A sole trader buying by card is a person deciding alone in a session, with no buying group and no security review, so consumer proof and consumer support mostly apply. The thing to check first is R2's problem: business and personal cards in one list. A plan sold to small firms invites exactly the users a model trained on average consumers fails, so you check categorisation on business transactions before pricing it. If you reached "B2B, so we need a sales team", you classified it by the customer's label rather than by how the purchase happens. If you reached "B2C, ship it", you missed that the product's weakest segment is the one being targeted.

### The buyer map

```text
BUYER MAP                                          <deal or segment>, <date>
================================================================================
WHO PAYS           <person or organisation>   WHO USES <person or role>
BUYING GROUP       <each role who can stop it, and what each needs to see>
PROOF THEY ACCEPT  <experience / pilot on their data, with sample, bar, labeller>
DATA QUESTIONS     where processed | trains what | kept how long | deletion path
                   answered by <names>, open items <list>
WHAT WE COMMIT     <the gate, fallback and measurement - never a model figure>
SUPPORT SHAPE      <queue / named contact, response time, review cadence>
PRICE UNIT         <seat / transaction / outcome> covering <costs beyond the model>
```

## Recap

- Selling to a company and selling to a person differ on buyer, proof, cycle, security review and support, even when the model is identical.
- Companies want evidence on their own data: offer a priced pilot with the sample, the bar and the labeller agreed first, and promise the gate, never the model.
- The security review asks where data goes and whether it trains anything; Pocketwise's consent is scoped and conditional, with two conditions unmet, and covers none of a partner's customers.
- In a company deal the model line (₹0.0030 a transaction on the cost sheet) is the smallest cost; pilots, reviews and account work are larger.
- Every Pocketwise figure and the bank are illustrative.
