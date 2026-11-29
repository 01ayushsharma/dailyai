> **Before you start:** this lesson follows module 1's week one and assumes you can already write the queries you will eventually need; if the Python and SQL are not comfortable, start with [Python for AI](#/item/python-for-ai). Everything about Kestrel Water is **fictional**.

## Why this matters

The brief Ostrava signed says Kestrel's contact-centre agents spend around half their day on high-bill emails, and that an assistant could answer most of them.

In week two you spend two days sitting on the contact-centre floor with a tally sheet. What you find is that "high-bill email" is four different problems wearing one label, that the ones taking the longest are not the ones arriving most often, and that the single biggest time cost is not writing the reply at all - it is the same customer writing in for the second and third time because the first reply did not answer the question they actually asked.

None of that is in any document at Kestrel. It is not hidden; nobody has had a reason to write it down. It is visible in about six hours to anyone willing to sit still, and it changes what you build. Two days of observation in week two is the cheapest week of engineering you will do all engagement, and it is cheapest because it is the week you do not write code.

## The idea

Observation is a technique with a method, not a soft phase before the real work. Three things make it work: you get a chair rather than a meeting, you count rather than remember, and you hold back the one question everyone wants to ask.

### A chair, not a workshop

A workshop gives you the official version of the work: how the process is supposed to go, described by people who manage it, in the words of the document that defines it. That version is useful and you should read it. It is not where the problems are, because every problem in it has already been solved on paper.

Sitting next to somebody doing the work gives you the unofficial version: the spreadsheet they keep because the system cannot do something, the three screens they move between, the knowledge they carry in their head about which accounts go wrong, the sentence they type forty times a day. You cannot get at any of that by asking, because it is not remarkable to the person doing it. They will only tell you about it after you have seen it and asked what it was.

Ask the operational owner, not the individual, for the time - at Kestrel that is Priya Dalgleish. Then ask the individual whether they mind, separately, and accept no for an answer. Sit slightly behind and to the side, where you can see the screen without being able to read the customer's personal data closely. Say at the start that you are not assessing them, and mean it; if your notes could be read as a performance review of a named person, you have written the wrong notes.

### Count, time, quote

Take three kinds of note, and keep them separate, because they get used at different moments.

**Counts.** A tally sheet with a row per category and a mark per contact. At Kestrel the useful rows turn out to be: estimated bill corrected by a real reading, suspected leak, meter reading disputed, payment difficulty, and everything else. Add two columns that matter more than the categories: is this the first time this customer has contacted us about this, and did it need somebody other than the agent to resolve.

**Times.** Not precise stopwatch work; wall-clock minutes are plenty. Time the handling of a contact end to end, including the parts that are not typing: looking something up, waiting for a screen, walking over to ask a colleague. Then time the other clock, the one nobody measures, which is the gap between a customer's first contact and the thing being finished.

**Quotes.** Write down, verbatim, the words people use. "A catch-up bill". "A true-up". "She is on the register". That vocabulary is the glossary you will need in module 14, and more immediately it is what makes your week-three demo sound like it was built by somebody who works there rather than by a vendor.

### The question you do not ask yet

Within an hour of sitting down you will want to ask: "would it help if the system drafted that for you?"

Hold it. Asking for a solution in hour one gets you a solution shaped by what the person imagines software can do, which is usually a faster version of the thing they already do. It also quietly commits you, because the moment you describe a feature on the floor, somebody repeats it to their manager as a promise.

Ask these instead, and ask them immediately after something happens rather than in a wash-up later. "What just happened there?" "Is that normal, or was that one unusual?" "What would have happened if you had not known that?" "How often is it that one?" And the one that produces the most: "what is the annoying part of that?" People are precise about annoyance and vague about requirements.

Save the solution question for the interviews in the next lesson, when you have something specific to put in front of them.

### Observation generates hypotheses; data tests them

Two days of sitting is a sample of two days, taken by one person who was not there at month end, during a week with no incident, in one team. It is not a measurement and you must never present it as one.

What it gives you is better than a measurement at this stage: it tells you which measurement to take. Your tally sheet says roughly one in three contacts looks like a repeat. That is not a number you put in a scope note. It is the reason you write a query against `contacts` next week to find out what the real proportion is over ninety days, which is the subject of the baselines lesson, and the reason you already know what "repeat" has to mean in the query, because you watched twenty of them.

Say this explicitly whenever you quote what you saw. "On the two days I sat with the team, around a third of billing contacts looked like repeats; I am measuring that properly this week" is a sentence that survives contact with Eleni Marchetti. "A third of contacts are repeats" is a sentence she will take apart, and she will be right to.

