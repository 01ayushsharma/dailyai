> **Before you start:** this course assumes you can already write Python, read SQL and call an HTTP API. Nothing here teaches those. It teaches what changes when you do them inside somebody else's organisation, on their network, against their data, with their staff watching.

## Why this matters

Most engineering jobs give you a backlog. Somebody else has already decided what the work is; your week is the distance between a ticket and a merged pull request, and you are measured on how much of that distance you cover.

A forward deployed engineer is not given a backlog. You are given a client, a budget of weeks, and a problem that nobody at the client has yet described correctly. Your week is spent partly writing code and mostly finding out what the code should be, proving it to people who are not obliged to believe you, and removing the obstacles that stop it reaching production inside an organisation whose rules you do not control.

That is a different job, not a softer one, and the hardest adjustment is the hour count. Walk into week one expecting thirty hours of coding and you will spend week two angry about meetings. Walk in expecting ten and you will plan the week properly and ship more than the engineer who expected thirty.

## The idea

A useful way to see the shape of the job is to account for the week honestly. Here is a real-shaped week one at **Kestrel Water** - the fictional regional water utility you will work with for the whole course, on behalf of **Ostrava Analytics**, the fictional vendor that employs you. Every organisation, person and figure in this course is invented.

**Monday.** You arrive on site. Your laptop cannot reach the Kestrel network, your visitor badge expires at 17:00, and the data you were promised in the sales call does not exist in the form it was described. You spend the morning meeting people and the afternoon raising access requests. Code written: none, and that is the correct outcome. The access requests you raise on Monday morning are the single highest-leverage thing you do all week, because every one of them has a queue in front of it.

**Tuesday.** You sit with the contact centre. Not a workshop, not a requirements meeting - a chair next to **Dev Okonjo**, a senior agent with fourteen years on the phones, listening to real customer contacts. You learn that the "high bill complaint" the brief described is actually four different problems wearing one label, and that agents have a private spreadsheet that does half of what you were asked to build. Code written: a few throwaway queries. Understanding gained: more than the rest of the week combined.

**Wednesday.** Access arrives for one of the three systems you asked for. You profile what you have been given, find that one column does not mean what its name says, and write it down. You demo nothing, because there is nothing to demo, and you send a short note saying so.

**Thursday.** The first slice. Four or five hours of uninterrupted building, which is the most you will get in a normal week, plus an hour explaining to **Noor Abubakar** in IT security why your laptop is talking to a cloud API at all.

**Friday.** A thirty-minute walkthrough with the sponsor, a written note, and the next week's asks. Then the part everyone skips: you write down what you learned about the business, in your own words, while it is fresh.

<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="wk-t wk-d">
<title id="wk-t">Where the hours go in a typical field week</title><desc id="wk-d">A rough split of a forty-hour week on site: about eight hours building, eight hours observing the work and talking to front-line staff, eight hours chasing access, data and approvals, six hours writing notes and updates, six hours in scheduled meetings and demos, and four hours unplanned - interruptions, corridor conversations and things that break.</desc>
<text class="d-label" x="20" y="20">ONE WEEK ON SITE, ROUGHLY</text>
<rect class="d-box good" x="20" y="36" width="150" height="46" rx="8"/><text class="d-txt" x="95" y="58">building</text><text class="d-sub" x="95" y="75">~8 h, rarely in one block</text>
<rect class="d-box alt" x="186" y="36" width="170" height="46" rx="8"/><text class="d-txt" x="271" y="58">watching the work</text><text class="d-sub" x="271" y="75">~8 h, front-line staff</text>
<rect class="d-box warn" x="372" y="36" width="190" height="46" rx="8"/><text class="d-txt" x="467" y="58">access, data, approvals</text><text class="d-sub" x="467" y="75">~8 h, mostly waiting on others</text>
<rect class="d-box" x="578" y="36" width="162" height="46" rx="8"/><text class="d-txt" x="659" y="58">writing</text><text class="d-sub" x="659" y="75">~6 h, notes and updates</text>
<rect class="d-box" x="20" y="100" width="150" height="46" rx="8"/><text class="d-txt" x="95" y="122">meetings and demos</text><text class="d-sub" x="95" y="139">~6 h</text>
<rect class="d-box" x="186" y="100" width="170" height="46" rx="8"/><text class="d-txt" x="271" y="122">unplanned</text><text class="d-sub" x="271" y="139">~4 h, and it is never zero</text>
<rect class="d-box good" x="372" y="100" width="368" height="46" rx="8"/><text class="d-txt" x="556" y="122">the week is won on the middle two boxes</text><text class="d-sub" x="556" y="139">access raised early, and the work observed first-hand</text>
<text class="d-label" x="20" y="180">WHAT THAT MEANS FOR PLANNING</text>
<rect class="d-box" x="20" y="194" width="350" height="44" rx="8"/><text class="d-txt" x="195" y="214">plan one build day, not five</text><text class="d-sub" x="195" y="231">and protect it like a deployment window</text>
<rect class="d-box" x="386" y="194" width="354" height="44" rx="8"/><text class="d-txt" x="563" y="214">every blocker is somebody else's queue</text><text class="d-sub" x="563" y="231">so join the queue on day one, not day four</text>
</svg>
</figure>

### The three loops you are always running

Underneath the calendar there are three loops, and a good week turns all three at least once.

