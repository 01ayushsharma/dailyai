> **Field Kit.** A template you can use on a real engagement on Monday, with a worked Kestrel Water version and a blank to copy. Everything about Kestrel is **fictional**. No code in this one - the artefact is the deliverable.

## Goal

Produce two things that fit on one side of paper each:

1. **The engagement one-pager** - sponsor, problem, measure, scope line, risks. The thing you pin above your desk and re-read when somebody asks you for something.
2. **The week-one plan** - every meeting to book and every access request to raise on day one, each with a named owner.

They take forty minutes to write and they decide most of the engagement. The one-pager stops scope drifting because you have written down what "done" means while you still have no reason to lie about it. The week-one plan stops week six being blocked, because every access request is somebody else's queue and queues start when you join them.

## Why these two, and not a project plan

A twelve-week engagement does not fail because nobody drew a Gantt chart. It fails in two specific ways, and these two pages are aimed at exactly those.

**Failure one: nobody ever agreed what success was.** In week eleven the sponsor says "we expected it to handle all the emails" and you say "we agreed the top two categories", and you are both remembering a conversation. The one-pager converts that conversation into a sentence with a number in it, and you send it to the sponsor in week one when agreeing is cheap.

**Failure two: you discover in week six that you needed something in week two.** Production access, a security review slot, a sign-off on personal data, a test account. None of these are hard; all of them take other people weeks. The week-one plan is a list of things you can start before you have any idea what you are building, because they are needed whatever you build.

## How to use it

- Write the draft on day one, from the brief and the kickoff.
- Walk it round in week one. Changes are the point: if the sponsor's problem sentence differs from the champion's, you have found something.
- Send it to the sponsor by the end of week one with "is this right?" - in writing, so there is a dated record of what you both thought.
- Re-read it every Friday. Three re-reads in a row where nothing changes usually means you have stopped talking to people.
- Reissue it when the measure or the scope line changes. It is a living page, not a contract, but every version is dated.

Keep both pages to one side each. If the scope section needs more than four lines you have not decided yet.

---

## The filled example: Ostrava Analytics at Kestrel Water

```text
ENGAGEMENT ONE-PAGER                                   v1 - 2026-01-12 - review weekly
================================================================================
CLIENT      Kestrel Water (regional water utility, ~1.1m household accounts)   [fictional]
VENDOR      Ostrava Analytics           ENGINEER  <you>, on site Mon-Thu
DATES       12 Jan 2026 - 3 Apr 2026 (12 weeks)
PRODUCT     Waterline Assist

WHO
  Sponsor (owns the outcome)     Gaurav Lindqvist, Head of Digital
  Champion (wants it to work)    Gaurav Lindqvist  ** same person - RISK, see R1 **
  Operational owner              Priya Dalgleish, Head of Customer Operations
  Security sign-off              Noor Abubakar, IT Security Lead
  Money sign-off                 Eleni Marchetti, Finance Controller
  Field impact                   Tomasz Brennan, Field Operations Manager
  My manager                     Serafina Oyelaran, Ostrava account lead

THE PROBLEM
  In their words: "our agents spend half their day on high-bill emails;
                   can your product just answer them?"
  In mine:        customers whose estimated bill is corrected by a real reading
                  receive one large bill, write in, wait, and write in again.
                  The cost is the repeat contact, not the first one.
  Not yet known:  what share of inbound contacts are repeats. MEASURED IN WEEK 2.

THE MEASURE THAT DECIDES SUCCESS
  Primary    repeat contacts on a billing dispute, per 100 disputes opened
  Baseline   to be measured from `contacts` over the last 90 days, week 2
  Target     agreed with Priya once the baseline exists - NOT BEFORE
  Who agrees it is true   Eleni Marchetti (she will recount it; let her)
  Guardrail  no increase in complaints upheld against Kestrel, and no increase
             in work orders raised per dispute

SCOPE LINE
  In       email and web-form contacts about billing disputes and suspected leaks;
           drafted replies an agent approves; work orders raised for a visit
  Out      phone calls; payment plans; anything that sends to a customer without
           an agent approving it; changes to the billing system itself
  Later    other contact categories, once the first two are measured

HARD LIMITS (written down in week 1, enforced in code)
  - refunds above £75 require a named human approver          (owner: Eleni)
  - any work order of kind 'safety' is reviewed by a person   (owner: Tomasz)
  - no customer-facing message is sent without agent approval (owner: Priya)

BY WEEK 12 THESE MUST BE TRUE
  1. Runs in Kestrel's environment, not my laptop
  2. A named Kestrel team can run, restart and troubleshoot it (runbook handed over)
  3. Noor's security review closed in writing
  4. Week-2 baseline and week-11 result, both reproducible by Eleni
  5. Nothing costing money or touching safety happens without a human

TOP RISKS
  R1  Sponsor and champion are the same person; if Gaurav moves, the mandate goes
      with him.  Mitigation: build a second relationship with Priya from week 1.
  R2  Data may not support the business case - `meter_readings.source` is not yet
      understood.  Mitigation: profile real rows in week 3, not week 8.
  R3  Security review has no booked slot and is on the critical path for go-live.
      Mitigation: ask Noor for the questionnaire in week 1 and book week 6 now.

OPEN QUESTIONS (owner, by when)
  Q1  What share of contacts are repeats?            Priya, week 2
  Q2  What sets meter_readings.source?               Maja, week 2
  Q3  Who approves go-live, and against what?        Gaurav, week 3
```