<figure class="diagram">
<svg viewBox="0 0 760 232" role="img" aria-labelledby="ob-t ob-d">
<title id="ob-t">One contact, watched end to end over five days</title><desc id="ob-d">A single billing dispute seen from the floor. Day one, the customer emails about a large bill and an agent replies in four minutes explaining how estimated readings work. Day three, the same customer writes again, because the question they asked was whether the reading was correct, not how estimates work; the agent now has to request a meter visit, which is a handoff to the field team. Day five, the customer writes a third time asking when the visit will happen. The four minutes of writing is the small cost; the two repeat contacts and the handoff are the large one, and neither of them appears in the handling-time report the contact centre runs.</desc>
<text class="d-label" x="20" y="20">ONE DISPUTE, AS WATCHED ON THE FLOOR</text>
<rect class="d-box" x="20" y="36" width="218" height="52" rx="8"/><text class="d-txt" x="129" y="58">day 1 - first email</text><text class="d-sub" x="129" y="76">reply written in ~4 minutes</text>
<line class="d-line" x1="238" y1="62" x2="278" y2="62"/>
<rect class="d-box warn" x="278" y="36" width="218" height="52" rx="8"/><text class="d-txt" x="387" y="58">day 3 - writes again</text><text class="d-sub" x="387" y="76">the question was never answered</text>
<line class="d-line" x1="496" y1="62" x2="536" y2="62"/>
<rect class="d-box warn" x="536" y="36" width="204" height="52" rx="8"/><text class="d-txt" x="638" y="58">day 5 - writes a third time</text><text class="d-sub" x="638" y="76">asking when the visit happens</text>
<text class="d-label" x="20" y="116">WHAT THE EXISTING REPORT SEES</text>
<rect class="d-box alt" x="20" y="130" width="340" height="44" rx="8"/><text class="d-txt" x="190" y="150">three contacts, ~4 minutes each</text><text class="d-sub" x="190" y="167">handled well, inside target</text>
<text class="d-label" x="400" y="116">WHAT SITTING THERE SEES</text>
<rect class="d-box good" x="400" y="130" width="340" height="44" rx="8"/><text class="d-txt" x="570" y="150">one unanswered question, twice repeated</text><text class="d-sub" x="570" y="167">plus a handoff to the field team on day 3</text>
<rect class="d-box good" x="20" y="186" width="720" height="34" rx="8"/><text class="d-txt" x="380" y="208">the cost is the repeat, so the measure has to count repeats, not minutes</text>
</svg>
</figure>

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Arranging the time | Book a 90-minute requirements workshop with three team leaders | Ask the operational owner for two half-days sitting with an agent, and ask the agent separately |
| The first hour | Explain what you are building so they understand the context | Say you are there to watch, say you are not assessing them, and then be quiet |
| Something odd happens | Note it and move on so you do not interrupt | Ask "what just happened there?" within ten seconds, while it is still on the screen |
| Taking notes | Write impressions into a document that evening | Keep a running tally, wall-clock times, and verbatim quotes, in three separate places |
| Hearing a good idea for a feature | Say "we could do that" to be encouraging | Write it down, say you will come back to it, and change nothing about what you have promised |
| Reporting what you saw | "About a third of contacts are repeats" | "On the two days I sat in, about a third looked like repeats; I am measuring it properly this week" |
| An agent shows you their private spreadsheet | Note it as a data quality problem to be replaced | Ask what it does that the system cannot, and keep the answer; it is the shape of the real requirement |

The last row is the honest one. Both responses treat the spreadsheet as significant. The difference is that one of them assumes the spreadsheet is the problem and the other assumes it is the specification, and over fourteen years of someone's working life the spreadsheet is usually the specification.

## Example

This fictional exchange is Monday of week two at Kestrel, in the operational owner's office, when you ask for the time.

