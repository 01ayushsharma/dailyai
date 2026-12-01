> **Before you start:** read "Four words you will be asked to define in your first week" first. Pocketwise and every figure about it are **fictional and illustrative**.

## Why this matters

A support analyst at Pocketwise can answer "why did my rent show up as Shopping?" today. She opens the pattern table, finds the row that matched, and either fixes the row or explains why it fired. Four minutes, and the answer is complete.

The day you ship a model, that answer stops existing. She can tell the user what the model predicted and roughly what it was looking at; she cannot say why it picked Shopping for that transaction and Rent for the identical-looking one last month. Neither can Tara, who built it. Neither can you. That is not a bug you will fix later - it is the trade you made in exchange for handling merchants nobody wrote a rule for, and everything else in this module follows from understanding exactly what you gave up.

## The idea

### Two kinds of promise

**Deterministic** software gives the same output for the same input, every time, by construction. Pocketwise's pattern table is deterministic: a transaction containing `BIGBASKET` becomes Groceries today, next Tuesday and in 2029, unless a person changes the table. You can test it exhaustively on the cases you care about, and a passing test stays passed.

**Probabilistic** software produces an output with some likelihood attached, learned from examples. A model holds no rule saying `BIGBASKET` is Groceries. It holds a very large set of learned weightings which, applied to this transaction, make Groceries the most likely of the ten - perhaps at 0.94, perhaps at 0.41 with Shopping at 0.39 behind it. The model reports the winner. The 0.39 never reaches the user's screen, and the gap between 0.94 and 0.41 is invisible unless you deliberately show it.

Two things follow from that, and people routinely confuse them:

- **The model will be wrong on some inputs, and you can measure how often.** This is the honest, manageable part. Pocketwise's rules are already wrong 45 times in 500; a model will also be wrong, just on a different set of transactions.
- **For a generative feature, the same input may not even give the same output twice.** A classifier given identical input gives an identical label. A language model samples its answer, so asking "how much did I spend on fuel last quarter?" twice can produce two differently worded answers, and - this is the part that surprises people - occasionally two different numbers.

> **For technical readers.** The second point is sampling, not learning. A trained classifier's forward pass is deterministic: identical input, identical logits, identical argmax. Language models are non-deterministic in practice because tokens are sampled from a distribution, and setting temperature to zero reduces but does not reliably eliminate it - batching, hardware, floating-point reduction order and provider-side routing all move the result. Treat "temperature 0 means reproducible" as false when you write an acceptance criterion.

### What you can no longer promise

**"It will always do X."** Gone, and it does not come back. The replacement is a number with a denominator: "the right category on at least 90 per cent of a 500-transaction sample we re-measure monthly." If you will not put a number on it you are not ready to ship it, because the alternative is learning your number from the support queue.

**"We tested it and it works."** Replaced by "we measured it, and here is the distribution of how it fails". A test suite answers a yes-or-no question; an evaluation answers a how-much question, and it is re-run every time anything changes.

**"It behaves the same for everyone."** Quietly the most important, because nobody thinks to check it. A rules table is equally mediocre for all users. A model is better for users who look like the data it learned from and worse for everybody else. R2 in our research notes runs a business and a household through the same card; a model trained mostly on salaried users will be worst exactly there, and those are the users who pay for Plus.

**"If it is wrong, we will fix it."** Half true. A rule is an afternoon. A model means more or better examples, a retrain, a re-evaluation and a re-release, and the fix may make something else worse - which is why a model change is a release rather than a tweak.

### What you get in exchange

The trade is worth making, often. A rules table cannot handle a merchant it has never seen, which is why 18.5 per cent of Pocketwise transactions sit in Uncategorised: the tail of local merchants, one-off UPI handles and typo-ridden descriptions is effectively infinite. A model generalises to inputs nobody anticipated. That is the whole product value, and it is the exact reason you cannot promise it will always be right: what you bought was behaviour on inputs you did not foresee.

So the framing is not "deterministic good, probabilistic bad". It is: **you may only buy generalisation where you can afford to be wrong**. Where you cannot - charging a card, sending money, saying a legally regulated thing - a deterministic rule stands in front of the model, and the model is not the last word.

### The three-layer answer

Most shipped AI features are a sandwich, and knowing the layers is what lets you have a useful argument with engineering.

