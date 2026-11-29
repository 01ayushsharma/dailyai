> **Before you start:** read *A week in the field, hour by hour* first. This lesson assumes you have seen the shape of the week and now want to know where your job stops.

## Why this matters

"Forward deployed engineer" is a young title and clients do not know it. On site you will be introduced as a consultant, mistaken for support, asked to do pre-sales, and occasionally told you are "the vendor's developer" in a tone that means *do what you are told*. Each of those misreadings pulls your week in a different direction, and if you never correct them you end up doing four jobs badly.

The misreading usually arrives as a reasonable request. Nobody says "please act as our support desk". They say "while you are here, could you look at this?" The boundary is not defended by saying no to people; it is defended by knowing what your role is for, and being able to say so in one sentence the other person accepts.

## The idea

The cleanest way to see the lines is to put the same client sentence in front of five different roles and watch what each one does with it. Here is the sentence, from week one at **Kestrel Water**, the fictional water utility you work with all course:

> "Our agents spend half their day on high-bill emails. Can your product just answer them?"

**The solutions engineer** (pre-sales, usually employed by the vendor) answers: *here is what the product does today, here is what it would take to cover your case, and here is the honest gap.* Their job ends when the contract is signed or lost. They optimise for an accurate, winnable yes. They do not stay to find out whether it worked.

**The management consultant** answers: *let us size the problem.* They will count the emails, categorise them, benchmark the handling time, and produce a recommendation that may well be "change the billing letter so fewer people write in" - a legitimate and sometimes better answer than software. But they will not build it, and they usually will not be there when it meets the client's actual database.

