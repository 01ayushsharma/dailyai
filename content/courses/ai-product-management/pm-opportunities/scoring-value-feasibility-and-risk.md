> **Before you start:** read "The cases where a rule, a form or a sort beats a model" first, and have module 1's AI suitability checklist to hand - its totals are this lesson's feasibility input. No maths beyond multiplication. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Every prioritisation sheet you have seen was produced in one of two orders. Either the scores came first and the ranking fell out of them, or the ranking was known and the scores were arranged to produce it. The second is far more common, it is rarely dishonest, and it is undetectable from the finished sheet - which is why the defence has to be built into how you score rather than into how carefully you think.

The defence is three things. Every score carries an evidence line. No score moves after the total is computed. And a short list of facts can stop an idea regardless of its total, so that the one thing a high score must never be able to do is overrule a hard stop.

## The idea

### Three axes, and what makes each one honest

**Value** is stated in something the business already measures, never in points. Write it as a multiplication: how often the thing happens, times what one occurrence is worth. At Pocketwise the value of better categorisation is not "a better experience"; it is 4,500,000 transactions a month that currently show Uncategorised, 541,000 manual corrections, and whatever share of 6.0 per cent Plus conversion and 32 per cent thirty-day retention moves when the breakdown stops being visibly wrong. You will not know the last part. Say which part you know and which you are assuming, in the cell.

**Feasibility** is not re-guessed here. Module 1's suitability checklist already scored it, question by question, with the person who would build it in the room, and its total is what the scorecard carries. Re-scoring feasibility in a second meeting with fewer engineers present is how a 9 becomes a 15 without any fact changing.

**Risk** is a sentence before it is a number: *one wrong answer does <what> to <whom>, and the user can or cannot tell.* That sentence is what separates two ideas that feel equally risky. A wrong category does something small to one user who can see it immediately. A wrong figure inside a confident sentence does something larger to one user who cannot see it at all - R6 left over exactly that, and still remembers the number.

Keep risk on its own axis and subtract it. Folding risk into feasibility produces the most dangerous artefact in this course: a single number that says "hard" when what it means is "cheap to build and expensive to be wrong".

### Two things move risk, and neither is the model

**The size of the bet.** A feature you can switch off on Friday and a bet the company is built on carry the same model and different risk, which is the point of the removal test.

**The rung of autonomy.** Three rungs, and which one you ship on is a product decision that is independent of the model's quality.

- **Assistive**: the product proposes and the user decides and acts. The user is the gate.
- **Automated**: the product acts inside one bounded task, visibly, and the user can undo it.
- **Agentic**: the product chooses the steps as well as the answers, across more than one system, and nobody approves each one.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="au-t au-d">
<title id="au-t">Where the user's decision sits on each rung</title><desc id="au-d">Three horizontal bands, one per rung of autonomy. The top band is assistive: the model proposes, then the user decides, then the action happens, so the user sits between the proposal and the action. The middle band is automated: the model decides and the action happens inside one bounded task, with the user positioned after the action as an undo. The bottom band is agentic: the model decides and acts across several steps and systems with no user position in the chain, and a note that the only control left is a limit written in code before it starts. Reading down the bands, the user's decision point moves from before the action, to after it, to nowhere in the chain.</desc>
<text class="d-label" x="20" y="28">ASSISTIVE</text>
<rect class="d-box" x="130" y="12" width="150" height="38" rx="8"/>
<text class="d-txt" x="205" y="36">model proposes</text>
<rect class="d-box good" x="300" y="12" width="150" height="38" rx="8"/>
<text class="d-txt" x="375" y="36">USER DECIDES</text>
<rect class="d-box" x="470" y="12" width="150" height="38" rx="8"/>
<text class="d-txt" x="545" y="36">action happens</text>
<text class="d-label" x="20" y="104">AUTOMATED</text>
<rect class="d-box" x="130" y="88" width="150" height="38" rx="8"/>
<text class="d-txt" x="205" y="112">model decides</text>
<rect class="d-box" x="300" y="88" width="150" height="38" rx="8"/>
<text class="d-txt" x="375" y="112">action happens</text>
<rect class="d-box good" x="470" y="88" width="150" height="38" rx="8"/>
<text class="d-txt" x="545" y="112">USER UNDOES</text>
<text class="d-label" x="20" y="180">AGENTIC</text>
<rect class="d-box warn" x="130" y="164" width="150" height="38" rx="8"/>
<text class="d-txt" x="205" y="188">model decides</text>
<rect class="d-box warn" x="300" y="164" width="150" height="38" rx="8"/>
<text class="d-txt" x="375" y="188">and acts</text>
<rect class="d-box warn" x="470" y="164" width="150" height="38" rx="8"/>
<text class="d-txt" x="545" y="188">and acts again</text>
<text class="d-sub" x="375" y="222">the only control left is a limit written in code before it starts</text>
</svg>
</figure>

