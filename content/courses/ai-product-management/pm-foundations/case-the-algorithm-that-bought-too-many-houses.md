> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

Everything so far in this module has been a claim: that a probabilistic feature needs a different promise, a different gate and a different idea of what being wrong costs. This case is a company that wrote those claims into its own regulatory filings, in advance, in numbers, and then published what happened.

You will rarely see a stated error tolerance and a realised error side by side from the same organisation, and that comparison is the whole lesson.

One warning about the title. "The algorithm that bought too many houses" is how the story is usually told, and it is not what the filings say - the word "algorithm" appears in none of them. The title is the popular version, kept because that is the form you will meet it in; the last part of this lesson is where the documents correct it.

## The idea

### What happened

**Zillow Group, Inc.** is a United States online real estate company. From April 2018 it ran **Zillow Offers**, a programme that bought homes directly from sellers, renovated them and resold them. On **2 November 2021** it announced it was winding the programme down.

Every fact and quotation below comes from documents Zillow Group filed with the **United States Securities and Exchange Commission** on 2 November 2021: a **Form 8-K** and the exhibits filed with it, the third-quarter 2021 **earnings press release** (Exhibit 99.1) and the third-quarter 2021 **shareholder letter** (Exhibit 99.3), signed by co-founder and chief executive Rich Barton and chief financial officer Allen Parker. One further quotation comes from the company's **Form 10-K for the 2018 financial year**. These are primary sources: a company's own statements to its regulator.

The 8-K records that "On November 2, 2021, the Board of Directors of Zillow Group made the determination to wind down Zillow Offers operations", that the wind down "is expected to take several quarters" and would "result in approximately a 25% reduction of the Company's workforce".

The scale is in the same filings. For the quarter ended 30 September 2021, Zillow recorded a **$304.4 million write-down of inventory** associated with Zillow Offers, attributed in the 8-K to "purchasing homes during the third quarter at higher prices than Zillow Group's current estimates of future selling prices after selling costs". The Homes segment reported revenue of about **$1.2 billion** and a loss before income taxes of **$(422) million**, with a further **$240 million to $265 million** of charges expected in the fourth quarter on homes it was already under contract to buy at 30 September, and separately **$175 million to $230 million** of charges for the wind-down itself. In the quarter it bought **9,680** homes and sold **3,032**, ending with **9,790** in inventory and **8,172** under contract.

### The tolerance the company set, and the error it got

**The design premise was a forecast.** The shareholder letter states it plainly: "When we decided to take a big swing on Zillow Offers three and a half years ago, our aim was to become a market maker, not a market risk taker, underpinned by the need to forecast the price of homes accurately three to six months into the future."

**The error tolerance was stated publicly, in advance, as a number.** The same letter: "We subsequently set unit economic target guardrails publicly of +/- 200 basis points of breakeven economics." Two hundred basis points is two percentage points - a product decision of exactly the kind this module describes, made before the fact, saying how wrong the forecast was allowed to be before the business stopped working.

**The realised error was several times the tolerance, and exceeded what had been modelled.** The letter: "We have been unable to accurately forecast future home prices at different times in both directions by much more than we modeled as possible, with Zillow Offers unit economics swinging approximately 1,200 basis points from Q2 to an expected -500 to -700 basis points in Q4 2021." The press release carries the chief executive's statement that "the unpredictability in forecasting home prices far exceeds what we anticipated and continuing to scale Zillow Offers would result in too much earnings and balance-sheet volatility".

Read that against the guardrail carefully, because the two numbers are not the same kind of number. The 1,200 basis points is a **swing**: the distance travelled between the second quarter's unit economics and the fourth quarter's expected ones. The figure to compare with the guardrail is the destination, **minus 500 to minus 700 basis points** against a band of plus or minus 200 - two and a half to three and a half times outside the published tolerance. Quoting the 1,200 as though it were the breach is the kind of shortcut that gets corrected in front of an audience.

The problem described is not a forecast biased one way, which is correctable, nor one wrong more often than expected. It is that the *size* of the error exceeded what had been modelled as possible. The tolerance was set from a model of how wrong the model could be, and that second model is the one that failed.

**Being wrong made the company buy more of the wrong thing.** This is the mechanism a product manager should find most alarming, and it is in the company's own words: "During Q3 we experienced higher conversion rates than previously observed in Zillow Offers as a result of unintentionally purchasing homes at higher prices than our current estimates of future selling prices." Offer too much, and more sellers accept. The error did not sit still waiting to be measured; it increased the volume of transactions carrying it. Note "unintentionally", which the letter uses twice: no decision to raise prices is described, only buying above its own resale estimates without meaning to.

