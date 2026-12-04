> **Before you start:** read "Ranking the shortlist: value, effort, customer impact - and the flags" first. Pocketwise, its team and every figure here are **fictional and illustrative**; the industry descriptions are general patterns, not legal advice.

## Why this matters

A categoriser that sorts card transactions for Pocketwise users is, underneath, a model that reads a short piece of messy text and assigns it to one of a fixed set of labels. The same shape sorts insurance claims, hospital referral letters, product returns, citizen complaints, security alerts and grant applications. Product managers who move between industries, or whose product starts selling into a new one, tend to assume the model is the hard part to carry across. It is the easy part. What changes from one industry to the next is where the data comes from, who must approve the feature, what a wrong answer costs and who pays - and a product that ignores those four ends up forked into six products nobody can maintain.

## The idea

Treat a model as constant and ask four questions of each setting it enters. The answers tell you what to configure, what to build once and what you cannot sell there at all.

### The four questions

**Data:** whose data is it, how sensitive, and can it leave the customer's systems? **Approval:** who outside your team must say yes before it runs - a regulator, a clinical committee, a procurement board, a security review? **Error cost:** what does one wrong label do, and to whom? **Buyer:** who signs, and are they the same people who use it?

### Six industries, one model

| Industry | Data | Approval | Error cost of one wrong label | Buyer |
|---|---|---|---|---|
| Finance | Personal financial records; tight rules on use and sharing | Compliance and, for some uses, the financial regulator's rules | Usually a tap; high where the label drives credit, fraud or payments | Consumer, or a bank's product and risk teams |
| Healthcare | Health records, among the most protected data there is | Clinical safety review; medical-device rules where it informs care | A delayed referral or wrong triage can harm a patient | Hospital or insurer; the clinician is the user, not the buyer |
| Retail and goods | Orders, returns, product text; mostly commercial | Usually internal; consumer-protection law on claims made to buyers | A misrouted return or wrong refund; money, but recoverable | Operations or e-commerce lead |
| Government | Citizens' records; public-records and procurement rules | Procurement, audit, often a published assessment | A citizen's request sent to the wrong office, delayed or denied | A department, through a formal tender; the citizen never chooses |
| Security | Logs and alerts, often containing other people's data | Security architecture review; data often may not leave the network | A missed alert is a breach; too many false alarms and analysts stop looking | Security operations lead |
| Social impact | Beneficiary data with little budget to protect it | Funders and boards; ethics review where people are vulnerable | A wrongly rejected application can deny help to someone who needs it | A non-profit, often funded by a grant with reporting conditions |

Two patterns run down the table. **Error cost** is what moves the quality bar, and it varies more between industries than within them. **Buyer** moves everything else: when the buyer is not the user, as in healthcare and government, the feature is sold on assurance and evidence, and the user's experience is something you must argue for separately. Any real decision in one of these settings involves that industry's legal and compliance people; the table tells you which questions to bring them.

### Customer groups inside one product

A **customer group** is a set of users whose answers to the four questions differ enough from the rest that one configuration serves them badly. Pocketwise has at least one: R2, who keeps business and personal cards in one list. For R2, a supplier payment labelled Shopping is not a tap - it is a wrong number at tax time.

### Customise without forking

A **fork** is a separate copy of the product for one industry or group, maintained on its own. Forks multiply every fix. The alternative is **configuration**: one model and one codebase, with a small set of settings chosen per industry or group - the category list, the confidence threshold below which the fallback answers, the share sent to human review, the wording that explains a guess, and where data may be processed. Most of what differs between the six rows above is expressible that way. What is not - a medical-device approval, a rule that data never leaves the customer's network - tells you which markets need a separate decision, not a separate product.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A hospital asks about the categoriser | "It's the same model, it'll work" | "Same model; here is what changes - data, approval, error cost, buyer - and what we would need from your clinical safety team" |
| Setting the bar for a new industry | Reuse Pocketwise's bar | Set it from that industry's error cost, on a sample of its own data |
| R2-type users complain | A separate "business edition" app | A business-category setting and a stricter fallback threshold for that group |
| Data may not leave a customer's network | "We'll make an exception" | "Then that market needs a hosting decision first; it goes in the blocked lane" |
| Selling into government | Demo the user interface | Bring the evaluation, the audit trail and the fallback; the citizen is not in the room |
| A sixth vertical asks for its own categories | Fork the category code | Add a category list to the configuration |

