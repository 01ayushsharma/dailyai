> **Field Kit.** A template you can use on a real engagement on Monday, with a worked Kestrel Water version and a blank to copy. Everything about Kestrel is **fictional**. No code in this one - the artefact is the deliverable.

## Goal

Produce two artefacts, a fortnight apart in use and a page each.

1. **The discovery guide** - what you carry onto the floor: the opening you say out loud, the consent wording, eight questions that cannot be answered with a summary, and the three things you count while you are there. You write it once and reuse it at every client with ten minutes of editing.
2. **The scope note** - what discovery produces: the problem in their words and yours, the primary measure with its baseline, five or six acceptance checks written as checks, four non-goals, and the sentence that turns later requests into change requests.

The guide takes twenty minutes to adapt and is used in week two. The scope note takes an hour to draft, is sent to the sponsor at the end of week two, and is re-read every Friday for the rest of the engagement. Together they are the difference between an engagement that can be judged and one that can only be argued about.

The scope note is also the input to everything downstream: its acceptance checks are what the capstone in module 22 is graded against, and its baseline is what the value report at the end of the engagement compares to.

## Why this kit, not something heavier

The instinct at this point is a requirements document - thirty pages, numbered clauses, signed. Two specific failures make that the wrong instrument for a twelve-week engagement, and these two pages are aimed at exactly those.

**Failure one: the document is accurate and nobody can act on it.** A requirements specification describes what the system should do. It does not say who checks, on what date, with what in their hand, and it does not say what you will not do. So in week ten everyone is agreed on the document and in disagreement about whether the work is finished. The scope note has a verifier's name and a date against every check, which means somebody other than you can decide whether it is done.

**Failure two: the detail is collected before anybody knows which detail matters.** A heavy document front-loads precision, so it is written in week one from the brief, which is the moment you know least. Two days of watching the work will overturn parts of it, and a document that has been circulated for sign-off is expensive to overturn. The guide is designed to produce the finding; the note is designed to be revised when it does.

A third reason is quieter. A long document is read by nobody and a one-page note is read by everybody, and the entire value of the scope note is that the sponsor, the operational owner and the finance controller have each read the same sentences.

## How to use it

- **Adapt the guide the night before, not the morning of.** Replace the domain words with theirs. If you cannot name the item of work in their vocabulary, you are not ready to sit down.
- **Take the consent wording verbatim.** Say it out loud at the start, every time, including to people who clearly do not care. The one time it matters you will not know in advance.
- **Draft the scope note at the end of week two, not week one, and leave the target blank, in capitals.** Week one you have the brief, which is the ask; week two you have what you watched, which is the need. The note goes out with no target: the baseline is agreed first, with the person who will dispute it, and the target is added in a dated version afterwards.
- **Walk it round before you send it.** The front-line staff see it before the sponsor does. If what they told you has survived into the note in a form they recognise, they will tell you the next thing; if it has not, you want to know before it is in front of their boss.
- **Reissue, never edit silently.** Every version is dated and numbered, and the covering note says what changed. Three Fridays with no change usually means you have stopped talking to people.
- **Keep the non-goals when the note shrinks.** Under pressure the first thing people cut is the list of things you are not doing, which is the only part that ever gets quoted back.

---

## The filled example: Ostrava Analytics at Kestrel Water

```text
DISCOVERY GUIDE - CONTACT CENTRE          Kestrel Water - wk 2, 19-22 Jan 2026
================================================================================
WHO I AM SITTING WITH
  Dev Okonjo, senior agent (14 yrs)   Tue 20 Jan pm, Wed 21 Jan am
  Arranged with Priya Dalgleish (Head of Customer Operations), 19 Jan
  Dev asked separately and agreed, 19 Jan

SAY OUT LOUD BEFORE WE START (do not paraphrase)
  "I am an engineer from Ostrava, here for twelve weeks. I am not assessing
   you and nothing I write names an individual. I am trying to understand how
   billing contacts actually get handled so that whatever we build is worth
   having. If a customer's situation is sensitive, tell me to step away and I
   will, no explanation needed. Nothing a customer wrote goes into my notes -
   I record the shape of the case, never the content. If you would rather I
   did not do this today, say so and nothing happens."

RECORDING
  Not recording. Kestrel policy unconfirmed and Noor Abubakar has not been
  asked. Written notes only. Revisit in wk 4 if a transcript is needed, via
  Noor, and check with Kestrel legal before anything is recorded.

EIGHT QUESTIONS (ask about the LAST one, never the usual one)
  1. Tell me about the last high-bill email you handled. What arrived first?
  2. Walk me through what you did, in order, from opening it.
  3. And the one before that - was that one typical?
  4. When does that not work? What is the one you dread in the queue?
  5. What happens to this customer next? How does it end?
  6. Who else touches it before or after you?
  7. What do you do that is not in the process?
  8. What have I not asked that I should have?

  AFTER AN ANSWER: count to five. Say nothing. Let them add the rest.
  BANNED TODAY: "would it help if the system...", "so the real problem is...",
                any question with "usually" in it.

THREE THINGS I COUNT (tally as it happens, not from memory)
  C1  Category of each item         est. bill corrected | leak | reading
                                    disputed | payment difficulty | other
  C2  Is this the customer's first contact about this?     y / n
  C3  Did it need someone other than the agent to finish?  y / n
  Plus, once: applications switched to complete ONE item.

TIMES (wall clock, nearest minute, five samples is enough)
  Hands-on   Waiting   Elapsed from first contact to finished

VERBATIM BOOK (their words, exactly, meaning asked afterwards)
  e.g. "catch-up bill", "true-up", "she is on the register"

WHAT I WILL NOT DO TODAY
  - promise a feature, in the room or in the corridor
  - look closely at any customer's personal details on screen
  - quote anything I count here as a measurement

SAME DAY, BEFORE I LEAVE SITE
  [ ] write the summary in their words
  [ ] send it to Dev: "have I got this right?"
  [ ] list the hypotheses, and the query that would test each one
```

