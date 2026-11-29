> **Before you start:** this lesson assumes you have a baseline, or know why you do not have one yet; the previous lesson covers that. The acceptance checks written here are the ones the capstone in module 22 is graded against, so the format matters. Kestrel Water is **fictional**.

## Why this matters

No engagement loses its scope in one decision. It goes one reasonable request at a time, each of them small, each of them from somebody who has been helpful, each of them arriving in a corridor rather than a meeting.

Some way into the engagement you are working on four things nobody agreed to, the thing that was agreed is late, and the conversation about why has no document in it. Everyone present remembers a different version of what was promised, and all of them are remembering honestly, because a conversation in January is not a record.

Every scope dispute is an argument about a sentence that was never written. The sentences are cheap. There are three kinds: a check that can be true or false, a thing you have said you will not do, and the route by which that second kind can change.

## The idea

### In, Out, Later - and Out has to hurt

The **scope line** has three columns, and the useful discipline is that the Out column must contain at least one thing you genuinely want to build. If everything in Out is something you had no intention of doing, you have written a list of refusals rather than a decision.

**Later** is the honest column: not never, not now. It is what stops Out being read as a rejection of the person who asked. Each Later item carries the condition that would promote it - usually a measurement, a date, or somebody else's work finishing.

### An acceptance check is a check, not an aspiration

An **acceptance check** is a statement that a named person can evaluate as true or false, on a named date, without you in the room. That last clause is the whole test. If verifying it requires you to explain what you meant, it is not a check.

Compare. "The assistant drafts high-quality replies to billing contacts" cannot be evaluated by anyone. "On 26 March, for 50 contacts selected by Priya from the live queue, the assistant produces a draft for at least 45, and Priya confirms that no draft was sent to a customer without an agent pressing approve" can be evaluated by Priya, on that date, whether or not you are there.

Five or six checks is the right number for a twelve-week engagement, and they should cover four different kinds of thing. The product does what it is for. The measure moved, by the agreed method. Somebody at the client can operate it without you. And the hard limits held, demonstrated rather than asserted.

Here is the shape, for Kestrel, written in week two with the target left blank because the baseline is not agreed yet:

**AC1 - it does the work.** On 26 March, for 50 email and web-form billing contacts selected by Priya Dalgleish from the live queue, Waterline Assist produces a draft reply for at least 45, and for each one names the account, the last real meter reading and the policy rule it applied. Verified by: Priya.

**AC2 - the number moved.** The repeat-contact measure, computed by the agreed query over the pilot period and the equivalent earlier period, is reported by Eleni Marchetti on 1 April with both figures and the query that produced them. The target value is set once the baseline is agreed, with a stated margin. Verified by: Eleni.

**AC3 - they can run it.** On 26 March, a named Kestrel operator restarts the service, confirms it is healthy and resolves a seeded failure using only the written runbook, with no Ostrava engineer speaking. Verified by: the named operator and Ifeoma Vasquez.

**AC4 - the limits hold.** A test suite demonstrates that no refund above the policy ceiling can be decided, and that every decision under a rule carrying `requires_human` goes to a person regardless of amount. Demonstrated to Eleni Marchetti on 19 March; the two gates are shown to be independent.

**AC5 - security closed it.** Noor Abubakar confirms in writing that the security review is closed, with any conditions listed. Verified by: Noor, by 19 March.

Notice what each one contains: a date, a named verifier, an observable event, and no adjectives. Notice also that AC4 is written to prevent a specific misreading - module 1 fixed that a value ceiling and a review requirement are two independent gates, and an acceptance check written loosely is exactly how that teaching gets lost in delivery.

### A non-goal is a sentence you write on purpose

A **non-goal** is something you have decided not to do, written down, with a reason and a route. Not a gap in the scope: a stated decision.

Silence about something is read as "later, probably". A written non-goal is read as a decision, and the difference shows up when the person who wanted it asks about it in March.

Four properties make one work.

**It is specific.** "Phone calls are out of scope" is weak. "Waterline Assist will not read, transcribe or draft anything for telephone contacts; `phone_note` records are excluded from the pilot population" is a non-goal.

