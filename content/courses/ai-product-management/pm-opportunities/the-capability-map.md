> **Before you start:** module 2 named the shapes an answer can take. This lesson comes earlier in the life of an idea, when nobody has yet agreed what the product would read, watch or listen to. No maths and no code. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

A team at a company much like Pocketwise spent six weeks building a feature that photographed a bank statement and read the figures off it. It worked. It was also unnecessary for nine banks out of ten, because those banks already sent the same numbers through the transaction feed the app was reading anyway. The six weeks were not lost to bad engineering. They were lost in a corridor, in the minute when somebody said "this is a computer vision problem" and nobody asked the question that would have ended it: does this information already arrive as data somewhere else?

That question is not about vision. Every capability has one like it, and knowing them is most of what the capability map is for. A list of techniques tells you what exists. What you need is a way to say, in a meeting, why this particular problem is or is not the kind of thing this particular capability does.

## The idea

### A capability is a claim about what you already have

It is tempting to treat the capabilities below as nine tools on a shelf, any of which you could pick up given budget. They are not. Each one is a statement about an input you must already possess, or be able to start collecting at a cost you can name. If the input does not exist, the capability is not available to you at any price, and the honest version of the conversation is about getting the input, not about the model.

So read each entry twice: once for what it is good at, and once for the sentence underneath, which is what rules it out.

### The nine, and the question that rules each one out

| Capability | The problem shape it fits | What must already exist | The question that rules it out |
|---|---|---|---|
| **Computer vision** | the answer is in an image or video and nobody has typed it | images at volume, and a person who can say what is in one | Does this information already arrive as data somewhere else? |
| **Natural language processing** | the answer is in text people wrote in their own words | the text, and two people who agree on what it says | Would a dropdown have produced the same field? |
| **Speech** | the person cannot type here, or will not | audio from the real environment, including the accents and the noise | Is one mishearing recoverable in a single step? |
| **Recommendation and personalisation** | too many options, one person, repeated choices | many users, many items, and logged behaviour on both | Are there enough items for two users' lists to differ? |
| **Forecasting** | a number for a period that has not happened yet | a history long enough to contain the pattern, and a named horizon | What will somebody do differently because of this number? |
| **Anomaly detection** | find the unusual when you have no examples of it | a stable definition of normal, and a decided action for a flag | What happens to a flagged item, and who is being accused? |
| **Optimisation** | choose the best combination under hard constraints | a written objective, the constraints, and the levers you control | Can we write the objective in one sentence finance and compliance both sign? |
| **Robotics** | something must move in the physical world | a machine, a space it operates in, and a safety envelope | Who stops it, and how fast? |
| **Rule-based expert systems** | the expertise exists and can be written down | an expert willing to write rules, and a domain that holds still | Has anybody actually tried writing the twenty rules? |

Four of these - **computer vision** (reading images), **natural language processing** (reading free text), **speech** (turning audio into words and back), and **robotics** (acting in the physical world) - are named by the input they take. Three are named by the job: **recommendation and personalisation** ranks a set of options for one person, forecasting puts a number on a future period, anomaly detection flags the unlike. Two are named by the method, and they are the two product managers most often miss.

**Optimisation** is a solver, not a learner. You state an objective ("the lowest total delivery cost"), the constraints ("no van over nine hours, no delivery before seven") and the levers, and it searches for the best combination. It does not need examples and it does not generalise to anything you did not describe. Its failure mode is therefore unlike a model's: it answers your question exactly, including when your question was wrong.

> **For technical readers.** An optimiser returns a solution that is optimal *for the model you wrote*, and many classes of solver can prove it. That changes what a PM has to check. With a learned model you argue about accuracy on a sample; with an optimiser there is no accuracy to argue about, so the entire risk sits in the objective function and the constraints - the things you wrote. An objective that quietly omits a cost will be satisfied perfectly, at that cost, every single run.

