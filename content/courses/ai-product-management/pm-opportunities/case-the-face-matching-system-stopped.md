> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

This module has said that a capability is a claim about an input you already have, that every capability arrives with a question that rules it out, and that risk is a sentence about what one wrong answer does and to whom. Those are claims made in a course.

Here is a retailer that chose a capability to serve a wish, deployed it across hundreds of stores, and ended up in a federal court with a regulator. Naming which kind of document you are quoting matters more than usual here: a complaint contains allegations, and a settled order is not a finding that they were true.

## The idea

### What happened

Every fact and quotation below comes from two documents filed in the United States District Court for the Eastern District of Pennsylvania in *Federal Trade Commission v. Rite Aid Corporation*, case 2:23-cv-05023: the **Complaint for Permanent Injunction and Other Relief**, filed by the FTC on 19 December 2023, and the **Stipulated Order for Permanent Injunction and Other Relief**, signed by the court on 23 February 2024 and filed on 26 February 2024. Where a figure comes instead from the Commission's own published announcement of the case, this lesson says so.

Rite Aid is a United States retail pharmacy chain. The FTC's announcement of 19 December 2023 describes it as having deployed facial recognition technology from 2012 to 2020 in hundreds of stores. The complaint alleges the technology flagged people the company had deemed likely to engage in shoplifting or other criminal behaviour, to "drive and keep persons of interest out of [Rite Aid's] stores", and that a match against that database sent a **match alert** to a store employee's phone.

The complaint alleges that employees acted on those alerts by following shoppers, banning them, publicly accusing them of past criminal activity, searching them and calling the police, and that in numerous instances the alerts that led to those actions were false positives. The parties then settled: the court's order prohibits the company, for five years, from "deploying or using, or assisting in the deployment or use of, any Facial Recognition or Analysis System... in any retail store or retail pharmacy or on any online retail platform", and required deletion, within forty-five days, of the collected photos and videos "and any data, models, or algorithms derived in whole or in part therefrom".

**The capability was chosen for a wish, and the input was whatever the cameras produced.** The alleged goal - keep persons of interest out of the stores - is what this module calls a wish: no defined input, no defined output. The input ended up being excerpts from closed-circuit television, photographs taken on employees' mobile phones, and photographs of images on video monitors. The complaint alleges that employees were trained to "push for as many enrollments as possible", that at least tens of thousands of people were enrolled, and that a vendor had told the company that "[t]he quality of the photos used for [facial recognition technology] is extremely important.... Without good quality photos, an enrollment is not useful."

**The suppliers put their refusal to stand behind the output in writing.** The complaint quotes a vendor contract stating in capitals that the vendor "MAKES NO REPRESENTATIONS OR WARRANTIES AS TO THE ACCURACY AND RELIABILITY OF THE PRODUCT IN THE PERFORMANCE OF ITS FACIAL RECOGNITION CAPABILITIES", and a second vendor's alerts as carrying the words "identified a PROBABLE match. Feature matching technology cannot guarantee 100% matches. Discretion is advised."

**The one risk written down was reputational.** The complaint alleges that an internal presentation arguing for expanding the programme after the pilot "identified only a single risk associated with the program: '[m]edia attention and customer acceptance.'" Nothing in that line is about the shopper who is wrongly matched.

**The system produced a confidence number, and the people acting on it did not see it.** The complaint alleges the technology generated confidence scores, that an alert was sent when the score passed a threshold the company chose with its vendors, and that "match alerts provided to the store-level employees generally did not include confidence scores, so the employees who operated Rite Aid's facial recognition technology generally did not know the score associated with a given match alert." The majority of enrolments carried the instruction "Approach and Identify" - approach the person, ask them to leave, call the police if they refuse.

**Nobody could say how often it was right.** The complaint alleges that employees failed to "resolve" - to record an outcome for - approximately two thirds of all match alerts between December 2019 and July 2020, and that the company therefore "did not have a reasonable basis to believe that any given match alert was likely to be accurate". Its sharpest example is one enrolment image uploaded in the Bronx on 16 May 2020: by July 2020 the system had generated over 1,000 match alerts for it, nearly 5 per cent of all alerts in that period, over 99 per cent of them in or near Los Angeles, with outcomes recorded for fewer than 3 per cent - all of those labelled "Bad Matches".

### What the primary documents do not say

**They do not establish that any of this happened.** The stipulated order records that "Defendants neither admit nor deny any of the allegations in the Complaint", except as stated in the order itself. A complaint is the regulator's pleading and a stipulated order is a settlement entered by the court, not a verdict after a trial. Everything above is therefore what the FTC alleges, and the five-year prohibition is the part that is a fact rather than a claim.

