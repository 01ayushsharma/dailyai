These are the questions that test whether you can prove an AI feature was worth building, or only point at numbers that went up after it shipped. Interviewers use them because the gap is audible: a strong candidate names a denominator and a comparison group without being asked. The early questions are about choosing the right numbers, the middle ones about attribution and experiments, and the last few about what you say when the numbers disagree with each other or with the room. Answer each one yourself before reading the model answer, out loud if you can, in under a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. What would your north star be for an AI feature like smart categorisation?**

I would pick the user behaviour that shows the value arrived, counted so it rises only when users are better off. For categorisation in my course project, that was transactions carrying a category the user did not change, per 100 transactions seen. It refuses to count activity: a model that labels everything wrongly raises "transactions categorised" and lowers this. I would not put revenue at the top, because a dozen things move revenue and I could not tell whether the model worked. Plus conversion went in as a guardrail, with the link from the north star to revenue written as a hypothesis to test.

**Q2. What is the difference between a KPI and a guardrail?**

A KPI is a number beneath the north star that one team can move this week and that explains why the north star moved, like corrections per transaction. A guardrail is a number that does not have to improve but must not fall past a stated floor while we chase the north star, and crossing it pauses the work. I write guardrails as floors at the bottom of the range the metric already visits, not as "must not drop", because monthly numbers move by a point with nothing launched. In the project, new-user retention ran at 31, 31 and 32 per cent with no change at all, so "no drop" would have fired on noise.

**Q3. How do you measure trust in an AI feature without a survey?**

I measure whether people rely on the output without checking it, which shows up in the logs. Three signals: how often users open the transactions behind a total before moving on, how often a session ends on a correction and the user does not come back for 30 days, and whether a falling correction rate agrees with a blind random audit of labels. I read all three as a difference between users with the feature and users without it, because on its own a count has no baseline. And I would add a survey only as a complement, because what people say they trust and what they rely on differ.

**Q4. Corrections fell after launch. Is that good news?**

It might be, and I would not say so from the fall alone. Falling corrections are what success looks like, and they are also exactly what fatigue looks like: one research participant in my project said they fixed categories for two months and then stopped. So I would check a blind audit sample of labels. If the error rate fell with the corrections, the model improved; if it held, people gave up. I would also compare correction-ended exits against the control group before telling anyone the model earned trust.

**Q5. Name some vanity metrics you would refuse for an AI feature.**

Registered users instead of actives, because it only rises; in the project 412,000 monthly actives sat inside 1,014,000 registered. Transactions categorised, which grew by 900,000 in two months while the uncategorised share stayed at 18.5 per cent. Outputs the system controls, like insights generated or answers produced. Corrections presented as engagement, when each one is a user doing the model's job. Offline scores quoted as outcomes, and thumbs-up counts, which are selected rather than sampled. For each one I name the replacement in the same breath, because refusing a number without offering one just loses the argument.

**Q6. The metric went up after launch. How do you know it was the feature?**

I ask what the number would have been without the feature over the same period, and I need a stand-in for that. The strongest is a holdout: a random group kept without the feature after launch, with a written end date. Without one, I compare the change in a group that got the feature with the change in a comparable group that did not, which only works if the two were moving in parallel beforehand. Benchmarking against our own recent range is the weakest, because it assumes the world held still. In the project, Plus conversion rose from 5.7 to 6.0 per cent in three months with nothing launched, which is exactly the rise a careless slide would credit to a launch.

**Q7. How do you know it was the model and not the rest of the feature?**

Often I cannot, from one test, and I say so. A launch changes the model, the screen, the copy and sometimes the onboarding at once, and an A/B test measures the whole bundle. If the question matters - say, whether a cheaper model would do - I run a test where only the model differs: same screen, same copy, two models behind the flag. Otherwise I report the result as the effect of the feature as shipped, not of the model, which is the honest claim and usually the one the business needs.

**Q8. The north star went up, but support tickets went up too. What do you do?**

I treat the tickets as a guardrail before treating them as noise. First I divide: tickets per 1,000 actives, because a growing user base raises the count on its own. If the rate crossed its floor, the rollout pauses, whatever the north star says, because that is what we agreed when we wrote the floor. Then I read the tickets themselves for the theme that moved; a rise in wrong-category tickets means something different from a rise in privacy questions. Only after that do I decide whether the north star's gain was bought at the users' expense.

**Q9. How do you write OKRs for an AI feature when the model might change mid-quarter?**

Key results measure user behaviour from the metric tree, so any model that produces the behaviour counts. Model scores, like precision on an eval sheet, go into the quality bar every version must clear, not into the quarter's goals; otherwise a vendor retiring a model version voids the OKR. Delivery dates are milestones, not key results, because shipping something nobody uses meets them. And every key result has a start value, a denominator and a guardrail beside it.

**Q10. Which growth loop would you build into an AI feature first?**

It depends on which loops the company is allowed to run today, and I check that before projecting anything. The data loop - use, corrections, a better model, more use - is the best long-run asset, but in my project training on corrections was scoped and conditional, with two conditions unmet, so it could not turn yet. A sharing loop in a finance app sends a user's spending to someone the company has no relationship with, which is a disclosure question first. So I led with the paid-value loop: free insights show the work removed, some users convert, and the revenue pays for labelling that improves the next model.

**Q11. How would you size an A/B test, and who owns that?**

The method is the data scientist's; the smallest effect worth acting on is mine, because it is a product judgement about what would change a decision. In the project the primary metric was 30-day new-user retention at 32 per cent, and I set two points as the smallest lift worth having. A common rule of thumb then gives 16 times 0.32 times 0.68, divided by 0.02 squared, about 8,700 users per group. I turned that into a duration from the real arrival rate of new users, stated as a floor because we only had net growth, and wrote the decision rule before the test started.

**Q12. What do you say when you genuinely cannot attribute a result?**

I would say it in a sentence that survives scrutiny: the rise is associated with the launch, not shown to be caused by it, here is the size, here is the trend beforehand, and here is the test that would settle it. It costs a little credit in that meeting and protects every number I report afterwards. A public example I find useful is Chegg's first-quarter 2023 filing, where management said it now believed ChatGPT was affecting new customer growth from March, gave no figure for it, and shortened its guidance to the current quarter. Stating a cause at the strength the evidence allows, and shortening how far ahead you claim to see, is what I aim for.
