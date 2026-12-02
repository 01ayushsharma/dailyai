> **Before you start:** nothing in this module is a prerequisite for this lesson, but module 4's data check should already have passed for the feature you have in mind. No code and no maths here. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Rukmini Deshpande forwards you an email from a vendor offering "AI transaction categorisation as a service" at a price per transaction, with a slide saying it runs in the cloud, uses a leading model and comes with monitoring built in. She asks whether it is cheaper than building.

You cannot answer, and the reason is not the price. The email names four different things and prices one of them. Some of what it offers you already pay for. Some of it is work your own engineers will still do on the day after you sign. And one part of it is the only part you could not replace in a month, which is the part nobody has quoted.

The question "build or buy" is unanswerable until you can say which layer is being bought. Every argument in this module is really an argument about one layer at a time.

## The idea

There are four layers between a Pocketwise user tapping a transaction and a model producing a category, plus a fifth thing that is never on anyone's diagram and is where most of the schedule goes. You will not build any of them. You need to know which one an estimate, an invoice or a vendor pitch is actually about.

### The four layers, and the one in between

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="sb-t sb-d">
<title id="sb-t">The four layers under an AI feature, and the glue between them</title><desc id="sb-d">Four stacked boxes, top to bottom. The top box is the application, your own product code, labelled you build this. Below it, a wide box labelled your glue, described as retrieval, prompts, fallbacks, caching and the correction loop, marked as the layer that is never bought and never quoted. Below that, three boxes side by side form the bought layers: the model layer, an API you call or weights you serve; the machine learning platform, used for training, experiments and the model registry; and operations and monitoring, covering deployment, versioning, drift alerts and logs. Underneath all three sits one wide box, cloud infrastructure, described as compute, storage and network, rented by the hour. A note at the right says the cost of leaving rises as you move down the diagram.</desc>
<rect class="d-box good" x="24" y="14" width="712" height="40" rx="8"/>
<text class="d-txt" x="380" y="32">THE APPLICATION - your product code</text>
<text class="d-sub" x="380" y="48">you build this, always</text>
<rect class="d-box warn" x="24" y="64" width="712" height="40" rx="8"/>
<text class="d-txt" x="380" y="82">YOUR GLUE - retrieval, prompts, fallbacks, caching, the correction loop</text>
<text class="d-sub" x="380" y="98">never bought, never quoted, where the schedule goes</text>
<rect class="d-box alt" x="24" y="114" width="228" height="48" rx="8"/>
<text class="d-txt" x="138" y="134">THE MODEL LAYER</text>
<text class="d-sub" x="138" y="152">an API, or weights you serve</text>
<rect class="d-box alt" x="266" y="114" width="228" height="48" rx="8"/>
<text class="d-txt" x="380" y="134">THE ML PLATFORM</text>
<text class="d-sub" x="380" y="152">training, experiments, registry</text>
<rect class="d-box alt" x="508" y="114" width="228" height="48" rx="8"/>
<text class="d-txt" x="622" y="134">OPERATIONS</text>
<text class="d-sub" x="622" y="152">deploys, versions, drift, logs</text>
<rect class="d-box" x="24" y="172" width="712" height="44" rx="8"/>
<text class="d-txt" x="380" y="192">CLOUD INFRASTRUCTURE</text>
<text class="d-sub" x="380" y="210">compute, storage, network - rented by the hour</text>
<line class="d-line dash" x1="24" y1="110" x2="736" y2="110"/>
</svg>
</figure>

**Cloud infrastructure** is rented computers, storage and network. The industry splits it into **infrastructure as a service** - you rent a machine and run whatever you like on it - and **platform as a service**, where you hand over code and the provider runs it, patches it and scales it. Pocketwise already buys this and has since 2019. Nothing about an AI feature changes that decision; what changes is that one kind of machine, the one with a graphics processor in it, costs far more per hour than the ones you are used to.

**The model layer** is where the guess comes from. Either you call somebody else's model over the network and pay per request, or you take a model's **weights** - the numbers that are the trained model - and run them on your own rented machine. The next lesson is entirely about that choice.

