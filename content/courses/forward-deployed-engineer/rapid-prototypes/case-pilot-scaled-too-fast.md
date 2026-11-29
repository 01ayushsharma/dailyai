> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.

## Why this matters

The three lessons before this one assume the danger is that a demo gets mistaken for a working system. This case is the same mistake at a scale no engagement will reach, by a company that was not careless.

It is here for one reason. When the programme was shut down, the company published its own account of why, and that account names at least five distinct reasons. The version that circulated afterwards names one. Watching which four got dropped is the most useful thing in this case, because the same compression will happen to whatever you build.

## The idea

### What happened

**Zillow Group, Inc.**, a United States online real estate company, operated a programme called **Zillow Offers**, which bought homes from sellers directly, renovated them and resold them. On **2 November 2021** it announced it would wind the programme down. The facts here come from the company's own documents: a **Form 8-K** filed with the **United States Securities and Exchange Commission** on that date, and two of the exhibits filed with it, the third-quarter 2021 earnings press release and the third-quarter 2021 shareholder letter. The press release's own title announces both the quarter's results and the plan to wind down Zillow Offers operations.

The 8-K states that on 2 November 2021 the company's board of directors made the determination to wind down the operations, that the wind down "is expected to take several quarters", that the company expected to complete the purchase of homes already under contract and to renovate and sell its inventory through 2022, and that the decision involved a reduction of the workforce by approximately 25%.

The published figures for the quarter ended 30 September 2021 give the scale. The Homes segment reported revenue of about $1.2 billion and a loss before income taxes of $(422) million. The company recorded a write-down of inventory associated with Zillow Offers of $304.4 million in the quarter, and expected a further approximately $240 million to $265 million in the fourth quarter on homes it was under contract to purchase at 30 September, plus approximately $175 million to $230 million of charges for the wind down itself. In the quarter it purchased **9,680** homes and sold **3,032**, ending with **9,790** homes in inventory and **8,172** under contract.

### What the company's own statement gave as the reasons

The documents do not give one reason. They give several, and they give them together.

**Price forecasting was not accurate enough, in both directions.** The shareholder letter states that the company had "been unable to accurately forecast future home prices at different times in both directions", and the press release carries the chief executive's statement that "the unpredictability in forecasting home prices far exceeds what we anticipated". Note the shape of that admission: not a forecast biased one way, which is correctable, but one whose error was unpredictable.

**Operational capacity could not keep up.** The 8-K names "capacity constraints and other operational challenges", and the shareholder letter attributes "significant capacity and demand planning challenges" partly to the price forecasting volatility itself, describes industry-wide renovation labour supply shortages constraining operations, and says supply chain interruptions of the kind recently experienced could result in increased holding times. The purchase and sale counts above show the same thing arithmetically.

**Volume volatility made a scaled operation hard to run.** The letter says the company judged "future significant volume volatility to be an impediment to ramp a scaled operation". This is a statement about operability rather than about accuracy: even with a perfect price forecast, the business would have to hire and fire crews in step with a volatile market.

**The economics at the required scale were unattractive.** The letter states that the company determined that the large scale required "would require too much equity capital, create too much volatility", and that further scaling up Zillow Offers was "too risky, too volatile to our earnings and operations". The press release says continuing to scale would result in "too much earnings and balance-sheet volatility".

**It reached too few of the company's customers.** The letter records that the company had "been able to convert only about 10% of the serious sellers who ask for a Zillow Offer", and that the programme "provides too little opportunity for return on equity, and serves too narrow a portion of our customers".

The common thread is not that one component failed. It is that a forecasting error that would have been survivable at small volume became unsurvivable once the volume was large, the holding times were long and the balance sheet was committed. Each reason is modest on its own. They compound, and they compound in the direction of scale.

### What the popular version gets wrong

The retelling that spread is that the algorithm was wrong: a pricing model made bad predictions and a company lost a lot of money. That is one of the reasons the company gave, and it is the first one, so the compression is not malicious. It is still misleading in two ways.

It drops the operational half entirely. Renovation labour shortages, supply chain interruptions, holding times and demand planning are not model problems and would not have been fixed by a better model, and the company names them alongside the forecasting rather than beneath it.

It also drops the judgement at the end, which is the part an engineer should find most interesting. The final reason is not that the thing did not work but that making it work at the required size would consume too much capital for too little return across too narrow a slice of customers. That is a decision about whether the problem was worth solving at that scale, and one that could in principle have been reached before the capital was committed.

Reduce all of this to "the algorithm was wrong" and the lesson you take away is "build a better model". Keep all five and the lesson is that scaling multiplies every weakness at once, including the ones that are nobody's code.

## Common mistakes

- **Quoting the first reason a postmortem gives and stopping.** When a published account names several causes together, the first one is usually the most quotable, not the most important. Read to the end and carry all of them.
- **Assuming a model that works at small volume works at large volume.** The accuracy may hold. The error's consequences will not, because at scale you are holding the losing positions for longer and more of them at once.
- **Treating operational capacity as somebody else's problem.** Renovation crews, review queues and agent time are the parts of the system that cannot be scaled by provisioning, and they are usually the binding constraint.
- **Reading a successful pilot as evidence about scale.** A pilot measures whether the thing can work. It rarely measures what happens when the volume, the holding time and the commitment all rise together.
- **Letting the strategic question arrive last.** Whether the problem is worth solving at full size is answerable early and cheaply; it is only expensive to answer after the capital is spent.
- **Promising that a prototype's error rate is the product's error rate.** The error rate may survive scaling. The cost of each error usually does not.

## Try it

Waterline Assist drafts replies for an agent to approve. In the pilot it will run on contacts from one team, with one agent approving each draft, and the review queue will be short.

Write the four-line note you would put in front of Priya Dalgleish before anyone proposes extending it to the whole contact centre. Line one: what the error rate was measured on, and what it was not measured on. Line two: the thing that is cheap at pilot volume and expensive at full volume, named specifically. Line three: the operational capacity that does not scale by adding servers. Line four: the one measurement that would have to be repeated at the larger volume before the decision, with who takes it.

**Expected result:** line three is the one most people get wrong. The answer is not infrastructure; it is agent-minutes available to review drafts, and the fact that every contact flagged for human review under a policy rule consumes some of them. A plausible wrong answer for line two is "the model cost per contact", which scales linearly and predictably. The expensive one is a wrong draft an overloaded agent approves: at pilot volume each draft gets real attention and at full volume it does not, so the error rate you measured was the error rate of a system including a careful human, and that human is the component you are about to change.

## Recap

- Zillow Group announced on 2 November 2021 that it would wind down Zillow Offers, its home-buying programme; the facts here are from the company's own Form 8-K filed with the United States Securities and Exchange Commission that day and the earnings press release and shareholder letter filed as its exhibits.
- The company gave several reasons together, not one: price forecasting that was inaccurate in both directions, capacity and operational constraints including renovation labour and supply chain, volume volatility as an impediment to running at scale, an economic judgement that the required scale would take too much capital for too little return, and a conversion rate of about 10% of the sellers who asked.
- The popular retelling keeps only the forecasting and drops the operational half and the strategic judgement, which turns a lesson about scale into a lesson about model accuracy.
- Scaling does not preserve the properties a pilot demonstrated: the same error rate costs more per error, holding times lengthen, and the human capacity in the loop does not grow by provisioning.
- Before anyone extends a pilot, name what the measured number was measured on, which component the extension changes, and who repeats the measurement at the new volume.
