> **Before you start:** read "The safety review before you ship, and what changes when money or health is involved" first. This lesson describes regulation at a high level for product planning; **it is not legal advice**, and any real decision goes to legal or compliance. Pocketwise and its team are **fictional and illustrative**; the regulatory sources are real and named.

## Why this matters

An investor asks Rukmini Deshpande whether the EU AI Act applies to Pocketwise. She forwards it to you with one line: "yes or no by Friday?" You can answer it badly in two ways. Say "no, we are Indian" and you have given a legal opinion you are not qualified to give and that may be wrong. Say "that is for legal" and you have handed a lawyer a question with no facts attached, which costs a week and comes back as "it depends".

The useful answer sits between: you know enough about how the rules are shaped to describe each feature in the terms a lawyer needs, and to spot the proposal that changes the answer before anyone has built it.

## The idea

You do not need to know the law. You need to know the **shape** of the rules well enough to ask the right question about each feature, and to recognise which of your own artefacts already answers it.

### The EU AI Act sorts uses, not technologies

The EU's AI Act is **Regulation (EU) 2024/1689**. The European Commission's own summary page for it, read on 4 December 2026, describes four levels of risk, and the level attaches to **what the system is used for**, not to which model it runs.

- **Unacceptable risk: prohibited.** The Commission's page lists nine banned practices, including social scoring and harmful manipulation. Eight have applied since February 2025; the page records a ninth, added by later amendment, applying from 2 December 2026.
- **High risk: allowed, with heavy obligations.** The page lists areas such as employment, education, critical infrastructure and access to essential private and public services, and gives as its example "credit scoring denying citizens opportunity to obtain a loan". The obligations it lists include risk assessment and mitigation, data quality to minimise discriminatory outcomes, logging for traceability, detailed documentation, information to the deployer, human oversight, and robustness, cybersecurity and accuracy. The page dates these from 2 December 2027.
- **Transparency risk: disclose.** People must be told when they are interacting with a machine, such as a chatbot, and some generated content must be labelled. The page says these rules take effect in August 2026.
- **Minimal or no risk: no new rules.** The page's examples are spam filters and video games, and it says most AI systems in the EU fall here.

The Act also has separate rules for providers of **general-purpose AI models**, which the page says took effect in August 2025. Those mostly land on the model provider, not on a team that calls the model.

Two facts from that list matter most to a PM. The tiers sort **uses**, so one model can sit in two tiers inside one app. And the page shows the Act already changed by later amendment, so a date you quote in a plan needs the day you checked it beside it.

### Where Pocketwise's features sit, as questions for legal

Whether the Act reaches Pocketwise at all depends on facts like whether it serves people in the EU, which is a legal question. What you can do is prepare the map a lawyer would ask for.

| Feature | What it is used for | The tier it looks like | Question for legal |
|---|---|---|---|
| Smart categorisation | Sorting the user's own transactions | Minimal | Does the Act reach us at all, given where our users are? |
| Spending insights | Describing the user's own spending | Minimal | Same question |
| Ask Pocketwise | A chatbot answering questions about the user's money | Transparency: users told it is a machine | If the Act reaches us, is the disclosure we planned enough? |
| Bill-payment agent | Moving money on the user's behalf | Not settled here; module 15 owns it | Which payment rules apply, before anything else |

The table is not an opinion. It is the facts arranged so that legal's answer takes an hour rather than a week.

### India's approach

India has so far worked through existing law and sector regulators rather than one AI statute. Three sources carry most of the weight for a product like Pocketwise: the **Digital Personal Data Protection Act, 2023**, which module 4 covered; the **Reserve Bank of India**, whose directions bind lending and payments; and the **Securities and Exchange Board of India**, whose Investment Advisers Regulations, 2013 sit behind Shalini's line on advice. The Ministry of Electronics and Information Technology published the India AI Governance Guidelines in November 2025, and at the launch its Secretary said the focus remains on using existing legislation wherever possible. This is the area of this lesson most likely to have moved since it was written: read the ministry's and the regulators' current publications, and ask compliance what has changed, before any plan relies on it.

### The obligations that land on a PM

Read the Commission's list of high-risk obligations again and most of it is work this course has already given you an artefact for: risk assessment is the risk register, data quality is the slice sheet, documentation is the model card, human oversight is module 6's review clause, accuracy is module 8's eval. That is the practical reason to know the shape of the rules: a team that already keeps those artefacts is not starting from zero when a feature moves up a tier. The obligations that are genuinely new are the formal ones - conformity steps, registration, incident reporting to an authority - and those are legal's to plan, with you supplying the facts.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| "Does the AI Act apply to us?" | "No, we are an Indian company" | "Here is each feature, what it is used for and the tier it resembles; legal will tell us whether the Act reaches us" |
| Quoting a compliance date | A date from a blog post, undated | The date from the Commission's page or the official text, with the day you checked it |
| A feature changes what it is used for | Treat it as a copy change | Re-run the tier question, because the tier follows the use |
| Legal asks for documentation | Start writing it the week they ask | Hand over the risk register, the model card and the last eval run |
| India's rules come up | "India has no AI law, so nothing applies" | Name the data protection Act and the two sector regulators that already bind the product |
| Legal says "it depends" | Push for a yes or no | Ask which fact it depends on, and go and establish that fact |

