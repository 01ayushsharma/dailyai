> **Before you start:** read "Promise less in the copy and you can ship sooner" first, and keep module 2's account of what a confidence score actually is to hand. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Somebody will ask for a confidence badge. It will sound responsible, it will be cheap to build, and it will arrive in the review as a small grey percentage next to each suggested category.

Ask what the user does with it. If the answer is "they know to check that one", ask what checking means for a person looking at their own transactions on a phone, and what they do with 0.62 that they would not do with 0.91. Usually there is no answer, because the number was never a decision aid. It transfers your uncertainty to someone with fewer tools for it than you have and no way to act on it.

R3 told Felix "I trust the total. I do not trust the breakdown." A percentage next to each row does not repair that. Something checkable might.

## The idea

**Showing the working** means giving the user something that lets them judge an answer without trusting you. There are three things worth showing and they are not equally good.

### A confidence score is not what people think it is

Module 2 established the fact: a model's confidence score is a statement about how far ahead the best match was, not about whether the answer is true. It becomes a probability only after someone measures it against labelled data and shows that it behaves like one, and nobody at Pocketwise has done that.

So putting 0.87 on a screen makes a claim the product cannot support. Worse, it makes a claim the user will read in the one way you did not intend - as "87 out of 100 of these are right" - which is a sentence about a population written next to a single row. If you want the user to carry a number, it has to be one you measured, on a sample you can name, and it has to change what they do.

### The test: what does the user do differently?

Before any display of uncertainty goes on a screen, answer this in one sentence: **what action is available to the user at the low end that is not available at the high end?**

For Pocketwise's two support analysts, the answer is clean. They work a queue; the score orders it; a lower score means this item is reviewed before that one. The number is an input to a decision they are paid to make, so it belongs on their screen.

For a user looking at last month's groceries, there is no second action. They can change the category or not, and that is true at every score. A number that does not change the available action is noise, and on a phone it is noise occupying the space where the useful thing could have gone.

<figure class="diagram">
<svg viewBox="0 0 760 232" role="img" aria-labelledby="cs-t cs-d">
<title id="cs-t">Three screen states for one transaction, and what each one offers the user</title><desc id="cs-d">Three wireframe-like panels side by side, each showing the same transaction row in a different state, with a note underneath each panel. The left panel is headed above the line. It shows a row reading BLUE DART, 540 rupees, with a category of Transport and a small label reading set from merchant list, tap to change. Its note reads: the product commits, and the repair is one tap. The middle panel is headed below the line. It shows the same row with no category, a placeholder reading not matched yet, and a tappable control reading set a category. Its note reads: the product declines, visibly, and the blank is a design rather than a gap. The right panel is headed an answer, not a row. It shows a sentence reading you spent 8,400 rupees on Food and dining in November, with a tappable line beneath it reading from 31 transactions, view them. Its note reads: the product shows its source, and the user can check it without trusting a number. Underneath all three panels a single line reads: none of the three shows a confidence score; the score decided which panel appears.</desc>
<rect class="d-box good" x="16" y="16" width="228" height="92" rx="8"/>
<text class="d-label" x="28" y="36">ABOVE THE LINE</text>
<text class="d-txt" x="130" y="58">BLUE DART  ₹540</text>
<text class="d-sub" x="130" y="76">Transport</text>
<text class="d-sub" x="130" y="94">from merchant list - tap to change</text>
<rect class="d-box warn" x="266" y="16" width="228" height="92" rx="8"/>
<text class="d-label" x="278" y="36">BELOW THE LINE</text>
<text class="d-txt" x="380" y="58">UPI/8821/PQR  ₹1,200</text>
<text class="d-sub" x="380" y="76">not matched yet</text>
<text class="d-sub" x="380" y="94">[ set a category ]</text>
<rect class="d-box alt" x="516" y="16" width="228" height="92" rx="8"/>
<text class="d-label" x="528" y="36">AN ANSWER, NOT A ROW</text>
<text class="d-txt" x="630" y="58">₹8,400 on Food and dining</text>
<text class="d-sub" x="630" y="76">in November</text>
<text class="d-sub" x="630" y="94">[ from 31 transactions ]</text>
<line class="d-line" x1="130" y1="108" x2="130" y2="132"/>
<line class="d-line" x1="380" y1="108" x2="380" y2="132"/>
<line class="d-line" x1="630" y1="108" x2="630" y2="132"/>
<rect class="d-box" x="16" y="132" width="228" height="48" rx="8"/>
<text class="d-sub" x="130" y="152">it commits</text>
<text class="d-sub" x="130" y="170">repair is one tap</text>
<rect class="d-box" x="266" y="132" width="228" height="48" rx="8"/>
<text class="d-sub" x="380" y="152">it declines, visibly</text>
<text class="d-sub" x="380" y="170">the blank is a design</text>
<rect class="d-box" x="516" y="132" width="228" height="48" rx="8"/>
<text class="d-sub" x="630" y="152">it shows its source</text>
<text class="d-sub" x="630" y="170">checkable without trust</text>
<line class="d-line dash" x1="16" y1="196" x2="744" y2="196"/>
<text class="d-sub" x="380" y="216">no panel shows a score - the score decided which panel appears</text>
</svg>
</figure>

