> **Before you start:** read module 6's spec work first - the promise you are allowed to make is the one its thresholds and guardrails can support. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

The feature is built. Nobody has written the eleven words on the first-run screen, and they are going to be written on Thursday by whoever has the file open.

Those eleven words will reach every one of the 412,000 people who open Pocketwise in a month. The spec will reach eleven. Whatever the spec says about thresholds and fallbacks, the sentence on that screen is the promise the product has actually made, and it is the one a user will hold up in a support ticket. R6 left over one wrong figure and still remembers it, which is a story about a broken promise rather than about a broken model: a product that had promised less would have survived the same error.

Writing that sentence is not a copy task you hand over at the end. It is the moment the error budget gets spent or saved.

## The idea

**The promise** is what a user believes the product will do for them, assembled from the words and the shapes they meet before any output appears. You do not get to decide whether a promise was made. You decide only whether it was one you can keep.

Module 1 fixed the rule in its general form: you may promise the gate, never the model. The design version of that rule is narrower and more useful. **The copy may promise only what deterministic code guarantees.** Everything the model does gets described, not promised.

### The promise is made in four places, and none of them is the spec

| Surface | What the user takes from it | Who usually writes it |
|---|---|---|
| The feature name | What kind of thing this is, and who is responsible for the result | Marketing, in a planning document |
| The first-run screen | What it will do for me, and what I am agreeing to | Whoever is free on Thursday |
| The empty state | Whether nothing happening is normal or broken | Nobody; it defaults to blank |
| The label on the output | Whether this particular answer is a fact or a guess | Engineering, as a string in the template |

Three of those four are usually written by someone who has never read the acceptance thresholds. That is the defect, and it is a process defect rather than a writing one. The fix is that the product manager drafts all four at the same time as the spec, from the same document.

### The verb says who is responsible

Compare three names for the same feature: Pocketwise **suggests** a category, Pocketwise **sets** a category, Pocketwise **sorts** your spending. The model is identical in all three. The promise is not.

"Suggests" says the product offers and the user disposes, which matches a feature that is right on about seven rows in ten and leaves the rest alone. "Sets" says the product decides, which is a claim about correctness that no threshold in the spec supports. "Sorts your spending" says the problem is solved, and a user who reads it will not look at the breakdown again until something is badly wrong, which is the most expensive way for them to find out.

The verb is also where the honesty argument usually lands, because the honest verb is the weak-sounding one and nobody wants to put it on a launch slide.

### Onboarding teaches the shape of the feature, not the feature

A first run has under a minute of attention and three things to carry. What it does, in one sentence with a scope in it. What it will not attempt. How to fix it when it is wrong. That is the whole brief.

Notice what is not on the list: how it works, what a model is, or a number. A user cannot act on "88 per cent accurate" and will remember it as a promise rather than a measurement. What they can act on is a boundary and a repair.

Here is the Pocketwise first-run screen written from module 6's spec rather than from an ambition:

> Pocketwise already sorts most of your spending using a list of merchant names. For the ones it cannot match, it will now suggest a category. Anything it is unsure about stays blank. Tap any category to change it, and it will not change one you have set.

Every clause there is a guardrail or a documented behaviour, not a model claim. "Stays blank" is the behaviour below the confidence line. "Will not change one you have set" is a rule in ordinary code with a test behind it. "Most of your spending" is the pattern table, which handles 19.8 million of 24.3 million transactions in a month. Nothing in the sentence becomes false when the model is replaced, which is the same swap test module 6 applied to requirements, run over the copy instead.

### The empty state is the second most-read screen you have

In the November ticket sample, "nothing categorised" accounts for 870 of 6,610 tickets, more than one in eight. Some of those are a pipeline failing. Many of them are a blank screen that gave no account of itself.

A blank that says nothing reads as broken. A blank that says "we have not matched these yet - tap to set one" reads as a design, and it recruits the user into the correction loop on their first visit. The empty state is where a product that guesses either teaches its own limits or hides them, and hiding them does not make them smaller.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Naming the feature | "Automatic categorisation" | "Suggested categories", because the user still disposes |
| Drafting the first-run screen | Written by whoever is free, after the spec is signed | Drafted in the spec review, from the thresholds and guardrails |
| The user meets a transaction the model skipped | Row is blank, no explanation | Row says it has not been matched, with a one-tap way to set it |
| Launch copy for the app store | "Pocketwise now sorts every transaction for you" | "Pocketwise suggests a category for transactions it could not match before" |
| A stakeholder asks for a stronger claim | Add "powered by AI" and move on | Ask which clause of the spec would make the claim true, and write that clause or drop the claim |
| Describing accuracy to users | "88 per cent accurate" on the first-run screen | No number; a boundary and a repair, because neither needs updating when the model changes |

The fourth row is the one where both columns look defensible, and it is worth sitting with. "Sorts every transaction for you" is not a lie about the model at all - the model is offered every unmatched transaction. It is a lie about the scope, because the feature only ever sees the 4.5 million rows the pattern table leaves blank, which is 18.5 per cent of the 24.3 million transactions Pocketwise saw in November. The honest column is the second one, and the useful habit is to check a promise against the scope before checking it against the accuracy.

## Example

This fictional exchange is the first-run review, with Felix Noronha, the product designer, and Dhruv Bhatia, head of growth.

