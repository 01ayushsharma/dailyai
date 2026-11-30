> **Before you start:** you can read a schema and write SQL against it - [Python for AI](#/item/python-for-ai) covers both. This lesson is about the fortnight before the schema is yours to read. All Kestrel Water data is **fictional**.

## Why this matters

For three weeks you have been building on a hand-made extract: three accounts, six meter readings, five bills. It was enough to demo a drafted reply in week three, and the limits label said so in capitals. It is not enough to tell Priya Dalgleish how many of her agents' January contacts the thing would have handled, because three accounts cannot answer a question about eleven thousand.

So in week four you ask for the real export. What usually happens next is the part nobody warns you about. You send a friendly message saying "could I get a dump of the billing tables", you get a reply four days later asking which ones, you answer, the file arrives in week six with half the columns renamed and ninety days of history instead of two years, and by then you have built a fortnight of work on a shape that does not exist. The request is not an administrative chore in front of the work. On a twelve-week engagement it is a week of the schedule, and how you write it decides whether that week is one or three.

## The idea

### The data request is a document, not a message

A **data request** is a one-page written document naming exactly what you want, in what shape, for how long, and why. It is not a chat message, because the person approving it is usually not the person you are chatting to, and a message cannot be forwarded to a security lead without you rewriting it anyway.

Eight things go on the page. **The tables and the fields**, named, column by column - not "the billing tables". **The period**, with both ends. **The expected volume**, because a number in your request is a number the data owner can sanity-check against their own system, and if your estimate is ten times out, one of you has misunderstood something worth finding out now. **A purpose for every field**, one short clause each. **The refresh**: once, nightly, or live. **The destination**: which machine, in whose estate, with what on it. **Who may see it**. **What happens to it at the end**, with a date.

The field-by-field purpose column is the one people drop and the one that gets the request approved. It turns an argument about whether you can be trusted into a list of eleven specific questions, most of which have obvious answers. It is also the first draft of the minimisation you will have to do anyway, which is the next lesson but one.

### Three ways it reaches you, and what each one costs

| | One-off export | Nightly extract | Live connector |
|---|---|---|---|
| Freshness | Stale from the hour it lands | Yesterday, every day | Now |
| Load on their systems | One query, out of hours | One job, out of hours | Yours, during their day |
| Who has to agree | The data owner | The data owner, plus whoever runs the schedule | The data owner, the network, and whoever owns the credential |
| Typical lead time | Days | A week or two | Weeks, sometimes the whole engagement |
| How it fails | It is silently out of date | The job stops and nobody notices | Your code hits their production database at the wrong moment |
| What you must build | Nothing | A check that today's file arrived | A timeout, a retry limit and a rate cap |

Ask for the **one-off export first and the nightly extract second**, and do not ask for the live connector in week four at all. The export answers "what is in here", which is the only question you have right now. The nightly extract is what the quality checks run against, and it is worth the extra fortnight because a file that stops arriving is a failure you can see. The live connector is a dependency on somebody else's production system during their working day, and until you can say what query you will run and how often, you are asking for a permission you cannot yet justify.

The one thing to ask for on day one, whichever shape you get, is a **sample of a hundred rows per table** before the full extract is built. It costs the data owner ten minutes, it arrives the same day, and it catches the four misunderstandings that would otherwise surface in week six.

### What you will actually get

Not what you asked for. Plan for it.

Columns get renamed on the way out, because the export is built by a script somebody wrote for a different purpose in 2021. Nulls arrive as empty strings, or as the word `NULL`, or as a single space. "All history" turns out to be whatever the warehouse retains, which is often a rolling window nobody has documented. Dates arrive in a local format for one table and ISO-8601 for another. A column you depend on is populated by a different system from the one you were told about, which is the subject of the next lesson. And one file will be smaller than it should be for a reason nobody has noticed yet.

None of that is incompetence. It is what happens to a system that has been in service for fifteen years and has been asked for a favour. Your job is to find it in the first hour rather than the fourth week, which is what profiling is for.

## Example

This fictional exchange is week four at Kestrel, by email, after you failed to get an answer in a corridor twice. **Maja Thornbury** owns the nightly exports and is part-time on this engagement.

> **From:** you, Ostrava Analytics
> **To:** Maja Thornbury
> **Cc:** Gaurav Lindqvist
> **Subject:** Data request: meter readings and bills, 24 months - one page attached
>
> Maja, the one-pager is attached and it is genuinely one page. The short version: six tables, the fields listed with a reason against each one, 1 February 2024 to 2 February 2026, to a folder on the Ostrava laptop you and Noor have already seen.
>
> I have put my own volume estimate next to each table (meter_readings about 26 million rows, bills about 4.4 million). If any of those is wildly wrong, that is the first thing I would like to know.
>
> Two asks, in order. First, a hundred rows per table, as a CSV, whenever is convenient this week - that is the one that unblocks me. Second, a full export when your queue allows, and a nightly file after that if we get as far as needing one.
>
> There is nothing urgent in this for you today. Tell me what is realistic and I will plan around it.

> **From:** Maja Thornbury
> **To:** you
> **Cc:** Gaurav Lindqvist
> **Subject:** RE: Data request: meter readings and bills, 24 months - one page attached
>
> The hundred rows I can do Thursday. The full export is a ticket, and my queue is five working days before I start, so realistically the week after.
>
> Three things on the page. You have asked for `holder_name`, `address`, `postcode`, `email`, `phone` and `date_of_birth` on `accounts`. I cannot send the last three without Noor, and I would rather you asked for them separately when you actually need them, because that request goes to a different place and will hold up everything else sitting behind it.
>
> Your row counts are the right order for bills. `meter_readings` is high: the warehouse keeps 36 months, but it was reloaded in October and I would not promise you anything consistent before then.
>
> The nightly file is fine in principle. It would be a CSV dropped to the landing folder at 02:30. I am not able to give you a view onto the live database, and please do not ask Gaurav to ask me, because the answer is the same and it will cost us both a week.
>
> One other thing. The export gives you what the warehouse holds, not what the meter said. Ask me before you build anything on `source` or `quality`.

Three things to notice. **You asked for less than you wanted, in an order.** Splitting the sample from the full export means you are working on Thursday instead of the week after next, and it costs the data owner ten minutes. **Your own volume estimate did the work.** Putting a number next to each table turned "send me the data" into a conversation where Maja could correct you, and she did: 36 months, reloaded in October, nothing promised before that. **The push-back is the useful part of the reply.** She refused the live view, refused three fields, named the queue length in working days, and told you in advance not to escalate round her. Every one of those is a fact you can plan with, and the last line is the one that will cost you a week if you ignore it.

## Common mistakes

- **Asking for everything because it is easier than deciding.** "Send me the lot" reads as "I have not thought about it", it attracts the longest approval path, and it hands you fields you then have to protect. Every field you did not ask for is a field you cannot lose.
- **Asking in a chat message.** It cannot be forwarded, approved or found again. Write the page, attach it, and keep the chat for "did you see it".
- **No volume estimate.** Without a number in your request, the data owner cannot tell you that you have misunderstood the grain of the table until the file is already built.
- **Treating the five-day queue as an obstacle.** It is the actual lead time of the actual organisation. Plan the fortnight around it, say so in the status note, and do not spend a day trying to shorten it by half.
- **Escalating round the data owner.** Asking the sponsor to lean on someone whose queue is genuinely full buys you nothing and costs you the one person who knows why the data looks like that.
- **Asking for the live connector first.** It has the longest lead time, the most approvers and the highest blast radius, and in week four you cannot yet say which query you would run against it.
- **Taking delivery without a sample.** A hundred rows on Thursday prevents the four wrong assumptions that would otherwise be found in week six, when they are a fortnight of work rather than an email.

## Try it

Write the data request for one table you would need at a client you know, on one page, with a purpose clause against every field. Then do the arithmetic: estimate the row count yourself, from something you already know about the business, and write it on the page next to the table name.

**Expected result:** the purpose column will stop you twice. You will find at least one field you put on the list out of habit and cannot justify in a clause, and you will find at least one field you need and had not thought of. If your volume estimate is within a factor of two of what comes back, you understand the grain of the table; if it is out by ten, you have misunderstood what one row means, and finding that out in an email is the cheapest it will ever be.

### The data request card

```text
DATA REQUEST                                   one page, and it is a document
------------------------------------------------------------------------------
TO                <data owner, by name>        RAISED  <date>
PURPOSE           <one sentence: what question this answers, not what you build>
PERIOD            <from> to <to>                 WHY     <why that window>

TABLES AND FIELDS
  <table>         est. <rows> rows             <where your estimate comes from>
    <field>       <one clause: why this field, for this purpose>
    <field>       <one clause>
    (a field with no clause does not go on the page)

SHAPE             [ ] 100-row sample, by <date>   <- ask for this first
                  [ ] one-off export              <- answers "what is in here"
                  [ ] nightly file at <time>      <- what the checks run against
                  [ ] live connection             <- not in the first month

DESTINATION       <machine, whose estate, whole-disk encryption yes/no>
WHO SEES IT       <named people, not "the project team">
NOT REQUESTED     <fields you deliberately left off, so nobody adds them back>
AT THE END        deleted on <date>, confirmed in writing to <name>
OPEN QUESTIONS    <the two or three things only the data owner can answer>
------------------------------------------------------------------------------
```

## Recap

- A data request is a one-page document naming tables, fields, period, volume, a purpose per field, refresh, destination, who sees it and the deletion date, with your own row estimate against each table; a chat message is none of those things.
- Ask for a hundred rows per table first, the full export second, the nightly file third, and the live connector not at all in the first month.
- What arrives will have renamed columns, empty strings for nulls, a shorter history than you asked for, and at least one column fed by a system nobody mentioned.
- The data owner's queue length, refusals and caveats are facts you plan around; the engineer who escalates over Maja loses the only person who knows why the data looks like that.
- All of the Kestrel Water material here is fictional, including the volumes and the exchange.