The same categorisation model can ship on any rung. Assistive means suggesting a category the user confirms; automated means applying it with an undo; agentic would mean acting on the categories without asking. Pocketwise ships categorisation **automated with undo**, because an error costs a tap and the user can see it. Spending insights ship **assistive**, because the user judges a sentence rather than reverses an action. The bill-payment helper would be **agentic**, which is why module 15 evaluates it as its own decision.

Two rules follow. **Choose the lowest rung that still delivers the value** - a rung above the one your value needs is risk you bought and nobody asked for. And **moving up a rung is a launch, not a setting**: new evidence, new failure modes, a new conversation with Shalini Iyer.

### Small wins before big bets

Your first AI feature should be boring, for three reasons that have nothing to do with caution.

You are not buying the feature. You are buying your organisation's ability to ship something probabilistic: a quality bar somebody signed, a rollback that works, a support team that knows what to say, and a number everybody has agreed to watch. That machinery costs the same whether the feature is small or enormous, and it is cheaper to pay for it where being wrong costs a tap.

The boring feature produces what the interesting one needs. Categorisation generates corrections, and corrections are what any later assistant learns a category from.

And you find out what your own bar costs before it matters. Every team discovers that its first acceptance threshold was either unreachable or meaningless. Discovering that where a wrong answer costs a tap is tuition; discovering it on the feature that moves money is an incident.

The honest counter-argument: where the capability *is* the market, a boring first feature can lose the market while you learn. That is a platform bet, decided on different grounds, and it should be made deliberately rather than drifted into.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Value is being scored | "High - it is strategic" | "4,500,000 uncategorised transactions a month; the retention effect is an assumption and is marked as one" |
| Feasibility is being scored | Re-score it with product in the room | Carry the suitability total and the date it was scored |
| Risk is being scored | Give it a 3 because it feels medium | Write the sentence: one wrong answer does what, to whom, and can they tell |
| Two ideas tie on total | Pick the one the CEO mentioned | Look at the hard-stop column; a tie means the sheet is missing the axis that decides |
| Choosing the rung | Ship the most autonomous version the model supports | Ship the lowest rung that delivers the value, and write what would justify the next one |
| The first AI feature is chosen | Take the one that demos best | Take the one where being wrong costs a tap, and say out loud that you are buying the machinery |

The row worth arguing about is the last. Taking the demo feature first is how teams get funded, and the boring feature genuinely does not excite anybody. It is still wrong, because the demo feature is where your untested rollback, your unsigned quality bar and your unprepared support team meet a user who can be harmed, all in one week.

## Example

This fictional exchange is the roadmap review, with Rukmini Deshpande.

> **Rukmini Deshpande:** Categorisation first. Again. I cannot announce a tidier list of groceries.

> **You:** You can announce a number. In November, 4,500,000 transactions showed Uncategorised and 74,000 people fixed a category by hand. If that falls, it falls on the screen everybody already opens.

> **Rukmini:** Investors fund categories, not bug fixes. They are asking what our AI strategy is, and "we improved classification" is an answer that loses the room.

> **You:** Then the announcement is the problem, not the sequence. What if you announce the assistant, with a date, and what we ship first is the thing that makes the date real?

> **Rukmini:** You want me to promise the assistant on the strength of the categoriser.

> **You:** I want you to promise it on the strength of 541,000 corrections a month, which is the only asset we have that a competitor cannot buy, and which the categoriser is what turns into training data. That is a strategy sentence. "We improved classification" is not.

> **Rukmini:** And if the corrections do not do what you think?

> **You:** Then you find out in April from me, with a number, rather than in August from a journalist.

Rukmini's objection was real and it was not about product sequencing at all - it was about what she has to say in a room you are not in. The sequence did not change; what changed was that the first feature acquired a public reason, which is usually what a disagreement about "boring" is actually asking for. Notice also what was not promised: a working assistant in April, rather than a dated report on whether April is possible.