The first row is the one most people get half right. "It's the same model" is true, and the bad column says it confidently. It is still the wrong answer, because it treats the model as the product; the good column names the four things that will decide whether the hospital can use it at all.

## Example

This fictional exchange is a product review with Tara Mukhopadhyay, the data scientist, about R2's customer group.

> **You:** I want a business-category setting for users like R2. Same model, a few extra labels, a stricter threshold.
>
> **Tara Mukhopadhyay:** And how will you know it works for them?
>
> **You:** We'd check the eval sheet.
>
> **Tara:** The sheet has 500 November transactions labelled into ten personal categories. How many are business expenses?
>
> **You:** We didn't label for that.
>
> **Tara:** Then the 72.4 per cent tells you nothing about this group. You'd be configuring for people you've never measured.
>
> **You:** So no setting until we measure.
>
> **Tara:** A setting you can't evaluate is a fork with better manners. Label a slice from business-card users first.
>
> **You:** How big?
>
> **Tara:** Ask me when we know how many users have business cards. I won't size a sample for a population nobody has counted.

Tara's pushback changed the order of work: the setting waits for a labelled slice, and the slice waits for a count of the group. What held was the configuration approach itself; she did not ask for a separate product. What changed was that a customer group became something you measure before you serve, which is the same rule you applied to the industries.

## Common mistakes

- **Carrying the bar across industries.** A threshold set for a tap-to-undo error is wrong where a label delays a referral. Set the bar from each setting's error cost.
- **Pitching the model to a buyer who is not the user.** In healthcare and government, the buyer needs assurance and evidence first. Bring the evaluation and the fallback.
- **Forking for each vertical.** Every fix then ships six times. Put the differences in configuration and keep one codebase.
- **Treating a hard constraint as configurable.** Data that may not leave a network, or an approval regime, is a market decision, not a setting.
- **Serving a customer group you have not measured.** An overall figure hides groups the sample never contained. Label a slice before you configure for them.

## Try it

A cooperative bank asks whether it could offer Pocketwise's categorisation to its own members inside the bank's app. Using the four questions, decide what you would say yes to now, what you would need first, and what you would not commit to.

**Expected result:** yes to a conversation and a pilot on the bank's own data; nothing about quality until that is measured. You need first: where the bank's transaction data may be processed, which is Shalini Iyer's and the bank's compliance team's question; who in the bank approves a model touching members' records; and a labelled sample of the bank's transactions, because Pocketwise's 362 of 500 says nothing about its merchant mix. Do not commit to Pocketwise's own figure or to a bar before that sample exists. If you reached "yes, it's the same model", you carried a measurement across a boundary it does not cross. If you reached "no, banks are too regulated", you refused a setting the four questions could have scoped.

### The setting-fit sheet

```text
SETTING-FIT SHEET                                  <model>, <date>
================================================================================
SETTING            <industry or customer group>
DATA               whose / sensitivity / may it leave their systems: y / n
APPROVAL           <who must say yes, outside our team>
ERROR COST         <what one wrong label does, and to whom>
BUYER vs USER      buyer <role>  user <role>  same? y / n
MEASURED ON THEM?  <labelled sample: size, date> / not yet
CONFIGURE          categories <list> | threshold <value> | review <share>
                   | wording <one line> | processing location <where>
HARD CONSTRAINT    <anything a setting cannot express> -> market decision
VERDICT            configure / pilot first / blocked: <what clears it>
```

## Recap

- The model carries across industries; data, approval, error cost and buyer do not, and they decide what you can sell.
- Error cost sets the quality bar for each setting; a buyer who is not the user is sold on evidence and assurance.
- Customise through configuration - categories, threshold, review share, wording, processing location - rather than forking.
- A customer group inside your product is a setting too: measure it on its own labelled slice before you configure for it.
- Pocketwise figures are illustrative and the industry rows are general patterns; real decisions go to that industry's legal and compliance people.