**They do not contain an error rate.** "Thousands of false-positive matches" is a count of recorded instances over a period, not a share of alerts, and the complaint's own allegation is that the share was never tracked. The over-5,000 figure counts alerts raised more than 100 miles from the enrolling store, which the complaint treats as likely false positives rather than confirmed ones. If you want a sentence of the form "the system was right X per cent of the time", these documents cannot give you one, and that absence is the case.

**They do not report a measured difference in error by race or gender at this company.** The general statement that many facial recognition technologies produce more false positives for some groups than others is made about the technology in the field, not measured on this deployment, and the complaint alleges the company never tested for it. The store figure often quoted - that about 80 per cent of the company's stores are in plurality-White areas while about 60 per cent of the stores using the technology were in plurality non-White areas - is a share of **stores**, a statement about where the system was installed rather than about how often it was wrong.

**They do not say whether the programme worked.** No figure for theft prevented, losses avoided or incidents detected appears in either document. The only statement on benefit is a legal conclusion in the complaint: "The harms outlined above are not outweighed by countervailing benefits to consumers or competition." Years of operation across hundreds of stores produced a record with no measurement on either side of the ledger.

**They do not blame the technology.** The allegations are about deployment practice - enrolment image quality, no testing before or after launch, training that did not cover false positives, no verification before acting, no recording of outcomes. Nowhere do the documents allege that the vendors' systems failed to do what they were sold to do.

## Common mistakes

- **Letting a wish become a capability brief.** "Keep the wrong people out" has no defined input and no defined output, so the input becomes whatever the cameras produce. Write the input and the output before the capability is named.
- **Treating a supplier's disclaimer as legal boilerplate.** A sentence saying the product cannot guarantee a match is a specification. If the limits are written in capitals and nobody reads them to the people acting, you have bought a capability and discarded its manual.
- **Writing a risk register that only names risks to the company.** "Media attention and customer acceptance" is a real risk and it is not the risk. Every risk line for a feature that classifies people needs a second column for what happens to the person classified wrongly.
- **Producing a confidence number and not routing it to the decision.** A score that never reaches the person who acts is the same as no score, and worse in one way: the organisation believes it has a safeguard.
- **Shipping without an outcome record.** If you cannot say how many of your flags were right, you cannot improve the system, defend it or know when to stop. Decide what gets recorded, and by whom, in the document that decides what gets flagged.
- **Quoting a count as if it were a rate.** Thousands of recorded false positives and a false-positive rate are different claims resting on different arithmetic. Say which you have, and if it is the first, say that the denominator does not exist.

## Try it

Pocketwise's categorisation model will return a confidence score with every category, and Dhruv Bhatia wants the low-confidence ones handled automatically: anything under the threshold shows as Uncategorised, and the model's output is applied silently everywhere else.

Using this case, write the two instructions you would add to the brief before that ships.

**Expected result:** both instructions are about what happens to the number and to the outcome, not about the number's value. **One: the score goes wherever a decision is made on it.** If a support analyst will ever act on a flagged transaction, the analyst sees the score and knows what a low one means; a confidence value that stays inside the service is a safeguard nobody can use. **Two: every acted-on case records an outcome, with a stated denominator, from day one.** Was the category corrected by the user within seven days, yes or no, recorded for a defined sample of applied categories rather than only for the ones that generate a ticket. Without that you will be able to say that thousands of categories were corrected and unable to say out of how many, which is the position the FTC's complaint describes. If your answer was to set the threshold more cautiously, notice what that does not buy: a threshold changes which answers reach the user and says nothing about how often the ones that do are right.

## Recap

- The Federal Trade Commission filed a complaint against Rite Aid Corporation on 19 December 2023 in the United States District Court for the Eastern District of Pennsylvania, case 2:23-cv-05023, over its deployment of facial recognition in its stores. The parties settled, and the court's stipulated order, signed on 23 February 2024, bars the company from using facial recognition in retail for five years and required deletion of the collected images and anything derived from them.
- The defendants neither admitted nor denied the complaint's allegations. Describe them as allegations, and the five-year prohibition as the fact.
- The documents contain no error rate, because the complaint alleges outcomes were never recorded: approximately two thirds of match alerts in a seven-month period went unresolved, and one enrolment generated over 1,000 alerts with outcomes recorded for fewer than 3 per cent.
- They contain no measurement of benefit either. A capability ran for years across hundreds of stores and the record shows neither what it cost the people it misidentified nor what it saved the company.
- Ask of your own feature: is the brief a wish or a capability with a defined input and output; does the confidence number reach whoever acts on it; what outcome is recorded, out of what denominator; and whose name is in the risk line other than the company's.
