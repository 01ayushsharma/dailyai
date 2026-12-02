> **Before you start:** read "Confidence, sources, and when showing them makes things worse" first - the correction path designed here is what replaces the confidence display it rejects. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

In November, 74,000 people made 541,000 corrections to their spending categories. That is about eighteen in every hundred monthly actives, each fixing roughly seven transactions, on a product with no machine learning in it at all.

Nobody designed that as a feedback programme. It is a tap on a category and a list of ten, and it has produced, every month for years, human-labelled corrections on exactly the cases the existing rules get wrong, from the people who know the right answer. Most companies spend a quarter and a budget trying to build what Pocketwise has been throwing away. So the design question is not whether to add a correction path, but whether the one that exists survives contact with a feature that guesses.

## The idea

**The correction loop** was defined in module 1: the arrangement by which a user fixing a wrong output creates a record you can learn from. This lesson is about the four shapes it takes and what each yields.

### Four moves, and what each one leaves behind

| The move | What the user does | What you receive | What you can do with it |
|---|---|---|---|
| **Edit** | Replaces the answer with the right one | The input, the wrong answer and the right answer | Everything: measure, retrain, add to a sample |
| **Undo** | Reverses an action the product took | The input and the fact that the action was unwanted | Measure. Not much else |
| **Reject** | Dismisses a suggestion without replacing it | The input and a negative | Count it, and wonder what was wrong |
| **Re-ask** | Asks the same thing differently | Two phrasings of one question | Learn what the user wanted, not what was right |

The first row is the only one that produces a label, and the gap between it and the third is the design argument of this lesson. Pocketwise's existing path is an edit, by accident: a user taps a category, picks from a fixed list of ten, and hands over a complete labelled example. Had the same product shipped a dismiss-this-suggestion control instead, the 541,000 records a month would be 541,000 negatives, and you would know that something was wrong 541,000 times and never what was right once.

<figure class="diagram">
<svg viewBox="0 0 760 244" role="img" aria-labelledby="cr-t cr-d">
<title id="cr-t">Where a correction goes, and which of the four moves fills each destination</title><desc id="cr-d">A flow from a single starting box on the left to three destination boxes on the right, with a fourth destination shown as empty. The starting box is labelled the user sees a wrong answer. Four arrows leave it, one for each move. The arrow labelled edit, meaning the user picks the right answer from a fixed list, reaches a box labelled a labelled example, containing the input, the wrong answer and the right answer. The arrow labelled undo reaches a box labelled a counted event, containing the input and the fact that the action was unwanted. The arrows labelled reject and re-ask both reach a box labelled a negative with no answer attached. From the labelled example box, two further arrows go right: one to a box labelled this user's screen, fixed now and never overwritten, and one to a box labelled the pool module eight draws the golden set from. From the counted event box and the negative box, a single dashed arrow goes to the same user's screen box, and no arrow reaches the pool. A note at the foot reads: only the edit reaches both destinations, which is why the list of ten is the feature.</desc>
<rect class="d-box warn" x="16" y="88" width="150" height="56" rx="8"/>
<text class="d-txt" x="91" y="110">A WRONG ANSWER</text>
<text class="d-sub" x="91" y="128">in front of the user</text>
<line class="d-line" x1="166" y1="104" x2="246" y2="40"/>
<text class="d-label" x="172" y="60">EDIT</text>
<line class="d-line dash" x1="166" y1="120" x2="246" y2="128"/>
<text class="d-label" x="172" y="150">UNDO</text>
<line class="d-line dash" x1="166" y1="132" x2="246" y2="196"/>
<text class="d-label" x="172" y="216">REJECT</text>
<rect class="d-box good" x="246" y="16" width="200" height="56" rx="8"/>
<text class="d-txt" x="346" y="38">A LABELLED EXAMPLE</text>
<text class="d-sub" x="346" y="56">input, wrong, right</text>
<rect class="d-box" x="246" y="104" width="200" height="48" rx="8"/>
<text class="d-txt" x="346" y="124">A COUNTED EVENT</text>
<text class="d-sub" x="346" y="142">unwanted, no answer</text>
<rect class="d-box alt" x="246" y="176" width="200" height="48" rx="8"/>
<text class="d-txt" x="346" y="196">REJECT OR RE-ASK</text>
<text class="d-sub" x="346" y="214">a bare negative, no answer</text>
<line class="d-line" x1="446" y1="38" x2="536" y2="38"/>
<line class="d-line" x1="446" y1="56" x2="536" y2="112"/>
<line class="d-line dash" x1="446" y1="128" x2="536" y2="118"/>
<line class="d-line dash" x1="446" y1="196" x2="536" y2="130"/>
<rect class="d-box good" x="536" y="16" width="208" height="48" rx="8"/>
<text class="d-txt" x="640" y="36">THIS USER'S SCREEN</text>
<text class="d-sub" x="640" y="54">fixed, never overwritten</text>
<rect class="d-box good" x="536" y="96" width="208" height="48" rx="8"/>
<text class="d-txt" x="640" y="116">THE POOL FOR MODULE 8</text>
<text class="d-sub" x="640" y="134">only the edit arrives here</text>
<text class="d-sub" x="380" y="238">one move fills both boxes - which is why the list of ten is the feature</text>
</svg>
</figure>

