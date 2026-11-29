> **Before you start:** read the previous lesson first. You will need the six Kestrel tables from module 1, which are **fictional**, and in particular `bills.estimated`, `meter_readings.source` and `accounts.vulnerable_flag`. If the SQL in the examples is unfamiliar, [python-for-ai](#/item/python-for-ai) covers it.

## Why this matters

In week six at Kestrel you wrote a triage rule that routed anything on an estimated bill to a specialist queue. It looked correct against the data and it was correct against the data. On the floor it was wrong, because when Dev Okonjo says a bill is estimated they mean the customer sent in a reading nobody has verified, and when the billing system says `estimated = 1` it means no reading existed at all. Two populations with almost no overlap, one word, and a queue that filled with the wrong people for four days.

Nobody was careless. The word had drifted into two meanings years before you arrived, and both were correct inside the department that used them. What you were missing was not a definition, it was the knowledge that a disagreement existed. That is what a glossary is for in client work, and it is why the useful one is never the one the client already has.

## The idea

A client glossary is not a dictionary. A dictionary gives one meaning per word; your glossary's job is the opposite. **A glossary entry records who uses a term, what each of them means by it, what it maps to in the database, and where those three things disagree.** The disagreement is the valuable field. Everything else you could have guessed.

So an entry has a fixed shape, and you fill it from at least two departments before you call it done:

- **The term**, spelled the way people say it, not the way the schema spells it.
- **Who uses it** - a department and a named person, because terms belong to people.
- **What it means to them**, in their words, one sentence.
- **What it maps to in the data** - a table and a column, or "nothing", which is a finding in itself.
- **The disagreement** - the other meaning, and who holds it.
- **Owner and date** - a named person at the client who will adjudicate it, and when they last confirmed it.

The owner matters more than the wording. A glossary that you own is a document you maintain alone and nobody reads; a glossary where each term is owned by someone at the client is a document people correct, and corrections are the only output that proves it is being used.

### Where the collisions are

Three sorts of term collide, and you can go looking for them deliberately rather than waiting to be bitten.

**Words that mean a flag in one system and a judgement in another.** At Kestrel, *estimated* is the example above. *Closed* is another: an agent closes a contact when they stop working it, billing closes a dispute when it is resolved, and a crew closes a work order when the van leaves the site. Three events, three dates, one word, and if you report "time to close" without saying which, you will be challenged by whoever counts it differently.

**Words that are overloaded across departments.** *Priority* at Kestrel means an integer from 1 to 5 on `work_orders.priority` that decides dispatch order, and it also means the **priority services register** - the list of customers who need extra care, which lives in `accounts.vulnerable_flag` and has nothing to do with vans. A crew hearing "priority" thinks about a job; an agent hearing it thinks about a person. Either can be in the room when you say it.

**Words where the data has quietly stopped matching the name.** This is the most dangerous category because nothing looks wrong. `meter_readings.source` has a value `smart`, which every reasonable person reads as a reading taken by a smart meter. From week four at Kestrel you know that some of those rows are estimates, so the column name is a claim the data does not support. The glossary entry for that term should say so, in the entry, with the date it was confirmed and who confirmed it. Written there, the defect stays visible to everyone who looks up the word, including whoever replaces you.

One discipline holds all three together: **never invent a term**. If Kestrel has two words for a thing, pick the one used by the people who do the work, record the other as an alias, and use the chosen one everywhere afterwards - in code, in tickets, in the weekly note. A new word invented by the vendor is a fourth meaning, and you will be the only person who holds it.

### Collecting it without holding a workshop

You do not get a glossary by asking for one. You get it by writing down every word you had to ask about during normal work, then taking the list round. Keep a running page from day one and add a line whenever you stop and think "what do they mean by that?" - by week two you will have thirty terms and about six of them will turn out to be contested.

Then do three things, in this order. Take the list to the front line first, because the people on the phones hold the working meanings and will correct you cheaply. Take the contested ones to the system of record second - Maja Thornbury can tell you what the column actually contains, which is not always what it is called. Take the handful that still disagree to the person who owns the process, last, and ask them to pick. That is the only part that needs a meeting, and it is short, because you arrive with the disagreement already written down.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| You hear an unfamiliar word in a meeting | Infer it from context and carry on | Write it on your list; ask the quietest person afterwards what it means in their job |
| Two departments use a word differently | Pick the one that matches the database | Record both meanings, name who holds each, and ask the process owner to pick the one you will use in code |
| A column name no longer matches its contents | Note the defect in your own backlog | Write it into the glossary entry for that term, dated and attributed, so the next person finds it by looking up the word |
| Publishing the glossary | Attach a document to an email | Put it where their documents live, one owner per term, and ask three named people to correct it by Thursday |
| Nobody corrects it for three weeks | Assume it is agreed | Assume it is unread, and take two contested entries to their owners in person |
| The client has no word for something you need | Invent a clear one and use it | Say "we do not have a word for this" and ask the front line what they call it; use their phrase even if it is ugly |

The last row is the uncomfortable one. Your invented term really is clearer, and for a week it will work better. The cost arrives at handover, when the runbook uses a vocabulary that exists only in your head and the team that inherits it has to translate every page. Their ugly phrase is already in their tickets, their training and their heads.

## Example

This fictional email exchange is week seven at Kestrel, the morning after the glossary draft went round.

> **From:** you (Ostrava Analytics)
> **To:** Priya Dalgleish; Tomasz Brennan; Eleni Marchetti; Maja Thornbury; Dev Okonjo
> **Subject:** Kestrel glossary v0.2 - six terms, please correct me by Thursday
>
> Attached is the working glossary for Waterline Assist, v0.2, 24 February. Six terms are contested and I have written both meanings into each entry rather than choosing. Each term has a named owner; if you are the owner, please either confirm the entry or correct it in the document by Thursday 26 February. Corrections are the point - an entry nobody has touched is one I am guessing at.
>
> The three I most need settled are *estimated*, *priority* and *closed*. For *estimated* I have Dev's meaning (a customer reading we have not verified) and the billing meaning (`bills.estimated = 1`, no reading at all in the period) and the assistant currently uses the second, which I think is wrong for triage.

> **From:** Tomasz Brennan
> **To:** you
> **Cc:** Priya Dalgleish
> **Subject:** RE: Kestrel glossary v0.2 - six terms, please correct me by Thursday
>
> Your *priority* entry is going to cause an argument, so let me head it off. To my crews priority is the number on the job. It is 1 to 5, 1 is today, and it is the only thing that decides what order the van does them in. The register you are talking about is a customer thing. It is nothing to do with us and we do not see it in the dispatch screen.
>
> I am not going to use two words for one of them. If you want a different word, use it at your end and leave mine alone. And before you ask - no, I do not want the register showing in dispatch. That is more reading for a crew at six in the morning, and they already miss things.

> **From:** you
> **To:** Tomasz Brennan
> **Cc:** Priya Dalgleish
> **Subject:** RE: Kestrel glossary v0.2 - six terms, please correct me by Thursday
>
> Understood, and I will not change what dispatch calls things. The glossary now says *priority* means `work_orders.priority`, 1 to 5, owned by you, and the customer list is *priority services register* in full, owned by Priya, never shortened. The assistant will use your meaning in work orders and the full phrase everywhere else.
>
> Separately, and not for the glossary: you said crews already miss things at six in the morning. Can I come and watch a dispatch again this week with that in mind? I would rather find out what gets missed than guess at it.

Three things to notice. Tomasz pushed back on a document, which is the cheapest possible place to have that argument - the expensive version is the same disagreement surfacing in a screen a crew is using at go-live. The resolution was not a compromise wording: one meaning won for one context, the other got its full unambiguous phrase, and both have an owner. And the last paragraph takes the complaint he volunteered - crews miss things early in the morning - and converts it into an hour of observation, which is worth more than the glossary entry that started it.

## Common mistakes

- **Asking the client for their glossary.** You will get one, it will be three years old, and it will agree with itself, which is exactly the property you do not want. Use it as a source and build your own.
- **Writing definitions instead of disagreements.** An entry with one meaning and no owner teaches nobody anything. If you could have written it from the schema, it is not pulling its weight.
- **Letting the database win by default.** The column name is one department's opinion, frozen at the time the table was created. The front line's meaning is usually the operational truth.
- **Inventing a clearer word.** It is clearer for you and nobody else, and it costs you at handover when the runbook speaks a language the team does not.
- **Owning every term yourself.** You leave in twelve weeks. An unowned glossary dies the week after you do.
- **Treating silence as agreement.** Nobody correcting it for three weeks means it is unread. Take two contested entries to their owners in person and watch what happens.

## Try it

Pick a system you work on now and write six glossary entries in the shape above - term, who uses it, what they mean, what it maps to in the data, the disagreement, owner. Choose words you have heard in two different meetings. Then do the hard half: for each entry, name a real person who would adjudicate it, and send three of them the entry asking "is this right?"

**Expected result:** two or three entries will be easy and dull, and one will produce a reply that surprises you - most often a word where the column name and the operational meaning parted company some time ago and everyone has been quietly compensating. If all six come back confirmed with no changes, you picked words that were never contested; go back to your notes and find the ones you had to ask about twice. If you cannot name an owner for a term, that is a finding too, and it belongs in your risks rather than your glossary.

### The glossary entry card

One block per term. The page header goes at the top of the document, once.

```text
GLOSSARY - <client>, <product>, v<n>, <date>
Owner of this page: <your name, until handover; then <client name>>
Rule: each term has ONE owner at <client>. Corrections welcome and expected.
--------------------------------------------------------------------------------
TERM            <the word as people say it>
ALIASES         <other words for the same thing, and who says them>
USED BY         <department> (<name>), <department> (<name>)
MEANS           <one sentence, in their words>
IN THE DATA     <table.column, allowed values> | NOTHING - <why that matters>
DISAGREEMENT    <the other meaning, and who holds it>
WE WILL USE     <the chosen meaning, and in which contexts>
OWNER           <named person at the client>
CONFIRMED       <date> by <name>        STATUS  agreed | contested | open
NOTE            <anything the data no longer supports, dated and attributed>
```

## Recap

- A client glossary records disagreements, not definitions. The entry's most valuable field is the one that says who means something different.
- Go looking for three kinds of collision: a word that is a flag in one system and a judgement in another, a word overloaded across departments, and a column whose name the data no longer supports.
- Every term gets one named owner at the client, and you are not that owner, because you leave. Never invent a term either: use the phrase the people who do the work already use, and record the rest as aliases.
- Nobody correcting the glossary means it is unread, not agreed. Take the contested entries to their owners in person.
- Kestrel, its people and its data are fictional.