**The product engineer** (at the vendor's head office) answers: *that is a feature request.* They will want to know how many customers have this problem, because they build the thing that ships to everyone. A change for one utility is a cost they will resist, correctly.

**The support engineer** answers: *is the product behaving as designed?* They work tickets against known behaviour, restore service, and escalate defects. Their clock is the ticket's, not the engagement's.

**The forward deployed engineer** answers: *I do not know yet, and I am going to go and find out, and then I am going to build whatever the answer turns out to be, inside your systems, with your data, until it runs without me.* That sentence contains the whole job and all four of its boundaries.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="rb-t rb-d">
<title id="rb-t">Five roles on one client request</title><desc id="rb-d">A client request fans out to five roles. The solutions engineer scopes what the product can do and leaves at contract signature. The consultant sizes and recommends but does not build. The product engineer asks whether the need is general enough to ship to everyone. The support engineer restores known behaviour against a ticket. The forward deployed engineer investigates, builds inside the client's systems, and hands it over - overlapping all four without being any of them.</desc>
<defs><marker id="ah-rb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="286" y="14" width="188" height="44" rx="8"/><text class="d-txt" x="380" y="34">"can it answer these emails?"</text><text class="d-sub" x="380" y="51">one sentence, five jobs</text>
<rect class="d-box alt" x="14" y="104" width="136" height="54" rx="8"/><text class="d-txt" x="82" y="126">solutions engineer</text><text class="d-sub" x="82" y="143">scopes, then leaves</text>
<rect class="d-box alt" x="162" y="104" width="136" height="54" rx="8"/><text class="d-txt" x="230" y="126">consultant</text><text class="d-sub" x="230" y="143">sizes, recommends</text>
<rect class="d-box alt" x="310" y="104" width="140" height="54" rx="8"/><text class="d-txt" x="380" y="126">product engineer</text><text class="d-sub" x="380" y="143">builds for everyone</text>
<rect class="d-box alt" x="462" y="104" width="136" height="54" rx="8"/><text class="d-txt" x="530" y="126">support engineer</text><text class="d-sub" x="530" y="143">restores, per ticket</text>
<rect class="d-box good" x="610" y="104" width="136" height="54" rx="8"/><text class="d-txt" x="678" y="126">forward deployed</text><text class="d-sub" x="678" y="143">finds out, then builds</text>
<path class="d-line" d="M330 58L110 102" marker-end="url(#ah-rb)"/><path class="d-line" d="M352 58L246 102" marker-end="url(#ah-rb)"/><path class="d-line" d="M380 58V102" marker-end="url(#ah-rb)"/><path class="d-line" d="M408 58L514 102" marker-end="url(#ah-rb)"/><path class="d-line" d="M430 58L650 102" marker-end="url(#ah-rb)"/>
<rect class="d-box warn" x="14" y="180" width="732" height="44" rx="8"/><text class="d-txt" x="380" y="200">the overlap is real; the difference is the clock</text><text class="d-sub" x="380" y="217">signature · recommendation · release · ticket closed · it runs without you</text>
</svg>
</figure>

### The difference is the clock

Each role has a moment at which it has succeeded, and that moment explains almost all of its behaviour.

| Role | Succeeds when | Therefore it will not | Your overlap |
|---|---|---|---|
| Solutions engineer | The contract is signed on terms that can be delivered | Stay to meet the real data | You inherit their promises - read them in week one |
| Management consultant | The recommendation is accepted | Write the code or own the outcome | You do their discovery work, then keep going |
| Product engineer | The feature ships to every customer | Build one client's special case | You build the special case, then argue which parts belong upstream |
| Support engineer | The ticket is closed and service restored | Change what the system is for | You will absorb support work unless you name a route for it |
| **Forward deployed engineer** | **It runs in production without you, and the client can keep it alive** | - | - |

Say that last line out loud when someone asks what you do. It is short, it is checkable, and it ends arguments. It also tells you which requests are yours: anything that moves the client closer to running it themselves is in scope; anything that merely makes today easier for one person is probably somebody else's job.

### Three shapes clients buy you in

The second half of the boundary question is not the role, it is the arrangement. There are three common shapes, and each one quietly rearranges your loyalties and your calendar.

**Embedded.** You sit in the client's team, attend their stand-up, appear in their channels. You learn the business fastest and build the most trust. The costs: you drift from your own employer, you start being staffed like one of their engineers, and the separation at the end hurts everybody. Guard your reporting line - **Serafina Oyelaran**, the Ostrava account lead, is still your manager - and keep one weekly contact with your own team that nothing is allowed to move.

**Project.** You are on site part of the week with a defined scope, a start and an end. Clearest boundary, slowest learning. The failure mode is the opposite of embedded: you see only the meetings you are invited to, so you see the work as management describes it rather than as it is. Buy your own access to the front line, deliberately.

**Pooled.** You cover two or three clients from a shared bench. Efficient for the vendor, dangerous for the engineer: every client assumes the gaps in your week were spent on them, and context switching costs you the domain knowledge that makes you worth the money. Make the split explicit in writing to every client, by day.

A useful rule: the more embedded you are, the more deliberately you must keep your vendor identity; the more projectised you are, the more deliberately you must buy time on the client's floor.

## Example

Boundary conversations almost never look like conflict. This fictional exchange is week two at Kestrel, in the corridor outside the contact centre.

> **Tomasz Brennan** (Field Operations Manager): You're the AI person, right? While I've got you - the work-order screen has been dropping the crew name since the upgrade. Any chance you could have a look this afternoon?
>
> **You:** I probably could, and I'm going to say no, which I'd like to explain because it isn't about being unhelpful. If I fix that this afternoon, I become the person who fixes it in March as well, and I leave in twelve weeks. Who owns that screen?
>
> **Tomasz:** Digital services. They've had the ticket three weeks.
>
> **You:** Then the useful thing I can do is make that ticket move, not go round it. I'll ask Gaurav today who can chase it. Separately - and this is the bit I'd actually like your time for - if the crew name is dropping, I need to know, because work orders are the half of my project you own. Can I sit with you and the dispatcher for an hour this week and watch the queue being worked?
>
> **Tomasz:** You want to watch dispatch.
>
> **You:** I want to watch dispatch.

You refused a task, kept the relationship, escalated the real problem through the right channel, and converted a corridor ambush into an hour of observation you needed anyway. That is the whole skill.

### What good looks like / what bad looks like

| Situation | Bad | Good |
|---|---|---|
| Asked to fix an unrelated client system | Fix it quietly; it is only an hour | Name the owner, make their ticket move, explain why you are not the route |
| Asked to join the client's on-call | Agree to be helpful | "That is support's clock, not mine. Here is who to call, and here is the runbook I will leave you" |
| Asked in a sales meeting whether the product can do X | Say yes because the room wants a yes | "Today, no. Here is what it would take, and here is what I would need to check first" |
| A client asks you to build something that belongs in the product | Fork the product on site and never mention it | Build the client's version, and raise the evidence-based feature request separately |
| Pooled across clients | Let each client assume they have you full time | State the split in writing, by day, to each of them |
| Introduced as "our consultant" | Let it stand | "Forward deployed engineer - I build inside your systems and hand it over so it runs without me" |

## Common mistakes

- **Defending the boundary with a flat no.** The sentence that works is always *no, and here is the route that actually solves it*.
- **Absorbing support work because it is easy.** The first ticket you take is a precedent, and precedent in a client organisation is permanent.
- **Doing pre-sales for free.** Scoping new work is legitimate and valuable, but it is your account lead's conversation. Bring them in rather than quoting.
- **Going native when embedded.** If you cannot say what your own employer needs from this engagement, you have drifted.
- **Treating "it runs without me" as the end-of-engagement problem.** It is a design constraint from week one, and it decides what you are willing to build.
- **Forking the product on site.** The quickest way to make a client happy this month and unsupportable next year.

## Try it

Write your one-sentence answer to "so what exactly do you do here?" in under twenty words, then test it against four requests: fix an unrelated screen; join the on-call rota; demo to a prospective customer of the client's; and build a report that one manager wants weekly. For each, decide in or out, and name the route if it is out.

**Expected result:** a sentence built around *runs without me* handles all four. The screen is out (route: the owning team's ticket, which you chase). On-call is out (route: the runbook and the support contract). The prospect demo is out for you and in for your account lead. The weekly report is the interesting one: it is out as a standing job you perform, and in as something you build, hand over and never touch again - the test being whether the client can produce it the week after you leave. If your sentence mentions AI or a technology, rewrite it; stacks change and the boundary does not.

### The boundary card

Keep this where you can see it on day one of any engagement.

```text
MY LINE - <client>, <start> to <end>
I succeed when: it runs in production without me and <client> can keep it alive.
Shape:          embedded | project | pooled (<days per client>)
My manager:     <vendor account lead>     My sponsor: <client name, role>
In scope:       <three things>
Out of scope:   <three things> -> route each one to <owner / queue>
Support route after go-live: <who, how, what SLA>
The sentence I say when asked for something else:
  "I can, and here's why I shouldn't - <owner> owns that, and I'll make their ticket move."
```

## Recap

- Five roles can answer the same client request; what separates them is the moment each one counts as a success.
- Yours is "it runs in production without me". Use it as the test for whether a request is in scope.
- Embedded, project and pooled are three different jobs: each needs a deliberate correction, towards your vendor or towards the client's floor.
- Refuse work by naming the owner and making their route move, never with a flat no.
- Never fork the product on site; build the client's version and raise the feature request through your product team.
