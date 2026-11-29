> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.

## Why this matters

The previous lessons asked you to spend your first week watching people work rather than building. That advice is easy to agree with and easy to skip, because it sounds like a soft skill.

This case is the argument that it is not. It is an incident in which the software did exactly what it was built to do, every component behaved as designed, and the outcome was a false warning of an inbound missile delivered to an entire state. The official investigations did not find a software defect. They found a combination of human error and inadequate safeguards - a screen, a procedure and a drill designed without close attention to how the operator's work actually went, which is what made the error available in the first place. Closing that gap is precisely what a forward deployed engineer exists to do.

## The idea

### What happened

On the morning of **13 January 2018**, people across the state of **Hawaii** received an emergency alert on their mobile phones, and on television and radio, warning of an inbound ballistic missile and telling them to seek immediate shelter. The message ended with the words "THIS IS NOT A DRILL". It was false. No missile had been launched.

The alert was sent by an employee of the **Hawaii Emergency Management Agency** during an **internal drill** run at a shift change. Other staff involved understood it to be an exercise; the official reporting records that the employee who sent the live alert believed the event was real.

The correction took a long time to reach the public. A message cancelling the alert was not sent through the same wireless alerting system for **38 minutes**, although the agency posted corrections on social media sooner. That gap, as much as the alert itself, is what the investigations examined.

Two public reviews followed. The **Federal Communications Commission** - the United States' national communications regulator - investigated through its Public Safety and Homeland Security Bureau and published a report. The **State of Hawaii** ran its own internal investigation, published by the state's Department of Defense. Both are public documents; what follows is drawn from their published findings rather than from news coverage.

### What the investigations found

The findings that matter to this course are not about the model of the software or the skill of the individual.

**Test and live were not separated.** The alert-origination software sent both internal test alerts and real public alerts through the same interface, behind the same log-in. The regulator noted that the common industry practice is the opposite: the live environment sits behind a separately selected domain or a separate application, often with visual cues such as watermarks or colour coding to tell the two apart.

**The drill's own wording was ambiguous.** The text used in the exercise contained both exercise framing and the live-alert phrase that a real warning would carry, so hearing the message read out did not unambiguously tell a listener which it was.

**The interface did not distinguish the two cases meaningfully.** The option to send a test and the option to send a live alert were presented in the same list, with similar labels, and the confirmation step did not force the operator to confront *what* was about to be sent and *to whom*.

**There was no prepared way to say "ignore that".** The agency did stop the alert being retransmitted within a few minutes. What did not exist was a prepared correction message, or any procedure in the checklist for telling the public that an alert had been false - and the regulator found that this absence contributed to the delay in getting a correction out. Once the mistake was made, somebody had to compose the retraction, get it approved, and push it through a system that had not been set up to carry one.

**Supervision and readiness had known weaknesses.** The agency's own review examined how the drill was supervised and how the shift change was run, and the regulator's report described the agency's safeguards as insufficient to prevent a single person transmitting a false alert to the whole state.

The common thread is a system designed from the outside - from the specification of what alerts exist and how they are transmitted - rather than from the inside, from a tired operator at a shift change choosing an item from a menu under time pressure.

<figure class="diagram">
<svg viewBox="0 0 760 206" role="img" aria-labelledby="hi-t hi-d">
<title id="hi-t">Where the design assumed something about the operator</title><desc id="hi-d">Four gaps found by the published investigations. Test and live alerts shared one interface and one log-in, so practice and broadcast were not separated. The drill script mixed exercise wording with live-alert wording, so hearing it did not settle which it was. The menu presented test and live options together with a generic confirmation, so the moment of commitment carried no information. And no correction message had been prepared, so the retraction had to be composed under pressure, which contributed to the thirty-eight minutes.</desc>
<text class="d-label" x="20" y="20">FOUR ASSUMPTIONS ABOUT A PERSON, EACH MADE BY A DESIGN</text>
<rect class="d-box warn" x="20" y="34" width="176" height="60" rx="8"/><text class="d-txt" x="108" y="56">one system</text><text class="d-sub" x="108" y="73">for practice and</text><text class="d-sub" x="108" y="88">for the whole state</text>
<rect class="d-box warn" x="212" y="34" width="176" height="60" rx="8"/><text class="d-txt" x="300" y="56">ambiguous script</text><text class="d-sub" x="300" y="73">exercise wording and</text><text class="d-sub" x="300" y="88">live wording together</text>
<rect class="d-box warn" x="404" y="34" width="176" height="60" rx="8"/><text class="d-txt" x="492" y="56">one menu</text><text class="d-sub" x="492" y="73">test and live side by side,</text><text class="d-sub" x="492" y="88">generic confirmation</text>
<rect class="d-box warn" x="596" y="34" width="144" height="60" rx="8"/><text class="d-txt" x="668" y="56">no correction</text><text class="d-sub" x="668" y="73">nothing prepared</text><text class="d-sub" x="668" y="88">to say "ignore that"</text>
<rect class="d-box alt" x="20" y="116" width="720" height="34" rx="8"/><text class="d-txt" x="380" y="137">every one of these is visible in an hour of watching the work, and in none of the documentation</text>
<rect class="d-box good" x="20" y="162" width="720" height="34" rx="8"/><text class="d-txt" x="380" y="183">the question is never "can the operator do it?" but "what happens when they are wrong?"</text>
</svg>
</figure>