### The thumbs-down is the cheapest thing to ask for and the least useful thing to get

It costs one icon and ships in an afternoon, which is why it is on every AI product released in the last three years. Three things are wrong with what it gives back.

It has **no answer attached**. "This is wrong" over a sentence about someone's rent does not say whether the figure, the month, the category or the tone was wrong, so the right output cannot be reconstructed from it and it cannot become a test case.

It is **selected rather than sampled**. The people who press it are the people who press things. Module 8 owns what a representative sample has to look like; the point here is that treating a self-selected pile of complaints as a quality measure answers a question about your users rather than about your product.

Its **volume moves for two opposite reasons**. R1 said she fixed her categories for two months and then stopped. If corrections fall a fifth next quarter, that is either the feature improving or a cohort of R1s giving up, and the raw count cannot tell you which.

None of that means never ship one. It means a thumbs-down is an attention signal for triage rather than evidence, and it should never be the only capture a feature has.

### Design so that the right answer is the cheapest path

The useful question is **"what is the cheapest action available to a user who disagrees, and does it happen to produce a label?"** At Pocketwise it does, because the answer space is a fixed list of ten and the control is a tap. Make the dismiss control more prominent than the category picker and the cheapest path becomes a negative, and the asset disappears without anyone deciding to destroy it. The correction loop is load-bearing infrastructure that looks, on a wireframe, like a minor control.

Three rules follow, and they are about layout rather than about data.

**Put the repair where the error is.** A correction that needs a trip to a settings screen gets made by the users who were going to write a support ticket anyway.

**Keep the answer space closed where you honestly can.** Ten categories, four reasons, three options. A free-text box feels generous and yields material nobody will read.

**Make the fix visibly permanent.** A corrected row has to look different from a predicted one and must never be overwritten by a later model run, which is already a guardrail in module 6's spec and is a visual requirement here as well as a code one. R6 left over one wrong figure; a user who cannot see that their fix stuck has no reason to believe the next one will.

### Asking without nagging

Capture comes in two forms with different budgets. **Passive capture** records what the user did anyway and costs them nothing; the Pocketwise correction is passive. **Active capture** interrupts to ask a question and costs attention every time.

The ratio to watch is how many people you interrupt to learn about one error. Asking every user about every suggested row would interrupt a great many correct answers to find a few wrong ones, and each interruption is paid for by someone who had no complaint. Active capture earns its place in two situations: when the user has already signalled dissatisfaction, so you are asking a follow-up rather than opening a conversation, and when the thing you need cannot be observed, such as a judgement or a reason. Everything else is asking a question whose answer is already in your logs.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The user disagrees with a suggested category | A dismiss control that clears the row | A picker over the ten categories, which clears the row and records the right answer |
| Designing the feedback control for an assistant | Thumbs up and thumbs down under every answer | A way to say which of the sourced transactions is wrong, which is an edit in disguise |
| A correction has been made | The next model run re-categorises the row | The row is marked as set by the user and is never touched again |
| Corrections fall by a fifth this quarter | Report it as the feature improving | Split by cohort and check the uncorrected rows, because fatigue and improvement look identical in a count |
| Capturing why an answer was unhelpful | A free-text box under the answer | Four reasons and an "other" that is read weekly by a named person |
| A redesign moves the correction control | Treat it as a layout decision | Treat it as a change to the only labelled data the company produces |

The fifth row is where both columns have a case. Free text is the only capture that can tell you about a failure you did not anticipate, and that is worth something real. It is the second column that is honest, for an unglamorous reason: a closed list of four produces counts you can act on next week, and the "other" box preserves the discovery route at a volume one person can actually read. An open box with no reader is a disposal chute with a label on it.

## Example

This fictional exchange is the Ask Pocketwise interaction review, with Felix Noronha, the product designer.

> **Felix Noronha:** You want a correction path on the assistant. Draw it for me.
>
> **You:** The same as the categoriser. The user tells us the answer was wrong and gives us the right one.
>
> **Felix:** A category has ten possible right answers and a tap. What is the control for a sentence? A keyboard?
>
> **You:** A text box, I suppose.
>
> **Felix:** Then you will receive "this is wrong" four thousand times and nobody will read it. We already have 300 tickets a month from people asking for advice, and those are written by users motivated enough to open support. The ones who are mildly annoyed will type two words.
>
> **You:** So there is no correction for an answer.
>
> **Felix:** There is no correction for a paragraph. There might be one for what the paragraph is made of. You showed me a screen last week where the answer carried the thirty-one transactions it was added up from.
>
> **You:** And a user can tell me that four of those thirty-one do not belong.
>
> **Felix:** Which is a tap on a row in a list, and it is the same control you already have. Fix the inputs and the answer fixes itself.
>
> **You:** It also means I never have to ask what a good answer would have been, which was the question I could not get answered.
>
> **Felix:** Open with the failure state and you find these. I could not draw a correction for the sentence, so the sentence was the wrong thing to make correctable.

