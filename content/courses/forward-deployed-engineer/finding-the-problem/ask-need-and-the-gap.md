> **Before you start:** this lesson uses what you collected in the two previous ones, so do those first. If you want the model-side background on what an assistant can and cannot be asked to do, that is [AI Engineer](#/item/ai-engineer); this lesson is about the conversation, not the model. Kestrel Water is **fictional**.

## Why this matters

What a client asks for is a solution. It arrives already shaped: a chatbot on the website, a dashboard for the team leaders, an automatic email. It is specific, it sounds like a requirement, and it is the thing somebody has already described to a board.

Build exactly that and you will succeed at the wrong thing. The software will work, the demo will go well, the usage will be modest, and in month four somebody will ask why the number that prompted all this has not moved. That is a worse outcome than failing, because it is harder to learn from and it is the vendor who gets blamed.

The opposite error is more common among engineers and worse: treating the ask as naive, quietly substituting your own idea of the real problem, and delivering something nobody recognises. You can be right about the real problem and still lose the engagement.

The skill is to hold both: take the ask seriously as evidence, find the need underneath it, and put the two in front of the client side by side, in writing, so that the choice between them is theirs and dated.

## The idea

### Three objects, kept separate

The **ask** is the solution the client named. The **need** is the change in the world they want: a number moving, a cost falling, a person stopping doing something. The **gap** is whatever sits between the two, and it always has a type.

Keeping these as three separate things on one page, rather than merging them into "the requirement", is most of the technique. The merge is what produces projects that cannot be judged, because nobody can say afterwards which of the three was delivered.

The ask itself is evidence, not noise. When somebody asks for a chatbot, they have told you four things: what they believe the problem is, what they think technology of this kind can do (usually calibrated by a demo they saw once), what they have already promised internally, and which part of the problem is painful enough to act on. That last one is the part you keep.

So you never dismiss the ask. You trace it. Three questions do nearly all the work:

"What made this the thing to ask for - was there a particular week?" (This finds the trigger, which is often a single incident or a single report.)

"If we built that and it worked perfectly, what would be different in six months?" (This converts a solution into an outcome, and the answer is the need in rough form.)

"What number would show it had worked?" (This is where the vagueness goes if it is going to go anywhere.)

### Walk it down to something measurable

The sequence at Kestrel ran like this, and it is worth seeing as a ladder rather than a conversation.

The ask: a chatbot on the website that answers questions about bills. The outcome, when asked: agents spend less of the day on billing emails. The measure, when pressed: time spent on billing contacts. The check against what you observed: the four minutes of writing a reply is not where the time goes; the time goes into the same customer contacting three times because the first reply answered a question they had not asked. The restated need: fewer repeat contacts on a billing dispute.

And then the test that matters, which you ask out loud: *if repeat contacts fell by a third and no chatbot ever appeared on the website, would you call that a success?*

If the answer is yes, the ask was a guess at the solution and you now have the need. If the answer is no, you have learned something genuinely important - that there is a commitment, a preference or a political reality attached to the chatbot itself, and that you need to deal with it rather than argue it away.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="an-t an-d">
<title id="an-t">Walking an ask down to a need</title><desc id="an-d">Four steps, left to right. The ask, a chatbot on the website, is turned into an outcome by asking what would be different in six months: agents spend less of the day on billing email. The outcome is turned into a measure by asking what number would show it: time spent on billing contacts. The measure is then checked against what was observed on the floor, which showed the time is spent on repeat contacts rather than on writing the first reply. That produces the restated need: fewer repeat contacts on a billing dispute. Underneath, a single test sentence: if repeat contacts fell and no chatbot ever appeared, would that be a success? A yes means the ask was a guess at the solution; a no means something is attached to the ask itself that has to be dealt with rather than argued away.</desc>
<text class="d-label" x="20" y="20">FROM ASK TO NEED, ONE QUESTION PER STEP</text>
<rect class="d-box warn" x="20" y="36" width="162" height="56" rx="8"/><text class="d-txt" x="101" y="60">THE ASK</text><text class="d-sub" x="101" y="78">a chatbot on the website</text>
<line class="d-line" x1="182" y1="64" x2="214" y2="64"/>
<rect class="d-box alt" x="214" y="36" width="162" height="56" rx="8"/><text class="d-txt" x="295" y="60">THE OUTCOME</text><text class="d-sub" x="295" y="78">less of the day on email</text>
<line class="d-line" x1="376" y1="64" x2="408" y2="64"/>
<rect class="d-box alt" x="408" y="36" width="162" height="56" rx="8"/><text class="d-txt" x="489" y="60">THE MEASURE</text><text class="d-sub" x="489" y="78">time on billing contacts</text>
<line class="d-line" x1="570" y1="64" x2="602" y2="64"/>
<rect class="d-box good" x="602" y="36" width="138" height="56" rx="8"/><text class="d-txt" x="671" y="60">THE NEED</text><text class="d-sub" x="671" y="78">fewer repeat contacts</text>
<text class="d-label" x="20" y="120">WHAT TURNED THE MEASURE INTO THE NEED</text>
<rect class="d-box" x="20" y="134" width="720" height="40" rx="8"/><text class="d-txt" x="380" y="152">two days on the floor: the cost is the second and third contact, not the first reply</text><text class="d-sub" x="380" y="169">which is why the measure had to be checked against the work before it was agreed</text>
<text class="d-label" x="20" y="196">THE TEST SENTENCE</text>
<rect class="d-box good" x="20" y="206" width="720" height="22" rx="8"/><text class="d-txt" x="380" y="221">if that number fell and the chatbot never existed, would you call it a success?</text>
</svg>
</figure>

### The gap always has a type, and the type decides what you do

**Type one: the ask solves a different problem from the one described.** The chatbot answers questions from customers who are already on the website looking for help. The expensive customers are the ones who email and then email again. Different population, different moment. Here you restate the need, show the evidence, and propose something aimed at the actual cost.

**Type two: the ask would work, but a constraint kills it.** Sometimes the idea is sound and something external makes it unbuildable in twelve weeks - a data access that will not be granted, a policy that forbids it, a dependency on a system being replaced next year. Here the finding is not "wrong problem", it is "right idea, wrong window", and saying that plainly is worth more than a reframe.

**Type three: the ask was right and you were wrong.** This happens, and when it does you should say so quickly and in writing, because it costs you nothing and buys more credibility than being right would have.

Naming the type stops the conversation becoming a disagreement about who understands the business. It is a question about which of three situations you are in, and the evidence answers it.

### Write both, in their words first, and give the ask something back

The format is the one module 1's engagement one-pager already uses, and the order matters: their words at the top, yours underneath, and the thing neither of you knows at the bottom.

Quoting the ask exactly, including the part you disagree with, does something no amount of tact achieves: it proves you listened, so the paragraph underneath reads as a finding rather than as a correction. And writing "not yet known" under both is what keeps you honest, because in week two the truthful position is that you have a hypothesis from two days of watching and no measurement at all.

If you are not going to build what they asked for, you owe them two sentences: what you will do instead, and what happens to the part of their ask that was right.

At Kestrel the chatbot was not wasted. The reasoning the assistant does to draft an agent's reply - pull the account, find the last real reading, find the rule that applies, explain it in plain words - is the same reasoning a customer-facing answer would need. So the honest offer is: build it behind an agent first, where a person checks every message, and the customer-facing version becomes a decision the client can take later with evidence rather than a promise taken now without any. That is not a consolation prize; it is a sequence, and sequences are easy to agree to.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The ask arrives | Write it into the backlog as the requirement | Write it down verbatim as the ask, and start a second line for the need |
| You think it is the wrong solution | Say the chatbot is not the right approach | Ask what made it the thing to ask for, then what would be different in six months |
| Pinning down the outcome | Accept "improve the customer experience" | Ask what number would show it had worked, and keep asking until there is one |
| Testing the reframe | Assume agreement because nobody objected | Ask whether the number moving with no chatbot would count as success, and listen to a no |
| Writing it up | Your analysis of the real problem | Their words, then yours, then what neither of you knows yet |
| Declining the ask | "That is out of scope" | "Not in these twelve weeks, and here is what happens to the part of it that was right" |
| You turn out to be wrong | Quietly adjust and say nothing | Say so in writing the same week, and name what evidence changed your mind |

The sixth row is the uncomfortable one. Both responses decline the work, and the first is shorter and entirely defensible. The difference is that "out of scope" ends a conversation while leaving the person's problem exactly where it was, and the person remembers that in week eleven when they are deciding whether to help you.

## Example

This fictional exchange is Thursday of week two at Kestrel, in the sponsor's office, with the operational owner present.

> **You:** I want to show you what we found on the floor before I write the scope note, because it changes what I think we should build.
>
> **Gaurav Lindqvist:** Go on.
>
> **You:** The ask was a chatbot on the website answering billing questions. Two days with the email queue says the cost is somewhere else. The first reply takes about four minutes. The expensive part is that a large share of those customers write in again, and sometimes a third time, because the first reply explains how estimated billing works when the question was whether this particular reading is correct. Nobody can answer that from a desk - it needs a meter visit raised.
>
> **Priya Dalgleish:** That matches what my team leaders say. The repeats are what kill us in a bad week.
>
> **Gaurav:** I take the point. Here is my problem with it. I stood in front of the executive in November and said we were doing a customer-facing assistant. The budget has that on it. If I come back in April with an internal tool for the contact centre, it reads as a retreat, whatever the numbers say.
>
> **You:** That is useful and I would rather know it now. Can I ask what you promised them - the chatbot itself, or what it would do?
>
> **Gaurav:** Fewer people ringing us, mostly. The chatbot was how I described it.
>
> **You:** Then can I put a question to you that will decide this? If repeat contacts on billing disputes fell by a third by April, and there was no chatbot on the website at all, would the executive call that a success?
>
> **Gaurav:** If the number were real and Eleni agreed it, yes. The problem is the word, not the number.
>
> **You:** Then I think the sequence solves your problem. The hard part of a customer-facing assistant is the reasoning: find the account, find the last real reading, find the rule that applies, explain it in plain English. We build that first behind an agent, where Dev's team checks every message before it goes out. You get the number by April. And you get a reasoning engine that has been corrected by your own agents several thousand times, which is the only honest basis for ever pointing it at a customer.
>
> **Gaurav:** So the customer-facing version becomes a decision for the summer, with evidence.
>
> **You:** Yes, and I will write it that way, so the paper says what was agreed and when.
>
> **Priya:** I would want the baseline before you write a target into anything.
>
> **You:** Agreed, and I will not put a target in the note until the baseline exists.

Three things to notice. The reframe did not arrive as a correction; it arrived as evidence from the client's own floor, which is why it was not resisted. Gaurav's push-back was not about the analysis at all - it was about a commitment he had already made, and that is the usual shape of resistance to a reframe, so the useful question is what exactly was promised rather than whether the analysis is right. And the sequence gave the ask a future instead of a refusal, which cost nothing and turned a disagreement into a decision with a date on it.

## Common mistakes

- **Treating the ask as a requirement.** It is a hypothesis about the solution, offered helpfully. Record it as the ask and keep a separate line for the need.
- **Treating the ask as naive.** It carries the trigger, the internal promise and the part of the problem that hurts. Throw it away and you lose all three.
- **Substituting your own problem silently.** Delivering what you believe they needed, without ever writing down that you changed it, is how a successful project ends in an argument.
- **Stopping at an outcome with no number.** "Better customer experience" cannot be delivered or disputed. Keep asking what would show it until a countable thing appears.
- **Skipping the test sentence.** Asking whether the number moving with no chatbot counts as success is five seconds of work and it is the only thing that distinguishes a solved problem from a political one.
- **Mistaking a commitment for a preference.** When somebody insists on the original ask, find out what they promised and to whom. That is a different problem from a technical disagreement and it has a different fix.
- **Declining without giving anything back.** Name what you will do instead and what becomes of the part of the ask that was right, or the refusal is all they will remember.

## Try it

Take a request you have been given recently, at work or in this course, and write the three lines: the ask, in the words it arrived in; the need, as you now understand it; and what is not yet known. Then write the test sentence and answer it honestly.

**Expected result:** you will probably find the need line is harder to write than you expect, and that the honest version contains a number you have not measured. That is the correct state in week two, and it is exactly why the next lesson is about baselines rather than targets. Watch for one specific failure as you write: if your need line contains a solution - a model, a dashboard, an assistant - you have written a second ask rather than a need, and the fix is to ask yourself what number would move if it existed.

### The ask-and-need note

```text
ASK, NEED AND GAP                        <client> - <date> - v<n>
================================================================================
THE ASK (their words, verbatim, including the bits I disagree with)
  "<quote>"
  Said by        <name, role>      On <date>      To <whom, if repeated upward>
  Triggered by   <the week, report or incident that produced it>
  Already promised internally?  <to whom, in what words - ask; it changes everything>

THE OUTCOME THEY WANT (their answer to: what is different in six months?)
  <one sentence, no solution in it>

THE NEED (mine, from evidence, with the evidence named)
  <one sentence, no solution in it>
  Evidence       <what I observed or measured, and the size of the sample>

THE GAP - TYPE (tick one)
  [ ] 1  The ask addresses a different problem from the one described
  [ ] 2  The ask would work but a constraint rules it out in this window
  [ ] 3  No gap - the ask was right and my hypothesis was wrong

THE TEST SENTENCE
  "If <measure> moved to <direction> and <the ask> never existed,
   would you call that a success?"
  Asked of <name> on <date>.   Answer:  <yes / no / yes, but ...>
  If no: what is attached to the ask itself?  <commitment / preference / politics>

NOT YET KNOWN
  <the thing that must be measured before either version can be believed>
  Measured by <name> by <date>

WHAT THE ASK GETS BACK
  What we do instead            <one sentence>
  The part of the ask that was right, and what happens to it
                                <one sentence, with a decision point and a date>

AGREED
  Sent to <names> on <date>.    Reply: <date, and what changed>
```

## Recap

- The ask is a solution; the need is a change in the world; keep them on separate lines and never merge them into "the requirement".
- Trace an ask rather than dismissing it - what triggered it, what would be different in six months, what number would show it worked - then check that measure against what you watched, because the thing people assume is expensive is often not the thing that costs.
- Ask the test sentence out loud - if the number moved and the ask never existed, would that be success - treat a no as information about a commitment rather than as resistance, and name the type of gap you are in: wrong problem, right idea in the wrong window, or you were wrong.
- Write their words first and yours second, and always give the ask something back: what you will do instead, and what becomes of the part that was right.
- Everything about Kestrel Water, its staff and its volumes is fictional.
