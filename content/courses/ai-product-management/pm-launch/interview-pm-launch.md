These are the questions that find out whether you have launched something that guesses, or only something that does not. Interviewers ask them because the gap shows quickly: a candidate who has done it talks about the fallback, the stop number and who flips the switch, and a candidate who has not talks about the launch date. The early questions are about release shapes, the middle ones about experiments and monitoring, and the last few about what you do when the model changes or the numbers go wrong under pressure. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What is shadow mode, and what can it not tell you?**

Shadow mode runs the new model on real traffic and records its output without showing it to anyone, so users keep the old behaviour. It tells me how the model behaves on traffic my labelled sample never contained, and where it disagrees with what we have today. It cannot tell me how users react, because nobody sees anything. And agreement is not accuracy: where the model and the old system disagree, someone still has to label which is right, so I budget for a stratified sample of disagreements rather than reporting an agreement rate.

**Q2. How would you roll out an AI feature to all your users?**

Not in one step. I would shadow it first, then show it to a random one per cent with the rest as a comparison, then widen in steps such as 10, 50 and 100 per cent. Each step has a written condition to enter and a condition to leave, and the leave condition is evidence, not a date. Under all of it sits a feature flag with a tested kill switch that returns users to the previous behaviour. On a course project, a categorisation feature, the one per cent step was about 4,120 users of an illustrative 412,000.

**Q3. What is your kill switch, and what does it switch to?**

It is a flag that turns the model off, for everyone or for one segment, without a release, and that a named person can flip in minutes. The important half of the answer is what it switches to. For a categorisation feature it was the old pattern table, which was the product for years and has a known baseline, so turning the model off costs coverage rather than correctness. If there is no fallback, the switch creates an outage, and I want that decision made in advance rather than in the incident. I also keep the switch after launch, for the life of the model.

**Q4. Who goes in the canary group?**

A random sample of real users, with everyone else as the comparison. The tempting choice is staff or loyal users, because they forgive mistakes and report bugs politely. That is exactly why they are the wrong group: they are least like the users most likely to be hurt, such as someone with business and personal spending in one account. A friendly canary tells me the feature works for friends.

**Q5. How do you A/B test an AI assistant?**

I randomise users, not requests, and keep each user in their group for the whole test, because trust and behaviour belong to a person. I pin the model and prompt version and log it on every event, so a provider update mid-test shows up as a line in the data. I run for whole cycles of the behaviour, which for a finance product means at least one month-end, because novelty and learning effects distort the first week. And I pair any behavioural metric with a labelled truth check from both groups, because users who give up stop producing the signal.

**Q6. Corrections fell after launch. Is that good news?**

Possibly, and I would not say so yet. Fewer corrections is what a better model looks like, and it is also what a tired user looks like; in the course project, one research participant fixed categories for two months and then stopped. So I check the weekly labelled sample: if errors fell as well as corrections, it is good news. If corrections fell and errors did not, I have a trust problem that the dashboard was reporting as a win.

**Q7. What do you put on the dashboard for a model in production?**

Six lines I read every week: quality from a small labelled sample plus a behavioural proxy, coverage, fallback rate, latency, cost against plan, and complaints as a count and a share. Each line has this week, a baseline and the value that makes me act, because a line without an action value is decoration. Before any of those, I run a consistency check that the numbers add up, because a missing data feed looks exactly like a quality drop. The hundred technical metrics behind it belong to engineering.

**Q8. Quality dropped this week. How do you raise it with engineering?**

I bring four things: what moved, with its number and denominator; for whom, by segment; since when, with the nearest logged change; and compared with what. Then I ask what else changed on that date - a model version, a prompt, a data source, a release. I do not open with "I think the model drifted", because drift is the slowest explanation and the most expensive to fix, and an upstream feed changing format is often the real cause. My job is to narrow the search, not to diagnose.

**Q9. The provider is retiring your model version and says the replacement is better. What now?**

The deprecation notice opens our model-change gate, with the retirement date as its deadline. The replacement gets a regression run on our own labelled set, read category by category, and on small categories a person reads every row that flipped from right to wrong, because a percentage on twenty rows measures luck. Then it shadows real traffic and goes out through a canary with the kill switch tested on the new version. "Better on every benchmark" is a claim about someone else's data; the gate is how I find out whether it is true of ours.

**Q10. Your CEO wants to skip the staged rollout because a competitor launched last week. What do you say?**

I would not argue for slowness; I would show what the steps buy and what they cost. The first step can start as soon as shadow passes, and each later step moves the day its evidence arrives, so the plan is as fast as the evidence allows. What I would not do is widen on a date, because a probabilistic feature fails for a slice of users quietly, and finding that at 100 per cent means finding it in support tickets. There is a public example: Microsoft's own March 2016 blog post about its Tay chatbot describes careful testing followed by one step to a massive audience, and a coordinated attack in the first 24 hours that it had not anticipated. If the CEO still wants to go wider faster, I ask for the stop number and the person who flips the switch to be agreed before we do.

**Q11. Something went wrong in production. What does your first hour look like?**

Crossing an action value opens an incident; we do not debate whether it is one. One person is named as incident lead, and for a problem with what the product tells users that is usually me. The first decision is containment: flip the affected segment back to the fallback with the kill switch, because that is reversible and the harm is not, and investigate afterwards. In the same hour support gets a script saying what users are seeing and what not to promise, and leadership gets a note on what is contained and when the next update comes. Within a week there is a blameless written review that names the gap in our system, not a person, with an owner and a date for each fix.

**Q12. What is the hardest part of launching AI features?**

Holding a gate when the number that should open it has not arrived and everyone else has a reason to move. The evidence is always a little late - a labelled sample, a month-end, a slice that is too small to read - and the date in the plan is always visible. What helps is agreeing the stop numbers and leave conditions before anyone knows the results, so that holding is applying an agreement rather than having an opinion. The other hard part is admitting that green proxies are not correctness: a dashboard can look healthy while users quietly stop trusting the feature.