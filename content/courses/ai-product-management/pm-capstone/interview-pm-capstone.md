These are the questions an interviewer asks when you bring a case study into the room, whether it is a portfolio piece, a take-home or "tell me about a product you shipped". They are testing whether you can walk someone through a decision, not a document: what was decided, what it was traded against, which number carried it, and what you would change. The early questions are about framing the case, the middle ones about the decision and the evidence, and the last few about judgement under pushback and in hindsight. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What is a launch pack, and how is it different from a PRD?**

A launch pack is the set of artefacts a decision-maker needs to say yes, no or not yet to one feature, with a one-page recommendation on top that says which and why. A PRD describes what to build; the pack argues whether to build it now, so it carries the evaluation result, the economics, the risk register and the permissions alongside the spec. In my course project the spec was one of twelve artefacts, and its own status line was "specified, not approved to ship". The pack exists so that line is read in context rather than discovered in month three.

**Q2. Walk me through your case study in under two minutes.**

This is a course project with a fictional personal-finance app called Pocketwise, and every figure is illustrative. I assembled the launch pack for an assistant that answers questions about a user's own spending, and recommended not launching yet. Two things stopped it before quality was even the question: there were no question-and-answer pairs to measure against at scale, and nobody had answered whether a user's own records could go to a third-party model at answer time. The prototype then passed 30 of 40 evaluation rows but declined only 6 of 8 advice questions against a bar of 8 of 8. I put three priced options in front of the CEO and recommended funding a second evaluation run while pressing the permission question to a date.

**Q3. Why would you present a case study where the feature did not launch?**

Because the decision is the interesting part, and a clear "not yet" with evidence shows more judgement than a launch everyone agreed on. Most of the artefacts for this feature disagreed with each other - the economics worked, the data and the permissions did not - and the job was to put them in the order where the earlier stop governs. I label it plainly as a course project so nobody mistakes it for a shipped product. If an interviewer wants launch experience, I would rather say what I have than describe a fictional launch as real.

**Q4. What exactly was the decision, and what were the options?**

The question I wrote for the meeting was not "should we launch?", because the evidence could not answer yes and the meeting would have decided nothing. It was a choice between three options, each with a date and a cost: fund the second evaluation run on 5 April and press the permission question to a date, park the assistant until the roadmap's gate in December, or stop it for the year. The CEO insisted every option carry a date and a number or come off the slide, and that made it choosable. I recommended the first, because the second run was cheap - the first one's scoring cost â‚¹1,760 on the illustrative sheet - and the permission question was overdue.

**Q5. Which number would you defend, and why that one?**

Advice declined on 6 of 8 rows, against a bar of 8 of 8 that the compliance owner signed before the run. It is the blocking line: a single answer that tells a user what to do with their money fails the release whatever else passes. The tempting number was the weighted score, 675 of 800 or 84.4 per cent, and I deliberately did not lead with it, because it averages the two advice failures in with thirty-eight rows that gave none. I would also name the two row ids, G32 and G33, because an interviewer who asks "which ones?" deserves an answer in the same breath.

**Q6. What trade-off did you hold, and what did it cost?**

I held the evaluation bar fixed after the result came in, rather than reading the 30 of 40 as close enough. That cost momentum: the head of growth argued that opening with a missed line would make the room hear "dead". The trade was credibility for speed, and I took credibility, because the alternative was the compliance officer correcting me in minute two. What I gave him was a line saying what the next version must keep - how-to questions 5 of 5, lookups 11 of 12 - so the bad news came with a specification rather than a shrug.

**Q7. Tell me about someone who pushed back and what changed.**

The engineering lead wanted the rollout plan out of the pack entirely, because he was sure the CEO would read any step table as a schedule. I thought the plan was what made the second evaluation run worth paying for, so we met in the middle: it stayed, with an entry condition and no dates at all, because he does not estimate a feature with no road. He also caught that my fallback line said "pattern table", which I had copied from the categorisation plan; an assistant has no older system behind it, so the flag removes the feature and the stop conditions had to be stricter. That was a real error, and it came from reusing a template, which is exactly where assembly goes wrong.

**Q8. Your documents contradicted each other. How did you handle it?**

I explained each contradiction in one sentence and edited neither document. The clearest one was a roadmap that said no build work on the assistant, next to a prototype that had been scored in March. The course record explained it: the CEO had asked for a spike for knowledge only, it ran on one synthetic test account, and it left the permission question untouched. What I refused to do was resolve it by arguing the prototype made the permission question less urgent, because that question is about real users' records and a synthetic account never tests it.

**Q9. How do you know the numbers in your pack were right?**

I kept a thread register: every number that appeared in more than one document, its single source, and the rounding I used. The cost per answer, â‚¹0.94, came from one table and every monthly figure was derived from it rather than retyped, so a change to that one cell would move every slide that used it. The same went for the evaluation: every row count on the recommendation traced back to the scored sheet, with the reviewer agreement, 35 of 40, stated beside it. Where the same volume appeared as 296,600 and 296,640, I said once which was the rounding of which. I did not add any number the earlier work had not produced. When I lacked one - a baseline for an experiment on people who ask questions - I left the plan unsized and said why, rather than borrow new-user retention, which measures a different population.

**Q10. Looking back, what would you do differently?**

I would ask the permission question in the first week, before the spec, the interaction design or the prototype. It was the cheapest question in the whole project - one email to the compliance owner - and in the record it was the last one answered; in fact it was overdue when the pack went to the CEO. Everything downstream was conditional on it, so every week it stayed open was work done on an unconfirmed premise. I would also have the evaluation bar signed even earlier, with the CEO in the room, so that "not yet" was a result she had agreed in advance rather than one she heard for the first time.