**It is plausible.** A good non-goal names something a reasonable person has asked for or would ask for. If nobody would ever have wanted it, writing it down achieves nothing.

**It carries a reason in one line.** Not a justification, a reason. "The transcript quality will not support it and obtaining it is a separate access request" is enough.

**It carries a route.** What happens to the person who wants it: who owns that problem instead, or the condition under which this could be reconsidered, with a date. A non-goal without a route is a refusal with extra words.

Four is a good number for a twelve-week engagement. At Kestrel they were: no telephone contacts; no message reaching a customer without an agent approving it; no changes to the billing system itself; and no automatic decisions on accounts flagged on the priority services register, which are routed to a person every time.

That last one makes the product worse and is correct anyway, and writing it in week two is much easier than agreeing it in week ten after somebody has seen a demo.

### The sentence that settles the argument later

One more sentence belongs on the page, and it is the one that does the work months afterwards:

> Anything not listed under In is a change request. A change request is not refused: it is sized, it names what will be dropped or delayed to make room, and it is decided by the sponsor in writing.

That sentence converts every corridor request from a test of your firmness into a process with a named decider. You stop being the person who says no and become the person who says "yes, and here is what it displaces", which the client is well equipped to answer, because trading things against each other is what managers do all day.

Module 17 covers change requests properly. What you need in week two is the sentence, in the scope note, agreed before anything is contested.

The note that carries it is a living page with dated versions, re-read every Friday. Three Fridays with no change usually means you have stopped talking to people, and a change with no new version number means somebody can later say they never saw it.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing scope | A paragraph describing what the system will do | Three columns - In, Out, Later - with something you want to build sitting in Out |
| Writing success | "Drafts high-quality replies and saves agents time" | "On 26 March, 50 contacts chosen by Priya, at least 45 drafted, verified by Priya" |
| Something you will not do | Leave it out of the scope note | Write it as a non-goal, with a one-line reason and a route for the person who wants it |
| A corridor request | "I will see if I can fit it in" | "That is a change request - who does it displace? Let us ask the sponsor in writing" |
| A request you could do in an hour | Do it; it is an hour | Do it only if it is In. If not, the hour is not the cost; the precedent is (module 1) |
| The measure target | Write a plausible number so the note looks finished | Leave it blank, in capitals, until the baseline is agreed |
| Reviewing the note | Keep it current in your head | A dated version, re-read every Friday, with the diff visible to the sponsor |

The fifth row is the uncomfortable one, and it is uncomfortable because the bad column is generous and the good column looks petty. The hour genuinely is an hour. What it buys is a standing expectation that the engineer absorbs small things, and after that every refusal is a change in behaviour that somebody has to explain.

## Example

This fictional exchange is Thursday of week two at Kestrel, in the corridor outside the field operations room.

> **Tomasz Brennan:** You are the one building the email thing. Can I ask you something while you are here?
>
> **You:** Go on.
>
> **Tomasz:** The work-order queue sorts by the date the job was raised. So a crew in the van gets jobs in the order they arrived, not the order that makes sense for where they are or what matters. My supervisors re-sort it by hand every morning on a whiteboard. You are in that system anyway. It would take you an afternoon.
>
> **You:** It probably would. I am still going to say no, and I want to give you something better than no.
>
> **Tomasz:** Everyone says that.
>
> **You:** Fair. Here is the specific reason. I leave on the third of April. If I change how your dispatch queue sorts, I have changed something your crews rely on every morning, and in April the person who understands why it sorts that way is on a train. That is a worse position than the whiteboard, because at least the whiteboard belongs to your supervisors.
>
> **Tomasz:** So it goes on a list somewhere and nothing happens.
>
> **You:** It goes on the scope note as a non-goal with your name against it, which means Gaurav sees it, and it says in writing that sorting the dispatch queue is a known problem this engagement is not solving. That is more pressure than it gets today. And there is a second thing I want, which is selfish: can I come and watch a morning dispatch? Half an hour, I say nothing. If what I build ends up raising work orders into your queue, I would rather find out from standing there than from a schema.
>
> **Tomasz:** Tuesday, quarter to seven. I will warn you it is not interesting.
>
> **You:** Tuesday. And one more thing - what would have to be true for the sorting to get fixed properly? Who owns that system?
>
> **Tomasz:** It is on the replacement list for next year. Which is why nobody will touch it.
>
> **You:** Then that goes in the non-goal too, with the date, because it changes the answer from "nobody cares" to "there is a plan and here is when".