**The ML platform** is the toolkit for making and keeping models: somewhere to run training jobs, somewhere to record which experiment produced which result, and a **model registry**, which is a list of every version you have, what it was trained on and which one is live. Pocketwise has none of this today and needs very little of it to ship its first feature. Teams that buy a platform before they have a model are buying a filing cabinet before they have paper.

**Operations and monitoring** is what tells you the feature is still working: deploys and rollbacks, which version answered which request, latency and error rates, and the drift alerts module 2 named. This one is not optional and is routinely left out of estimates, because it produces nothing a user can see on launch day.

Then there is **the glue**: the code between your product and the model. Retrieval, the prompt and the rules around it, what happens when the model is slow or unavailable, caching, the correction loop that captures what the user fixed. Nobody sells it, because it is specific to your product. In practice it is most of the work and almost all of the risk.

### What each layer costs you, and whether it is yours to have an opinion about

| Layer | What it costs | Who owns the choice | Your opinion matters because |
|---|---|---|---|
| Cloud infrastructure | hourly, and more per hour for a graphics processor | Arjun | it sets the floor under a self-hosted route |
| The model layer | per request, or per hour of a machine kept warm | Arjun proposes, you both sign | it is the layer that is hardest to leave |
| ML platform | a subscription, plus the training runs | Tara | buying early spends money on a problem you do not have |
| Operations and monitoring | a subscription, plus engineer time every week | Arjun | without it you cannot tell a bad week from a bad model |
| The glue | engineer time, continuously | you and Arjun jointly | it is the feature; the rest is where it runs |

The row that surprises people is the last one. The glue is not infrastructure that happens to be unbought; it is the behaviour your user meets, which makes it a product decision wearing an engineering hat.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A vendor quotes a price per transaction | Compare it to the model price and call it expensive | Ask which of the five layers the price covers and what you still pay for separately |
| Arjun asks for a machine with a graphics processor | Approve it as infrastructure | Ask what it serves, how many hours a month it runs, and what happens when it is idle |
| Tara asks for an ML platform subscription | Refuse until there is a model | Ask which of training, experiment tracking and the registry she needs this quarter, and buy that |
| Monitoring is cut to hit a date | Accept it, with a ticket to add it later | Name what you will be unable to answer in week three, and decide with that in front of you |
| Estimating the first feature | Add up the layers being bought | Ask what the glue costs, because that is the estimate |
| The vendor says monitoring is included | Remove monitoring from the plan | Ask whether their alert reaches your on-call engineer, or only their dashboard |

The uncomfortable row is the fourth. Cutting monitoring to hit a date is a normal trade and is sometimes correct, because monitoring produces nothing a user sees in week one. What makes the bad column bad is not the cut, it is cutting it without naming the consequence. Write down the question you will not be able to answer - "why did the uncategorised rate move from 18.5 per cent to 22 per cent" - and then decide. Half the time the date still wins, and now everyone knows what it cost.

## Example

This fictional exchange is the week after the vendor email, with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Their price is ₹0.004 per transaction. Our own model cost would be ₹0.0030. We are cheaper. Decline it.
>
> **You:** Cheaper on which line? Theirs includes serving, deploys and whatever monitoring they do. Ours is the model price and nothing else.
>
> **Arjun:** Serving is a container. We already run forty of them.
>
> **You:** Agreed, and that is the right answer for the serving line. I am asking about the other three. Who gets paged when categorisation starts returning Shopping for everything?
>
> **Arjun:** Me. As with everything else.
>
> **You:** With what on the screen? Today you have an error rate. You would need the uncategorised rate per category, per day, against the eval sheet.
>
> **Arjun:** That is a week of work, maybe two. It is not in my estimate.
>
> **You:** Then it is not in the comparison either. Put it in and the two numbers are closer than the slide says - and I still think we build, because the glue is ours either way and they are not writing the correction loop.
>
> **Arjun:** Their pitch says they are.
>
> **You:** Their pitch says they capture corrections. The loop is what we do with them, which is our decision about what counts as a correct category. I am not buying that from anyone.