```text
SCOPE NOTE - WATERLINE ASSIST             v1 - 22 Jan 2026 - review each Friday
================================================================================
CLIENT   Kestrel Water          VENDOR  Ostrava Analytics    [all fictional]
SPONSOR  Gaurav Lindqvist, Head of Digital
OWNER    Priya Dalgleish, Head of Customer Operations
DATES    12 Jan 2026 - 3 Apr 2026

THE PROBLEM
  In their words  "our agents spend half their day on high-bill emails;
                   can your product just answer them?"
  In mine         customers whose estimated bill is corrected by a real
                  reading write in, are told how estimates work, and write
                  in again - because what they asked was whether the reading
                  is right, which needs a meter visit raised. The cost is the
                  second and third contact, not the first reply.
  Evidence        2 half-days on the email queue, 19-22 Jan. A SAMPLE, not a
                  measurement. Confirmed as recognisable by Dev Okonjo and by
                  Priya's three team leaders.
  Not yet known   the true repeat rate over a full billing cycle.

PRIMARY MEASURE
  Repeat billing-dispute contacts, per 100 billing disputes opened.
  A repeat = a billing-dispute contact from an account that already
  contacted us about a billing dispute in the previous 30 days.
  Population  email and web-form only; phone notes and test accounts out.
  Baseline    BEING MEASURED. 1 Oct - 31 Dec 2025, saved query, run by
              Eleni Marchetti and by me independently, compared 29 Jan.
              Eleni's monthly report uses a different definition; both
              figures and both definitions go in the note, by agreement.
  Open        the 30-day window may be wrong: Kestrel bills quarterly, so a
              dispute in Oct and again in Jan would count as two. Both
              windows to be computed on 29 Jan and the choice recorded in v2.
  Target      BLANK UNTIL THE BASELINE IS AGREED. Set with Eleni and Priya.
  Guardrails  G1 complaints upheld against Kestrel must not rise
              G2 work orders raised per dispute must not rise
              (both block the cheap way of moving the primary: visit everyone)

SCOPE LINE
  In     email and web-form billing disputes and suspected leaks; a drafted
         reply an agent approves; a work order raised for a meter visit
  Out    telephone contacts; payment plans; anything reaching a customer
         without an agent approving it; changes to the billing system
  Later  further contact categories, once the first two are measured
         a customer-facing version - a decision for summer 2026, with the
         pilot's own evidence, not a promise made now

ACCEPTANCE CHECKS
  AC1 26 Mar. For 50 billing contacts selected by Priya from the live queue,
      a draft is produced for at least 45, each naming the account, the last
      real meter reading and the policy rule applied.      Verified: Priya
  AC2 1 Apr. The primary measure is reported for the pilot period and the
      equivalent earlier period, by the agreed query, with both figures and
      the query attached. Target per the dated version in force.
                                                           Verified: Eleni
  AC3 26 Mar. A named Kestrel operator restarts the service, confirms it
      healthy and clears a seeded failure using only the runbook, with no
      Ostrava engineer speaking.           Verified: that operator + Ifeoma
                                                     Vasquez (IT Ops/Change)
  AC4 19 Mar. Tests demonstrate that no refund above the policy ceiling can
      be decided, AND that every decision under a rule carrying
      requires_human goes to a person whatever the amount - shown as two
      independent gates.                                   Verified: Eleni
  AC5 19 Mar. Security review closed in writing, conditions listed.
                                                           Verified: Noor

NON-GOALS (decided, not omitted)
  NG1 No telephone contacts: not read, transcribed or drafted for; phone_note
      records excluded from the population.
      Because  transcript quality will not support it and obtaining it is a
               separate access request with its own approval.
      Instead  unchanged; the existing phone process continues.
      Route    reconsider only after the email measure is proven; Priya.
  NG2 No message reaches a customer without an agent approving it.
      Because  every agent-corrected draft is also the evidence we would need
               before anyone could sensibly remove the agent.
      Instead  agents approve; corrections are collected as examples.
      Route    a decision for summer 2026, with the pilot's own data; Gaurav.
  NG3 No changes to the billing system itself.
      Because  it is a dependent system with its own release process and we
               leave on 3 Apr.
      Instead  we read from the reporting replica only.
      Route    not in this engagement. Raised by: Maja Thornbury.
  NG4 No automatic decision on an account flagged on the priority services
      register - routed to a person every time, whatever the amount.
      Because  these are the customers least able to absorb our mistake.
      Instead  flagged to an agent with the reason shown.
      Route    not for reconsideration in this engagement. Priya and Eleni.
  NG5 The dispatch queue is not re-sorted or otherwise changed.
      Because  crews rely on it daily and the engineer who changed it would
               be gone in April; the system is on the 2027 replacement list.
      Instead  supervisors' existing morning re-sort continues.
      Route    raised by Tomasz Brennan, 22 Jan; owner of the replacement
               programme to pick it up. Named here so it is visible.

THE SENTENCE
  Anything not listed under In is a change request. A change request is not
  refused: it is sized, it names what will be dropped or delayed to make
  room, and it is decided by Gaurav Lindqvist in writing.

RISKS CARRIED FORWARD
  R1 Sponsor and champion are the same person. Mitigation: a second
     relationship with Priya, from week one.
  R2 The measure depends on contacts.triage_label, typed by agents under
     time pressure, and the pilot itself changes how agents work. Mitigation:
     a hand-labelled sample in the final fortnight, by Priya's team, compared
     against the query. Owner: me, booked for wk 11.
  R3 Security review is on the critical path and has no slot. Mitigation:
     questionnaire requested from Noor in wk 1; slot booked for wk 6.

SENT
  v1 to Gaurav, Priya, Eleni, Noor, Tomasz - 22 Jan 2026, asking "is this
  right, and is anything in the Out list a surprise?"
  Shown first to Dev Okonjo and the three team leaders - 22 Jan, am.
```

