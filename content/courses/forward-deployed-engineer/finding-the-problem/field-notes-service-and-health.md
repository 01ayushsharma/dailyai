> **Before you start:** this lesson assumes the shared modules on building a service and on keeping an LLM application healthy, or equivalent experience from [AI Engineer](#/item/ai-engineer). It does not re-teach an endpoint, a metric or a dashboard. It covers what changes when the service runs on the client's platform, is watched by the client's monitoring, and wakes up the client's on-call engineer. Kestrel Water is **fictional**.

## Why this matters

In the shared modules you own the whole stack. You choose the framework, the host, the metrics, the alert thresholds and what happens when something breaks at three in the morning, which is usually that nothing happens because nobody is awake and nobody is affected.

At Kestrel Water none of those are yours. The service runs on a platform owned by a team you have not met. It is watched by a monitoring system chosen in 2021. The alert it raises goes to a rota you are not on, staffed by people who will be woken by your software and who have never heard of it. The release that puts it there goes through a change advisory board that meets on Tuesdays and does not meet at all in the last week of the financial year.

And in twelve weeks you leave. Whatever you built is then somebody's Tuesday morning problem forever. The engineering in the shared modules is the easy half. This lesson is the other half, and almost all of it is answerable in week one, when it costs you three conversations instead of a delayed go-live.

## The idea

There are four owners you need to find, and the exercise is to put a name against each one before you have written a line of service code.

### Who owns the platform it runs on

Somewhere in the client there is a team that owns the compute: a Kubernetes cluster, a set of virtual machines, a platform-as-a-service tenancy, or a managed hosting contract with a third party. That team has a way of accepting new workloads, and it will be a documented way with a form attached.

Ask three questions. What do you deploy onto here - a container image, a package, a virtual machine? What is the path from a commit to that thing running, and who can press the button? And what does this team need from a new service before they will take it: a named owner, a resource estimate, a backup story, a log destination?

The answer sets your architecture more than any technical preference will. If the client runs containers and has a pipeline, your service looks like every other service there, and that is a feature. If the only thing they can run is a virtual machine that somebody patches by hand, that is worth knowing in week one, because it changes what "ready" means.

### Who decides when it may change

The **change advisory board** is the forum that approves changes to the client's production systems. It exists because an unannounced change took something important down, once, before you arrived. It meets on a schedule, it wants a written record of what is changing and how it is backed out, and it enforces **freeze windows** - periods when no change may go to production at all, usually around billing runs, financial year end and holidays.

At Kestrel the chair is Ifeoma Vasquez, Head of IT Operations and Change. They are not an obstacle and they are not hostile; they are booked. The question you ask Ifeoma is never "may we deploy?" It is "which Thursday?" - and the second half of that question is "what do you need from me by the Tuesday before?"

Two dates go in your plan the week you learn them: the next freeze window, and the lead time between submitting a change and it being heard. If the lead time is ten working days and your engagement is twelve weeks, you have roughly five opportunities to change production in the whole engagement. That is a scheduling fact, and planning around it is module 17's subject; getting the dates is this week's.

### Who gets woken up

The **on-call rota** is the list of people who are paged when something breaks out of hours. Your service will eventually be on somebody's rota, and the person on it did not choose to support it.

So the alert you create has to be worth being woken for, and has to tell the woken person what to do. That constrains the monitoring design in a useful way. An alert that says "error rate above threshold" at three in the morning is an alert that gets acknowledged and ignored. An alert that says "Waterline Assist cannot reach the billing replica; no customer impact until the contact centre opens at 08:00; see runbook section 4" is one a stranger can act on.

It also means you do not get to choose the monitoring stack. The client has one. Your service emits what their stack can read, ships logs where their logs go, and appears on the dashboard the operations team already looks at. A beautiful dashboard that only you know the URL of is an artefact that dies with your badge.

### Who pays for it running

A service that calls an external model has a running cost that varies with use, which is a different shape of cost from the client's other systems and will be noticed. Someone signs for it - at Kestrel, Eleni Marchetti.

What you need in week one is not a budget. It is the cost of one unit of the work, measured, plus the denominator: the cost per contact handled, and the number of contacts a month. That turns an unbounded worry into an arithmetic question Eleni can argue with, which is the only kind of cost conversation that goes anywhere. Module 11 treats cost and latency properly. The field skill now is to introduce the number before someone else introduces the fear.

Finally, agree what "up" means for this service, in terms the client already uses for their other systems. Waterline Assist is not a customer-facing system. If it is unavailable, agents work the way they worked last year, which is slower and entirely survivable. That makes it a business-hours service with a next-working-day recovery expectation, and saying so out loud in week two is worth a great deal, because the default assumption in a room of operations people is that anything new is a production dependency with a four-hour target. Writing down a lower target is not modesty; it is what keeps your service off a tier that would require things nobody has budgeted for.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| First week on site | Pick a host you like and get something running on it | Find the platform team, ask what they accept, and shape the service to look like their other services |
| Hearing about the change board | Treat it as paperwork to do at the end | Ask Ifeoma for the lead time and the freeze dates, and put both in the plan the same day |
| Designing monitoring | Build a dashboard in the tool you prefer | Emit to the stack their operations team already watches, on the dashboard they already open |
| Writing an alert | Alert on error rate above a threshold | Alert on a named failure, with its customer impact and the runbook section that fixes it |
| Being asked about cost | "It depends on usage" | "£x per contact handled, times roughly y contacts a month - here is the measurement" |
| Agreeing availability | Accept whatever tier the room assumes | Propose business hours and next-working-day recovery, with the reason, and get it written down |
| The service is working in week ten | Keep improving it until handover | Have the operations team restart it, in a drill, while you watch and say nothing |

The last row is the uncomfortable one. Both columns look like diligence. Only one of them tells you whether the client can actually run the thing, and you want to learn that in week ten rather than after you have gone.

## Example

This fictional exchange is Thursday of week one at Kestrel, in a twenty-minute meeting you asked for after hearing the words "change board" twice in one day.

> **You:** I wanted to introduce the pilot before it needs anything from you. It is an assistant that drafts replies to billing emails for the contact centre. If it goes well there will be something to put into your environment in the second half of the engagement.
>
> **Ifeoma Vasquez:** Second half of which month?
>
> **You:** March, most likely.
>
> **Ifeoma:** Then you want the standard change process, which is ten working days from a complete submission to the board, and the board sits on Tuesdays. Complete means a rollback plan, a named service owner on our side, and sign-off from security. There is a freeze from the twenty-third of March to the end of the financial year, so a March date is not as roomy as you think.
>
> **You:** That is useful, and earlier than I would have asked. Can I have the submission form now, so I build towards it rather than retrofitting?
>
> **Ifeoma:** You can. I will warn you that the question people fail on is not technical. It is "who operates this after the vendor leaves". If the answer is a team that does not know it exists, the board defers it, and the next board is a week later.
>
> **You:** Understood. Who would normally be the service owner for something used by the contact centre?
>
> **Ifeoma:** Priya's area owns the business side. Whether anyone in platform engineering will take the technical side depends on what it looks like, which is why I would rather you asked in January than in March. Bring me the architecture when it stops changing weekly and I will tell you who is likely to say yes.

Three things to notice. The meeting was asked for before anything was needed, so the conversation is cheap and nothing is at stake. The two most valuable facts in it - the ten-day lead time and the freeze window - were given away in the first thirty seconds because somebody asked. And Ifeoma's warning names the thing that actually blocks go-live, which is not the architecture but the absence of a person willing to own it; that is a week-one problem that does not announce itself until week eleven, and it is the reason you start naming candidates now.

## Common mistakes

- **Designing the deployment before meeting the platform team.** They accept a specific shape of thing. Find out what that shape is, then build it, rather than negotiating an exception later.
- **Learning the freeze dates in month three.** Freeze windows are published. Ask once, in week one, and mark them in your own plan where you will see them.
- **Building your own monitoring.** If the operations team cannot see your service in the tool they already have open, your service is invisible out of hours, however good your dashboard is.
- **Alerting on numbers instead of consequences.** An alert that does not state the impact and the first action will be silenced within a fortnight, and after that the monitoring is decoration.
- **Letting availability be assumed upwards.** Nobody in a room of operations people will volunteer that your service can be down overnight. Say it yourself, with the reason, and get it recorded.
- **Treating cost as a conversation for later.** The first cost question arrives unprompted, usually in front of other people. Have the cost per unit of work and its denominator ready before then.
- **Never letting the client operate it.** A service only you have ever restarted has not been handed over, whatever the documentation says.

## Try it

Pick a service you have built, at work or in this course. Fill in the card below. Then do the one thing the card is designed to surface: for each of the four owner lines, write a name. Not a team, a name.

**Expected result:** most people can fill the technical lines and stall on the owners, and that gap is the whole lesson. A service with a platform, a pipeline, a dashboard and no named owner on the client side is a service that works until the engagement ends. If you are working through the Kestrel engagement, the names you can supply now are Ifeoma Vasquez for change and Eleni Marchetti for cost; the platform owner and the service owner are deliberately unfilled, because finding them is the work.

### The service-in-their-estate card

```text
SERVICE IN THEIR ESTATE - CARD            <client> - <service> - <date>
================================================================================
PLATFORM
  What they deploy               <container | package | VM | managed service>
  Commit to running, how         <their pipeline, their tool, their approval>
  Platform owner                 <NAME, role>
  What they require of a new     <owner, resource estimate, log destination,
  workload before accepting it    backup story, anything else - list it>

CHANGE
  Change forum and cadence       <board name, which day, how often>
  Lead time, submission to       <working days>
  decision
  Freeze windows this quarter    <dates - copy them into your own plan>
  Change owner                   <NAME, role>
  What a complete submission     <rollback plan, security sign-off, named
  contains                        service owner, test evidence>

OPERATIONS
  Monitoring stack they use      <the one they already watch>
  Where our logs go              <their destination, not ours>
  Alerts we will raise           <one line each: failure, impact, first action>
  On-call rota it lands on       <rota name>
  Service owner after handover   <NAME, role - blank means not handed over>

AVAILABILITY AND COST
  What "up" means here           <hours covered, recovery expectation>
  What happens when it is down   <the manual fallback, in one sentence>
  Cost per unit of work          <£ per <unit>, measured on <date>>
  Volume per month               <number, and who agrees it>
  Who signs for the running cost <NAME, role>

PROOF
  Date the client restarted it   <while you watched and said nothing>
  themselves
```

## Recap

- Your service runs on their platform, through their change process, on their monitoring, into their on-call rota: find the owner of each in week one, by name.
- Ask the change chair for the lead time and the freeze dates before you need them; those two numbers decide how many chances to touch production the engagement contains.
- Emit to the monitoring the operations team already watches, and write alerts that name the impact and the first action, because a stranger will read them at three in the morning.
- Agree what "up" means in the client's own terms, propose the lower tier yourself if the work genuinely survives an outage, and have the cost per unit of work and its denominator ready before anyone asks, with a name against whoever signs for it.
- Kestrel Water, its staff and its processes are fictional; the four owners are real at every client.
