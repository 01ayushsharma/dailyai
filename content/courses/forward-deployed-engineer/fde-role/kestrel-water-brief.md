> **Before you start:** nothing new is required. This lesson introduces the engagement you work on for the rest of the course, the people in it, and what must be true by the time you leave. Every organisation, person, figure and policy here is **fictional**.

## Why this matters

A course made of disconnected examples teaches you techniques and none of the judgement. Judgement comes from constraints that do not go away: the same sponsor who remembers what you promised in week two, the same dirty column that breaks your demo in week four, the same security lead who reads every answer you write twice.

So this course has one engagement, carried from here to the capstone. You are a forward deployed engineer at **Ostrava Analytics**, a fictional mid-sized AI vendor that sells an assistant platform to utilities and councils. You have been placed for **twelve weeks** at **Kestrel Water**, a fictional regional water utility with roughly 1.1 million household accounts. None of this describes a real company, utility, person, tariff, policy or regulation.

Everything you build lives in one Python package, `waterline/`, and it all runs offline against a deterministic scripted model. By the capstone you have a working system, a security answer set, a runbook, a handover pack and an engagement write-up you can talk about in an interview - because you built every layer of it.

## The idea

### The business, in plain terms

Kestrel Water bills households for water. Meters are read in four ways - by the customer, by a smart meter, by a visit from a field reader, or not at all, in which case the bill is **estimated**. When an estimate is wrong, the next real reading corrects it, and the correction lands on one bill. That bill is large, the customer writes in, and the contact centre has a problem.

On top of that, customers report leaks, dispute readings, and ask for help paying. Each of those contacts may need a field visit, which becomes a **work order** for one of **Tomasz Brennan's** crews. Today the contact centre reads every email by hand, looks up the account, the readings and the billing history in three screens, applies a policy document that lives on an intranet page, writes a reply, and - if a visit is needed - types a work order into a fourth system. Work orders reach the crews late. Customers write in again because nobody told them anything. Those repeat contacts are the number that hurts.

### What you are there to build

**Waterline Assist.** For one incoming customer contact it must:

1. Take the email or web form - **untrusted text written by a member of the public** - and turn it into a `contacts` record.
2. Pull the account, its meter readings and its billing history.
3. Decide what kind of contact this is, and whether the complaint is supported by the data.
4. Apply Kestrel's own written policy to produce a **decision**: an explanation, a correction, a refund, or a visit.
5. Draft a reply a human agent approves and sends.
6. Raise a prioritised **work order** when a visit is needed.
7. Leave a record of what it did, which rule it used, and who approved it.

Two constraints are set by the client and never negotiable by you. A refund above **£75** needs a human approver - that is **Eleni Marchetti's** limit, and it is a check in code, not a line in a prompt. And anything touching **safety** is always reviewed by a person, however obvious it looks.

<figure class="diagram">
<svg viewBox="0 0 760 252" role="img" aria-labelledby="kw-t kw-d">
<title id="kw-t">One Kestrel contact, end to end</title><desc id="kw-d">An email or web form from a customer becomes a contact record. The system pulls the account, its meter readings and its bills, applies the written policy and produces a decision. A gate in code then checks the decision: refunds of seventy-five pounds or less and non-safety outcomes go to an agent as a drafted reply; larger refunds and anything flagged safety go to a human approver first. Either way a work order may be raised for a field crew, and every step is recorded.</desc>
<defs><marker id="ah-kw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">WATERLINE ASSIST</text>
<rect class="d-box warn" x="20" y="34" width="140" height="50" rx="8"/><text class="d-txt" x="90" y="56">customer contact</text><text class="d-sub" x="90" y="73">untrusted text</text>
<rect class="d-box" x="180" y="34" width="150" height="50" rx="8"/><text class="d-txt" x="255" y="56">pull the account</text><text class="d-sub" x="255" y="73">readings, bills</text>
<rect class="d-box alt" x="350" y="34" width="150" height="50" rx="8"/><text class="d-txt" x="425" y="56">apply policy</text><text class="d-sub" x="425" y="73">rules, in code</text>
<rect class="d-box warn" x="520" y="34" width="220" height="50" rx="8"/><text class="d-txt" x="630" y="56">gate: £75 and safety</text><text class="d-sub" x="630" y="73">checked in code, not prompted</text>
<path class="d-line" d="M160 59H178" marker-end="url(#ah-kw)"/><path class="d-line" d="M330 59H348" marker-end="url(#ah-kw)"/><path class="d-line" d="M500 59H518" marker-end="url(#ah-kw)"/>
<rect class="d-box good" x="430" y="120" width="310" height="44" rx="8"/><text class="d-txt" x="585" y="140">within limit: drafted reply to an agent</text><text class="d-sub" x="585" y="157">the agent sends it, or edits it</text>
<rect class="d-box warn" x="430" y="178" width="310" height="44" rx="8"/><text class="d-txt" x="585" y="198">over £75, or safety: human approver</text><text class="d-sub" x="585" y="215">Eleni's limit; Tomasz's crews</text>
<path class="d-line" d="M630 84V118" marker-end="url(#ah-kw)"/><path class="d-line" d="M550 84V200H428" marker-end="url(#ah-kw)"/>
<rect class="d-box" x="20" y="120" width="190" height="44" rx="8"/><text class="d-txt" x="115" y="140">work order, if a visit</text><text class="d-sub" x="115" y="157">prioritised for a crew</text>
<rect class="d-box" x="20" y="178" width="190" height="44" rx="8"/><text class="d-txt" x="115" y="198">record of the decision</text><text class="d-sub" x="115" y="215">rule used, who approved</text>
<path class="d-line dash" d="M428 142H212" marker-end="url(#ah-kw)"/><path class="d-line dash" d="M428 200H212" marker-end="url(#ah-kw)"/>
</svg>
</figure>