**The error did not stay in the forecast.** The letter again: "This home price forecasting volatility has also contributed to significant capacity and demand planning challenges... leading to our announcement two weeks ago to suspend signing new contracts through the end of this year." A prediction error became a staffing and renovation problem, because the homes to renovate were downstream of the homes bought.

**The risk had been written down three and a half years earlier.** The 2018 Form 10-K, filed when the programme was new, lists under risk factors: "These assumptions may be inaccurate. Our estimates of what homes are worth may not be accurate, and we may pay more for homes than the price at which we are able to resell them." That is an accurate description of what later happened, published by the company in advance.

### What the primary documents do not say

Two corrections to the popular version matter if you are going to use this case in an interview or a strategy document.

**The word "algorithm" does not appear** in the 8-K, the press release or the shareholder letter, and the company does not blame its public home-valuation estimate, the Zestimate, for the losses. The Zestimate appears in the letter twice, both times favourably, including "our ability to continually improve the Zestimate to be fundamental and foundational to our top-of-funnel, audience, and brand advantage". The company kept the model and shut the business that had bet on it.

**The stated reasons are several and are given together.** The 8-K names "home pricing unpredictability, capacity constraints and other operational challenges". The letter adds that "further scaling up Zillow Offers is too risky, too volatile to our earnings and operations, provides too little opportunity for return on equity, and serves too narrow a portion of our customers", and records converting "only about 10% of the serious sellers who ask for a Zillow Offer". Reduce that to "the model was wrong" and the lesson becomes "get a better model", which is the one conclusion the documents do not support.

## Common mistakes

- **Setting an error tolerance without asking how you know.** "+/- 200 basis points" is a good discipline and it was derived from a model of the error. Ask what the tolerance rests on, and what would make that basis wrong.
- **Assuming errors are independent of volume.** Zillow's mispricing raised acceptance rates. Ask of any feature: does being wrong make this happen more? If so, the error rate is not the risk, the feedback loop is.
- **Measuring the model and not the exposure.** A forecast error of a few per cent is a quality metric. The same error across nine thousand houses held for months is a balance sheet. Only one of those was reported weekly.
- **Comparing two numbers that are not the same kind of number.** A swing is not a breach, and a breach is not a bias. Say which of the three you are reporting, every time.
- **Treating a risk factor as paperwork.** The exact failure sat in the 2018 annual report. A risk with no threshold and no owner is a disclosure, not a control.
- **Concluding "do not use models for big decisions".** Zillow kept the model and wound down the business. The question is what the product does when the model is wrong, and who holds the position while you find out.

## Try it

Pocketwise's bill-payment agent - the one module 15 evaluates - would notice a due bill and pay it from the user's account. Suppose the model that decides "this is a bill, and it is due" is right 97 per cent of the time. Write the three questions this case says you must ask before that number means anything. None of them is about the model.

**Expected result:** First, **what is the tolerance based on, and what would make that basis wrong?** 97 per cent measured on last year's bills says nothing about a month when a biller changes its reference format - precisely the "more than we modeled as possible" case. Second, **does being wrong increase the volume?** Here the honest answer is probably no, which is good news and worth saying, because it is the one Zillow property that does not transfer. Third, and the one that matters most, **who is holding the position while we find out?** Zillow held houses; Pocketwise would be holding somebody else's money that has already left their account, and three per cent is 3,000 wrong payments per 100,000. If your answer was about raising 97 to 99, re-read the case: this company had a better model than its competitors and still could not survive what happened downstream of its errors.

## Recap

- Zillow Group announced on 2 November 2021 that it would wind down Zillow Offers. Every fact here comes from the company's Form 8-K filed with the United States Securities and Exchange Commission that day, the earnings press release and shareholder letter filed as its exhibits, and the 2018 Form 10-K.
- The company publicly set an error tolerance in advance - unit economics within plus or minus 200 basis points of breakeven - and reported a swing of approximately 1,200 basis points, stating it had been unable to forecast prices "by much more than we modeled as possible".
- Its own documents describe the error as self-amplifying: "higher conversion rates... as a result of unintentionally purchasing homes at higher prices than our current estimates of future selling prices".
- The filings never blame an algorithm or the Zestimate; they give several reasons together, including capacity constraints, earnings volatility and converting only about 10 per cent of interested sellers. The company kept the model and closed the business built on it.
- Ask three things of any accuracy figure: what the tolerance rests on, whether being wrong increases the volume, and who holds the exposure while you find out.