### A source beats a number, because a source is checkable

The honest alternative to a confidence display is a **source**: the material the answer was built from, shown in a form the user can open.

For a suggested category, the source is the reason it was suggested, in the user's vocabulary: matched to a merchant name they recognise, or similar to three transactions they already categorised themselves. For an assistant answering "how much did I spend on food in November?", the source is the thirty-one transactions that were added up, listed and tappable.

A source is better than a score on four counts. It is a fact rather than an estimate, so it cannot be miscalibrated. The user can check it in seconds against knowledge you do not have. When the answer is wrong, the source usually shows why, which turns a complaint into a correction. And it survives a model change without anybody re-measuring anything.

It has one real cost: the system has to be able to say what it used, which is a requirement on the feature rather than on the interface. That belongs in the spec, which is why the conversation has to happen in module 6's review rather than in a design critique the week before launch.

### Showing nothing is the third option, and often the right one

The cheapest honest response to uncertainty is to decline, visibly, with the repair obvious. That is what the blank row is: the product saying it does not know, in a form that costs nothing to read and one tap to resolve.

Most hedging in AI interfaces exists because the feature was not given permission to say nothing, so it has to answer and then apologise in advance. Give it the blank state and the apologies become unnecessary. In the 500-row November sample, 93 rows carry no category at all, and the wrong-category ticket theme runs to 1,180 in a month while nobody has ever written in to report that a blank was incorrect.

### The three times a number earns its place

To be fair to the badge, it is sometimes right. **When the user sets the threshold**: an internal review queue, a compliance sample, a moderation tool, where the person seeing the number decides where the line goes, so the number is their control. **When the number is the answer**: a spend forecast of "between ₹18,000 and ₹24,000 next month" is a range because the range is the honest output rather than a decoration on a point estimate. **When something requires it to be recorded**: audit trails and regulated decisions sometimes need the score stored and shown on request, and module 12 owns that conversation. What matters here is that "recorded" and "put on the main screen" are different requirements with different owners, and they get conflated.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Someone proposes a confidence badge | Add it; it looks responsible | Ask what the user does at 0.62 that they would not do at 0.91, and drop it if there is no answer |
| An assistant answers a money question | The answer alone, in a confident sentence | The answer, plus the transactions it was computed from, tappable |
| The model is below the threshold | Show the best guess with a hedge in the copy | Show nothing, visibly, with the repair in reach |
| The two support analysts work the queue | Order it by date, because that is what exists | Order it by the model's score, which is what the score is for |
| A category was set by the merchant list, not the model | Both look identical in the list | The row says where it came from, in four words the user understands |
| Compliance asks for the score to be auditable | Put the percentage on the user's screen | Record the score against the decision and show it on request; the main screen is a separate decision |

Row five is the uncomfortable one. Making rules and guesses look different is more honest, and it also teaches a user to distrust part of their own data, which is precisely R3's complaint about the breakdown. The second column is still the right one, for a reason that is worth saying out loud: a user who knows which half to doubt checks that half and trusts the rest, while a user who cannot tell doubts all of it. Undifferentiated trust is not trust; it is an unresolved suspicion, and it leaves.

## Example

This fictional exchange is the interface review, with Tara Mukhopadhyay, the data scientist.

> **Tara Mukhopadhyay:** You have a number on this screen. Where did you get it?
>
> **You:** It is the score the model returns with each category. Felix wants it rendered as a small percentage.
>
> **Tara:** Then say what it is a percentage of.
>
> **You:** That is the part I cannot say.
>
> **Tara:** Nor can I, yet. It is a ranking signal. I have not checked it against the 500 labelled rows, so I do not know whether rows scoring 0.9 are right nine times in ten or six times in ten. If you print it as a percentage, you have published a measurement nobody has taken.
>
> **You:** Suppose you measure it. Then can it go on the screen?
>
> **Tara:** Then it is true. It is still useless to the person holding the phone, because it does not tell them which action to take. It is useful to me, and it is useful to the two analysts working a queue.
>
> **You:** So the measurement is worth doing and the display is not.
>
> **Tara:** The measurement is worth doing because it sets where the line goes, and the line is what the user actually meets. Give me a week with the sample and I will tell you what score to cut at. Then put the cut on the screen, not the number.
>
> **You:** And for the rows above the line, we show where the category came from instead.
>
> **Tara:** That I can support, because it is a fact about the data rather than a claim about the model.

