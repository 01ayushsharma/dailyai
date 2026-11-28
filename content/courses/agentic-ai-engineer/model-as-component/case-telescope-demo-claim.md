> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for people who build agents. The source is named so you can check it yourself.

## Why this matters

The failure modes in this module all sound like things you would catch. A made-up booking reference looks made up. A model that caves to an angry passenger looks like it caved.

They do not look like that in the output. They look like a good sentence. This case is the clearest public example there is, because the wrong sentence was not caught in a late-night test run by a tired engineer: it was in the promotional material for a product launch, published by one of the largest software companies in the world, and the fact it got wrong was checkable in under a minute.

## The idea

### What happened

On 6 February 2023 Google published a post on its own company blog titled "An important next step on our AI journey", signed by Sundar Pichai, described on the page as CEO of Google and Alphabet. The post announced Bard, a conversational service built on the company's language model technology. One of the illustrations was captioned as using Bard to simplify complex topics, "like explaining new discoveries from NASA's James Webb Space Telescope to a 9-year-old".

The accompanying promotional image showed a sample exchange. As reproduced in technology news reports on 8 February 2023, the prompt read "What new discoveries from the James Webb Space Telescope can I tell my 9 year old about?", and one bullet of the answer stated that the telescope "took the very first pictures of a planet outside of our own solar system".

That is wrong, and it is wrong in a way anyone can check against official sources. NASA's own public page on 2M1207 b describes it as "the first exoplanet directly imaged" and says it was imaged for the first time in 2004 by the Very Large Telescope, which the European Southern Observatory's public page for the same image confirms, naming the instrument and the observatory and noting that the planetary identity was confirmed after a year of observations in 2005. The James Webb Space Telescope did not begin science operations until 2022.

The error was reported on 8 February, two days after the post went up. Asked about it, a Google spokesperson said in a statement quoted across news reports: "This highlights the importance of a rigorous testing process, something that we're kicking off this week with our Trusted Tester program."

Two things the popular version of this story gets wrong are worth stating plainly. First, this was not a model misbehaving live on stage in front of an audience: the wrong sentence was in prepared promotional material that the company wrote, reviewed and published. Second, the share price movement reported in the same week is widely quoted as a consequence, and the reporting itself does not establish that it was caused by this error alone; other announcements landed in the same few days. The engineering lesson stands on the sentence.

### What this means for agent builders

**The output gives you no signal.** The claim is grammatical, confident, pitched correctly for a nine-year-old and the right length for a bullet. Everything a reviewer skimming for quality would check, it passes. The only thing wrong with it is that it is false, and falseness has no style. This is the overconfidence failure mode in its natural habitat, and the reason the earlier lesson insists that a screen is code rather than a person reading a sample.

**It was a checkable claim, and nothing checked it.** "First image of an exoplanet" has an answer on NASA's and ESO's public pages. A retrieval step, a lookup, or a reviewer told specifically to verify every factual assertion would have caught it. The reason it reached publication is that nobody in the chain owned the question "which of these sentences is a claim about the world, and who verified it?". That question is a pipeline stage, not a personality trait.

**Review is weakest exactly where confidence is highest.** The material had a launch behind it and had been through more review than anything your agent will produce tonight, and the error survived. A desk that sends two thousand replies before morning has no review at all unless you build it, which is why the controls in this course are checks in code rather than sampling.

**The failure was in publishing, not in the model.** A model that occasionally states a false fact is behaving as described. What turned that into an incident was a process that let generated prose reach customers as the company's own statement, without a stage that distinguished assertions from everything else. That is the same conclusion the airline case in module 1 reached by a different route: your software's output is your organisation's statement, and the architecture behind it is invisible to the reader.

The engineering responses, each tied to where this course builds it:

- **Keep facts out of generated text.** Facts the reply depends on are supplied by your code from a record you own, and placed into the reply as fields, not recalled by the model (this module's Build).
- **Make assertions a separate class of output.** If the agent may state something about the world, that statement needs a source it was given and a check that it matches (modules 5 and 8).
- **Verify with a tool, not with a second opinion.** Asking the model whether it is sure produces another confident sentence. Asking a lookup produces an answer (module 5).
- **Sample is not a control.** Reading twenty replies catches the twentieth only by luck; put the check in the path every reply takes (modules 14 and 15).
- **Record what was published and which prompt produced it.** An incident two days later needs the text and its provenance (module 16).

## Common mistakes

- **Reading this as a story about one company or one model.** Every model in the course does this. The question is only what stands between the sentence and the customer.
- **Concluding that the fix is a better model.** A better model lowers the rate. At two thousand replies a night, a lower rate still means wrong sentences, and the control has to work on the ones that get through.
- **Trusting a reply because it is specific.** Specificity is what the model is good at generating. An invented booking reference has the right prefix and the right number of digits.
- **Giving review to someone without the source.** A reviewer who cannot check a claim is producing an opinion about fluency. Hand over the facts and the claim together, or do the check in code.
- **Assuming a demo is an unrepresentative case.** A demo gets more scrutiny than production, not less. What it shows you is what the default amount of care actually catches.

## Try it

Take the Delay Desk reply the agent would send to Rina Odell about booking TP-4417 and separate it into two lists: the sentences that are claims about the world, and the sentences that are not. Then write, for each claim, where its value comes from.

**Expected result:** three or four claims, and every one of them should resolve to a field your code owns. The delay on the service comes from the disruption record, not from the model. The amount owed comes from the policy function applied to the fare, which for this booking is 50% of 4,850p, so 2,425p. The booking reference and the passenger's name come from the booking record. What is left over - the apology, the explanation of what happens next, the sentence about why the service was delayed in general terms - is the part a model may write, because none of it asserts anything that could be false about Tallypath Rail. If a sentence in your list has no owning field, you have found the one that will eventually be wrong, and the fix is to delete it or to give it a field.

## Recap

- In February 2023, promotional material published on Google's own company blog for its Bard service showed an answer claiming the James Webb Space Telescope took the first pictures of a planet outside our solar system; NASA's and ESO's public pages both record that the first directly imaged exoplanet, 2M1207 b, was imaged in 2004 by the Very Large Telescope.
- The sentence was fluent, specific and well pitched; nothing in its style distinguished it from the true sentences around it.
- The claim was checkable against public sources, and the failure was that no stage in the publishing process owned the check.
- A model that sometimes states false facts is working as described; what makes it an incident is a pipeline that lets generated assertions reach customers as the organisation's own statement.
- Supply facts from records your code owns, verify assertions with tools rather than with the model's own confidence, and put the check in the path every reply takes rather than in a sample.
