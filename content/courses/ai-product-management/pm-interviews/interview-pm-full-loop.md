These questions make up a full AI product manager loop: two or three from each of the six rounds, in the order a hiring panel might ask them, from the opening question a recruiter uses through to the questions a hiring manager saves for the last half-hour. Use them as a mock loop in one sitting. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What does an AI product manager do that a product manager on a non-AI product does not?**

I make decisions about a product that guesses. Most of the job is the same - users, problems, priorities - but three decisions are new: where a model is worth its uncertainty and where a rule is better, what quality bar it must clear on which sample before anyone sees it, and what the user sees when it is wrong. I do not choose the model or the evaluation method; that is the data scientist's work. I own the sample, the bar, and what the product promises around the model.

**Q2. Why do you want to work on AI products in particular?**

Because the product decisions are harder and matter more. In deterministic software a bug is a defect with a fix; in an AI feature a certain rate of wrong answers is designed in, and someone has to decide which users carry it and what it costs them. I like that the job is mostly judgement under uncertainty with a number attached. In my course project the most interesting decision was not a launch but keeping Income out of the model, because the rules left 19 of 20 Income rows blank and a confident wrong income figure is worse than none.

**Q3. Design an AI feature for a personal-finance app. Give me the first two minutes.**

I'd start by asking whether the goal is retention, conversion to paid or support load, and I'd pick retention if you leave it to me. My user is someone who opens the app at the end of the month to see where their money went and finds a long list they have to fix by hand. Their problem is that the breakdown is wrong or blank often enough that they stop trusting it. Before designing anything, I'd check whether better rules would solve most of it, because a merchant table already handles the common cases. Where it does not - unfamiliar merchants, transfers to people - a model can suggest a category, marked as a suggestion, undone in a tap.

**Q4. In that design, when would you bring up evaluation?**

After the design and before the close, in two or three sentences. I'd say what sample I would want - a few hundred real transactions from one recent month, labelled by people who know the categories - and that I'd want results per category, not one overall figure. I'd say which error is worse: a wrong category is worse than a blank, because a user who sees a wrong figure stops trusting the totals. Bringing it up first would mean designing the measurement before the product exists.

**Q5. How would you know a categorisation model is good enough to ship?**

I'd start from the baseline. In my course project the rules got 362 of 500 right, 72.4 per cent overall, but 362 of the 407 where a rule fired, 88.9 per cent, and the blanks were concentrated in Transfers to people and Income. So the bar has to be per group of categories, agreed with the data scientist before the run, and it has to say what happens below it: there, the model stays silent and the rule's answer stands. Good enough means it beats that floor where users are failed today without getting worse where the rules already work.

**Q6. A vendor tells you their model is 94 per cent accurate. What do you ask?**

Ninety-four per cent of what, labelled by whom, and how close is that sample to our users. A vendor's figure is usually on their own data, and an average over easy cases says nothing about the cases our product fails today. I would not argue with the number; I'd ask to run it on our own labelled sample and look at the hard categories separately. If they will not allow that, that tells me more than the 94.

**Q7. How would you measure the success of that feature after launch?**

One success metric: manual recategorisations per transaction, because that is the work the feature should remove - in my project, 541,000 corrections against 24.3 million transactions in a month, about 2.2 per cent. One guardrail: the "wrong category" support theme, because a model can cut blanks by guessing and the guardrail catches the guesses. I'd watch paid conversion but not claim it, unless we measured it against a holdout. For each number I'd write down in advance what I would do if it moved.

**Q8. Two weeks after launch, quality has dropped. Walk me through what you do.**

First I confirm: which number, against which baseline, since when. Then I locate it by category, by bank, by app version and by date, because a drop in one place has one cause. Then I list everything that changed on the day it started - the model, the prompt, the input data, the user mix, and the metric definition itself - and check each. If the model is the cause, the affected part falls back to the rules while we fix it; if the input changed, the fix is upstream and rolling back the model would not help. Then I tell the owners the number and when I will look again.

**Q9. A rival has launched the feature you decided not to build this quarter. Do you change the plan?**

It changes urgency, not the reason it was held. In my course project the assistant was held at "no road, this quarter" because a compliance question about sending a user's own records to a third party was open, with a named owner and a date. A rival's launch is a reason to make sure that question is answered on time, and to check what the rival actually shipped. It is not a reason to ship before the question is answered, because then the date becomes the commitment and the question becomes an obstacle.

**Q10. Tell me about a time you held a position that someone more senior disagreed with.**

In my course project, which I'll be clear has illustrative figures, the CEO wanted the assistant explored this quarter while it had no road. I did not refuse outright. I proposed a two-week spike on fifty typical questions, with the pass rate the compliance officer would accept set before the run, and I said plainly that the spike bought knowledge and did not change the road decision. The CEO got a date and a result; the open question stayed open. What I learned is that holding a position goes better when you offer the senior person something they can take away.

**Q11. Tell me about a decision that is still open.**

The consent position in my course project. Training the categoriser on users' corrections was allowed only for categorisation, and only on two conditions from the compliance officer: a sentence in the notice saying corrections improve categorisation, and a withdrawal that reaches the training extract, not only the app. Neither condition is met yet, so the position is open, and I would not describe it as approved. I think interviewers ask this to see whether a candidate can leave something unresolved without either overstating it or apologising.

**Q12. What is the hardest part of the job?**

Holding a quality bar when nobody reports to you and everyone has a good reason to move it. Growth wants the launch, engineering wants a date, and the bar is a number on a sheet that only matters because it was agreed before the result. What works for me is doing the arguing early: I get the bar and the sample signed off while nobody has a result to defend, and I make sure the product has a fallback, so that "not yet" still ships something to users. When I have done that well, the arguments are about the next version, not about whether the bar was real.