1. **The understanding loop.** Watch the work, ask, write down what you learned, check it with the person who does it. This is the loop that decides whether the thing you build matters.
2. **The delivery loop.** Build the smallest honest slice, show it, get a reaction, change it. On a twelve-week engagement this loop should turn weekly, not fortnightly.
3. **The unblocking loop.** Identify what will stop you in three weeks' time - an access request, a security review, a decision nobody has made - and start it now. Everything in this loop is somebody else's queue, so it costs you a minute today and a week if you forget.

Junior field engineers run loop 2 only, then discover in week six that loop 3 was the schedule all along.

## Example

Loop 3, as it actually appears. This is a fictional exchange from Monday afternoon of week one.

> **From:** you (Ostrava Analytics)
> **To:** Maja Thornbury, Data Engineering, Kestrel Water
> **Cc:** Gaurav Lindqvist, Head of Digital
> **Subject:** Read access for the pilot - three tables, and one question
>
> Hi Maja,
>
> I am the engineer on the Waterline Assist pilot, on site Mondays to Thursdays until early April.
>
> Three asks, smallest first.
>
> 1. **Read-only** access for me to `accounts`, `bills` and `meter_readings` in the reporting replica - not production. If a named service account is easier than a human one, that works and I will use it from the start.
> 2. A sample export of 200 rows of `contacts` from the last 30 days, any format, redacted however you need. I want to see the shape, not the content.
> 3. One question, whenever suits: what feeds `meter_readings.source`, and is it set by the import or by the field app?
>
> If any of this needs a ticket rather than an email, tell me which queue and I will raise it myself - I would rather spend your time on question 3.
>
> Thanks,
> [you]

> **From:** Maja Thornbury
> **To:** you
> **Subject:** RE: Read access for the pilot - three tables, and one question
>
> Replica access needs a ticket (queue DATA-ACCESS) and Gaurav's approval on it, usually five working days. Raise it today and it lands before you need it.
>
> The sample export I can do Wednesday.
>
> Question 3 is the one you should be asking and the answer is not simple. Can we talk Wednesday after the export? Bring coffee.

Three things to notice. The ask is specific and small, so it can be granted without a meeting. It offers to absorb the client's process cost rather than add to it. And the question at the bottom, the one that sounds like an afterthought, is the one that uncovers a problem you will meet again in week four.

### What good looks like / what bad looks like

| Moment | Bad | Good |
|---|---|---|
| Monday morning | Open the laptop, start a Python project, wait to be told the requirements | Meet people, raise every access request you can name, and find out who approves what |
| The brief you were given | Take "they want a chatbot" as the specification | Treat it as a symptom, and go and watch the work that produced it |
| A blocker appears | Note it in your own backlog and raise it at the Friday meeting | Name the owner and start their process the same hour |
| Thursday's build | Five scattered hours between meetings | One protected block, with the meetings moved |
| Friday | Verbal update: "good progress, bit blocked on data" | A written note: what changed, what you learned, what you need, what you are worried about |
| End of week one | A prototype nobody asked for | A prototype nobody asked for, *plus* three access tickets in flight and a page of notes about how the business actually works |

The last row is the honest one. Building something in week one is fine, often good. Building something in week one *instead of* the other two is how engagements fail slowly.

## Common mistakes

- **Measuring the week in commits.** On site, a week with four commits and three unblocked approvals beats a week with forty commits and no access to real data.
- **Waiting to be unblocked.** Nobody at the client is tracking your blockers. If you do not chase, the ticket sits.
- **Saving up bad news for Friday.** Bad news ages badly. Say it on the day, in writing, to the person who can act on it.
- **Treating observation as a phase.** Sitting with front-line staff is not onboarding you graduate from; it is the input that keeps the build honest in week nine.
- **Letting meetings win by default.** If your build block is the only movable thing in the calendar, it will be moved. Put it in as busy time.
- **Writing nothing down.** The handover document in week twelve is written from these notes, and by week four you will have forgotten them.

## Try it

Take the last full week you worked and account for it in the six buckets from the diagram: building, watching the work, chasing access and approvals, writing, meetings and demos, unplanned. Then write the one-line Friday note you would have sent a client sponsor for that week.

**Expected result:** two things usually surface. First, "building" is smaller than you believed and "unplanned" is larger - which is why planning one protected build day beats planning five. Second, the Friday note is hard to write, because most weeks are not shaped around anything a sponsor would care about. If your note reads "continued working on the pipeline", that is the finding: nothing you did that week changed what the client can do, and in the field that is the only unit anyone counts.

### The template you can reuse on Monday

A field week has two artefacts. Keep both in one file per engagement.

```text
WEEK <n> PLAN - <client> - <your name>
Protected build block:   <day, 4 hours, in the calendar as busy>
Who I am sitting with:   <name, role, when>
Access or approvals to start this week (owner + queue):
  1. <ask> - <owner> - <queue/ticket>
  2. ...
Decision I need from the sponsor this week: <one>

FRIDAY NOTE - <client> - week <n>
What changed:     <one or two lines a sponsor can repeat to their boss>
What I learned:   <about the business, not about the code>
What I need:      <named person, named thing, by when>
What worries me:  <the thing you would rather not write down>
Next week:        <three bullets, no more>
```

## Recap

- The field week is roughly a fifth building; the rest is understanding the work, unblocking it, and writing it down.
- Three loops run every week: understanding, delivery and unblocking. The last one is invisible and sets your real schedule.
- Every blocker is somebody else's queue, so join the queue the hour you discover it.
- Protect exactly one build block a week and defend it like a deployment window.
- Finish every week with a written note: what changed, what you learned, what you need, what worries you.
