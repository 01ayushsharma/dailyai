> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

This module has said that a vendor's number is not your number until you have run it on your own sample, that the threshold is yours even when the score is theirs, and that what you cannot evaluate you cannot buy responsibly.

Here is a published study of a bought-in prediction model that was already running in hundreds of hospitals when a team at one of them measured it against their own patients and their own definition of the thing it predicts. Nothing was stolen, nobody was negligent, and the model does what it says. The gap is between two numbers that were produced in different ways, and the lesson is about which of them a buyer had.

## The idea

### What happened

Every fact below comes from one document: **"External Validation of a Widely Implemented Proprietary Sepsis Prediction Model in Hospitalized Patients"**, by Andrew Wong and colleagues, published in **JAMA Internal Medicine, 2021, volume 181, issue 8, pages 1065 to 1070**, doi 10.1001/jamainternmed.2021.2626, published online 21 June 2021. The article carries a correction notice dated 2 August 2021. Cite it by that reference rather than by a web address.

The subject is the Epic Sepsis Model, which the paper describes as a proprietary sepsis prediction model developed by Epic Systems Corporation. The paper's opening statement is that it "is implemented at hundreds of US hospitals", and that its "ability to identify patients with sepsis has not been adequately evaluated despite widespread use".

The study was a retrospective cohort at Michigan Medicine, the academic health system of the University of Michigan, covering 27,697 adult patients and 38,455 hospitalisations between 6 December 2018 and 20 October 2019. The model's score was calculated every 15 minutes. Sepsis was defined by a composite: the Centers for Disease Control and Prevention surveillance definition, or an ICD-10 diagnosis of sepsis accompanied by two systemic inflammatory response syndrome criteria and one organ dysfunction criterion within six hours of one another. Sepsis occurred in 2,552 hospitalisations, about 7 per cent.

**The number the buyers had and the number the measurement produced were made differently, and the paper says how.** The measured discrimination was an area under the receiver operating characteristic curve of 0.63, with a 95 per cent confidence interval of 0.62 to 0.64. The paper reports that this "was substantially worse than that reported by Epic Systems (AUC, 0.76-0.83) in internal documentation (shared with permission) and in a prior conference proceeding coauthored with Epic Systems (AUC, 0.73)." It then gives its own explanation rather than an accusation: "The large difference in reported AUCs is likely due to our consideration of sepsis timing." The same study computed higher figures on a different basis - time-horizon AUCs of 0.72 to 0.76 - and rejected them in its own text, because, it says, "they are misleading because they treat each prediction as independent." Three numbers, one model, three bases.

**The threshold was chosen by the buyer, not by the vendor.** The model emits a score; somebody has to decide at what score a clinician is paged. The paper records that a score of 6 or higher "was selected by our hospital operations committee to generate pages to clinicians", and that this "is within the recommended score range (5-8) suggested by its developer." At that threshold the paper reports a hospitalisation-level sensitivity of 33 per cent, specificity of 83 per cent, positive predictive value of 12 per cent and negative predictive value of 95 per cent, and alerts fired for 6,971 of the 38,455 hospitalisations, about 18 per cent, "thus creating a large burden of alert fatigue."

**The measurement that decided the question was against current practice, not against nothing.** The paper reports that the model "identified 183 of 2552 patients with sepsis (7%) who did not receive timely administration of antibiotics", and describes that as highlighting the model's low sensitivity in comparison with contemporary clinical practice. The model also did not identify 1,709 of the 2,552 sepsis cases, about 67 per cent. The 183 is the number that answers "what did this add", and it is a different question from "how good is it".

**What the buyers could not inspect was the evidence, not the weights.** The paper's introduction says that "owing to the proprietary nature of the ESM, only limited information is publicly available", and that "proprietary models are difficult to assess owing to their opaque nature." The paper's introduction describes it as a penalised logistic regression that its developer built and validated on data from 405,000 patient encounters across three health systems between 2013 and 2015. The shape of the model was not the secret. What was unavailable to a buyer was an independent measurement on a population like theirs.

**Even the paper that checked the number had a number to correct.** The correction notice states that the article "was corrected on August 2, 2021, to fix an error in the number needed to evaluate presented in Table 2 and the Results." The version worth citing is the corrected one, and that is true of every evidence document you will ever lean on.

### What the primary document does not say

**It does not say that any hospital stopped using the model, or stopped paying for it.** The study reports no decision by any institution about continued use. Its stated conclusion is about adoption, not withdrawal: "The widespread adoption of the ESM despite its poor performance raises fundamental concerns about sepsis management on a national level."

**It does not report harm to any patient.** There is no death, injury or adverse outcome attributed to the model anywhere in the paper. The findings are about discrimination, calibration, missed cases and alert burden.