Felix's refusal to draw the control is what produced the design. The move worth copying is treating an undrawable interaction as evidence about the feature rather than as a gap in the interface: when a correction cannot be expressed in the controls a phone has, the product has probably chosen an output shape it cannot support. Notice also that the solution came from the previous lesson's source display, built for a different reason. Showing the working made the answer checkable and thereby correctable, which is no coincidence - both need the system to know what it used.

## Common mistakes

- **Shipping a negative control where an edit would fit.** If the answer space is a closed list, the same tap can carry the right answer. A dismiss control in that position throws away the label and leaves you a count.
- **Reporting a feedback count as a quality number.** It has no denominator you chose, its contributors selected themselves, and it falls both when the product improves and when users give up.
- **Putting the repair behind a settings screen.** Corrections made two screens away come only from users angry enough to open a ticket, which is the smallest sample you have.
- **Letting a later run overwrite a user's correction.** It breaks the one promise an interface can actually keep, and the user learns that correcting is wasted effort.
- **Asking a question whose answer is already in the logs.** Every interruption is paid for by someone with no complaint, and observation costs them nothing.
- **Treating a redesign of the correction control as a layout decision.** It changes the only stream of labelled examples the company produces, and deserves the review a data pipeline would get.

## Try it

Dhruv Bhatia proposes a one-question survey under every suggested category: **"Was this right? Yes / No."** He argues it is one tap, it will give the team a weekly quality number, and the two analysts can work the No pile.

Decide whether it ships, and say what you would do instead.

**Expected result:** it does not ship in that form, for two reasons worth separating. First, it is active capture over the whole feature: it interrupts every suggested row, the large majority of which are right, to find the minority that are not, and each interruption is paid for by a user with no complaint. Second, and more seriously, a No produces no label. The user has been shown a wrong category and asked to confirm it was wrong, when the control one pixel away would have let them supply the right one, so the survey converts an edit into a reject and destroys the thing Dhruv actually wants. What to do instead is read the corrections that already happen: 541,000 in November, each carrying the right answer, with no interruption. A weekly quality number is built from those plus the held sample module 8 specifies, not from a poll. If you reached "run it on a 5 per cent sample so the interruption is small", you fixed the smaller problem and kept the larger one - a sampled No is still a No.

### The correction audit

Run this over a feature that already exists before you redesign anything, and over a new one before the first wireframe. It takes an hour and it is usually the hour that finds the asset nobody knew they had.

```text
CORRECTION AUDIT                           <product>, <feature>, <date>
================================================================================
THE WRONG ANSWER     "<what the user is looking at when they disagree>"
WHERE THEY ARE       <the screen>       can they fix it here?   yes / no
================================================================================
THE CHEAPEST PATH FOR A USER WHO DISAGREES
  what they actually do now      <...>        taps <n>
  which move is that             edit / undo / reject / re-ask / leave
  what it leaves behind          <...>
  IF NOT AN EDIT: what would have to change for it to be one?   <...>
================================================================================
THE ANSWER SPACE
  how many right answers exist   <n>, or OPEN
  if OPEN, what smaller closed thing is the answer made of?   <...>
      <- this is usually where the correctable control lives
================================================================================
VOLUME TODAY
  corrections per month          <n>          correcting users <n>
  as a share of actives          <n> of <n>   per correcting user <n>
  is this number read by anyone? <name / nobody>
================================================================================
PERMANENCE
  does a corrected item look different?     yes / no
  can a later model run overwrite it?       yes / no  <- if yes, STOP HERE
  where is that guaranteed                  <code site, test name>
================================================================================
ACTIVE CAPTURE LEDGER        (one line per question the product asks)
  question                     asked of <n>/month   to learn about <n> errors
  could this be observed instead?   yes / no    if yes, delete the question
  who reads the answers        <name>    how often <...>
================================================================================
WHAT THIS PRODUCES AND WHO GETS IT
  the user's own screen        <...>
  the measurement sample       owner <name>   (see the evaluation module)
  the permission to use it for training       open / closed   owner <name>
      <- an interface decision does not settle this one
================================================================================
```

## Recap

- Four correction moves exist and only the edit produces a labelled example; undo, reject and re-ask produce signals of steadily decreasing value.
- A thumbs-down has no answer attached, is selected rather than sampled, and moves for two opposite reasons, so it is a triage signal and never evidence.
- Design so the cheapest action available to a disagreeing user is the one that yields a label, which usually means keeping the answer space closed and putting the repair where the error is; prefer passive capture, and interrupt only when the user has already complained or when what you need cannot be observed.
- A fix has to look permanent and be permanent; a user who cannot see that their correction stuck has no reason to make a second one.
- What the collected corrections are then used for is two separate questions with two separate owners: module 8 builds the measurement set, and the consent position from module 4 remains scoped and conditional. The Pocketwise figures here come from the course analytics table, ticket sample, eval sheet and research notes and are illustrative.