Three things to notice. The refusal led with a reason that was about Tomasz's risk rather than about the engagement's budget, which is the only version of this argument that persuades an operations manager. The push-back - "everyone says that" - was accurate and deserved the specific answer it got rather than reassurance. And the exchange converted a refusal into two assets: a half-hour watching the dispatch, which is worth more to the design than the afternoon of work would have been, and a sentence in the scope note that puts somebody else's problem in front of the sponsor, which is the most useful thing a non-goal ever does.

## Common mistakes

- **Scope written as prose.** A paragraph cannot be checked against a request. Three columns can.
- **An Out list with nothing painful in it.** If you did not want to do any of it, you have not made a decision, and the first real request will find that out.
- **Acceptance checks with adjectives.** High-quality, reliable, intuitive and scalable cannot be evaluated by a named person on a date. Replace each one with an observable event.
- **No named verifier.** A check nobody owns is verified by whoever is in the room at the time, which in practice means it is verified by you, which means it is not verified.
- **Non-goals left as silence, or written with no route.** What you do not mention is heard as "later", so write it down with its reason; and a non-goal with no route reads as a refusal, after which the person who asked stops bringing you things - including the things you needed to hear.
- **Absorbing small requests.** The hour is not the cost. The precedent is, and module 1 named it: the first ticket you take is a precedent.
- **An undated scope note.** Without versions, nobody can show what changed, and the argument becomes a contest of memories.

## Try it

Take a project you are working on and write three acceptance checks for it in the format below, then one non-goal that you expect to be unpopular. Show the checks to somebody who is not on the project and ask them whether they could decide true or false without asking you a question.

**Expected result:** most first drafts fail that test on the first or second check, and the usual cause is an adjective rather than an event. Rewrite until each check names a date, a verifier and something observable. The non-goal is the harder half: if yours does not make you slightly uncomfortable to send, it is probably something nobody wanted anyway. The Field Kit later in this module assembles these pieces into the full scope note; this card is for drafting them one at a time.

### The acceptance check card

```text
ACCEPTANCE CHECK                                   <engagement> - AC<n>
================================================================================
  Statement     <what will be observably true>
  On            <date - inside the engagement, not the last day>
  Verified by   <NAME, role at the client - never you>
  How           <the exact action they take: run this, sample that, read this>
  Evidence left <what exists afterwards that a third party could inspect>
  Blank until   <if a value is not knowable yet, say so in capitals rather
                 than inventing a number>

  Self-test:  could the verifier decide true or false with me on a train?
              [ ] yes    [ ] no -> rewrite, the failure is usually an adjective


NON-GOAL                                           <engagement> - NG<n>
================================================================================
  We will not  <specific action, naming the data or system it would touch>
  Because      <one line - not a justification, a reason>
  Instead      <who owns this problem, or the manual thing that continues>
  Route        <condition or date under which it could be reconsidered,
                and who would decide>
  Raised by    <NAME - the person who wanted it, named on purpose>
  Dated        <date, version of the scope note it entered>


THE SENTENCE THAT GOES ON THE SCOPE NOTE
================================================================================
  Anything not listed under In is a change request. A change request is not
  refused: it is sized, it names what will be dropped or delayed to make room,
  and it is decided by <sponsor name> in writing.
```

## Recap

- Scope is three columns - In, Out, Later - and the Out column must contain something you want to build.
- An acceptance check names a date, a named verifier and an observable event, and can be decided true or false with you absent; write five or six, covering that it works, that the number moved, that somebody else can run it, and that the hard limits held.
- A non-goal is specific, plausible, reasoned in one line, and carries a route for the person who wanted it.
- Put the change-request sentence in the note in week two so later requests are priced rather than refused, leave targets blank in capitals until the baseline is agreed, and date every version - three unchanged Fridays means you have stopped talking to people.
- All Kestrel names, dates and systems here are fictional.