**It does not say the vendor's figures were wrong.** It reports both sets of numbers and attributes the difference to its own treatment of sepsis timing. What it does say, in its conclusions, is that internal documentation of this kind "may not accurately reflect real-world model performance" - a statement about what a number describes, not about whether it was calculated correctly, and the distinction is the whole of this section. Read that carefully before repeating this case, because the version that circulates - a vendor's claim exposed - is a stronger statement than the document makes, and the weaker statement is the more useful one for a buyer.

**It does not mention price, contract, licence or purchase.** Nothing in it tells you what the model cost or what the agreement said. Everything this module says about the economics of such a decision is ours, not the paper's.

**It is one site, and the authors say so.** The limitations state: "Our external validation was performed at a single academic medical center, although the cohort was large and relatively diverse." They also note that their composite definition was chosen to reflect surveillance and quality assessment, "although sepsis definitions are still debated." The definition of the thing being predicted is itself contested, which is the condition under which two honest measurements most easily disagree.

**An AUC is not an accuracy and not a probability.** It is a measure of how well a score ranks patients who went on to have the condition above those who did not. A reader who converts 0.63 into "wrong 37 per cent of the time" has invented a number. The figure closest to "if it alerts, how often is it right" is the positive predictive value of 12 per cent at this threshold, on this cohort, under this definition - and all three of those qualifiers are load-bearing.

## Common mistakes

- **Accepting a performance figure without its sample and its definition.** Three numbers in this paper describe one model and differ by basis, not by honesty. Ask what population, what definition of the outcome, and what counts as a prediction.
- **Letting the vendor's threshold become your threshold by default.** A supplier can suggest a range. Only you know what your staff do when an alert fires and how many alerts they can absorb, which makes the chosen number a product decision with your name on it.
- **Measuring a bought model against zero instead of against today.** The question is not whether it finds cases. It is how many it finds that your current process would have missed, which is the 183 in this paper and is a much smaller number than the headline.
- **Treating "proprietary" as being about the algorithm.** The model here is described as a penalised logistic regression. What was closed was the evidence about its performance, and that is the thing a buyer actually needs.
- **Quoting an AUC as an accuracy.** Name the kind of number every time: a discrimination measure, a positive predictive value, a share of cases missed and an alert rate are four different statements, and only one of them answers any given question.
- **Citing a paper without its corrections.** This one was corrected six weeks after publication. Check for a correction notice before you build an argument on a figure.

## Try it

A vendor offers Pocketwise a categorisation service and says it is "94 per cent accurate". Dhruv Bhatia wants to sign this week; Pocketwise's own rules get 362 of 500 hand-labelled November transactions right.

Write the two things you would require before that 94 per cent is allowed into a decision, and name the comparison that actually decides it.

**Expected result:** the two requirements are the sample and the definition. **The sample:** 94 per cent of which transactions, labelled by whom, over what period, and in which categories - because Pocketwise's own figure is 72.4 per cent of 500 rows and 88.9 per cent of the 407 where a rule fired, and those two true numbers are 16 points apart on the same table. **The definition:** what counted as correct, since a vendor scoring against merchant-chain lists and Pocketwise scoring against its ten settled categories are measuring different things, and this case shows two honest measurements of one model differing because of exactly that. The comparison that decides it is neither of those figures against the other: it is the vendor's model run on Pocketwise's own 500 rows, scored against the settled labels, and then compared with what the pattern table already does on those same rows. If your answer was to ask for a pilot, you are most of the way there - but a pilot that produces the vendor's number on the vendor's sample reproduces this case rather than avoiding it.

## Recap

- Wong and colleagues published an external validation of the Epic Sepsis Model in JAMA Internal Medicine in 2021, volume 181, issue 8, pages 1065 to 1070, corrected on 2 August 2021, measuring a model the paper says "is implemented at hundreds of US hospitals" against 38,455 hospitalisations at a single academic health system.
- They measured an AUC of 0.63, against 0.76 to 0.83 reported by the developer in internal documentation, and the paper attributes the difference to its own consideration of sepsis timing rather than to any error.
- The alerting threshold was chosen by the hospital's own operations committee from a range the developer suggested, and at that threshold alerts fired on about 18 per cent of hospitalisations while about 67 per cent of sepsis cases were not identified.
- The number that measures what the model added is 183 of 2,552 sepsis patients who had not already received timely antibiotics. Measure a bought model against what you do today, not against nothing.
- The paper reports no harm to any patient, no decision by any hospital to stop using the model, and no claim that the developer's figures were wrong. Say which kind of number you are quoting, and cite the corrected version.
