> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

An autonomous product is judged twice when something goes wrong: once on what it did, and again on what its makers said about it afterwards, to whom and how fast. The second judgement can cost more than the first. In October 2023 a state regulator suspended a company's permits to run driverless cars, and of the four grounds it listed, one concerned the vehicles' performance and one concerned information the company had given it. For a PM, the lesson is that an autonomous product's reporting path is part of the product, designed and tested before launch, and not something improvised on the day.

## The idea

### What happened

This account rests on three primary documents. The first is a press statement issued by the California Department of Motor Vehicles (DMV) on 24 October 2023, "DMV Statement on Cruise LLC Suspension". The second and third are the safety recall Cruise LLC submitted to the United States National Highway Traffic Safety Administration (NHTSA) under 49 CFR Part 573: the Part 573 Safety Recall Report published by NHTSA as recall **23E-086** (manufacturer recall number 23-02, submission date shown as 7 November 2023), and Cruise's own attached report, dated 2 November 2023.

According to Cruise's recall filings, on 2 October 2023 a Cruise vehicle operating in driverless mode was involved in a collision in which a human-driven vehicle struck a pedestrian and propelled the pedestrian into the Cruise vehicle's path. The Cruise vehicle braked aggressively but still made contact. After coming to an initial stop, it attempted to pull over out of traffic, pulling the pedestrian forward. The filings state that its software "inaccurately characterized the collision as a lateral collision" and so chose to pull over rather than remain stationary.

The filings say Cruise met the DMV, NHTSA and other San Francisco officials on 3 October, briefed the California Public Utilities Commission, and reported the incident to NHTSA that day under its Standing General Order. Cruise then reviewed historical driving data and ran simulations for about three weeks, completing that review on 23 October.

On 24 October the DMV suspended Cruise's autonomous vehicle deployment and driverless testing permits, effective immediately. Its statement lists four grounds by regulation number, which in plain words are: that based on the vehicles' performance they are not safe for the public's operation (13 CCR §228.20(b)(6)); that the manufacturer has misrepresented information related to the safety of its autonomous technology (§228.20(b)(3)); that an act or omission of the manufacturer makes its testing an unreasonable risk to the public (§227.42(b)(5)); and that a practice requires immediate suspension for the safety of people on a public road (§227.42(c)). The statement says the suspension did not affect Cruise's permit for testing with a safety driver, that there is no set time for a suspension, and that reinstatement depends on Cruise meeting the DMV's requirements to the department's satisfaction.

Cruise's attached report says that on 26 October it estimated a collision with risk of serious injury could recur because of this subsystem every 10 million to 100 million miles of driving on average, and that these findings, "the recent decision by the California DMV" and a wish to improve trust led it to pause its driverless fleet. The recall covered 950 units of its driverless software, and the remedy was a software update with which, the filing says, the vehicle "would have remained stationary" in the 2 October incident.

### What the documents show

**The failure was in the recovery step.** By Cruise's own account, the harm the recall addresses came after the first contact, from an action the system chose to take next: pulling over. That is the agent pattern from earlier in this module - a misread situation (the collision classed as lateral) followed by a confident action on the misreading. A product that acts must be evaluated on what it does after something has gone wrong, not only on avoiding the first error.

**The regulator's grounds mixed performance and information.** Of the four grounds in the DMV statement, one is about vehicle performance and one about misrepresented safety information; the other two are general risk provisions. The statement gives them together and does not rank them, so neither should be read as "the" reason. What a PM can take from that list is that a regulator treats what a company tells it as part of whether the product may run.

**The regulator acted before the company's own process finished.** Cruise's filings date its review's completion to 23 October and its own pause to 26 October; the DMV suspension came on 24 October. Whatever the merits of a three-week internal review, the regulator did not wait for it. An autonomous product's reporting path has to work on the regulator's clock, not on the time an investigation takes.

**The risk figure is an estimated recurrence interval.** "Every 10 million to 100 million miles on average" is Cruise's own estimate, from historical data and simulation, of how often a collision with risk of serious injury could recur from this subsystem. It is not a count of events, and its two ends differ by a factor of ten. The 950 is a count of software units in the recall population, not of vehicles involved in incidents. Name which kind of number you are quoting before you compare it with anything.

**Suspension was partial and conditional.** The DMV suspended driverless deployment and driverless testing; testing with a safety driver continued, and Cruise's filing says its supervised fleet remained in operation. The autonomy rung was taken away, not the product. That is the regulator's version of the dial from earlier in this module.

### What the primary documents do not say

The popular version of this event adds details these three documents do not contain. None of them gives a distance the pedestrian was moved; a search of both recall documents for a distance finds none, and the DMV statement does not describe the incident at all. None of them mentions video. The DMV statement names misrepresentation as a ground by citing the regulation, but it does not say what information was misrepresented, by whom or when, and Cruise's recall filings neither use the word nor respond to it; they refer only to "the recent decision by the California DMV". The documents also do not say the company "lost its licence": the DMV's word is suspension, with a route to reinstatement, and one permit was unaffected. If you read a distance, a video account or a specific misrepresentation elsewhere, find the document it comes from before repeating it. This lesson makes no claim about what was or was not shown to whom.

## Common mistakes

- **Evaluating only the first error.** The recall concerns what the system did after a collision. Test your agent's recovery actions - retry, undo, pull over - as hard as its first action.
- **Treating the reporting path as communications work.** The DMV listed an information ground beside a performance ground. Who tells the regulator or the user what, and how fast, is a product requirement with an owner.
- **Waiting for the internal review before saying anything.** The regulator acted the day after Cruise's review finished and two days before Cruise's own pause. Design a first report that can go out before the full analysis does.
- **Quoting an estimated interval as a rate of events.** "10 million to 100 million miles" is an estimate with a tenfold range. Say so in the sentence that quotes it.
- **Repeating the popular details.** A distance, a video and a specific misrepresentation are not in these documents. Cite what the source says, and nothing more.

## Try it

Pocketwise's reminder agent, from earlier in this module, is heading for rung 3: it creates reminders from transactions and the user can undo them. Suppose that in its second month a bug creates reminders with the wrong due date for a batch of users, and some of them pay late. Write the reporting path you would have agreed before launch: what counts as an incident, who is told, by when, and with what.

**Expected result:** a short, pre-agreed path. An incident is any agent action a user could not have undone before it caused a cost - here, a late payment. Within the same working day: you, Arjun and Shalini are told; the agent drops a rung, back to draft and confirm, by a switch someone can flip; affected users are identified from the action log and told plainly what happened. Shalini decides whether any regulator or partner must be told, and when, and what is shared goes out in full from the logs, not as a summary written to reassure. The full analysis follows and is shared when it exists. If you wrote "fix the bug, then decide what to tell people", you put the analysis ahead of the report, which is the order this case warns against. If you wrote "Pocketwise is not regulated like cars, so this does not apply", re-read Shalini's remit: whether a regulator must hear is her call, and the user always must.

## Recap

- On 24 October 2023 the California DMV suspended Cruise LLC's driverless deployment and testing permits after a 2 October collision, citing four regulatory grounds including vehicle performance and misrepresented safety information; Cruise's NHTSA recall 23E-086 describes the post-collision pull-over as the issue it remedied.
- Evaluate an autonomous product on its recovery actions, not only on its first decision.
- What you tell a regulator and your users, and how fast, is part of the product, with an owner and a path written before launch.
- Name the kind of number: an estimated recurrence interval with a tenfold range is not a count of events.
- Repeat only what the primary documents say; a regulator's suspension is not a lost licence.
