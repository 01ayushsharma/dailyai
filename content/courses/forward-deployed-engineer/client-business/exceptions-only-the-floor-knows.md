> **Before you start:** read the previous lesson first - this one decides what is allowed to become a row in `policy_rules` at all. Kestrel, its staff and its cases are **fictional**. No code here; the artefacts are a register and a routing decision. For the Python behind the rules table, [python-for-ai](#/item/python-for-ai) covers the floor.

## Why this matters

By week seven at Kestrel your rules table is complete against the policy documents. Every clause in `kw-billing-policy-v4.pdf` that moves money has a row, a test and a worked example. It is correct, it is reviewable, and Eleni Marchetti has initialled it.

It is also wrong about roughly one dispute in eight, and the people who could have told you that have been sitting forty feet away since January. Dev Okonjo has been answering these contacts for fourteen years and has a private procedure for the house where the meter is under a parked car, the flat where two premises share one supply, and the account where the reading always comes from the daughter rather than the holder. None of that is written anywhere, because it is informal practice: what happens when policy meets the actual housing stock of a region.

Those cases are not rare in aggregate, and they are exactly the ones where an automatic decision does the most damage. The engineering question is not how to handle all of them. It is which ones your software is allowed to decide, which ones it must hand to a person, and which ones you are going to write down and refuse.

## The idea

Policy documents are written forwards, from principle to case. Front-line practice runs backwards, from the case that arrived to whatever the agent could defensibly do. The gap between the two is where every expensive surprise in this kind of project lives, and it is held entirely in the heads of people whose job title does not include the word "requirements".

So you go and get it, and then you do something disciplined with it, because the raw material is dangerous. **An exception described by one agent is a hypothesis, not a requirement.** It is true that it happened. It is not yet known how often, whether the data can even detect it, or whether anyone at the client will own the rule you are proposing to write.

### Harvesting: the last ten, not the workshop

Do not run a workshop called "edge cases". You will get the memorable ones, which are the rare ones, and you will get them performed for an audience.

Sit next to somebody doing the work and ask a narrower question: in the last ten of these you handled, how many did you deal with the standard way? Then take the ones that were not standard, one at a time, and ask three things - what did you actually do, how often does this turn up, and what happens if you get it wrong? The third question is the one that sorts the list, because an exception where the recovery is a phone call is a different object from one where the recovery is a complaint to the regulator.

Then go and count. Ask Maja Thornbury for the count, or count it yourself in `contacts` and `bills`. About half of what you are told happens "all the time" turns out to be a handful of cases a year, and one thing mentioned in passing turns out to be four hundred.

### Three buckets, and only three

Every harvested exception goes into exactly one of these before you write a line of code.

**It becomes a rule** only if all four of these hold: there is a written source or a named person willing to own it; it is decidable from data you actually have; it happens often enough to be worth the code and the test; and getting it wrong is recoverable. Fail any one of those four and the case does not get a row. Rules get a row in `policy_rules`, a test named after the case, and an owner.

**It becomes an escalation** when the case is real but one of those four fails - usually the data. The assistant detects the condition and routes the contact to a person with a reason attached, and the reason is the valuable part: "shared supply, consumption cannot be attributed to one premise" is a useful handover; a bare "needs review" is not. An **escalation route** is a named queue with a named owner, not a flag.

**It is refused, and recorded.** Some cases are too rare, too unverifiable or too consequential to automate inside twelve weeks. You write them in an **edge-case register** - one line each, with what it is, how often, who told you, what the current manual handling is, the decision, the reason, and who agreed. The register is not bureaucracy. It is the difference between "they never thought about deceased account holders" and "they considered it in week seven, decided it must never be automated, and Priya agreed", and you will need that difference at go-live.

### Why the long tail is seductive

Each exception costs about an hour. Six of them cost a week, and at the end of that week you have six rules with no owner, no source document and no test that anyone at the client can verify. Then the leaver takes the knowledge with them and you have six behaviours nobody can explain. The bar for a rule is deliberately high because the cost of a rule is not writing it - it is maintaining it after you leave.

### Earning the second conversation

Dev is sceptical of you in January and is the best source you have by March, and the mechanism is not charm. It is that you come back. You take one thing they told you, do something visible with it, and report back inside a week - "the shared-supply case you described: there are forty-one of them, it is going to a person every time, and here is the reason the agent will see." After that they will tell you the rest, including the things they have never told their own management.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Gathering edge cases | Book a workshop called "edge cases" with eight people | Sit with one agent and ask about the last ten they handled and which were not standard |
| An agent describes a case | Write it down as a requirement | Write it down as a hypothesis, then count it in the data before deciding anything |
| A case is real but the data cannot detect it | Add a heuristic and a confidence score | Make it an escalation with a stated reason, and record why the data cannot answer it |
| A case you will not handle | Leave it out and hope it does not come up | Put it in the register with the reason and the name of whoever agreed |
| An agent tells you something useful | Thank them and add it to your backlog | Come back inside a week with what you did about it, including if the answer was no |
| A rule nobody will own | Own it yourself so the project can move | Say out loud that an unowned rule is one you will delete before handover, and go and find an owner |

The fifth row is the uncomfortable one. Thanking somebody and adding it to the backlog is polite and perfectly normal behaviour, and it is also how you get one conversation with a front-line expert instead of ten. Coming back with "we counted it, it is forty-one cases, here is what we did" costs twenty minutes and converts a source into a collaborator.

## Example

This fictional exchange is week seven at Kestrel, sitting beside Dev Okonjo at the email queue.

> **You:** Last ten billing disputes you closed. How many went the standard way?
>
> **Dev Okonjo:** Six. Maybe seven.
>
> **You:** Tell me about one of the others.
>
> **Dev:** Tallow Row sort of thing - flat over a shop, one meter, two premises. The consumption is both of them together and neither of them will accept the split. I ring the landlord. It takes a fortnight and it is never clean.
>
> **You:** How often?
>
> **Dev:** Often enough that I know the landlord's number by heart. You want me to say a figure and I am not going to, because I will be wrong and then you will build something on it.
>
> **You:** That is fair. I will count it. If I come back and say it is forty cases a year rather than four hundred, does that change what you would want?
>
> **Dev:** It changes what I would want *you* to do about it. Forty, leave it alone and send it to me. Four hundred and somebody should be fixing the meters, not writing software about it.
>
> **You:** What about the ones where the reading comes from somebody other than the holder - a carer, a son?
>
> **Dev:** That is more common than the shop. And you have to be careful, because sometimes the reason the daughter is reading the meter is the reason the account is on the register in the first place.
>
> **You:** So if I can see that the account is on the priority services register, that is enough for me to route it to a person rather than draft anything?
>
> **Dev:** It is enough for me. But I will tell you now, I have heard this before. Somebody came in three years ago, took all this down, and I never saw it again. What happens to it this time?
>
> **You:** Three things, and you can hold me to the dates. I count the shared-supply cases and tell you the number by Thursday. The register case goes in as a rule this week, with your name on it as the person who gave it to me. And anything I decide not to handle goes on a one-page list with the reason, which I will put in front of you before I go anywhere near go-live.
>
> **Dev:** Thursday.

Three things to notice. Dev refused to give a frequency and was right to - a number invented under social pressure is worse than no number, and you would have built on it. The counting is yours to do and the offer to do it is what moved the conversation. Second, Dev's answer to "how often" was not about the number at all: at forty cases the answer is an escalation, at four hundred the answer is that somebody should fix the metering, which is a recommendation to Kestrel rather than a feature. That is a front-line expert handing you a scope decision, and you would not have reached it from a document. Third, the last exchange is the real one. Dev has been harvested before and nothing came back. The only available answer is three specific commitments with a date, and the date is Thursday because it has to be inside the week.

## Common mistakes

- **Treating one agent's account as a requirement.** It is a hypothesis with a sample size of one. Count it in the data before it earns a row.
- **Turning every exception into a rule.** Four conditions have to hold - owner, data, frequency, recoverability - and most exceptions fail at least one. The default answer is escalation.
- **Escalating without a reason.** "Needs review" wastes the agent's time twice over. The reason you detected is the thing worth passing on.
- **Leaving refusals unrecorded.** An undocumented decision not to handle something is indistinguishable from not having thought about it, and at go-live it will be read as the second.
- **Harvesting in a group.** Edge-case knowledge is personal and slightly embarrassing - it is what people do when the official answer does not work. It does not come out in front of a manager.
- **Never coming back.** The single biggest difference between an engineer the floor talks to and one they are polite to is whether the last thing they said produced a visible result inside a week.
- **Writing a rule nobody owns.** It will survive until the first time it is wrong, and then it will be yours, and you will not be there.

## Try it

Take a system you work on and find its three buckets. Sit with one person who handles the work and ask about the last ten cases they dealt with, then pull out the non-standard ones. For each, write down the case, your estimate of frequency, how you would actually check that estimate in the data, and which bucket it belongs in - rule, escalation or refused. Then name the person who would own it.

**Expected result:** you will have five or six cases, of which at most one qualifies as a rule and two or three are escalations. If more than half came out as rules, check the four conditions again - the usual failure is "decidable from data you actually have", where you have quietly assumed a field exists that only approximately means what you need. If every case came out as refused, you may be protecting yourself rather than the client: a register with nothing routed and nothing encoded is a list of things you did not do. And if you could not name an owner for any of them, you have found the real finding, and it belongs in your risks this week rather than in your register.

### The edge-case register

One page, one line per case, reviewed with the operational owner before go-live. Keep it in the client's documents, not your laptop.

```text
EDGE-CASE REGISTER - <client>, <product>, v<n>, <date>
Reviewed with <name, role> on <date>. Next review <date>.
--------------------------------------------------------------------------------
ID    CASE                     SOURCE      HOW OFTEN      DECISION    OWNER
                               <who told   <count, and    rule |      <named
                               you, when>  how measured>  escalate |  person at
                                                          refuse      the client>
--------------------------------------------------------------------------------
E01   <one sentence, the       <name>,     <n per year,   <bucket>    <name>
      case as the agent         <date>      from <query
      described it>                         or system>>
      CURRENT HANDLING  <what a person does today, in their words>
      IF WE GET IT WRONG <the recovery, and who sees it>
      REASON            <why this bucket - cite the condition that failed>
      ROUTE / RULE ID   <queue and reason text, or POL-<TOPIC>-<nn>>
      AGREED BY         <name>, <date>
--------------------------------------------------------------------------------

CONDITIONS A CASE MUST MEET TO BECOME A RULE (all four)
  1 a written source, or a named person willing to own it
  2 decidable from data we actually have today
  3 frequent enough to be worth the code and the test
  4 recoverable when it is wrong
```

## Recap

- The policy document and the floor disagree, and the disagreement is where automatic decisions do the most damage. Go and collect it deliberately.
- Harvest by asking one person about their last ten cases, not by running a workshop. Then count the frequency in the data rather than accepting an estimate.
- Three buckets only: a rule, an escalation with a stated reason, or a recorded refusal. A case must meet all four conditions to become a rule, and an unowned rule is one you will delete before handover, so find the owner first or route it to a person instead.
- Report back inside a week on anything a front-line expert gives you. That, and not rapport, is what turns a sceptic into your best source.
- Kestrel, its staff and all the cases above are fictional.
