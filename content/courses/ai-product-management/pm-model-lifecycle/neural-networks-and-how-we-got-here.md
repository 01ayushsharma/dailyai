> **Before you start:** read "Six model shapes and the questions they answer" first. No maths and no code; module 1 already defined deep learning, and this lesson opens the box. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Three words will be said to you as if they settle something: convolutional, recurrent, transformer. They are family names for how a network is wired, and a PM who cannot tell them apart will sit through an architecture discussion unable to tell whether a real decision is being made or a preference is being defended.

You will never choose between them - module 1 put the architecture firmly on the list of things that are not yours. What you need is narrower and more useful: to know what each family was built for, so that when one is proposed for a problem it was not built for you can ask why, and to know what the short history implies about the ground moving under a decision you are about to make.

## The idea

### What a layer actually does

A **neural network** is a stack of stages, each of which takes a set of numbers, mixes them according to values it learned, and passes the result to the next stage. Each stage is a **layer**. The learned values are **parameters**, and training is the process of nudging them, example by example, until the output is more often right.

The useful mental picture is not a brain. It is a line of sorters. The first layer sorts the raw input into crude features; the next sorts those into combinations; the one after that into combinations of combinations. In an image task the early layers end up responding to edges, the middle ones to shapes, the late ones to whole objects - and nobody wrote any of those stages down. They emerged because they made the final answer better.

<figure class="diagram">
<svg viewBox="0 0 760 214" role="img" aria-labelledby="nn-t nn-d">
<title id="nn-t">What the layers of a network do to one transaction</title><desc id="nn-d">A left-to-right flow with four stages. A raw Pocketwise transaction, the text SWIGGY ORDER BENGALURU with an amount, enters the first layer, which responds to small pieces of the text such as character groups. The second layer combines those into merchant-like shapes. The third layer combines those into something resembling a category. The final stage outputs a score for each of the ten categories, and the highest is reported as the answer. Below, a note records that nobody wrote any of these intermediate stages down: they emerged during training because they improved the final answer, which is why no individual answer can be explained by pointing at a rule.</desc>
<defs><marker id="ah-nn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">ONE TRANSACTION THROUGH THE STACK</text>
<rect class="d-box" x="20" y="34" width="150" height="54" rx="8"/><text class="d-txt" x="95" y="56">the input</text><text class="d-sub" x="95" y="74">merchant text + amount</text>
<rect class="d-box alt" x="194" y="34" width="150" height="54" rx="8"/><text class="d-txt" x="269" y="56">layer 1</text><text class="d-sub" x="269" y="74">small pieces of text</text>
<rect class="d-box alt" x="368" y="34" width="150" height="54" rx="8"/><text class="d-txt" x="443" y="56">layers 2 to n</text><text class="d-sub" x="443" y="74">merchant-like shapes</text>
<rect class="d-box good" x="542" y="34" width="198" height="54" rx="8"/><text class="d-txt" x="641" y="56">a score per category</text><text class="d-sub" x="641" y="74">the highest is reported</text>
<path class="d-line" d="M170 61H192" marker-end="url(#ah-nn)"/><path class="d-line" d="M344 61H366" marker-end="url(#ah-nn)"/><path class="d-line" d="M518 61H540" marker-end="url(#ah-nn)"/>
<rect class="d-box warn" x="20" y="128" width="720" height="58" rx="10"/>
<text class="d-txt" x="380" y="152">nobody wrote the middle stages down</text>
<text class="d-sub" x="380" y="172">they emerged in training because they improved the answer - which is why no single answer has a rule behind it</text>
</svg>
</figure>

That last point is the one with product consequences. The pattern table at Pocketwise has a row you can open. A network has no row for anything; it has millions of parameters that together produce an answer. Module 1 called this the trade you make, and this is the machinery underneath it.

### Three families, and what each was built for

**Convolutional neural networks** (CNNs) were built for data laid out on a grid, which in practice means images. They work by sliding a small window across the grid and looking for the same local pattern everywhere, which is why a cat in the corner of a photograph is still a cat. If a product problem involves pixels - a scanned receipt, a photographed bill - this family is still the sensible default, and nothing has displaced it on cost.