### What this means for a forward deployed engineer

**Nobody writes "the operator may believe the drill is real" in a requirements document.** It does not come from stakeholders, workshops or specifications. It comes from sitting next to the work at the moment it is hardest - a shift change, a busy Monday, the end of a long call - which is the whole argument for the two days on the contact-centre floor that this course asks of you in week two.

**Test and live must be separated by something physical, not by attention.** At Kestrel Water this is immediate: the system you build drafts replies to real customers and raises work orders for real crews. A demo environment that shares a credential, a queue or a send path with production is the same design. Separate environments, separate keys, separate data - and ideally a send path that is not even present in the demo build.

**Confirmation steps must restate consequence, not ask for consent.** "Are you sure?" is answered yes by everybody, every time. "Send a safety work order to 4 crews and SMS the duty manager?" is a different question. When Waterline Assist asks an agent to approve a refund, the screen has to show the amount, the account, the rule applied and who the reply goes to - not just an approve button.

**The retraction is part of the feature.** Before you ship anything that sends, write down how it is stopped, how a wrong one is corrected, and who may do it without waiting for you. A system that can act faster than it can be corrected has a gap measured in the minutes somebody spends inventing a fix while people are frightened.

**Blame the design, in writing.** The published reviews looked at supervision, procedures, wording and interfaces. When something goes wrong on your engagement, the fastest way to make the next failure worse is to let the organisation conclude that one person was careless. You are often the only person in the room who can describe the design that made the error available.

## Common mistakes

- **Reading this as a story about one employee.** The regulator's finding was a *combination* of human error and inadequate safeguards, and only the second half is something you can design. Any system that depends on a specific person never being wrong at 08:00 will fail on schedule.
- **Adding a confirmation dialogue and calling the risk closed.** There was a confirmation step. Confirmations that do not state what is about to happen are a formality that trains people to click through.
- **Testing against production because it is "only a drill".** The drill *was* the production system. If your rehearsal can reach real customers, it is not a rehearsal.
- **Shipping the send path before the stop path.** Build the kill switch, the cancellation and the correction message in the same change as the thing that sends.
- **Assuming you will be there.** Part of the 38 minutes was spent because nobody present had a prepared way to act. Your runbook is for the Tuesday after you have gone home.
- **Discovering operator reality from documentation.** Every finding above was invisible in the specification and obvious in the room.

## Try it

Take one action Waterline Assist will eventually perform without a human in the loop - raising a work order, or sending a drafted reply - and write the three sentences the investigations above would have wanted on file beforehand: how practice is kept away from production, what the person sees at the moment of commitment, and how a wrong one is withdrawn.

**Expected result:** for work orders, something close to: *(1)* the demo build has no crew-dispatch credential at all, so the worst case in a demo is a row in a database nobody reads; *(2)* the approval screen states the premise, the kind, the priority and which crew will be paged, because "raise work order?" tells the approver nothing they can check; *(3)* any work order can be withdrawn by the duty dispatcher from the same screen within its due window, without calling Ostrava, and the withdrawal is recorded. If your third sentence named you, or named a support ticket, rewrite it: that is the 38 minutes.

## Recap

- On 13 January 2018 a false ballistic-missile alert was sent to the whole state of Hawaii during an internal drill; a correction did not go out through the same alerting system for 38 minutes.
- The sources are the **Federal Communications Commission's** published investigation and the **State of Hawaii's** own published internal review.
- The regulator found a combination of human error and inadequate safeguards, not a software defect: test and live alerts behind one interface, ambiguous drill wording, a menu and confirmation that did not distinguish the two, and no prepared correction message.
- None of those findings would appear in a requirements document; they are visible only by watching the work at its hardest moment.
- Ship the stop path with the send path, make confirmations state consequences, and keep rehearsal physically unable to reach production.