> **You:** I would like two half-days sitting on the floor with an agent this week. Not a meeting - a chair next to somebody working through the email queue.
>
> **Priya Dalgleish:** I can do better than that. I will put an hour in with my three team leaders, they know the whole process, and you will get it all in one go rather than spread across two days.
>
> **You:** I would like that as well, and I will take it. But I need the two half-days separately, and I will tell you why. Your team leaders will describe the process as it is designed. I need the bit that is not designed - the workarounds, the lookups, the cases that do not fit a category.
>
> **Priya:** My agents are at ninety-four per cent occupancy. Two half-days of somebody sitting next to one of them is not free, and if I give you Dev you will get our most opinionated agent.
>
> **You:** Dev is who I would ask for. I am not going to slow anyone down - I will not ask a question while a customer is waiting, and I will take the half-days whenever they hurt least, including the quiet end of the afternoon. If it is costing you more than it is worth after the first one, stop me.
>
> **Priya:** Take Tuesday afternoon and Wednesday morning. One condition: I do not want my agents thinking they are being assessed, because that rumour travels faster than you do. Say that to the team yourself, at the start, out loud.
>
> **You:** I will. Can I also bring what I find back to the same people before it goes into anything written? If I have misread what I saw, I would rather Dev told me than Gaurav.
>
> **Priya:** That I like. Do that.

Three things to notice. The workshop was accepted rather than refused - taking both costs an hour and avoids a status argument you cannot win in week two. The cost objection was answered with a smaller commitment and an exit, which is almost always how you get a yes to something unusual. And the last exchange installed a review step that will be worth more than the observation itself, because it makes the front-line staff the check on your findings, which is also how they become the people who defend your work when you are not in the room.

## Common mistakes

- **Observing managers.** The person who describes the process is not the person who performs it. Both conversations are useful; only one of them shows you the workaround.
- **Taking impressionistic notes.** A paragraph written that evening is a memory. A tally sheet filled in as it happens is evidence, and it is the thing that tells you which query to write.
- **Asking "what would you want it to do" on the floor.** You will get a faster version of today. Ask what just happened and what the annoying part is, and save the solution question for a structured interview.
- **Quoting your sample as a measurement.** Two days is a sample of two days. Say so every time, or the first person who checks it will decide that everything else you say needs checking too.
- **Promising features in the corridor.** Anything you say on the floor is repeated upward as a commitment within a day. Write it down, promise nothing, and let the scope note do the committing.
- **Skipping the second visit.** One session shows you a day. The second shows you which parts of the first were typical, and that is where most of the value is.
- **Treating the private spreadsheet as a defect.** It encodes a real requirement that the official system does not meet. Understand it before you offer to replace it.

## Try it

Arrange to sit for two hours with someone who does the work your current project is meant to improve - at your own employer if you have no client to hand, in a team that is not yours. Use the tally sheet below. Take no more than one page of notes beyond it.

**Expected result:** you should come away with at least one thing that contradicts the official description of the process, and at least one piece of vocabulary you had not heard. If you come away with neither, the usual cause is that you spent the time explaining your project rather than watching; the fix is not a longer session but a quieter one. A second, smaller finding to look for: count how many times the person switched application to complete a single piece of work, because that number is usually higher than anyone's estimate of it and it is the clearest measure of friction you can take in two hours.

### The observation tally sheet

```text
OBSERVATION TALLY                <team> - <date> - <who I sat with>
================================================================================
Said out loud at the start: I am not assessing anyone; I am here to watch
the work.   [ ] done

COUNTS (one mark per item of work)
  Category                       Marks        First time?   Needed someone else?
  <category 1>                   |||| ||      4 of 6        2 of 6
  <category 2>                   ...
  <does not fit a category>      ...

TIMES (wall clock, nearest minute - five samples is enough)
  Item   Category        Hands-on   Waiting   Elapsed first contact -> finished
   1     <...>           <min>      <min>     <days, if known>

VERBATIM (their words, not mine)
  "<phrase>"                     <what it means, asked afterwards>

WHAT JUST HAPPENED (ask within ten seconds, note the answer)
  <event>                        <their answer>   <normal? y/n>

WORKAROUNDS SEEN
  <spreadsheet / note / habit>   <what it does that the system cannot>

APPLICATIONS SWITCHED TO COMPLETE ONE ITEM
  <count, and which ones>

QUESTIONS I DID NOT ASK (for the interview, not the floor)
  <...>

HYPOTHESES TO TEST WITH DATA (not findings - hypotheses)
  H1 <statement>                 <query or report that would test it, by when>
```

## Recap

- Two days of sitting with the people who do the work is the cheapest engineering week of the engagement, because it changes what gets built before anything is built; ask the operational owner for the time and the individual for their consent, say plainly that you are not assessing anyone, and then be quiet.
- Keep counts, wall-clock times and verbatim quotes separately; the quotes become your glossary and the counts tell you which query to write.
- Do not ask what the software should do while you are on the floor; ask what just happened, whether it was normal, and what the annoying part is.
- What you observe is a hypothesis, never a baseline: label the sample every time you quote it, and measure it properly afterwards.
- All Kestrel Water people, volumes and categories here are fictional.