## Common mistakes

- **Scoring value in points.** A value score with no unit cannot be checked and cannot be wrong. Write the multiplication - how often, times what one occurrence is worth - and mark which half is an assumption.
- **Re-scoring feasibility without the people who build it.** Carry the suitability total and its date. A feasibility number that improves in a meeting with no engineers in it has recorded enthusiasm, not progress.
- **Folding risk into feasibility.** "Hard" and "expensive to be wrong" are different facts and they belong on different axes, because the second one is the one that produces hard stops.
- **Letting the total overrule a stop.** Module 1's sheet has ideas C and D tied on nine with opposite decisions, which is the hard-stop row doing exactly its job. A total ranks; it does not decide.
- **Shipping a rung higher than the value needs.** If the user would have accepted a suggestion, acting for them buys risk nobody asked for. Choose the lowest rung that delivers the value and write down what would justify the next.
- **Treating the move from assistive to automated as a settings change.** It is a new launch with new evidence, and the people who signed the first one have to sign this one too.

## Try it

Module 1's suitability sheet gives Ask Pocketwise and the bill-payment agent the same total: **nine each**. Their decisions were opposite - not yet, revisit April, against stop, pending a separate assessment.

On the opportunity scorecard you are about to build, name the axis that separates them and write the risk sentence for each.

**Expected result:** feasibility does not separate them, because that is the axis the nine came from. **Risk** does, and so does the hard-stop column that sits beside it. Ask Pocketwise: *one wrong answer gives a user a confident, incorrect figure about their own money, which they cannot check inside the product, and the cost is the user* - bounded, serious, and bounded is the word that matters, because it stops at the one user and at their trust. The bill-payment agent: *one wrong answer moves real money out of an account, the cost does not stop at the user, and the consent to do it at all does not exist* - which is not a score but a stop, recorded by Shalini Iyer on 4 December. Note the second separator: the two sit on different rungs. The assistant is assistive by construction; the agent is agentic by definition, and no amount of model quality moves it down a rung. If your answer was that the agent scores lower on value, check it - a feature that pays bills automatically is plausibly worth more than one that answers questions, and letting a value argument carry a decision that a hard stop already settled is how a stop quietly becomes a trade-off.

### The first-feature test

Six questions, asked in this order, before the first AI feature of a company or a team is chosen. The order is the test: anything that fails question 1 does not reach question 6.

```text
THE FIRST-FEATURE TEST                           <team>, <date>
================================================================================
1 WHAT DOES ONE WRONG ANSWER COST THE USER?
    <in their words>   recoverable by them in <n> taps?  y / n
2 CAN THE USER TELL IT IS WRONG?            y / n   how: <what they see>
3 WHAT RUNG ARE WE SHIPPING ON?
    [ ] assistive - we propose, they act       [ ] automated - we act, they undo
    [ ] agentic - we act across steps          lowest rung that delivers the value? y / n
    what would justify the next rung: <evidence, and who signs it>
4 WHAT MACHINERY DOES THIS BUY US?
    the bar <who signs>  |  rollback <tested how>  |  support line <who writes it>
    the one number we will all watch <name it, with its denominator>
5 WHAT DOES IT PRODUCE FOR THE NEXT FEATURE?
    <the signal, the labels or the permission this creates>
6 WHAT ARE WE NOT DOING BECAUSE OF IT?      <named, with its owner>
================================================================================
DECISION   this is our first AI feature because <one sentence, in the words
           we will say to the person whose idea we did not take>
```

## Recap

- Score value in the unit the business measures, carry feasibility from the suitability sheet rather than re-guessing it, and keep risk on its own axis, written as a sentence before it is a number.
- Every score carries an evidence line, no score moves after the total, and a hard stop overrules any total. A tie between two ideas means the sheet is missing the axis that decides.
- Assistive, automated and agentic are rungs you choose, not properties of the model. Ship the lowest rung that delivers the value; moving up one is a new launch with new evidence.
- Make the first AI feature boring on purpose: you are buying the bar, the rollback, the support line and the metric, and it is cheaper to buy them where being wrong costs a tap.
- Pocketwise's figures are illustrative. Its categoriser ships automated with undo, insights ship assistive, and the bill-payment helper is agentic, which is why it is assessed on its own in module 15.
