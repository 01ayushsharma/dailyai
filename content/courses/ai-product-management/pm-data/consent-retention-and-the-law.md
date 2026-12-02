> **Before you start:** read "Five questions that decide whether your data can carry the feature" first - this is the fifth question answered properly. Pocketwise and its figures are **fictional and illustrative**. Nothing here is legal advice: it describes what two published instruments say so that you can ask your own legal or compliance colleague a precise question, and every real decision belongs to them.

## Why this matters

You sent Shalini Iyer the permission question in week one, in writing, with a date. Module 1's suitability sheet had scored smart categorisation **1 of 2** on consent for one reason: the notice tells users their transactions are read so the app can sort and display them, and nobody has asked whether that covers training a model on the same rows.

Her answer is not yes and not no. It is a question back: which purpose, which data, kept for how long, and what happens when somebody withdraws. A PM who can answer those four in one paragraph gets a decision in a week; one who cannot gets a three-month review, and deserves it.

## The idea

A PM needs the same four things from each instrument: what makes a use lawful, what the user must be told, how long you may keep it, and what happens when they change their mind.

### India: the Digital Personal Data Protection Act, 2023

The **Digital Personal Data Protection Act, 2023** (Act No. 22 of 2023, published in the Gazette of India Extraordinary on 11 August 2023) calls the person the **Data Principal** and the company the **Data Fiduciary**.

**Section 4(1)** allows processing only for a lawful purpose, and only where the Data Principal has consented or one of the Act's "certain legitimate uses" applies. **Section 5(1)** requires a notice, accompanying or preceding the consent request, informing the person of the personal data and the purpose for which it is proposed to be processed. **Section 6(1)** sets what consent must be: "free, specific, informed, unconditional and unambiguous with a clear affirmative action", agreeing to processing "for the specified purpose", and - the clause to memorise - "limited to such personal data as is necessary for such specified purpose". **Section 8(7)(a)** requires erasure on withdrawal of consent, or as soon as it is reasonable to assume the specified purpose is no longer being served, whichever is earlier, unless retention is necessary for compliance with law.

Two more are worth knowing by number. **Section 6(4)** gives a right to withdraw at any time, with the ease of doing so "being comparable to the ease with which such consent was given". **Section 6(10)** puts the burden on the company: in a proceeding, the Data Fiduciary is obliged to prove notice was given and consent obtained.

The Act commences by notification under its own section 1(2), and the Digital Personal Data Protection Rules, 2025 were notified in November 2025, with the Press Information Bureau's published backgrounder describing an eighteen-month period for phased compliance. Which obligations bind your company on a given date goes to compliance, not to a course.

### Europe: the GDPR

**Regulation (EU) 2016/679** of 27 April 2016, the General Data Protection Regulation. **Article 3(2)** is the provision a company outside Europe reads first: the Regulation applies to a controller or processor not established in the Union where the processing relates to offering goods or services to people in the Union, or to monitoring their behaviour within it. Whether that describes your company is a question for your counsel. **Article 5(1)(b)** is purpose limitation: data collected for "specified, explicit and legitimate purposes" and not further processed in a manner incompatible with them. **Article 5(1)(e)** is storage limitation: kept in identifiable form no longer than necessary for those purposes. **Article 5(2)** makes the controller responsible for demonstrating compliance - the same burden the DPDP Act places at section 6(10).

Consent is defined at **Article 4(11)** as a freely given, specific, informed and unambiguous indication of the person's wishes. It is one of six lawful bases listed at **Article 6(1)**, at point (a), which is the fact most often missed in product meetings: under the GDPR consent is one route among several. **Article 7(3)** gives withdrawal at any time and says "It shall be as easy to withdraw as to give consent". **Article 17(1)(a) and (b)** give erasure where the data is no longer necessary for the purposes it was collected for, or where consent is withdrawn and no other legal ground applies. **Article 35(1)** requires an assessment before processing likely to result in a high risk to people's rights, "in particular using new technologies" - the phrase that makes it the provision an AI feature meets first; this module's Case File is a regulator requiring exactly that assessment.

### What both texts force you to decide