The fifth row looks reasonable in both columns. It may well be true that there is no single AI statute; it does not follow that nothing applies, and the products that get into trouble are usually caught by the data protection law and the sector regulator they already knew about. Naming those is the honest answer and the more useful one.

## Example

This fictional exchange is the Thursday before Rukmini's Friday deadline, with Rukmini Deshpande, the CEO.

> **Rukmini Deshpande:** Yes or no. Does the EU law apply?
>
> **You:** I cannot give you that, and nobody on the product side should. I can give you the map legal needs to answer it, and I have it.
>
> **Rukmini:** Legal will take two weeks and send an invoice. The investor wants something tomorrow.
>
> **You:** Then tell the investor what we know: every feature we plan, what it is used for, and that the only one that resembles a regulated tier is the assistant, which carries a disclosure obligation if the Act reaches us at all.
>
> **Rukmini:** He did not ask about tiers. He asked whether we have a problem.
>
> **You:** We do not have a problem with anything we have planned. We would have one with something Dhruv floated last week: ranking users for partner loan offers. That looks like the Commission's own high-risk example.
>
> **Rukmini:** So the answer to the investor is "no problem with the roadmap", and the loan idea comes off the list.
>
> **You:** The loan idea goes to legal with the map before anyone scopes it. Off the list is your call, not mine.
>
> **Rukmini:** Send me the map tonight. I will take the loan idea to Shalini myself.

Rukmini's pushback - the investor wanted reassurance, not taxonomy - forced you to say what the map meant in one sentence, and that sentence surfaced the one proposal that would change the answer. You still did not give a legal opinion: you gave facts, a resemblance and a question, and left the decision about the loan idea with the person who owns the roadmap.

## Common mistakes

- **Answering a jurisdiction question yourself.** "We are Indian, so no" is a legal opinion. Prepare the facts legal needs and let them give the answer.
- **Classifying the technology instead of the use.** The same model sits in a minimal tier when it sorts transactions and in a high-risk tier if it scores creditworthiness. Re-ask the question whenever the use changes.
- **Quoting a date without the day you checked it.** The Act has already been amended since adoption. Cite the official page or text and the date you read it.
- **Assuming no AI statute means no rules.** A data protection Act and two sector regulators already bind a product like Pocketwise.
- **Writing documentation only when someone asks.** The risk register, model card and eval run are the documentation. Keep them current and the request costs an afternoon.
- **Accepting "it depends" as the end of the conversation.** Ask which fact it depends on, then establish it.

## Try it

Dhruv Bhatia proposes a Plus feature: using each user's spending pattern to show partner lenders' loan offers, ordered by how likely the user is to be approved. He calls it "a recommendations widget, basically marketing". Decide how you classify it before anyone scopes it, and what you do next.

**Expected result:** it is not marketing. Ordering users by their likelihood of approval looks like assessing creditworthiness, which resembles the Commission's own high-risk example, so if the Act reaches Pocketwise this one feature could move the product into the heaviest tier; that call is legal's. Separately, lending in India sits with the Reserve Bank's rules, and the offers involve a partner lender, so Shalini Iyer has a line here before any European question arises. What you do next is take it to Shalini and legal with the feature map, before anyone writes a ticket. Module 1's boundary applies as well: a model may be the last word on what a user undoes in a tap, never on anything that moves money or crosses a regulatory line. If you reached "minimal risk, it is a widget", you classified the screen rather than the use.

### The obligation map

One row per feature. Refresh it whenever a feature's use changes or a rule changes, and date both.

```text
OBLIGATION MAP                                       <product>, <date>
================================================================================
FEATURE          <name, as the user sees it>
USED FOR         <the decision or output, in one line - not the technology>
WHO IT AFFECTS   <users / people who are not users>
--------------------------------------------------------------------------------
JURISDICTIONS    <where users are>     reach confirmed by legal? yes / no / asked
TIER IT RESEMBLES   prohibited / high / transparency / minimal
                 source: <official page or text>, read on <date>
SECTOR RULES     <data protection law> / <financial or health regulator>
OUR ROLE         builds the system / uses someone else's / both
--------------------------------------------------------------------------------
ARTEFACTS READY  risk register <date>  model card <date>  last eval <date>
OPEN QUESTION    <the one fact the answer depends on>   asked <name>, <date>
CHANGES IF       <the proposal that would move this feature up a tier>
================================================================================
```

## Recap

- The EU AI Act (Regulation (EU) 2024/1689) sorts uses into four tiers - prohibited, high, transparency and minimal - and the Commission's summary page gives credit scoring as a high-risk example and dates the high-risk obligations from 2 December 2027, as read on 4 December 2026.
- The tier follows the use, not the model, so one product can sit in two tiers and a feature that changes its use must be re-classified.
- India works through existing law and sector regulators - the data protection Act, the Reserve Bank and the securities regulator - and its guidance is the part most likely to have moved; check current official publications.
- A PM's job is the map: each feature, its use, the tier it resembles and the one fact legal needs, with the risk register, model card and eval as ready documentation. Pocketwise is fictional; involve legal or compliance for any real decision.
