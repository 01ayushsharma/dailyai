These are the questions that find out whether you can put a price on something that costs money every time it is used. Interviewers ask them because the gap shows within a minute: a candidate who has done it talks about cost per request, who creates the cost and what the free tier must buy, and a candidate who has not talks about "monetisation strategy". The early questions are about cost and pricing models, the middle ones about selling and positioning, and the last few about margin trouble and claims under pressure. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. How do you work out what one AI answer costs?**

I build it line by line rather than quoting the provider's price. The model line is input tokens times the input price plus output tokens times the output price; then I add an allowance for retries, the retrieval and serving around the model, and any human review. In the Pocketwise course project, on illustrative figures, that is ₹0.82 of model cost, ₹0.07 of retries and ₹0.05 of serving, so ₹0.94 an answer, and review is not in it yet. I say which lines are measured and which are placeholders, because the retry and review rates are quality assumptions until a pilot measures them.

**Q2. Why does an AI feature change gross margin when ordinary software features did not?**

Because each use costs money. A conventional feature costs about the same whether ten people or ten thousand use it, so margins stay high as usage grows. A model call is a small purchase every time someone asks, so cost of goods rises with usage, and if revenue is a flat subscription it does not rise with it. That is why I track AI cost against the revenue that pays for it, not against total revenue. In the course example the assistant's monthly bill was about 7.6 per cent of Plus revenue at six answers per asker, and 15.2 per cent if askers doubled their use to twelve. Neither number is alarming on its own; what matters is that the second one arrives without anyone changing the price.

**Q3. How would you price an AI assistant inside a consumer subscription app?**

I compare seats, usage, outcomes and bundling against the cost per request. For a consumer app I usually bundle it into the paid plan with a free-tier limit, because a per-question price makes people ask less and outcomes are hard to measure. Then I check the paid plan's heaviest user: at ₹149 a month and ₹0.94 an answer, a subscriber breaks even at about 158 answers a month, so I watch the share of subscribers approaching that rather than capping everyone. Capping paying users punishes the people who are already profitable, and most of them will never come close to the line. If the share near break-even starts to grow, that is the moment to talk about a higher tier, not before.

**Q4. How do you set a free-tier limit?**

I cost the ceiling before I pick the number. Free users who ask, times the cap, times the cost per request, gives the most the free tier can cost in a month; divided by the paid price, it gives the new subscribers needed to pay for it. On the course figures a cap of three answers is a ceiling of about ₹1.31 lakh a month and about 880 new subscribers. I treat the cap as a setting to test against a second value, because the cost sheet cannot tell me what limit forms a habit.

**Q5. Why divide AI cost by the people who use the feature rather than by all users?**

Because only those people create the cost, and only their behaviour can change it. Spread over all monthly actives, an assistant's bill can look like well under a rupee a user, which is true and tells you nothing. Divided by the people who ask, it was ₹5.64 a month in the course example, and most of them were on the free tier. That second number is the one a pricing decision needs. It also tells you where to look when the bill moves: a rising cost per asker means people are asking more or answers are getting longer, while a rising asker count means the feature is spreading. Those are different problems with different fixes.

**Q6. What changes when you sell an AI feature to a company instead of a person?**

Almost everything except the model. There is a buying group rather than one person, the proof they want is evidence on their own data rather than a good experience, and a security review will ask where data goes, whether it trains anything and how deletion reaches every copy. I offer a priced pilot with the sample, the bar and the labeller agreed up front. And in the contract I commit to the fallback, the review path and the measurement, never to an accuracy figure on traffic nobody has measured. Seat pricing usually fits better here than per-request pricing, because a finance team wants a number it can budget for a year. I still model the heaviest seat, because an enterprise customer can use a feature far harder than any consumer.

**Q7. How do you position against a competitor using the same model as you?**

I stop competing on the model, because they can rent it too. I position on what they cannot rent: data we are permitted to use, the workflow around the answer including what happens when it is wrong, measured quality on our users' hard cases, and a cheaper cost per request that lets us be more generous on the free tier. Before deciding anything I test their feature on the cases I know are hard for us, because a launch page shows only the happy path. If they really are better on those cases, I would rather know now and change the roadmap than find out from churn.

**Q8. What is AI washing, and how do you keep your own copy clear of it?**

It is claiming a product uses AI, or achieves something with it, that it does not. Regulators have acted on it: in March 2024 the US SEC announced settled charges against two investment advisers over AI claims, and the FTC's order against DoNotPay requires evidence before it claims its service performs a professional service like a professional. I keep a claim register: the exact words, the evidence behind them, who signed them off and what a user might do on the strength of them. A claim with no measurement is reworded, delayed until measured, or cut. The register is cheap to keep and it turns an argument about tone into a question about evidence, which is easier to settle.

**Q9. Your AI feature is margin-negative on free users. What do you do?**

First I accept that free users are always margin-negative on a per-request feature; the question is whether the cost is bounded and buys something. I find the line driving it - context size, retries or review - and check whether a design change fixes it before any pricing change. Then I cap the free tier at a ceiling I can name, and write the conversion that ceiling must buy next to it. If the pilot cannot get near that conversion, I tighten the cap rather than raising the paid price on people who are already profitable. I also check whether the cap is hurting the free-to-paid move it was meant to encourage; a cap that is too tight can stop people forming the habit that makes them pay.

**Q10. The CEO wants to tell investors you are "an AI-first company" before anything has launched. What do you say?**

I would say we cannot use the phrase yet, and offer a sentence we can defend. At Pocketwise, in the course project, the product had no model live and categorisation was a table of patterns, so the true sentence was that we were replacing a rules-based categoriser that left 18.5 per cent of transactions uncategorised, launching to a measured slice first. Statements to investors are not a safe place for overclaiming, and legal decides the final wording. The CEO gets a sentence that is still true after the launch, which is the one worth repeating.
