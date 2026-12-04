> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

Every model you are offered arrives with a number its makers measured. A vendor quotes a benchmark, your own data scientist quotes a held-out score, a paper quotes a figure from its authors' hospital. The question this module keeps asking - measured on what, by whom - matters most when the people who built the thing also measured it. In 2020 and 2021 that question was asked, systematically, of hundreds of prediction models built in a hurry for a disease nobody had modelled before, and the answer is the clearest public evidence there is of what happens to a score when someone independent measures it.

## The idea

### What happened

The source is one peer-reviewed article: Wynants and colleagues, "Prediction models for diagnosis and prognosis of covid-19: systematic review and critical appraisal", published in the BMJ, reference **BMJ 2020;369:m1328**. It was a **living systematic review**, meaning the authors updated it as new studies appeared. It was first published on 7 April 2020, and the version read here is its final one, **update 4**, whose final version was accepted on 17 July 2022. It was run by the international covid-PRECISE group in collaboration with the Cochrane Prognosis Methods Group, and it is open access.

The review searched the published research up to 17 February 2021. The authors screened **126,978** titles and included **412 studies describing 731 prediction models or validations**. The final update concentrates on the **606** of those that are prognostic - models that predict what will happen to a person, such as whether a patient with covid-19 will deteriorate or die - and set the diagnostic models aside because testing had become widely available. Of the 606, **381** were newly developed models and **225** were **external validations**: tests of an existing model, in a study other than the one that built it.

Each model was assessed by two reviewers working independently, using a published checklist for how prediction models are reported (CHARMS) and a published tool for judging the risk that a study's results are biased (PROBAST). Where a model had been evaluated more than once, the authors took its performance from the strongest form of validation available, which they ranked as external first, then internal, then **apparent**: evaluation on exactly the data used to build it.

### What the review found

**Almost all of the models were judged at high risk of bias.** Of the 606 prognostic models, 29 were rated at low risk of bias, 32 at unclear risk and 545 at high risk. That is 545 of 606, 89.9 per cent. The kind of number matters: this is a reviewer's assessment of how each study was designed and reported, made with a standard tool, not a measurement of how often each model was wrong.

**The two most common reasons were small samples and weak evaluation.** The abstract names inadequate sample sizes, for 408 models (67 per cent of the 606), and inappropriate or incomplete evaluation of model performance, for 338 (56 per cent). The median model was built on 414 people, of whom 74 had the outcome it predicted. Most models, 556 of 606, used data from a single country.

**Scores reported by the builders sat above scores from independent tests.** The review reports discrimination using the **C index**, which it defines as 1 when a model separates people with and without the outcome perfectly and 0.5 when it does no better than chance. Among studies at low risk of bias, reported C indexes ranged from **0.77 to 0.93 in development studies** and from **0.56 to 0.78 in external validations**. The authors' conclusion is that most studies were poorly reported and at high risk of bias, "such that their reported predictive performances are probably optimistic".

**Independent testing was the authors' condition for use.** Many new models were already published in a form a clinician could use, including web calculators, nomograms and sum scores. The review's response is explicit: because most were at high or uncertain risk of bias, "we do not recommend their routine use before they are externally validated, ideally by independent investigators in other data than used for their development".

**Some models held up.** The abstract names five - the QCovid models, the PRIEST score, Carr's model, the ISARIC4C Deterioration model and the Xie model - as showing adequate predictive performance in studies at low risk of bias.

### What the primary documents do not say

The review is often retold as "covid AI failed". The article supports something narrower and more useful.

**It is not a review of artificial intelligence in the popular sense.** It covers multivariable prediction models of every kind, and its external validations include prognostic scores that predate the pandemic. The finding is about how models were built and checked, whatever technique produced them.

**It does not say 545 models were wrong.** High risk of bias means the study's design or reporting gives reason to doubt its numbers. Some of those models may perform well; the point is that their own studies cannot show it.

**It does not report the two C index ranges as the same models measured twice.** The abstract gives one range for development studies and one for external validations, each among studies at low risk of bias. Read them as two groups of studies, not as a single model's score before and after. The direction is what the authors draw on, and it is what they mean by "probably optimistic".

**It does not say no model was usable.** It names five, and its recommendation is a condition - validate independently, in other data - not a ban.

## Common mistakes

- **Accepting a score measured by the people who built the model as the release number.** The review's whole recommendation is the opposite. Measure on data the builders did not choose, ideally by someone who did not build it.
- **Treating "held out" as "independent".** A random slice of the training pool shares its selection, its period and its quirks. That is internal validation in the review's ranking, one step below external.
- **Reading a risk-of-bias rating as an error rate.** It is a judgement about whether a study's number can be trusted. Say which kind of number you are quoting.
- **Comparing ranges from different studies as one model's decline.** The two C index ranges come from different groups of studies. The direction is the lesson; a precise drop is not in the source.
- **Concluding the whole field is useless.** The review names models that held up. The lesson is a condition for trust, not a refusal to use anything.

## Try it

Tara Mukhopadhyay has trained the first categorisation model on September and October corrections. She reports its score on a random fifth of those same corrections, held back from training. Rukmini Deshpande asks whether that is the number the ship bar is judged on. Decide which sample the bar should be measured against, and why.

**Expected result:** Table 5's 500 November transactions, labelled by the two support analysts, with a "system said" column recorded. That sample comes from a later month, was drawn independently of the training data and was labelled by people who did not build the model, so it is the closest Pocketwise has to an external validation; it is also where the rules' 362 of 500 baseline lives, so the comparison is like for like. Tara's held-back corrections are internal validation: same source, same period, and corrections are self-selected by users who correct things. Her number is still worth reporting, as a check that training worked. If you accepted it because it was held back from training, you have treated "not seen in training" as "independent", which is the gap the review measured.

## Recap

- Wynants and colleagues' living systematic review (BMJ 2020;369:m1328, final update 4) appraised 606 prognostic covid-19 models or validations and rated 545 at high risk of bias, most often for small samples and weak evaluation.
- Among studies at low risk of bias, C indexes ranged from 0.77 to 0.93 in development and from 0.56 to 0.78 in external validation; the authors call reported performance "probably optimistic".
- A risk-of-bias rating is a judgement about the study, not an error rate, and the two ranges come from different studies; quote each as what it is.
- Judge a release on a sample the builders did not choose, labelled by people who did not build the model; at Pocketwise that is Table 5, not a held-back slice of the training corrections.