**Recurrent neural networks** (RNNs) were built for sequences, and they read one item at a time, carrying forward a summary of what they have seen. That matches how a sentence or a transaction history works. Their weakness is that the summary degrades over distance - by the end of a long sequence, the beginning has faded - and that reading one item at a time is slow, because item five cannot start until item four is done.

**Transformers** were built for sequences too, and they removed the one-at-a-time reading. Every item looks at every other item directly and decides how much to weigh each one, a mechanism called **attention**. Two things follow. The distance problem largely goes away, because the first word is no further from the last than it is from its neighbour. And the work can be done in parallel, which means it can be made larger by spending money, in a way an RNN could not.

That second property is why transformers took over rather than merely competing. A family of models that gets better when you spend more on it attracts the spending.

### The short history, in four moves

The dates below come from published research papers you can look up; everything about Pocketwise remains illustrative.

**It is older than it looks.** Networks of this kind were proposed in the 1950s and 1960s. They worked on small problems, failed on real ones, and interest collapsed twice. What eventually changed was not mainly the idea.

**Data and hardware arrived.** Large labelled image collections and graphics processors made it possible to train deep stacks that had previously been theoretical.

**2012 settled the argument for images.** A deep network won the ImageNet image-recognition competition by a wide margin over hand-engineered approaches, and within a few years learned features were the default for vision. Reported error figures differ between sources depending on which configuration is quoted, which is itself worth remembering when a vendor shows you a benchmark.

**2017 settled it for language.** A paper called "Attention Is All You Need", published by a team at Google, introduced the transformer. Almost everything marketed as AI in 2026, including every large language model, descends from that architecture.

The product implication is not nostalgia. It is that the capability under your feature has shifted twice in fifteen years, both times fast enough to make somebody's two-year roadmap irrelevant. When module 5 asks you to write an exit plan before signing with a vendor, this history is why.

> **For technical readers.** "Transformer" names an architecture, not a training objective, and the two get conflated in product conversations. The same architecture underlies a text generator, an embedding model used for retrieval, and a classifier with a small head on top - which is why "we already use a transformer" answers none of the questions a PM is asking. The question that distinguishes them is what the model was trained to produce, not how it is wired.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A family name is proposed | Ask why not a different one | Ask what this problem has that the family was built for |
| An architecture debate runs long | Pick a side to move things on | Ask what decision depends on the answer, and whether it is reversible |
| Explaining the model to support | "It is a neural network" | "It learned from corrections; it has no rule we can open for one transaction" |
| A vendor quotes a benchmark number | Compare it with ours | Ask which configuration and which dataset, then ignore it until we run ours |
| Planning around a capability | Assume today's limits hold for two years | Name the decisions that would change if capability moved, and when we re-check |
| Someone says the model is a black box | Accept it and move on | Ask what it is worst at, which is answerable even when "why" is not |

The row worth arguing about is the last one. "It is a black box" is true in the sense that no single answer has an explanation, and it is used as though it meant nothing can be known - which is false and expensive. The *pattern* of errors is fully knowable, costs nothing to measure, and is what you act on. The next lesson is about doing exactly that.

## Example

This fictional exchange is January at Pocketwise, with Arjun Velayudhan and Tara Mukhopadhyay.

> **Arjun Velayudhan:** Tara wants a transformer for categorisation. I think it is overkill for twenty characters of merchant text.
>
> **Tara Mukhopadhyay:** It is a small one, and the pretrained text handling is free.
>
> **You:** What decision rides on this? If we can change it later for the cost of a retrain, I would rather we ran the week and looked at the result.
>
> **Arjun:** Serving cost rides on it. A heavier model at 24.3 million transactions a month is not a free choice, and we would be committing to the serving setup for a year.
>
> **You:** That I own a piece of. What is the gap between the two on our 500-row sample?
>
> **Tara:** I have not run the simpler one. I assumed it would lose.
>
> **Arjun:** That is my objection, not the architecture.
>
> **You:** Then this is not an architecture conversation. Run both on the eval sheet this week and give me two numbers and two serving costs. If the simple one is within two points, we take it and keep the headroom for Ask Pocketwise, where the text is actually hard.
>
> **Tara:** And if it is six points behind?
>
> **You:** Then you have just made the case, and I will stop asking.