Read those provisions side by side and two questions fall out that you can answer for a feature in twenty minutes. **What is the purpose, stated specifically?** "Improving the product" is not a purpose in either text's sense; "sorting a user's transactions into categories so they can see their spending" is. Displaying and training are two sentences, and whether a permission written for one reaches the other is a question somebody has to answer rather than assume - which is why module 1's sheet scored consent 1 and not 2. **What is the minimum data that purpose needs, and for how long?** Ask of every field in the extract which words of the purpose require it.

### The four retention decisions you will be asked to sign

They arrive as separate tickets, months apart, and are one decision.

1. **The raw rows.** How long transaction records stay after a user stops using the product, and what ends that clock.
2. **The derived copies.** Training extracts, warehouse tables, the lake. Deleting a user from the product database and leaving them in four copies is the common failure, and it is a pipeline question with your name on it.
3. **The model.** What happens to a model trained on data you have since deleted. Whether a trained model holds personal data is a question for your counsel; the product answer is to know which versions came from which extract, and when, so the question can be answered at all. Module 3's Case File is worth re-reading - the Commission order attached to that settlement required deletion of the collected photos and videos and of any data, models or algorithms derived from them.
4. **Withdrawal, end to end.** Where it propagates, how long it takes, who can confirm it happened. The two texts set the user-facing bar in different words: DPDP section 6(4) asks for an ease "comparable to" the ease of giving consent, GDPR Article 7(3) that it "be as easy to withdraw as to give consent".

AI-specific regulation - risk classification, the EU AI Act, model cards and risk registers - is module 12's.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Asking compliance about a new feature | "Can we use our data for AI?" | "May we train a categorisation model on stored transactions and corrections, for sorting transactions, keeping extracts 18 months?" |
| The notice says data is used to show spending | Read "show" as covering training | Name the gap and propose the specific sentence you would add |
| Designing the consent screen | One box covering everything the company might do | One purpose per decision, each refusable, with the product still working where it can |
| Deletion is implemented | The user row is removed from the app database | A named list of every copy, with who deletes each and how long it takes |
| A retention period is set | "Seven years, to be safe" | "Eighteen months, because the model is retrained quarterly on the last four quarters" |
| Compliance says no to a use | Ask again later in different words | Ask what would have to be true, and whether a narrower purpose is a yes |

The row with an argument on both sides is the sixth. Asking again later is not only cynicism: circumstances change, and a no in December is sometimes a yes in June. What makes it the bad column is the rewording. If the facts have not changed and only the sentence has, you are shopping for a decision rather than seeking one - and that exchange is the record a regulator would read.

## Example

This fictional exchange is the following week, with Shalini Iyer, the compliance officer.

> **Shalini Iyer:** You asked whether we can train on transaction data. I cannot answer that. Which purpose?

> **You:** Sorting transactions into the ten categories the user already sees.

> **Shalini:** Then say it in those words, because the notice already tells users we read their transactions to sort and display them. Training a model to do the sorting is closer to that sentence than training a model to recommend products, and the distance is the whole question.

> **You:** Closer is not yes.

> **Shalini:** It is not. What I will not sign is an open permission. I will look at a specific one: this data, this purpose, this long. What is the extract?

> **You:** Merchant text, amount, date, the category shown, and the category the user corrected it to. No names, no account numbers.

> **Shalini:** And how long do you keep it?

> **You:** We have not decided. Arjun wants it indefinitely so models can be reproduced.

> **Shalini:** Then decide, because that is the part that turns a reasonable use into an unreasonable one. Give me a period with a reason attached to the purpose, not to convenience.

> **You:** Eighteen months. We retrain quarterly on the last four quarters, so eighteen covers the oldest set plus a comparison.

> **Shalini:** That I can work with. Two conditions. The notice gets a sentence saying the corrections improve categorisation, because users should not learn that from a press article. And withdrawal has to reach the extract, not just the app - tell me who does that and how long it takes.

> **You:** Arjun, and I do not know yet. I will come back with the number before anything is trained.

Nothing in that exchange was a legal argument and the decision still moved. What worked was replacing one unanswerable question with four answerable ones, and taking her two conditions as requirements rather than obstacles: a design task and a build task, both cheaper this week than in March.

