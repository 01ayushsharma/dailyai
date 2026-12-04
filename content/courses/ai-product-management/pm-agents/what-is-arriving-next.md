> **Before you start:** read "The autonomy dial, and the rung your product has earned" first. Pocketwise, its team and every figure here are **fictional and illustrative**. Capability claims in this lesson are dated December 2026 and will move.

## Why this matters

Every quarter a new capability arrives with a launch video, and someone senior forwards it with "should we be doing this?" If your answer is yes every time, the roadmap becomes a list of demos. If it is no every time, you will miss the one that changes what your product can be. You need a way to judge a direction quickly, in your product's terms, without becoming an expert in each one. Four directions will reach most product teams over the next few years, and each one makes something newly possible and something else newly expensive.

## The idea

For each new direction, ask two things: what does it make newly possible for your users, and what does it make newly expensive for you. The expense is usually where the decision sits.

### Multimodal

A **multimodal** model takes in, or produces, more than text: images, audio, documents, screens. For Pocketwise, a user could photograph a paper electricity bill or a shop receipt, and the product could read the amount and the merchant.

- **Newly possible:** inputs that never reached the product before. Some of the 870 November tickets saying nothing was categorised might involve information that exists only on paper; you would need to check before claiming that.
- **Newly expensive:** evaluation. Your 500-row eval sheet is text. A photo of a crumpled receipt in poor light is a new kind of input, and it needs its own labelled sample, its own bar and its own failure states. Image inputs also usually cost more per request than text; check the provider's current published price list before planning on any figure.

### On-device

An **on-device** model runs on the user's phone rather than on your servers. Smaller models now do useful work locally.

- **Newly possible:** privacy and speed. A transaction never leaves the phone to be categorised, which may change what Shalini will approve, and the answer arrives without a network round trip.
- **Newly expensive:** control. You ship the model inside the app and cannot update it the same day. It runs on hundreds of phone models with different chips and memory, so one eval run no longer tells you how every user experiences it, and your logs see less of what happened.

### Creative

Generative models now produce images, audio and video as well as text. **Creative generation** here means content the product makes for the user rather than answers it gives them: a spoken monthly summary, a chart with a written story, a personalised video.

- **Newly possible:** formats that are cheap to personalise. A spoken two-minute summary of each user's month is now buildable.
- **Newly expensive:** review. A generated summary about someone's money is a claim about their money. R3 trusts the total and not the breakdown; a fluent, confident narration of a wrong breakdown is the R6 problem with a voice. Every generated sentence needs the same accuracy bar as a figure on a screen.

### Autonomous

This is the agent, run further up the dial: the product acting without a person in each step. The previous two lessons cover what it can do and how to set the rung. What is new is that vendors increasingly offer it as a packaged feature, which makes it easy to adopt a high rung by accident.

- **Newly possible:** whole tasks removed, not only steps.
- **Newly expensive:** everything on the rung ticket - eval per action, logs, reversal, consent - and the liability when it acts wrongly.

### The question to ask first

Before building on any of these, ask: **"Which decision on our roadmap would change if this worked on our data, and what is the cheapest test that tells us whether it does?"** If no decision changes, it is interesting and not urgent. If one does, the test is a time-boxed spike with written outcomes (module 13), on your inputs, measured against your bar.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A launch video is forwarded | "We should do this." | "Which of our decisions would this change? None, so we note it." |
| Receipt scanning is proposed | Plan the feature from the demo. | Label 50 real receipt photos first; measure on those. |
| On-device for privacy | "It's private, so it's approved." | "Shalini, does on-device change what you approve, and how?" |
| Generated summaries | Ship narration, review later. | Hold every generated sentence to the figure-level bar. |
| A vendor ships agent mode | Turn it on; it's in the plan we pay for. | Leave it off until the action has a rung ticket. |
| A direction looks weak today | "Not for us." | Write the condition that would make you look again, with a date. |

The last row is the one people skip. "Not for us" is often correct this quarter and wrong in a year. Writing the condition that would reopen it - a price, a measured accuracy on your inputs - costs one line and stops you rediscovering the same question from a competitor's launch.

## Example

This fictional exchange is a Thursday review, with Tara Mukhopadhyay, the data scientist. You have read that small on-device models can now categorise text.

> **You:** I'd like to move categorisation on-device next quarter. Privacy story, faster answers.
>
> **Tara Mukhopadhyay:** On which phones? My eval runs on one server. On-device I'd need it on the cheap Android phones a lot of our users have, not the one in your pocket.
>
> **You:** The model's the same everywhere, surely.
>
> **Tara:** The weights are. The speed and memory aren't, and a smaller model is a different model. I'd have to re-run the 500 rows on it before I said anything about accuracy.
>
> **You:** Then what's the smallest test?
>
> **Tara:** The 500 rows, the small model, two devices: the cheapest phone we support and a mid-range one. Two weeks. If Transfers drops further, we stop.
>
> **You:** And I'll ask Shalini whether on-device changes anything for her before we spend the two weeks.

Tara pushed back on the assumption that a model behaves the same everywhere, and that turned a quarter-long plan into a two-week test on the phones your users own. You added the question the test cannot answer - whether privacy changes the compliance picture - and sent it to the person who owns it.

## Common mistakes

- **Evaluating the demo, not your inputs.** A new direction is tested on your data, at your bar, or it is not tested.
- **Ignoring the new expense.** Each direction moves cost somewhere: evaluation for multimodal, control for on-device, review for creative, liability for autonomous. Name it before you say yes.
- **Assuming privacy means approval.** On-device may help, but what it changes is compliance's call. Ask.
- **Treating generated content as decoration.** A generated sentence about money is a claim and meets the same bar as a figure.
- **Saying "not for us" with no condition.** Write what would reopen it, so the answer can change on evidence.

## Try it

Dhruv forwards a launch: a model that listens to a voice note and creates a transaction. He wants "voice expense entry" for Plus. Decide whether to build it this quarter, using the question above.

**Expected result:** probably not this quarter, and not because voice is weak. Ask which roadmap decision it changes. Pocketwise's problem is transactions it already sees and cannot categorise - 4,500,000 in November, 18.5 per cent of 24,300,000 - not transactions it never sees. Voice entry adds a new input with no eval and no labelled sample, and it does not touch that problem. A reasonable answer is to note it, with the condition that would reopen it: evidence from Felix's research that users have cash spending they want to record. If you said yes because it would differentiate Plus, you have judged it on the launch video; R5 pays for work removed, and voice entry adds work.

### The new-capability triage

```text
                                              <capability>, <date>
DIRECTION       multimodal / on-device / creative / autonomous
NEWLY POSSIBLE  <what a user could do that they cannot today>
NEWLY EXPENSIVE <eval / control / review / liability: what, and how much>
DECISION IT     <the roadmap decision that would change if it worked,
CHANGES          or "none">
CHEAPEST TEST   <inputs, measure, bar, time-box>
OWNER CHECK     <the person whose approval it changes, and their answer>
REOPEN IF       <the condition, with a date, if the answer is "not now">
```

## Recap

- Four directions are reaching product teams: multimodal, on-device, creative generation and more autonomous agents.
- Each makes something newly possible and something newly expensive; the expense - evaluation, control, review or liability - usually decides it.
- Before building on any of them, ask which roadmap decision would change if it worked on your data, and run the cheapest test that answers that.
- A "not now" carries a written condition and a date that would reopen it.
- Pocketwise's figures are illustrative, and capability claims here are dated December 2026.
