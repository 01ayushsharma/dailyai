These are the questions interviewers use to find out whether you can tell an agent worth building from an agent worth demoing, and whether you would know when to stop one. The weak answer is enthusiastic and general; the strong one names a step, a rung, a number with its denominator and a person who disagreed. The early questions are about what agents are and can do, the middle ones about autonomy and evaluation, and the last few about stopping, saying no and staying current without chasing every launch. Answer each one yourself before reading the model answer, out loud if you can, in under a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What is an AI agent, in product terms?**

I describe it as a model in a loop. It is given a goal, chooses a step, takes it with a tool the product gives it, reads the result and chooses again until it decides it is done. The tools are the important part for a PM, because the list of tools is the list of things it can break. Memory is what it carries between steps, and it is thinner than it looks on a long task. If the work is one step, I do not need an agent; a single model call behind deterministic checks is cheaper and more predictable. So my first question about any agent proposal is how many steps a user repeats today that it would remove.

**Q2. What can agents do well today, and where do they fail?**

They do well on short chains where every output can be checked before anything irreversible happens: gathering and summarising, drafting something a person approves, filling a form from documents, sorting a queue. In pilots I expect four failure modes: compounding error across steps, a confident action taken on a misreading, losing the thread on a long task, and not knowing when to stop. The fourth is the one teams miss, because an agent that is never allowed to say "I could not do this" will declare success instead. That is a statement about where errors land, and it changes over time, so I date any capability claim I make.

**Q3. A vendor says their agent is 95 per cent accurate. What do you ask?**

I ask whether that is per step or per whole run, out of how many runs, and on whose data. Those are different numbers: if a run has four steps and each is right 95 per cent of the time, independently, the whole run succeeds in only about 81 per cent of runs. Then I ask to see the failed runs, not the rate, because the failures tell me which mode I am dealing with, and whether the vendor even logs them. My own plan is a pilot of a few dozen runs on cases we choose, with every failure logged and classified. I plan on the whole-run rate on our data, never on a demo.

**Q4. How do you decide how much autonomy to give an agent?**

I set it per action, not per agent, on a dial with five rungs: suggest, draft and confirm, act with undo, act and report, and unattended. Each rung up needs more in four places - the eval, the logging, the reversal path and the user's consent - and I only climb when those exist and the run data supports it. Reading can sit at the top rung while paying sits at none. I also write the way down before I climb: a switch that drops one rung, who can flip it, and how fast. When a sponsor wants a higher rung than the data supports, I offer the lower rung with a written date to look at the run data again, which usually ends the argument because it is a plan rather than a refusal.

**Q5. Would you build an agent that pays users' bills for them?**

On a course project I wrote this memo and said no to the paying step and yes to the rest. Finding a recurring bill and reading its due date are read-only, and reminding the user can sit at act-with-undo, because a wrong reminder costs a tap. Paying had two hard stops no eval could lift - payment consent did not exist and payment initiation is regulated - and no reversal path we controlled. So I recommended the reminder agent and wrote the exact conditions that would reopen payment, each with an owner. The figures in that project are illustrative, but the structure is the one I would use anywhere.

**Q6. How would you evaluate an agent before launch?**

I separate the method from the bar. The method belongs to the data scientist; the sample and the bar belong to me, because they say which users count. I want a labelled sample of real cases for each action, a whole-run measure on runs we chose, and a bar for the worst case rather than the average. Agents that act need the eval to cover their recovery behaviour too - what they do after something has gone wrong - because that is where a confident wrong action does the most harm. I also count "could not finish" as an acceptable outcome, so the measure does not reward the agent for guessing. If the agent reads content it did not write, I also ask engineering how an instruction hidden in that content could trigger an action, because the answer belongs in a permission rule, not a prompt.

**Q7. What would make you stop an agent you had launched?**

A condition I wrote before launch, not a feeling afterwards. Typically: the whole-run rate on our data falling below the agreed bar, or any action a user could not undo causing them a cost. When that happens, a named person flips the agent down a rung the same day, the affected users are found from the action log and told plainly, and compliance decides who else must hear and when. The analysis comes after, and is shared when it exists. A regulator will not necessarily wait for my investigation, so the first report cannot either.

**Q8. How do you think about the reporting path for an autonomous product?**

I treat it as part of the product. In the Cruise case I studied, the California DMV's October 2023 suspension listed four grounds together, and one of them concerned information the company had given the regulator, alongside a ground about the vehicles' performance; the statement does not say what that information was, so I do not either. The lesson I draw is that who is told what, by when and with which evidence, has an owner and is written before launch. I keep the first report short and factual, sent before the full analysis, and I send logs, not summaries written to reassure.

**Q9. How do you read an industry report saying everyone is adopting agents?**

I read the methodology before the chart. Who published it and what do they sell, who paid for it, what was the exact question, and who answered - how many, found how, and how many did not respond. "Using, piloting or planning to use" among a vendor's mailing list is a statement about that audience's intentions, not about the industry's behaviour. I restate the headline with its denominator before I repeat it to anyone. Then I ask which of our decisions it changes; usually the answer is none. When it reaches the board anyway, I give the CEO one sentence on what it measured and one on what we are doing, with the denominator in a footnote, so it is answered rather than ignored.

**Q10. How do you stay current without chasing every launch?**

I keep a fixed half-hour a week instead of a feed. Ten minutes on primary sources I chose in advance - the release notes and price pages of the providers we use, and the regulators whose decisions touch our product. Ten minutes on one longer piece read to its methodology section. Ten minutes writing three lines: what changed, which roadmap decision it touches, and the condition that would make me act. Over a quarter those notes are what I show when someone forwards the next launch video and asks whether we are behind.