What her pushback changed was which thing got built. The badge was a day of design work and would have shipped a number nobody had checked; the measurement was a week of Tara's time and produced the threshold that decides what every user sees. The sentence to steal is "say what it is a percentage of", which is the same denominator discipline module 1 set, arriving in an interface review. Note also that she did not win the argument by calling the badge dishonest. She won it by pointing out that it does not change an action, which is an argument a growth lead will also accept.

## Common mistakes

- **Putting a score on a user's screen because it exists.** The question is not whether the number is available but whether the user has a second action to take with it. Usually they have one action at every value.
- **Printing a ranking signal as a percentage.** Until it has been measured against labelled data it is not a probability, and rendering it with a per cent sign asserts that it is.
- **Hedging in copy instead of declining.** "This might be wrong" attached to an answer the product chose to give is worse than no answer, because it keeps the cost of being wrong and adds the cost of looking unsure.
- **Showing a source the user cannot check.** A citation to something they cannot open, or a reason written in your vocabulary rather than theirs, is decoration with extra steps.
- **Making rules and guesses look identical.** The user cannot tell which part of the breakdown to check, so they distrust the whole breakdown, which is exactly the failure R3 described.
- **Treating "record the score" and "display the score" as the same requirement.** They have different owners, different screens and different risks, and conflating them is how an audit request becomes a user-facing badge.

## Try it

Ask Pocketwise answers a question: **"You spent ₹8,400 on Food and dining in November."** The answer was assembled from thirty-one transactions, four of which were categorised by the model rather than by the merchant list.

Decide what else, if anything, the screen shows alongside that sentence.

**Expected result:** the thirty-one transactions, reachable in one tap, and a mark on the four the model categorised. No confidence score. The list is the source and it is checkable in seconds by the only person who knows what those four purchases actually were; marking the four tells the user exactly which part of the total to check rather than inviting them to doubt all of it; and both facts stay true if the model is replaced tomorrow. If you reached "add a confidence badge so the user knows how sure we are", go back to module 2's account of what the score measures and then ask the action question - at 0.62 and at 0.91 the user's options are identical, so the badge spends screen space to deliver a feeling.

### The unsure-state sheet

One of these per output a user sees. It is filled before the interface is drawn, because two of its rows are requirements on the system rather than on the screen.

```text
UNSURE-STATE SHEET                     <feature>, <output the user sees>, <date>
================================================================================
THE OUTPUT      "<one example, exactly as a user would see it>"
WHO IS LOOKING  end user / internal reviewer / auditor   <- changes everything
================================================================================
THE ACTION TEST
  action available when the system is sure      <...>
  action available when it is not sure          <...>
  ARE THOSE DIFFERENT?   yes / no
  if NO, no uncertainty display goes on this screen. Stop and set a threshold.
================================================================================
WHAT WE SHOW, IN PREFERENCE ORDER
  1 THE SOURCE    <the material the answer used, in the user's words>
      can the user open it?        yes / no   <- if no, it is not a source
      can the system report it?    yes / no   <- if no, this is a SPEC item
      who owns that spec item      <name>        due <date>
  2 THE DECLINE   <what the screen says when the product does not answer>
      does the blank look deliberate?   <the words that make it so>
      the repair from here              <n> taps
  3 THE NUMBER    only if the reader sets the threshold, or the range IS the
                  answer, or it must be recorded. Which?   <...>
      measured on <sample, size, who>      on <date>      by <name>
================================================================================
WHAT WE DO NOT SHOW
  a score that has not been measured against labelled data
  a hedge attached to an answer we chose to give anyway
  a reason string the user cannot verify from their own knowledge
================================================================================
PROVENANCE      does a rules-made output look different from a model-made one?
                yes / no      if no, say which user complaint that produces
================================================================================
```

## Recap

- A confidence score is a ranking signal until somebody measures it against labelled data, and putting a per cent sign on it publishes a measurement nobody took.
- Run the action test before any uncertainty display ships: if the user's options are the same at the low value and the high value, the display is noise.
- A source beats a score because it is a fact, it is checkable by the user in seconds, it explains the error when there is one, and it survives a model change.
- Declining visibly is the cheapest honest state, and a feature allowed to say nothing does not need to hedge; showing the score is right only for a reader who sets the threshold, a range that is itself the answer, or a record that must be auditable.
- The Pocketwise figures here come from the course eval sheet, ticket sample and research notes and are illustrative.