**Rule-based expert systems** encode a specialist's knowledge as explicit rules. They are the oldest working form of artificial intelligence and are usually described in the past tense, which is a mistake, because Pocketwise is running one right now. The table of about 4,000 merchant-name patterns that two support analysts have maintained for six years is a rule-based expert system: human expertise, written down, applied automatically. Module 1's sentence that there is "no machine learning anywhere in the product today" is exactly true and is not the same as saying there is no AI.

That reframing changes the question this module exists to answer. You are rarely deciding whether to add intelligence to a product with none. You are deciding **where a learned model should replace or extend an expert system that already works**, and the eval sheet already tells you where: the rules get 362 of 500 hand-labelled November transactions right, and 0 of the 20 Income rows.

### Two capabilities Pocketwise looks like it needs and does not

**Speech.** "Ask Pocketwise, by voice" is the demo everybody imagines. Run the disqualifying question: is one mishearing recoverable in a single step? A misheard question about your own money produces a confident answer to a question you did not ask, and the user cannot see which word went wrong. Speech is excellent where the cost of mishearing is a repeat ("play the next song") and poor where the output is a figure the user will act on.

**Recommendation.** Suggesting which recurring bills to drop looks like a ranking problem. The disqualifying question is whether there are enough items for two users' lists to differ, and a user's own recurring payments are perhaps fifteen or twenty things they already know about. Ranking twenty known items for one person is a sort, and the interesting part is the judgement about which to drop, which nobody has agreed how to score.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Someone says "this is a vision problem" | Scope the camera work | "What is the field we would end up with, and does anything already send it to us?" |
| Rukmini forwards a conference talk about agents | Add it to the roadmap as a theme | Name which of the nine it would be, and say what input we lack |
| An anomaly detector is proposed for duplicates | Build the detector, decide the screen later | Write the sentence shown to the user about their own payment, first |
| Choosing between a model and the pattern table | "Models are better than rules" | "The rules get 362 of 500 right and 0 of 20 Income rows. The model has to beat that, measured the same way" |
| Tara asks what the input is | "Transaction data" | "Merchant text and amount, for one transaction, from the feed we already receive" |
| An optimiser is proposed for savings goals | Check the solver's accuracy | Read the objective out loud and ask Shalini whether she would sign it |

The row to sit with is the last one. Checking a solver's accuracy sounds like diligence and is the wrong diligence: the answer will be right for whatever you asked, so the honest review is of the sentence that states the objective, which is the one thing nobody thinks to review because it is prose rather than code.

## Example

This fictional exchange is a Tuesday, two weeks in, with Arjun Velayudhan, the engineering lead.

> **You:** R5 said they would pay for Pocketwise to read their statements so they do not have to. There are 940 missing-transaction tickets in November. I want to look at reading an uploaded statement.

> **Arjun Velayudhan:** As a photo?

> **You:** As a photo. Point the camera, we read the rows.

> **Arjun:** Then you have picked the hardest version of it. The banks we cannot connect to are the ones that email a password-protected PDF every month. Nobody photographs a screen when the file is in their inbox.

> **You:** So the input is a file, not an image.

> **Arjun:** For most of them. A file with a layout that changes twice a year and a password the user has to supply. That is still work, and it is different work, and I can estimate it.

> **You:** What can you not estimate?

> **Arjun:** A camera pointed at paper in an Indian kitchen at eight in the evening. I can give you a two-week answer on files or a six-week guess on photographs.

> **You:** Take the files. And I will find out how many of the 940 are actually banks we have no connection to, before you start.

Arjun did not argue about whether vision works. He moved the problem to a different input, and that single move changed the capability, the estimate and the size of the feature. Notice also the last line: the ticket count was the reason to look, and it is not yet the size of the opportunity, because nobody has checked how many of those 940 tickets share the cause.

## Common mistakes

