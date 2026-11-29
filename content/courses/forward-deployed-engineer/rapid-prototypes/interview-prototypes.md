These are the questions an interviewer asks when they want to know whether you can move fast without leaving a mess of misunderstandings behind you. They come up in the customer-scenario round and in the behavioural round, and they are often asked by someone who has had to clean up after an engineer who demoed too confidently. Answer each one before you read the model answer, say it out loud, and keep it under a minute. They become flashcards, so the point is recall rather than recognition.

Every one of these answers is stronger with evidence in it. Replace "I would" with "at X, I did", and name the thing you built, the room you showed it in and what came back. The Kestrel Water engagement in this course is a legitimate worked example as long as you say plainly that it is a course project rather than a client, which costs you nothing and buys you the right to describe it in detail.

**Q1. What is the difference between a prototype and a pilot?**

A prototype answers a question for me and for a few people in a room, and its only customer is the decision we are about to make. A pilot has real users doing real work, which means it has an error rate that costs somebody something, a support path when it goes wrong and usually a change approval behind it. The practical difference is that a prototype may be rough in almost every dimension, and a pilot may not. The one line I hold in both is that a prototype never does anything irreversible: no message to a customer, no row in a system of record, no money moved. Read-only is what buys the right to be rough everywhere else.

**Q2. How do you cut a week-sized slice out of a year-sized idea?**

I pick one complete path from the thing that arrives to the thing a person uses, and I refuse everything else out loud rather than faking it quietly. I choose the path by two numbers: how much of the real work it covers, which I take from the tally I made while sitting with the work, and how many of the client's other systems it touches, because every one of those is somebody else's queue with a lead time. Then I ask what has to be real for the result to mean anything, and that sentence decides what I am allowed to fake. The path I end up with is usually duller than the one I wanted, and writing the arithmetic down is how I talk myself out of the interesting one.

**Q3. What do you let yourself fake, and what will you not fake?**

The rule I use is that anything the demo is meant to prove must be real, and everything else may be a constant or a hard-coded list as long as it is named. If the claim is that a reply can be drafted from the client's own billing data within their own written policy, then the account, the bills and the policy rule all come out of their tables, and the model can be a scripted one running offline. I will not fake the thing that is being claimed, and I will not fake anything to do with money or safety, because those are the parts people will act on. Every fake goes on a written list from the first hour, because by Wednesday I will not remember and on Thursday somebody will ask.

**Q4. How do you prepare a demo for people whose jobs the software touches?**

I assume the most important person in the room is the one who has been doing the work for years and has the least reason to be generous, and I prepare for them rather than for the sponsor. That means it runs on my machine from a clean state with nothing installed on theirs, it opens on an account number and a bill they recognise, and it produces the same output every time so I can rehearse it. I prepare exactly two paths, the commonest case and one refusal, and I show the refusal myself rather than waiting for it to be found. Then I hand over the keyboard and ask two questions: what did it get wrong, and what would you have done with this contact.

**Q5. Why would you deliberately demo a failure?**

Because the question everybody in the room is already asking is what happens when it is wrong, and if I do not answer it, the answer they assume is worse than the truth. Choosing the failure case means I control which one they see and I can show the behaviour I designed, which at Kestrel was refusing to draft anything for an account that was not in the extract. It converts a limitation into a described behaviour, and it buys credibility for everything else I say, because the room now knows I will volunteer the boring part. In practice it also saves time, because the awkward case is the first thing a senior operator reaches for anyway.

**Q6. What is a limits label, and why bother writing one?**

It is a short block attached to every output of the prototype saying what it does, what it refuses to do, which extract it ran on and when, whether the model was live or scripted, what the code decides rather than the model, what would break it, what nobody has measured, and who to ask. I write it because the artefact outlives the meeting: two weeks later a screenshot is circulating with a sentence attached that nobody in the room actually said. Caveats in speech do not survive a forward; caveats in the picture do. I generate it from the code rather than retyping it into a slide, so it cannot drift in the flattering direction, and I print it on the failure path too.

**Q7. A sponsor asks to point your prototype at the live queue for one team next month. What do you say?**

I do not answer from memory in the meeting, because that is where a four-day prototype acquires real customers. I keep a migration list as markers in the code from the first hour, classified as blocking or speed-only, so I can answer with a count: there are five blocking items, two of them are about personal data, and the shortest is about ten days of somebody else's work. That is a sentence a sponsor can make a decision with, and it puts the conversation on lead times rather than on how ready I feel. Saying "it is not production ready" sounds like caution and contains nothing they can act on.

**Q8. How do you decide whether to harden a prototype or rewrite it?**

Three signals, and if two hold I rewrite. The shape was chosen for one demo path, so the seams a product needs are not there and I would be excavating rather than extending. The blocking list is longer than the original build, which means the prototype has already done its job and its remaining value is as a specification. Or it carries a decision I now know is wrong, like a keyword matcher standing in for something that needs to be scored against a labelled set. When I recommend a rewrite I give the number out loud, something like three of the four days are reusable and the matcher is not, because a sponsor who hears a number can decide and a sponsor who hears that the code is rough hears an engineer asking for tidying time.

**Q9. You are two days into a four-day slice and you find something in the client's data that means the demo cannot show what you promised. What do you do?**

I tell the sponsor that day, not on Thursday morning, and I tell them in writing as well as in person. Then I change what the demo is for rather than cancelling it: the finding is usually more valuable than the slice was, and showing it honestly with the evidence beside it is a better use of the room than a smooth demonstration of something I now doubt. I would still run the path I have, labelled accurately, because the reaction to it is still worth collecting. The instinct to quietly narrow the demo and hope nobody notices is the one to resist, because somebody always notices and then the finding is a concealment rather than a contribution.

**Q10. A pilot of yours worked well and somebody wants to extend it to ten times the volume. What do you want to know first?**

What the number was measured on, and which component the extension changes. The error rate from a pilot is the error rate of a system that includes a careful human with time to look, and increasing the volume is a change to that human, not only to the infrastructure. So I want to know the capacity that does not scale by provisioning, which is usually review minutes rather than servers, and I want the measurement repeated at the new volume by a named person before the decision rather than after. The published account of a large home-buying programme that was wound down gives several reasons together, and the ones people forget are the operational ones and the judgement about whether it was worth doing at that size at all.

**Q11. What is hardest about building this fast inside somebody else's organisation?**

Holding two things at once: moving quickly enough that the week produces a reaction, and being disciplined enough that nothing I produce can be honestly misread later. The pressure runs one way. Everybody is pleased when the demo works, nobody is pleased when I spend the fourth day writing a label and a note instead of adding a feature, and the cost of skipping that day is invisible until the week it is not. The other hard part is that the people most affected by what I build have the least say in whether it happens, so I try to make the demo the moment they get a say, which means handing them the keyboard and writing down what they said.