## Common mistakes

- **Asking whether you "have consent".** The answer changes when the purpose, the fields or the period changes, so the question has to name all three.
- **Treating consent as the only route.** The GDPR lists six lawful bases at Article 6(1); the DPDP Act has consent plus certain legitimate uses at section 4(1). Which applies is your counsel's call, and asking beats assuming.
- **Writing a retention period with no reason.** Tie it to a retrain cycle, a dispute window or a requirement somebody can name, or you can neither defend it nor change it.
- **Implementing deletion in the product only.** Warehouse, lake, training extracts, backups. List the copies before you promise a user anything.
- **Reading the law yourself and forming a view.** Reading it is how you ask a good question. The answer belongs to the person who carries it.

## Try it

Dhruv Bhatia wants a Plus feature comparing a subscriber's spending with similar users in their city, and says the data is already there: the same transactions, aggregated, nothing personal shown.

Write the question you would send to Shalini, and name the part of your own plan you expect her to push back on.

**Expected result:** the question names a purpose, a dataset, a period and a user-facing behaviour, rather than asking whether something is allowed in general. A reasonable version: "We would use stored transaction amounts and categories from Plus users in one city to compute city-level averages per category, shown to Plus users as a comparison, with no individual transaction or user displayed, held for twelve months and recomputed monthly." Expect the pushback on **the purpose, not the anonymity** - comparing users is a new purpose however aggregated the output, and "nothing personal is shown" describes the screen rather than the processing behind it. Expect a second challenge on the city, where a thin category produces an average describing very few people. If your answer was that aggregation removes the question, notice the assumption: that a use is settled by what the user sees at the end, when both texts ask about the processing from the start.

### The permission ledger

One row per use of personal data. Written once per feature, reviewed when anything in the row changes, and kept where the next product manager will find it.

```text
PERMISSION LEDGER                                <product>, <date>, v<n>
================================================================================
USE          <one sentence: what we do, to what data, for whom>
PURPOSE      "<the specific purpose, in the words that would go in a notice>"
             <- "improving the product" is not a purpose. Name the user outcome
DATA         <field>, <field>, <field>        excluded on purpose: <field>
             each field answers: which words of the purpose need it?
ROUTE        consent  /  another basis our counsel has named: <which>
             confirmed by <name, role>, <date>, in these words: "<quote>"
WHAT THE USER IS TOLD
             where <screen or notice>, saying "<the sentence>"
             changed on <date>  /  CHANGE NEEDED: <the sentence to add>
================================================================================
KEEPING
  raw rows        <period>  because <reason tied to the purpose>
  derived copies  <extract / warehouse table / lake path>  <period>  <owner>
  models          trained from <extract id>, on <date>, versions <list>
  clock starts    <event>        clock ends        <event>
================================================================================
WITHDRAWAL AND DELETION
  the user withdraws by  <where, how many taps>   vs consenting: <how many>
  it reaches             <copy> in <time> by <owner>
                         <copy> in <time> by <owner>
  confirmed by           <who can state it happened, and from what record>
  what it does NOT reach <named>, because <reason>   <- say this out loud
================================================================================
OPEN ITEMS   <question>  owner <name>  due <date>
REVIEW WHEN  the purpose changes / a field is added / the period is reached
             / a new instrument commences          next review: <date>
```

## Recap

- Consent is a relationship between a purpose, a set of fields and a period, so "do we have consent" is never answerable and "may we do this, with this data, for this long" is.
- The provisions a PM quotes by number are sections 4(1), 5(1), 6(1), 6(4) and 8(7)(a) of India's Digital Personal Data Protection Act, 2023, and Articles 4(11), 5(1)(b), 5(1)(e), 6(1), 7(3), 17(1) and 35(1) of the GDPR.
- Four retention decisions arrive separately and are one: the raw rows, the derived copies, the models trained from them, and what a withdrawal reaches end to end.
- Read the texts to ask a precise question, never to answer one. The decision belongs to the person in your company who owns it, and this lesson is not legal advice.