<figure class="diagram">
<svg viewBox="0 0 760 214" role="img" aria-labelledby="rg-t rg-d">
<title id="rg-t">The three layers of a shipped AI feature</title><desc id="rg-d">A left-to-right flow. A transaction enters a deterministic rules layer, which handles the cases that must never be guessed and passes everything else on. The probabilistic model layer then predicts a category with a confidence. A deterministic gate checks that confidence and the business limits: high confidence results are shown to the user, low confidence results are shown as Uncategorised or sent for review, and the user's correction is captured and fed back into the examples the model learns from.</desc>
<defs><marker id="ah-rg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">ONE TRANSACTION, END TO END</text>
<rect class="d-box" x="20" y="34" width="160" height="52" rx="8"/><text class="d-txt" x="100" y="56">rules first</text><text class="d-sub" x="100" y="74">what must never be guessed</text>
<rect class="d-box alt" x="208" y="34" width="170" height="52" rx="8"/><text class="d-txt" x="293" y="56">the model</text><text class="d-sub" x="293" y="74">a category + a confidence</text>
<rect class="d-box warn" x="406" y="34" width="170" height="52" rx="8"/><text class="d-txt" x="491" y="56">the gate, in code</text><text class="d-sub" x="491" y="74">confidence and limits</text>
<path class="d-line" d="M180 60H206" marker-end="url(#ah-rg)"/><path class="d-line" d="M378 60H404" marker-end="url(#ah-rg)"/>
<rect class="d-box good" x="604" y="20" width="136" height="42" rx="8"/><text class="d-txt" x="672" y="38">confident</text><text class="d-sub" x="672" y="54">show the category</text>
<rect class="d-box warn" x="604" y="72" width="136" height="42" rx="8"/><text class="d-txt" x="672" y="90">not confident</text><text class="d-sub" x="672" y="106">say so, or ask</text>
<path class="d-line" d="M576 52H602" marker-end="url(#ah-rg)"/><path class="d-line" d="M576 70V93H602" marker-end="url(#ah-rg)"/>
<rect class="d-box" x="208" y="146" width="368" height="46" rx="8"/><text class="d-txt" x="392" y="166">the user corrects it - and that becomes an example</text><text class="d-sub" x="392" y="183">541,000 corrections a month at Pocketwise</text>
<path class="d-line dash" d="M672 114V169H578" marker-end="url(#ah-rg)"/>
<path class="d-line dash" d="M206 169H100V88" marker-end="url(#ah-rg)"/>
</svg>
</figure>

The first and third layers are deterministic and are where your product decisions live. The middle is the part you cannot promise anything about. Engineering owns the middle; you own the two slices of bread.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the acceptance criterion | "Categorises transactions correctly" | "At least 90 per cent correct on the 500-row sample, and no category below 70 per cent" |
| A user asks why it was wrong | "The model made a mistake" | "It guessed from the merchant name and got it wrong. Your correction teaches it. Here is how to fix it" |
| QA asks how to test it | Hand them 20 cases and a pass/fail column | Hand them the evaluation set, the score to beat, and the rule for what blocks a release |
| Deciding where the model may act alone | Everywhere it is accurate enough | Everywhere a wrong answer is reversible by the user in one tap |
| A new model version arrives | Ship it, it is newer | Re-run the evaluation. Newer is a claim, not a measurement |
| Reporting quality upward | "It is about 90 per cent accurate" | "90 per cent on this sample, measured on this date, worst category 71 per cent" |

The uncomfortable row is the fourth. "Everywhere it is accurate enough" sounds disciplined and is the wrong test, because accuracy and reversibility are independent. A feature at 99 per cent that quietly moves money is worse than one at 85 per cent a user fixes with a tap.

## Example

This fictional exchange is week two at Pocketwise, with Arjun Velayudhan, the engineering lead.

> **You:** For the spec, I need the line that says when the categoriser is done.
>
> **Arjun:** Done how? It is never done. It will be about ninety per cent and it will move when the data moves.
>
> **You:** Then give me the ninety. Ninety per cent of what, measured on what?
>
> **Arjun:** On whatever sample we evaluate against. That is Tara's call.
>
> **You:** It cannot be only Tara's call, because the sample is a product decision. If the sample is a random 500 transactions, Income is twenty rows and we will ship something that is useless for salary credits and still scores ninety-four. I would rather we measured per category and set a floor.
>
> **Arjun:** A floor per category will fail the release every month on Transfers. Nobody can predict a person-to-person UPI payment from the text.
>
> **You:** Good. Then Transfers is not in scope for the model and goes to the rules layer or stays Uncategorised, and we say so in the spec. I would rather carve it out honestly than have a number that hides it.
>
> **Arjun:** Write it that way and I will give you a date.

