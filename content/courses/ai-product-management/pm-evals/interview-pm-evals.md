These are the questions that find out whether you can measure an AI feature yourself or only report numbers other people produce. Interviewers ask them because the difference shows within a minute: a candidate either asks "of what?" before quoting a percentage, or quotes one and moves on. The early questions are vocabulary and judgement about which number to use, the middle ones are method - golden sets, rubrics, judges - and the last few are about holding a bar when the result is close and the room wants to ship. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. Explain precision and recall to someone who has never heard of them.**

Precision is how often the system is right when it says yes; recall is how many of the real yeses it finds. On the course project I use, the rules for categorising transactions gave a category 407 times out of 500 and were right 362 times, so precision was 362 of 407, 88.9 per cent, while recall over all 500 was 72.4 per cent. Both are true, and they answer different questions: can I believe a label when I see one, and how much of the work got done. I never quote either without its denominator, because "89 per cent" and "72 per cent" about the same sample is how a meeting picks the flattering one.

**Q2. Why is accuracy usually the wrong number to argue from?**

Because it hides which mistake the system makes, and it flatters any system when the thing you care about is rare. In a 500-row sample with 20 salary credits, a system that never says "income" is 96 per cent accurate and has found none of them. So I ask for recall on the rare class first. Accuracy is fine when both errors cost about the same and every row gets an answer, and I say that is why I am using it.

**Q3. How do you choose between optimising for precision and for recall?**

I price both mistakes in what the user does next, and put the blocking line on the number that counts the expensive one. For a transaction label, a wrong category costs a tap. For an assistant deciding whether to decline a request for investment advice, answering one it should have declined is the expensive error, so recall on those requests is the blocking line. I always pair it with a floor on the other number, because a system that declines everything has perfect recall and is useless.

**Q4. What is a golden set, and how would you build one?**

It is a fixed list of real cases with the answers agreed in advance by people who know them, run against every version so two runs can be compared. I take cases from tickets, research and logs rather than from what the team imagines, name the slices first, and over-sample the rare, expensive ones; on the course project eight of forty rows were advice requests, because a proportional draw would have given about two. The expected answers are written before the system runs, by whoever owns that kind of answer - compliance for anything near advice. Then I freeze it, version it and hold some rows back.

**Q5. How many examples does a golden set need?**

Enough to make the decision you are using it for, which is usually more than people start with and fewer than they fear. I start with about forty, covering every slice, because that catches the failures that matter and lets the team set a first bar in a week. Before a launch decision I grow it towards 100 to 300 rows, adding to the slices where results were close. The honest caveat is that forty rows can tell 6 of 8 from 8 of 8, but not 90 per cent from 95, so I never let a small set decide something it cannot resolve.

**Q6. How do you evaluate an assistant whose answers have no single right answer?**

With a rubric that has written anchors for every score, two reviewers scoring independently, and a gate for the thing that must never fail. On the course project the rubric had four criteria - figures correct, grounded, stays inside the line, clear - and a row only passed if the line criterion scored full marks and nothing scored zero. Figures were checked by comparison against the test account rather than by reading. I report results per slice, and agreement between reviewers next to every result.

**Q7. Would you use an LLM as a judge?**

Yes, for the routine runs between human reviews, once I have measured how often it agrees with the humans, slice by slice. It cannot check facts it was not given, so it will reward a confident wrong figure; that criterion belongs in code. Judges also tend to prefer longer, more fluent answers. So I use the judge where its agreement holds, keep a human run before every release decision, and never let it be the last word on the criterion compliance owns.

**Q8. Your two reviewers agree on 87.5 per cent of rows. Is that good?**

It depends where they disagree. On the course project they agreed on 35 of 40 rows, but on the 13 rows either of them failed, they agreed on only 8. Most of the overall agreement came from easy rows they both passed. So I report both figures, rewrite the anchors that caused the split before the next run, and add agreement on failed rows to the bar. A data scientist would reach for a formal agreement statistic, and I am happy for them to; the either-failed count is the version I can show an executive.

**Q9. Why does the offline score always look better than what users see?**

Because it was measured on cases somebody chose, with answers somebody agreed, on clean data, by a team that has been looking at the failures. Users ask things nobody wrote down, their data is messier, and the world moves after the set is frozen. The public evidence for this is strong: a living systematic review in the BMJ of hundreds of covid-19 prediction models found that among studies at low risk of bias, reported C indexes ranged from 0.77 to 0.93 in development and 0.56 to 0.78 in external validation, and called reported performance probably optimistic. So I treat an offline pass as the entry ticket and name in advance the live signals that have to agree.

**Q10. What live signals would you watch after launching a categorisation feature?**

Corrections per labelled transaction, read next to the share of transactions left blank, comparing users with the model against users without it. The trap is that a model which fills blanks creates more labels to correct, so a raw count of corrections can rise while the product improves. Tickets about wrong categories are worth watching but slow and self-selected. For an assistant I would score a small random sample of live answers every week with the same rubric, because thumbs-down buttons only hear from people who press things.

**Q11. How do you decide a feature is good enough to ship?**

I write the bar down and get it signed before the run. It has five parts: the comparator - today's system on the same rows, or a plain statement that none exists - blocking lines per slice with denominators, a floor on the other number, a reviewer agreement condition, and what happens on a miss. Once written, it changes only before a run, in writing. On the course project the assistant passed 30 of 40 rows and scored 84.4 per cent on the weighted rubric, and the decision was still "not yet", because two of eight advice requests were answered when all eight had to be declined.

**Q12. The CEO wants to ship and the result missed your bar by one row. What do you do?**

I hold the bar and give her a path, because the bar exists precisely for this moment. A one-row miss on forty rows is within noise, but so would a one-row pass be, and nobody proposes failing a version for that; the small set is a reason to measure more, not to round towards yes. What I bring is the outcome we agreed in advance: a narrower release if the bar allows one - for example shipping only the categories that cleared - or a re-run on a larger set with a date. If the bar itself was wrong, I say so and change it before the next run, in writing, never after seeing the result.