```text
WEEK-ONE PLAN                                          12 Jan 2026 - 15 Jan 2026
================================================================================
ACCESS AND APPROVALS - raise ALL of these on day one
 #  What                                   Owner      Route            Lead time
 A1 Site badge + Mon-Thu building access   Facilities reception form   same day
 A2 Read-only reporting replica:           Maja       ticket DATA-     5 working
    accounts, bills, meter_readings                   ACCESS, Gaurav     days
                                                      approves
 A3 Sample export, 200 rows of `contacts`, Maja       email            2 days
    last 30 days, redacted as they wish
 A4 Security questionnaire + a booked      Noor       email, then      questionnaire
    review slot in week 6                             calendar         now; slot wk6
 A5 Named test account + test premise in   Priya      service desk     3 days
    the non-production billing environment
 A6 Read access to the written billing     Priya      shared drive     1 day
    policy document (current version)
 A7 Confirmation of who may approve a      Eleni      email, in        this week
    refund and up to what amount                      writing

MEETINGS TO BOOK ON DAY ONE
 M1 Gaurav      30 min  kickoff: what does the board think it is getting?
 M2 Priya       60 min  the contact centre: volumes, repeats, what hurts
 M3 Dev Okonjo   2 x half-day  SIT WITH THEM on the phones and the email queue
                        (not a meeting - a chair next to them. Ask Priya first.)
 M4 Maja        45 min  the export, and what sets meter_readings.source
 M5 Noor        30 min  how a vendor system gets approved here, and by when
 M6 Tomasz      60 min  watch the work-order queue being dispatched
 M7 Eleni       30 min  the refund limit, and which numbers she trusts
 M8 Serafina    30 min  weekly, standing: what I owe Ostrava, and bad news early

DO NOT DO THIS WEEK
  - write production code
  - promise a date
  - agree a target before the baseline exists
  - fix anything outside the scope line, however small

END OF WEEK ONE, I WILL HAVE
  [ ] one-pager sent to Gaurav and Priya, in writing, asking "is this right?"
  [ ] every item A1-A7 raised, with a ticket number or a named person
  [ ] two half-days booked with Dev
  [ ] the security questionnaire in my hands
  [ ] a Friday note sent: what changed, learned, needed, worried about
```

---

## The blank you copy

```text
ENGAGEMENT ONE-PAGER                            v<n> - <date> - review weekly
================================================================================
CLIENT      <org, size, one line of what they do>
VENDOR      <your employer>              ENGINEER  <you>, <days on site>
DATES       <start> - <end> (<n> weeks)
PRODUCT     <name>

WHO
  Sponsor (owns the outcome)     <name, role>
  Champion (wants it to work)    <name, role>     <flag if same as sponsor>
  Operational owner              <name, role>
  Security sign-off              <name, role>
  Money sign-off                 <name, role>
  My manager                     <name, role>

THE PROBLEM
  In their words: "<quote the ask, exactly>"
  In mine:        <the problem underneath it, two lines>
  Not yet known:  <the thing you must measure before you believe either>

THE MEASURE THAT DECIDES SUCCESS
  Primary    <one number, with its unit and its denominator>
  Baseline   <value, or how and when you will measure it>
  Target     <value and date - blank until the baseline exists>
  Who agrees it is true   <name>
  Guardrail  <what must not get worse while the primary improves>

SCOPE LINE
  In       <three things>
  Out      <three things, including the tempting ones>
  Later    <the honest "not never, not now">

HARD LIMITS (written down, enforced in code)
  - <limit>  (owner: <name>)

BY WEEK <n> THESE MUST BE TRUE
  1-5. <checkable statements; at least one about who operates it after you leave>

TOP RISKS
  R1 <risk>  Mitigation: <action, this month, by you>

OPEN QUESTIONS (owner, by when)
  Q1 <question>  <name>, <week>
```

```text
WEEK-ONE PLAN                                   <dates>
================================================================================
ACCESS AND APPROVALS - raise ALL on day one
 #  What                 Owner     Route            Lead time
 A1 ...

MEETINGS TO BOOK ON DAY ONE
 M1 <name>  <mins>  <the question you need answered>
 M? <front-line staff>  <half-days>  SIT WITH THEM

DO NOT DO THIS WEEK
  - <the thing you will be tempted to do>

END OF WEEK ONE, I WILL HAVE
  [ ] ...
```

## Self-check

Before you call either page finished:

- [ ] The problem sentence contains **no solution**. If "chatbot", "model" or "dashboard" appears, you wrote an answer, not a problem.
- [ ] The measure has a **denominator** and a **named person who can recount it**. "Fewer complaints" is not a measure; "repeat contacts per 100 disputes, checked by Eleni" is.
- [ ] The target is **blank** if the baseline is not measured yet. An invented target is worse than none.
- [ ] The "Out" list contains at least one thing you genuinely want to build.
- [ ] Every hard limit names an **owner at the client**, not at your employer.
- [ ] At least one week-12 statement is about **somebody else operating it**.
- [ ] Every risk has a mitigation **you can start this month**, not "monitor closely".
- [ ] Every access item has an owner and a route; none says "ask IT".
- [ ] There is time booked **sitting with the people who do the work**, not just their managers.
- [ ] Both pages are one side each, and the sponsor has seen them in writing.

## Stretch goal

Write the version of the one-pager you would send the sponsor **if the measure comes back badly in week two** - the baseline shows repeat contacts are rare and the business case is weaker than the brief assumed. Keep the same sponsor, the same dates and the same budget, and change only the problem, the measure and the scope line.

**Expected result:** a page that still has a defensible reason to exist, or an honest recommendation to stop. Both are acceptable outputs and the second one is rarer and more valuable. What should *not* happen is a page where the target quietly becomes "agent handling time" because that number is easier to move - which is how a twelve-week engagement ends with a measured improvement in something nobody was worried about.