What worked was refusing to compare a complete offer against an incomplete one. Arjun's objection was right on its own line - serving genuinely is nearly free when you already run containers - and the estimate still changed, because the layer neither of us had priced turned out to be two weeks. The decision did not change. The number did, and so did who was willing to defend it.

## Common mistakes

- **Comparing a vendor's price to your model price.** One covers four layers and the other covers one. List the layers down the page and fill both columns before you say which is cheaper.
- **Buying an ML platform before there is a model.** Training infrastructure, experiment tracking and a registry solve problems that start on your second model. Buy the piece you need this quarter.
- **Treating monitoring as a phase two.** It is the only layer that tells you whether the thing you launched still works. If it is cut, write down the question you will not be able to answer.
- **Letting "it runs in the cloud" end a conversation.** Every route runs in the cloud. The question is which machine, how many hours a month and who is paying for it when it sits idle.
- **Forgetting the glue exists.** Retrieval, fallbacks, caching and the correction loop are never on a price list and are usually most of the build. Estimate them first, not last.
- **Assuming "included monitoring" means you will be told.** Ask whether the alert reaches your on-call engineer or their dashboard, and ask to see the alert.

## Try it

Pocketwise is going to categorise the 4.5 million transactions a month the pattern table leaves uncategorised, using a hosted model API. Arjun estimates four weeks. Dhruv Bhatia asks why it is four weeks when the model is a single network call.

Name the layers that are in those four weeks, and the one layer in this feature that is not being bought from anyone.

**Expected result:** the single network call is the model layer, and it is the smallest piece. The four weeks are mostly glue and operations: the code that decides which transactions to send and in what batches, what the app shows while an answer is pending and what it shows when the API is unavailable, caching so the same merchant is not re-sent a thousand times a day, the correction loop that captures what users fix, and the per-category daily reporting without which nobody can tell a bad week from a bad model. The layer nobody is selling you is the glue, and it is also the only layer that is specific to Pocketwise. If your answer was that four weeks is too long for a network call, you have priced the layer that costs ₹0.0030 a transaction and ignored the four that do not appear on an invoice at all.

### The stack inventory

One row per layer, for the feature in front of you. Run it before any build-or-buy conversation, because a comparison between two filled copies of this is a decision, and a comparison between two prices is an argument.

```text
STACK INVENTORY                                  <feature>, <date>
================================================================================
LAYER              WHAT WE USE        WHO RUNS IT      PER MONTH   LEAVING IT
--------------------------------------------------------------------------------
CLOUD INFRA        <service>          <name>           <amount>    <weeks>
MODEL LAYER        <API or weights>   <name>           <amount>    <weeks>
ML PLATFORM        <or "none yet">    <name>           <amount>    <weeks>
OPERATIONS         <tools>            <name>           <amount>    <weeks>
THE GLUE           <ours>             <name>           <eng time>  n/a
================================================================================
FOR EVERY ROW
  who is paged when this layer fails, by name       <name>
  what is on their screen when they are paged       <the metric>
  what the user sees while this layer is down       <behaviour>
================================================================================
THE THREE ANSWERS THIS SHEET PRODUCES
  the layer with the longest "leaving it"       <name>  <- the real dependency
  the layer nobody is paged for                 <name>  <- fix before launch
  the glue estimate, in engineer-weeks          <n>     <- this is the estimate
================================================================================
UNPRICED  (things named in a pitch and absent from the rows above)
  <what was promised>   covered by <row> / NOT COVERED   owner <name>
```

## Recap

- There are four bought layers under an AI feature - cloud infrastructure, the model, the ML platform, and operations and monitoring - and a fifth, the glue, which nobody sells and which is usually most of the build.
- A price per transaction and a vendor's price per transaction are not comparable until you have written down which layers each one covers.
- Buy the ML platform piece you need this quarter. Training infrastructure and a model registry solve problems that begin with your second model.
- Monitoring is the layer that tells you the feature still works, so if it is cut, name the question you will be unable to answer and decide with that in front of you.
- Pocketwise's figures here are illustrative; the ₹0.0030 per transaction is the course cost sheet's model price only, and covers none of the other four layers.