Two things to take from that. The architecture question was never yours and you did not answer it; what you did was convert a preference into a measurement with a date, which is the move available to a PM in almost every technical disagreement. And Arjun's objection turned out to be about cost at volume, which is yours - the fastest way to find that is to ask what decision rides on the answer.

## Common mistakes

- **Treating family names as seniority.** A transformer is not an upgrade to a convolutional network; they were built for different data. Ask what this problem has that the family was built for.
- **Having a view on the architecture.** You can ask what it will be worst at, what it costs to serve and how long a change takes. Choosing between families is not on the list, and the hours spent there are hours nobody is deciding what the screen says.
- **Accepting "black box" as the end of the conversation.** Individual answers have no explanation. Error patterns, worst slices and failure cases are all measurable, and they are what you make decisions with.
- **Comparing published benchmark numbers.** Different datasets, different configurations, different reporting conventions. The only number that means anything is the one measured on your sample.
- **Assuming the capability is stable.** The ground moved in 2012 and again in 2017. Write down which of your decisions would change if it moved again, and when you will look.
- **Letting an architecture debate run without a decision attached.** Ask what it would change and whether it is reversible. If the answer is "a retrain", run both and read the numbers.

## Try it

Rukmini Deshpande forwards you an article and asks: "Should we be using a transformer for Pocketwise?" She wants an answer in the meeting, in plain words.

Write the three-sentence answer, and say which part of it is a decision you are making rather than a fact you are reporting.

**Expected result:** something close to: *we almost certainly already are, because that architecture is underneath the hosted models everyone uses, including for a small categoriser; the real choice is not the family but how heavy a model we serve 24.3 million times a month; and we are measuring both options on the 500-row sample this week, so you will have the answer with a cost attached rather than an opinion.* The part that is a decision rather than a fact is the second sentence - **you decided the question was about serving cost at volume**, which reframes an architecture question into one you own. If your answer was that transformers are best for text so yes, check what you have committed to: a heavier model priced per transaction, chosen in a corridor, for a feature where the module 1 cost sheet already shows categorisation at ₹0.0030 a transaction and 24.3 million transactions a month behind it.

### The depth trade sheet

Fill this in once per model-bearing feature, when a family or a model size is being chosen. It is the sheet that keeps you out of the architecture argument and inside the decisions next to it.

```text
DEPTH TRADE SHEET                                <feature>, <date>
================================================================================
WHAT THE INPUT IS      grid / image  |  sequence  |  table of fields  |  free text
                       length: <typical>   worst case: <longest>
WHAT WE BUY WITH SIZE  <the specific thing a bigger model does better here>
WHAT WE PAY            serving: ₹<x> per <unit> x <volume>/month = ₹<total>
                       latency: <ms> at <percentile>
                       explainability: <what support can tell a user, exactly>
REVERSIBLE?            changing this later costs <a retrain / a re-spec / a rebuild>
THE TEST               both options on <named sample of n>, by <date>, by <name>
                       we take the lighter one if it is within <n> points
WHAT WOULD CHANGE IT   if capability moves: <the decision we would revisit>
                       next check: <date>
```

## Recap

- A network is a stack of layers, each mixing what it receives using learned parameters. The intermediate stages emerge during training, which is why no individual answer has a rule behind it.
- Convolutional networks were built for grids and images, recurrent networks for sequences read one item at a time, and transformers for sequences where every item attends to every other - which removed the distance problem and made the work parallel.
- Transformers took over because they improve when you spend more on them. A 2012 image-competition result and the 2017 paper "Attention Is All You Need" are the two landmarks worth being able to name.
- The architecture is not your decision. What decision rides on it, what it costs to serve at your volume, and how reversible it is all are - and converting a preference into two measured numbers is how you end the argument.
- All Pocketwise figures are illustrative. "Black box" means no single answer can be explained; it does not mean nothing can be measured, and the error pattern is always measurable.