- **Naming the capability before naming the input.** "This is an NLP problem" is a claim that the answer lives in free text. Say what text, written by whom, and how much of it you have, or you have named a technique rather than described a problem.
- **Treating the pattern table as the absence of AI.** Pocketwise's 4,000 merchant patterns are an expert system that handles four fifths of the volume. Your proposal is a replacement for working software, and it inherits that software's baseline as the number to beat.
- **Buying a capability for a wish.** "Keep the fraudsters out" and "understand our users" are wishes. A capability answers a question with a defined input and a defined output; if you cannot write both, you are not ready to choose one.
- **Forgetting that optimisation does not need examples.** Teams with no labelled data sometimes rule out AI entirely, when the problem was a constrained choice all along. Ask whether the objective and the constraints can be written down before you ask whether examples exist.
- **Letting speech in because it demos well.** The disqualifying question for speech is about recovery, not accuracy. Anywhere the user acts on a figure, a mishearing is invisible and the answer still looks confident.
- **Choosing anomaly detection for things you can define.** If you can write what the bad case looks like, you have examples, and anything with examples can be measured. Anomaly detection is for when you genuinely cannot.

## Try it

Three themes from the November support-ticket sample, with their counts: **870 "nothing categorised"**, **610 "reminder fired late"**, and **300 "asked for advice"**.

For each, name the capability you would reach for, or say that none of the nine applies, and give the one question you would ask before anyone starts.

**Expected result:** only the first is a capability problem. The 870 "nothing categorised" tickets are natural language processing over merchant text - the same input the pattern table already uses - and the question to ask is which of the ten categories the missing rows actually belong to, because the eval sheet says 24 of the 42 Transfers rows and 19 of the 20 Income rows get nothing, and those two are not the same fix. The 610 late reminders are **not** a capability problem at all: a reminder that fires after the due date is a scheduling defect, and a model asked to predict the due date would be trained to paper over it. The 300 advice requests are a real and well-evidenced demand, and the capability question never opens, because the answer crosses the line Shalini Iyer owns; what is available is content, not a prediction. If you reached for forecasting on the reminders, ask the forecasting question - what would somebody do differently because of the number - and notice that the answer is nothing, because the date was never unknown.

### The capability fit test

Run this on any idea before anyone estimates it. Four lines, ten minutes, out loud with the person who would build it.

```text
CAPABILITY FIT TEST                              <idea>, <date>
================================================================================
THE ANSWER WE WANT   "<the exact sentence or value the product would produce>"
THE INPUT WE HAVE    <what arrives today, from where, how much of it per month>
THE INPUT WE LACK    <what we would have to start collecting, and its cost>
--------------------------------------------------------------------------------
CAPABILITY           <one of: vision / language / speech / recommendation /
                      forecasting / anomaly detection / optimisation / robotics /
                      written rules / none of these>
THE RULING-OUT Q     "<the question for that capability>"
OUR ANSWER           <answer it with a number or a name, not an opinion>
--------------------------------------------------------------------------------
ALREADY ARRIVES?     <does this data reach us by another route today? y/n, where>
TODAY'S BASELINE     <what currently does this job, and how well, measured how>
IF THE ANSWER IS NO  <the non-AI version of this feature, in one sentence>
```

## Recap

- A capability is a claim about an input you already have. Name the input before you name the technique, or you have described nothing anyone can estimate.
- The nine: computer vision, natural language processing, speech, recommendation and personalisation, forecasting, anomaly detection, optimisation, robotics, and rule-based expert systems. Each arrives with a question that rules it out, and the question is the useful half.
- Optimisation needs no examples and answers exactly what you asked, so the whole risk sits in the objective you wrote. Rule-based expert systems are not history: Pocketwise is running one, and it gets 362 of 500 hand-labelled transactions right.
- You are usually not adding intelligence to a product with none. You are deciding where a learned model should replace or extend rules that already work, which makes the existing baseline the number your proposal has to beat.
- Pocketwise's figures are illustrative. Before any estimate, complete the fit test: the sentence we want, the input we have, the capability, its ruling-out question, and the version of this feature that uses no model at all.
