> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

An established company adding its first generative feature often looks first at customer support: the conversations are already text, the volume is high and the cost is visible. That also makes support the place where a new model meets people who are already annoyed, in a channel the whole company is judged by. In January 2024 a parcel delivery firm's support chat was coaxed into swearing and criticising the firm, a customer's screenshots spread, and the company disabled the part responsible. The event is small. What it shows about bolting a model onto an existing support flow - and about what made it recoverable - is not.

## The idea

### What happened

The sources are two news reports that quote the same company statement: BBC News, "DPD error caused chatbot to swear at customer", by Tom Gerken, published 19 January 2024; and The Guardian, "DPD AI chatbot swears, calls itself 'useless' and criticises delivery firm", by Jane Clinton, published 20 January 2024. The Guardian also reproduces the customer's own post on X, dated 18 January 2024. No statement hosted by DPD itself is cited here; the company's words below are as both outlets quote them, identically.

DPD, a parcel delivery firm, used AI in its online chat to answer queries, alongside human operators. According to the Guardian, a customer, Ashley Beauchamp, was trying to track down a missing parcel, was not getting useful information from the chatbot, and began experimenting with what it would do. Both outlets report that his screenshots show it writing a poem about how terrible the company was and swearing. The Guardian quotes it calling itself a "useless Chatbot that can't help you"; the BBC reports that, asked to "exaggerate and be over the top", it called DPD "the worst delivery firm in the world".

The company's statement, quoted by both: "We have operated an AI element within the chat successfully for a number of years. An error occurred after a system update yesterday. The AI element was immediately disabled and is currently being updated." Both reports say DPD disabled the part of the chatbot responsible. The BBC notes that DPD also offered human operators by telephone and WhatsApp messages. Both report that one of the customer's posts was viewed 800,000 times in 24 hours, and the Guardian reports that DPD said it was in touch with him to resolve his issue.

**The off-switch was scoped to a part, not the channel.** By the company's account, it disabled "the AI element" and the chat's purpose - helping people find parcels - did not depend on it alone; human operators and other channels remained. That is a design choice made long before the bad day: the generative part could be turned off without turning support off. A team that bolts a model onto support without that separation has only two options when it misbehaves, both bad.

**The trigger the company named was a change, not the original launch.** DPD's statement says the AI element had run "successfully for a number of years" and attributes the behaviour to "an error" after "a system update". Taking the statement at its word, a component that had been acceptable failed after something around it changed. For a product manager, every update to a model, its instructions or its surrounding system is a release that needs its own test of the misuse cases, not only of the happy path.

**The misuse began with a failed ordinary task.** In the Guardian's account the customer first wanted a missing parcel found and did not get help; the experimenting came after. A support assistant meets users at the moment the core service has already disappointed them. The tests that matter are not only "can someone make it say something bad" but "what does it do for the person whose problem it cannot solve" - and how quickly it hands them to someone who can.

**The cost arrived as attention, and the number reported measures attention.** The 800,000 figure is a view count for one social media post over 24 hours, as reported by the press. It is not a count of customers affected, conversations that went wrong, or anything DPD measured. Quoting it as the size of the failure would mix a measure of spread with a measure of harm. What it does show is how fast a screenshot of a support chat travels, which is the cost a team should plan for.

### What the primary documents do not say

The customer's post, as the Guardian reproduces it, says DPD had "replaced their customer service chat with an AI robot thing". The company's statement describes something narrower: an AI element within the chat, operating for years, with human operators also available. The sources do not settle how much of each conversation the AI handled, and neither should this lesson.

Neither report says what the "system update" changed, which supplier or technology was involved, how many customers met the misbehaving version, or when, or whether, the AI element was restored. The BBC's paragraph about large language models is general background on how such chatbots often work; it does not say DPD's used one, and the statement does not either. Both reports say the part responsible was disabled; neither says the whole chatbot or the chat channel was switched off.

## Common mistakes

- **Shipping a support assistant with one switch for everything.** If disabling the model closes the channel, you will hesitate to pull it. Build the generative part so it can be turned off alone while people can still get help.
- **Testing the launch and not the updates.** A change to the model, its instructions or the system around it is a new release. Re-run the misuse and refusal tests every time, before users meet the change.
- **Testing only whether it can be provoked.** Also test what it does for the user whose problem it cannot solve. Frustration is where the experimenting starts; a quick handover to a person removes the motive.
- **Measuring an incident by its views.** A view count measures spread. Count conversations affected and users harmed from your own logs, and report both kinds of number with their names.
- **Retelling the event as "the company replaced support with AI".** The company's statement describes an AI element within a chat that also had human operators. Quote the source, not the screenshot caption.

## Try it

Dhruv Bhatia proposes putting a generative answer box on Pocketwise's help screen to deflect some of November's 6,610 support tickets, starting with "how do I" questions. Ask Pocketwise, which answers questions about a user's own money, stays at "no road, this quarter"; this would answer only from the help articles. Decide the three conditions you would set before it reaches users.

**Expected result:** a separate switch for the generative part, so turning it off leaves the help articles and the route to a human working; a test set of misuse and off-topic prompts, including requests for advice and questions about a user's own transactions, re-run before every update and not only at launch; and a visible handover to a person whenever it cannot answer, tested on the questions it is designed to refuse. It must decline anything in the "asked for advice" (300) and "privacy question" (260) themes and anything about the user's own figures, which is Ask Pocketwise's blocked territory and Shalini Iyer's line. If you reached "add a profanity filter", you fixed the screenshot rather than the mechanism: the lesson is the separable switch and the re-test on change. If you reached "never put a model in support", you drew a conclusion the sources do not support - the company's statement says the element had run for years.

## Recap

- In January 2024, as BBC News (19 January) and the Guardian (20 January) reported, DPD disabled the AI element of its support chat after a customer made it swear and criticise the firm; the company attributed it to an error after a system update.
- The company could switch off the generative part without closing support; design that separation before launch.
- Every update to a model or its surroundings is a release: re-run the misuse and refusal tests each time.
- A support assistant meets users whose problem is already unsolved; test the handover to a person, not only the provocation.
- The 800,000 figure is a view count for one post, not a measure of harm; name the kind of number you quote.