### The cast (all fictional)

You will meet these people in every module. Learn them now; they behave consistently.

**At Kestrel Water**

| Name | Role | What they want from you |
|---|---|---|
| Gaurav Lindqvist (he/him) | Head of Digital | Brought Ostrava in. Wants a visible win, fast. Your champion - for now. |
| Priya Dalgleish (she/her) | Head of Customer Operations | Fewer repeat contacts. Will back you if the numbers are hers to check. |
| Noor Abubakar (they/them) | IT Security Lead | Evidence, not assurances. Polite, unhurried, immovable. |
| Tomasz Brennan (he/him) | Field Operations Manager | Safety jobs raised automatically; nothing that adds noise to his crews' day. |
| Eleni Marchetti (she/her) | Finance Controller | Owns the refund limit and the monthly figures. Will ask where every number came from. |
| Dev Okonjo (they/them) | Senior contact-centre agent, 14 years | Expects this to fail. Becomes your best source of edge cases. |
| Maja Thornbury (she/her) | Data engineer, part-time on the project | Owns the nightly exports. Overloaded, helpful, knows where the bodies are. |

**At Ostrava Analytics**

| Name | Role | What they want from you |
|---|---|---|
| Serafina Oyelaran (she/her) | Account and engagement lead - your manager | No surprises. Tell her bad news before the client does. |
| Cal Rutherford (they/them) | Product manager, Ostrava HQ | Evidence before feature requests. Has forty of them already. |

### The twelve weeks, as planned at kickoff

This is the plan agreed in week one. Keep it - later modules will show you how much of it survives contact with the organisation.

| Weeks | Plan |
|---|---|
| 1 | Arrive, get access, meet the cast, see the data you have actually been given |
| 1-2 | Two days on the contact-centre floor; find out whether the ask matches the need |
| 3 | A four-day slice, demoed, with its limits labelled honestly |
| 4 | Real data, profiled and checked |
| 5-6 | Identity, roles, and a network you do not control |
| 6-7 | Security review |
| 7-8 | The business learned properly: glossary, policy as tested code |
| 9-10 | Evaluations with the client's own experts; the review queue; the money limit |
| 11 | Go-live, phased, with a rollback |
| 12 | Training, runbook, handover, value report, closeout |

### What must be true by week twelve

Write these down now; they are what the engagement is graded on, and they are not "the model works".

1. The system runs in Kestrel's environment, not on your laptop.
2. A named Kestrel team can operate it, restart it, and knows what to do when it misbehaves.
3. Noor's security review is closed, in writing.
4. There is a baseline from week two and a measured result from week eleven, and Eleni can check both.
5. Nothing it does that costs money or touches safety happens without a human.
6. What Ostrava learned here has reached Cal Rutherford as evidence, not anecdote.

## Example

The brief as it was handed to you is not the brief. This fictional exchange is from your kickoff with Gaurav, week one.