---

## The blank you copy

```text
DISCOVERY GUIDE - <team or floor>               <client> - wk <n>, <dates>
================================================================================
WHO I AM SITTING WITH
  <name, role, years in the job>        <sessions: day + half-day>
  Arranged with <operational owner, not the individual's peer>, <date>
  <individual> asked separately and agreed, <date>
  <if anyone declined: note it, and find out quietly whether it was about
   you or about something happening in that team>

SAY OUT LOUD BEFORE WE START (write it as you will say it; do not improvise)
  "<who you are and for how long>
   <that you are not assessing them and name no individual>
   <what you are trying to understand, in their vocabulary>
   <the sensitive-case exit, offered before they need it>
   <what you will and will not write down about customers>
   <the refusal, offered explicitly, with no consequence attached>"

RECORDING
  <recording / not recording>  <whose policy applies, and have they been asked>
  <where a recording would live, and when it would be deleted>
  <check with the client's legal team before recording anything>

EIGHT QUESTIONS (each one about the LAST instance, never the usual case)
  1. <open the story: what arrived first>
  2. <the sequence, in order>
  3. <the one before that - was it typical>
  4. <the exception: when does this not work>
  5. <what happens next, after it leaves them>
  6. <who else touches it>
  7. <what is not in the process>
  8. <what have I not asked>

  AFTER AN ANSWER: <the silence rule, written down so you obey it>
  BANNED TODAY: <the solution question, the leading question, "usually">

THREE THINGS I COUNT (tally as it happens)
  C1 <the category, with its full list of values - including "other">
  C2 <the one yes/no that tests your main hypothesis>
  C3 <the one yes/no about handoffs or rework>
  Plus, once: <a friction count, e.g. applications switched per item>

TIMES  <which clocks, and how many samples>
VERBATIM BOOK  <their words; meaning asked afterwards, not guessed>

WHAT I WILL NOT DO TODAY
  - <the promise you will be tempted to make>
  - <the data you must not look at or copy>
  - <the sample you must not quote as a measurement>

SAME DAY, BEFORE I LEAVE SITE
  [ ] <the write-up, in their words>
  [ ] <sent back to them for correction>
  [ ] <hypotheses, each with the query that would test it>
```