Three things to notice. The argument was not about the model; it was about what gets measured, which is yours. Arjun's "it will fail every month on Transfers" was not an objection but the most useful thing said - it told you which part of the problem is not a model problem at all. And what unlocked his estimate was narrowing the scope, not extending the deadline.

## Common mistakes

- **Writing an acceptance criterion with no denominator.** "Highly accurate" cannot pass or fail. A criterion that cannot fail is not a criterion; it is a hope with formatting.
- **Promising a model will never do something.** You can promise the *gate* will never let something through, because the gate is code you control. "The assistant will never give investment advice" is a promise about the model and you cannot keep it. "No answer containing a buy-or-sell recommendation is shown" is a promise about the gate, and Shalini can audit it.
- **Averaging over everybody.** An overall score hides the groups the model is worst for, and those are rarely random. Ask for the breakdown before you accept the headline.
- **Treating non-determinism as a defect.** Two differently worded answers to the same question is normal behaviour for a generative feature. Two different *numbers* is a defect. Know which one you are looking at before you raise it.
- **Carrying the old QA sign-off across unchanged.** A pass/fail suite on twenty cases gives a false green. You need a score, a threshold, and a rule for which direction blocks a release.
- **Forgetting the rules layer exists.** The cases that scare people - large amounts, regulated wording, irreversible actions - should never reach the model. The deterministic layer in front is the cheapest safety you can buy.

## Try it

Felix Noronha asks you a design question: "When the model is unsure, what should the screen show?" Pocketwise's categoriser returns a category and a confidence between 0 and 1.

Decide what happens at three confidence levels, and name which part of your answer is a product decision rather than a model one.

**Expected result:** a defensible answer sets two thresholds and three behaviours. Above the high threshold, show the category normally - the user should not be made to care. Below the low threshold, show **Uncategorised** rather than a guess, because users already understand Uncategorised: a wrong category creates a support ticket while a blank one creates a shrug. In between, show the category with a quiet way to change it, which is where the correction loop earns its keep. The part that is a product decision is **all of it** - the model gives you a number between 0 and 1 and no opinion about where to cut it. If you answered by asking Tara what the right threshold is, notice what you delegated: the threshold is a trade between wrong categories and empty ones, and only you and Felix know which the user hates more. If you proposed showing the confidence number itself, hold that thought; module 7 covers when that helps and when it hands your problem to the user.

### The promise card

Run every probabilistic feature through this before it reaches a spec.

```text
PROMISE CARD                                     <feature>, <date>
================================================================================
WHAT I CAN PROMISE      <the gate, in code - the thing that is deterministic>
WHAT I CANNOT           <the model's behaviour, stated plainly, in one line>
THE NUMBER              <metric> at least <value>, on <named sample of n>,
                        re-measured <how often> by <name>
THE FLOOR               no <slice> below <value>   <- stops the average hiding it
WHEN IT IS UNSURE       <what the user sees, at what threshold, decided by whom>
REVERSIBLE BY           the user in <n> taps  /  support  /  nobody  <- if nobody,
                        the model is not allowed to be the last word
WHAT BLOCKS A RELEASE   <the measured drop that stops the ship, agreed in advance>
```

## Recap

- Deterministic software gives the same output for the same input by construction; probabilistic software gives a likely output learned from examples, and is wrong on some inputs by design.
- For generative features the same input may not give the same output twice. That is sampling, not a defect - but two different *numbers* for one question is a defect.
- "It will always do X" is replaced by a number with a denominator, a named sample and a re-measurement date. A criterion that cannot fail is not a criterion.
- You cannot promise anything about the model, and you can promise everything about the deterministic gate in front of it and the rules behind it. That is where your product decisions live.
- Only buy generalisation where you can afford to be wrong: a model may be the last word on anything a user undoes in a tap, never on anything that moves money or crosses a regulatory line.