> **Felix Noronha:** I have drawn the failure state first, as usual. A transaction with no category, and a prompt to set one.
>
> **Dhruv Bhatia:** You have drawn the thing that makes people close the app. Activation is the metric I own and 30-day retention is 32 per cent. If the first screen is an apology, I lose.
>
> **You:** Say more about the apology. Which part reads as one?
>
> **Dhruv:** "Pocketwise may get some of these wrong." Nobody has to say that about a feature that works.
>
> **Felix:** Nobody has to say it about a feature that is right every time. This one is right on about seven in ten of the rows it touches.
>
> **Dhruv:** Then say nothing and let them find out. They will fix it in a tap. You have 74,000 people a month already doing that.
>
> **You:** That is the first thing either of you has said that changes my mind. The warning sentence is not what makes the promise honest. The correction being visible is.
>
> **Felix:** So the honest screen and the usable screen are the same screen, as long as a blank row visibly invites a tap and the fix sticks.
>
> **You:** Then we cut the warning sentence, keep the scope sentence, and spend the space on making a blank row look like an invitation rather than a hole. Dhruv, that costs you nothing on activation.
>
> **Dhruv:** It costs me nothing if the fix is one tap. If it opens a form, I will come back and argue.
>
> **Felix:** It is a list of ten. One tap.

Dhruv's pushback was not the one worth conceding, and it still moved the design. He was wrong that a feature which guesses can say nothing about itself, and right that a warning paragraph is an expensive way to say it. The honest version turned out to be a cheaper screen, not a heavier one, because a visible repair carries the same information as a disclaimer and costs the reader nothing. Felix's opening move is the one to steal: drawing the failure state first meant the argument was about a real screen within two minutes instead of about adjectives.

## Common mistakes

- **Writing the copy after the spec is signed.** By then the thresholds are fixed, the launch date is public, and the only lever left is the wording, which is how a weak feature acquires a strong promise.
- **Promising the output instead of the boundary.** "Sorts your spending" can be falsified by one transaction. "Suggests a category for transactions it could not match" cannot be falsified by any single row, and it is still a specific claim.
- **Putting an accuracy number in user-facing copy.** It gives the user nothing to do, it is read as a guarantee, and it goes stale the first time the model is swapped. Keep the number in the spec, where it has a denominator and a sample.
- **Leaving the empty state to default.** Blank is a message whether you wrote one or not, and in the November sample the message it sends generates 870 tickets.
- **Letting the feature name outrun the guardrails.** If the name says the product decides, compliance and support both inherit a promise that no clause in the document supports.
- **Treating honesty and usability as a trade.** They pull apart often enough that people assume they always do. Here the resolution was a repair the user can see, which satisfies both; look for that shape before accepting the trade.

## Try it

The launch copy comes back from marketing: **"Pocketwise now sorts every transaction for you, automatically."** The feature predicts a category only for transactions the pattern table leaves blank, and the spec's coverage threshold says it predicts on at least 85 per cent of the rows it is offered.

Decide what, if anything, you change, and say why in terms a non-specialist will accept.

**Expected result:** two words come out, and for two different reasons. "Every" is false on scope: the feature is offered 4.5 million of the 24.3 million transactions Pocketwise saw in November, and the coverage clause allows it to decline up to 15 per cent even of those. "Automatically" is false on responsibility: it tells the user no action is expected of them, which contradicts the design you are shipping, in which blank rows are an invitation and corrections are the point. A workable replacement is "Pocketwise now suggests a category for transactions it could not match before. You can change any of them." If you reached "soften it to 'almost every transaction'", you treated this as a calibration problem when it is a scope problem - "almost every" is still a claim about the 24.3 million rather than about the 4.5 million, it is still unmeasurable from the outside, and it still says the user has nothing to do.

### The first-run contract

One of these per feature, written in the spec review, not after it. If a line cannot be filled from a clause in the spec, the promise is larger than the product.

```text
FIRST-RUN CONTRACT                          <feature>, <surface>, <date>
================================================================================
THE SENTENCE   "<the one line the user reads first, under 25 words>"
               every clause below must be traceable to a spec clause
--------------------------------------------------------------------------------
WHAT IT DOES          <...>                  spec clause <id>
  the scope in it     <what it is offered, as a share of what the user sees>
WHAT IT WILL NOT DO   <...>                  spec clause <id>
HOW TO FIX IT         <the repair, in <n> taps>   spec clause <id>
================================================================================
THE VERB        suggests / sets / drafts / files / sends
  who disposes  the user / the product
  is that true below the threshold too?   yes / no  <- if no, change the verb
================================================================================
THE FOUR SURFACES          drafted by        traceable      signed
  feature name             <name>            <clause>       <name/date>
  first-run screen         <name>            <clause>       <name/date>
  empty state              <name>            <clause>       <name/date>
  label on the output      <name>            <clause>       <name/date>
================================================================================
THE SWAP TEST   replace the model tomorrow. Which of the four surfaces becomes
                false?   <...>        any answer but "none" is a rewrite
================================================================================
WHAT IS NOT ON THE SCREEN   an accuracy number, the word for the technology,
                            a warning paragraph that no repair follows
  if a warning is needed, what repair makes it unnecessary?   <...>
================================================================================
```

## Recap

- The promise is made on the feature name, the first-run screen, the empty state and the output label, and it is made whether or not anyone wrote it deliberately.
- The copy may promise only what deterministic code guarantees; everything the model does is described rather than promised, which is module 1's gate rule applied to words.
- Onboarding carries three things in under a minute - what it does with a scope attached, what it will not attempt, and how to repair it - and no accuracy number, because a user cannot act on one.
- Run the swap test over the copy as well as the spec: any sentence that becomes false when the model changes was an observation dressed as a promise.
- The Pocketwise figures here come from the course analytics table and ticket sample and are illustrative.