```text
SCOPE NOTE - <product>                    v<n> - <date> - review each Friday
================================================================================
CLIENT <org>   VENDOR <yours>   SPONSOR <name, role>   OWNER <name, role>
DATES  <start> - <end>

THE PROBLEM
  In their words  "<the ask, quoted exactly, including the part you doubt>"
  In mine         <the need: a change in the world, with NO solution in it>
  Evidence        <what you watched or measured, and the size of the sample;
                   say plainly if it is a sample and not a measurement>
  Not yet known   <the thing that must be measured before either is believed>

PRIMARY MEASURE
  <one number, with its denominator, in one sentence>
  <the definition of the contested word in it, e.g. what counts as a repeat>
  Population  <in; and what is excluded, with the reason>
  Baseline    <value, or: BEING MEASURED - period, query, who runs it, when>
              <if two definitions exist, name both and who owns each>
  Target      BLANK UNTIL THE BASELINE IS AGREED
  Guardrails  G1 <what must not get worse>
              G2 <...>   (each should block a cheap way of moving the primary)

SCOPE LINE
  In     <three things>
  Out    <three things, at least one you genuinely want to build>
  Later  <not never, not now - with the condition that would promote it>

ACCEPTANCE CHECKS (five or six; a date, a verifier, an observable event)
  AC<n> <date>. <what will be observably true, no adjectives>
        Verified: <NAME at the client, never you>
  <cover four kinds: it works / the number moved / someone else can run it /
   the hard limits held, demonstrated rather than asserted>

NON-GOALS (a decision, not an omission; four is a good number)
  NG<n> <specific action, naming the data or system it would touch>
        Because  <one line - a reason, not a justification>
        Instead  <what continues, or who owns this problem>
        Route    <condition or date for reconsideration, and who decides>
        Raised by <name of the person who wanted it - name them on purpose>

THE SENTENCE
  Anything not listed under In is a change request. A change request is not
  refused: it is sized, it names what will be dropped or delayed to make
  room, and it is decided by <sponsor> in writing.

RISKS CARRIED FORWARD
  R<n> <risk>   Mitigation: <an action you can start this month>  Owner: <name>

SENT
  v<n> to <names>, <date>, asking "<the question you want answered>"
  Shown first to <the front-line people whose words are in it>, <date>
```

## Self-check

Hold each page against these before it leaves your laptop.

- [ ] The opening wording on the guide contains an explicit, consequence-free **refusal option**. If the person cannot say no without a reason, you did not ask for consent.
- [ ] Not one of the eight questions contains the word "usually", "typically" or "normally". Each one asks about a specific recent instance.
- [ ] No question proposes a feature. Search the guide for "would it help if" and for the name of your product; both should return nothing.
- [ ] The three counts include at least one that could **disprove** your current hypothesis. If every count can only confirm it, you are collecting support, not evidence.
- [ ] The problem sentence in the scope note contains **no solution**. If "assistant", "model", "chatbot" or "dashboard" appears in it, you wrote an answer.
- [ ] The evidence line says how big the sample was and whether it is a sample. "Two half-days" is acceptable; an unqualified percentage is not.
- [ ] The primary measure has a **denominator** and a written definition of its contested word ("fewer repeat contacts" fails; "per 100 disputes opened, where a repeat is ..." passes), and the target line is blank and says so in capitals unless a named person has agreed the baseline on a stated date.
- [ ] Every acceptance check has a **date, a named verifier who is not you, and an observable event**. Read each one and ask: could they decide true or false with me on a train?
- [ ] At least one acceptance check is about somebody else operating it, and at least one demonstrates a hard limit rather than asserting it.
- [ ] The Out list contains at least one thing you want to build, at least one non-goal names the person who asked for it, and every non-goal carries a route. A non-goal that ends after "because" is a refusal with extra words.
- [ ] The change-request sentence names a specific person who decides, not a role and not a committee.
- [ ] The note was shown to the front-line staff whose words are in it **before** it went to the sponsor, and the date of that is written down.

## Stretch goal

Change one premise and rewrite the scope note. Eleni Marchetti runs her monthly report over your 90-day window and gets a repeat rate roughly half of what your query produces. Both methods are defensible: hers counts contacts classified by the agent's team code, yours counts disputes classified from the text. Neither of you has made an error, and both numbers will be quoted at the end of the engagement by different people.

Produce v2 of the scope note, changing only the measure block and whatever the acceptance checks need as a result.

**Expected result:** a note that names one definition as authoritative for the engagement, with the reason, and commits to reporting both figures with both definitions every time either is quoted. AC2 should name who publishes which number. What should **not** appear is any of three things: a quiet switch to whichever definition is easier to move, a decision deferred until the end, or a new primary measure such as handling time, chosen because it avoids the disagreement. The third is the most tempting and the most damaging, because it ends the engagement with a measured improvement in something nobody was worried about.
