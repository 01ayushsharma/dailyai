These are the questions that test whether you can lead AI work you do not personally build, through people who do not report to you. Interviewers ask them because the weak answer is easy to spot: it names job titles and frameworks, and never says what happened when someone disagreed. The early questions are about roles and hiring, the middle ones about estimating and reporting uncertain work, and the last few about holding a position under pressure from above. Answer each one yourself before reading the model answer, out loud if you can, in under a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What is the difference between a data scientist, an ML engineer and an AI engineer?**

I define them by the work rather than the title, because the titles move between companies. A data scientist frames the question, builds the evaluation and tells me what the numbers do and do not show. An ML engineer takes a trained model into production and keeps it alive - serving, versioning, monitoring, rollback. An AI engineer builds product features on top of a model someone else trained: prompts, retrieval, vendor calls and the code around them. When I read a CV, I ask which of those three things the person did last year.

**Q2. Who would you hire first for a company's first AI feature?**

Usually nobody with a famous title. The first need is labels and domain expertise, and the people who maintain the current rules often have both; in my course project, two support analysts labelled the 500-row evaluation sample. Then a data scientist to say whether the idea works at all, then a data engineer, because the common blocker is data nobody has joined. I would hire the ML or AI engineer once the build-or-buy decision tells me which one the work needs, with a dated default if that decision slips.

**Q3. Which team shape would you choose, and when would you change it?**

For one feature I would embed the specialists in the product team that ships it, because it is fast and close to users. The risk is a lone specialist with nobody reviewing their work, so I arrange review from engineering explicitly. I would not build a central or hub-and-spoke team for a single feature; it adds a queue and a manager. I write down the trigger for revisiting it, such as a second AI feature with its own specialist.

**Q4. How do you estimate an AI project?**

I separate the two kinds of uncertainty. Effort uncertainty - how long something known to be possible will take - I estimate normally. Outcome uncertainty - whether the model can do it at all - I do not put a date on; I buy it down with a spike, time-boxed to about two weeks, ending at a decision gate whose options I write before the work starts. Only after a clear win do I ask engineering for a build estimate, because only then is the remaining uncertainty about effort.

**Q5. How do you work with a data scientist?**

I ask questions she can answer: a named dataset, a named measure and a time-box, plus what I will do with each answer. "Can a model do better?" invites a guess; "in two weeks, on the 500 rows, how many Transfers does any approach get right out of 42?" gets a finding. I own the evaluation sample and the bar, because the sample says which users count; she owns the method. And I protect her time, because ad hoc reporting requests are the usual thing that crowds out evaluation.

**Q6. How do you report uncertain work to executives?**

One page, with the decision I need from them on the first line and a date on it, or "no decision this month". Status is reported against gates, never as percentage complete, because percentage complete implies only effort is left. At most three numbers, each with its denominator. Every risk has a trigger and an action, and stopped work is reported as a decision bought cheaply. What I am trying to prevent is a surprise, because executives cut funding for surprises more readily than for uncertainty.

**Q7. A board member sends the CEO a demo of a new model and asks why you are not using it. What do you say?**

That every candidate takes the same test. In my course project, any model had to run on the same 500 evaluation rows and clear the same quality bar, and I could give a date for the result. I would not call it hype and I would not promise it would win, because I can promise the gate, never the model. If it clears the bar, the real question is switching cost - per-request price, where the data goes, and resetting monitoring - which the demo does not show.

**Q8. How do you use AI tools in your own work?**

Where I can check the output faster than I could produce it, and where nothing I put in is someone else's to share. That covers first drafts I will rewrite, synthesis that returns quotations with participant codes rather than themes, and pre-labelling that a human then confirms row by row. It excludes facts I cannot check, decisions, and anything containing user data unless compliance has approved the tool. In my course project the design lead stopped me putting interview notes into an unapproved assistant, and he was right.

**Q9. The CEO wants the feature live in six weeks. Your data scientist does not know whether the model will work. What do you do?**

I would not accept six weeks and I would not refuse to give a date. I offer a decision date instead: a two-week spike with three outcomes written in advance, and a ship date from engineering only after a clear win. I tell the CEO what each outcome means for the six-week plan, including that a stop keeps the current behaviour and costs two weeks rather than a quarter. If she pushes for a firm commitment, I can commit to the gate's date and to the decision it produces - not to the model's result.

**Q10. What does a launch demo commit you to?**

A demo commits me to every behaviour a viewer will assume from it, so I decide each of those behaviours before it is published and put the limits in the same place as the demo. The case I studied was Google's Duplex launch in May 2018: the posts specified in detail how the calls would sound natural, while saying Google would be "experimenting with the right approach" to transparency over the coming months. Neither post promised that a call would say it was automated. So on my own launches, the compliance owner clears the wording before anything is filmed, and one failure state goes into the video itself.

**Q11. How do you handle a data scientist who disagrees with your quality bar?**

I separate what is mine from what is hers before we argue. The sample and the bar are mine, because they say which users count and what an error costs them; the method is hers, and if she says my bar cannot be measured reliably on the sample I have, she is usually right and I change the sample, not the bar. If she thinks the bar is too high, I ask her to show me the rows where a lower bar would hurt nobody. If we still disagree, the escalation path I agreed in advance says who decides and what evidence they need, so it never lands on the CEO as two opinions.

**Q12. What is hardest about leading AI work you do not build yourself?**

Holding a position when everyone senior to me would prefer a different answer, without any of them reporting to me. The tools I have are evidence and timing: a written gate agreed before the result, a decider named before the disagreement, and a one-page update that never surprised anyone. In my course project the hardest moment was keeping a conversational assistant at "no road, this quarter" while there was steady pressure to start it. What held it was not my authority but the fact that the reasons, and the date we would look again, were already on paper.