> **Gaurav Lindqvist:** The board has seen the demos. What we want is a chatbot on the website so customers stop emailing us.
>
> **You:** Can I check one number before I agree to that? How many of the emails you get are *second* emails - the same customer, same issue, writing again because they didn't hear back?
>
> **Gaurav:** I don't know. Priya would.
>
> **You:** Then that's the first thing I'd like to measure, because it changes what we build. If most of the volume is people writing in the first time, a website chatbot deflects it. If a lot of it is people writing in *again*, a chatbot adds a channel and the volume stays - the fix is answering the first email faster and telling them what's happening.
>
> **Gaurav:** The board asked for a chatbot.
>
> **You:** Then let me give you something better to take back to them in three weeks: the number, and a working slice of whichever answer the number points at. If it's the chatbot, you'll have it with evidence behind it rather than a hunch. If it isn't, you'll have found that out for the cost of two weeks instead of two quarters.
>
> **Gaurav:** Priya will like you. Go and ask her.

You did not refuse the brief, and you did not accept it. You turned it into a measurable question and bought two weeks to answer it, which in week one is the most valuable thing you own.

### What good looks like / what bad looks like

| Week one | Bad | Good |
|---|---|---|
| The ask | Build what was asked, fast, to show willing | Find the measurable question underneath the ask, then build towards it |
| The data | Accept the schema diagram you were emailed | Pull 200 real rows and compare them with the diagram |
| The sponsor | Assume the person who hired you is the one who decides | Find out who signs off money, security and go-live - usually three people |
| The limits | Leave "refunds need approval" as a shared understanding | Get the number written down, with the person who owns it named |
| The demo | Show the happy path | Show the happy path and one case it gets wrong, on purpose |
| Success | "Everyone seems pleased" | A baseline measured in week two that the finance controller agrees with |

## Common mistakes

- **Taking the stated ask as the specification.** "A chatbot" is a solution somebody already chose. Your job in week one is to find the problem it was chosen for.
- **Confusing the champion with the sponsor.** The person most excited about your project is rarely the person who can protect it.
- **Building against the schema diagram.** Diagrams describe what the database was meant to contain. Look at rows.
- **Leaving the money and safety limits verbal.** They will be disputed, and only the written version survives.
- **Planning twelve weeks of building.** Half the plan above is access, review, evidence and handover. That is not overhead; it is the job.
- **Treating fictional data as unimportant.** Kestrel is invented, but every field name in this course is fixed and used by every later module. Treat it as production.

## Try it

From the list of seven things Waterline Assist must do, pick the three you would attempt in the first three weeks and say why. Then name the one you would deliberately leave until last.

**Expected result:** a defensible answer takes steps 1, 2 and 5 - turn a contact into a record, pull the account data, draft a reply for a human to send. Together those make something an agent can watch working in week three, and every one of them is reversible: a drafted reply that nobody sends costs nothing. The one to leave until last is step 4, the decision that produces a refund, because it moves money, needs Eleni's limit agreed, needs the policy written down as code, and needs evaluations before anyone trusts it. If you picked the decision first because it is the interesting engineering, notice what that choice would cost you: three weeks of work with nothing demonstrable and a finance controller who has not yet agreed to the number you built around.

### The engagement card

Fill this in on day one of any engagement; the Field Kit later in this module turns it into a full one-pager.

```text
ENGAGEMENT - <client>, <weeks>
Problem in one sentence:  <the client's words, then yours>
Measure that decides it:  <number, source, who agrees it>
Sponsor / champion:       <name> / <name>      Security sign-off: <name>
Hard limits:              <money>, <safety>, <anything irreversible>
Runs where, run by whom:  <environment> / <named team>
By the end there must be: <five checkable statements>
```

## Recap

- The engagement is Ostrava Analytics at Kestrel Water: twelve weeks, one system, **Waterline Assist**. All of it is fictional.
- The system turns an untrusted customer contact into a drafted reply, a policy decision and, if needed, a prioritised work order.
- Two limits are fixed from day one: refunds above £75 need a human, and anything flagged safety is always reviewed.
- The cast behave consistently across every module - learn Gaurav, Priya, Noor, Tomasz, Eleni, Dev, Maja, Serafina and Cal now.
- Success is not "the model works": it runs in their environment, a named team can keep it alive, security is closed, and the result is measured against a baseline they agree with.
