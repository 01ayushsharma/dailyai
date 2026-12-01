> **Before you start:** optional. Read "Models are wrong in patterns, not at random" first; nothing later in the course depends on this lesson, and the model briefing sheet covers the same decisions without code. This is the only unit in the course with code in it. You need Python 3.11, no installs, no network and no keys. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Everything so far has asked you to have opinions about a thing you have never watched work. That is normal for this job and it has a cost: supervised learning stays slightly abstract, and "the model was confident and wrong" stays a phrase rather than a thing you have seen.

Twenty lines fixes that. What follows is a real classifier - not a toy diagram of one - that learns from twelve labelled transactions and then categorises transactions it has never seen. It takes under a minute to run and you do not need to understand the code to read the output. The point is not to make you technical. It is that by the end you will have watched a model be completely certain about an answer that is completely wrong, and understood exactly why, which changes how you read every confidence score afterwards.

## The idea

### What this program is, and what it is not

It is a **nearest-neighbour classifier**: it keeps the labelled examples, and when a new item arrives it finds the example that looks most like it and copies that example's label. Real production systems are far larger and learn a compressed representation instead of keeping every example, but the mechanism you care about as a PM is the same one - **everything it can say, it got from the examples it was given, and nothing else.**

It is not a language model and not deep learning. It is the plainest possible supervised learner, which is exactly why it is readable.

### The program

Save this as `classifier.py` and run `python classifier.py`. It uses only what ships with Python.

```python
EXAMPLES = [
    ("SWIGGY ORDER BENGALURU", "Food and dining"),
    ("ZOMATO ONLINE MUMBAI", "Food and dining"),
    ("BIGBASKET GROCERY PUNE", "Groceries"),
    ("DMART STORE THANE", "Groceries"),
    ("UBER INDIA TRIP", "Transport"),
    ("OLA CABS RIDE", "Transport"),
    ("AIRTEL PREPAID RECHARGE", "Bills and utilities"),
    ("TATA POWER BILL PAY", "Bills and utilities"),
    ("MYNTRA ORDER", "Shopping"),
    ("AMAZON IN ORDER", "Shopping"),
    ("APOLLO PHARMACY", "Health"),
    ("PVR CINEMAS TICKET", "Entertainment"),
]

def pieces(text):
    padded = " " + text.upper() + " "
    return {padded[i:i + 3] for i in range(len(padded) - 2)}

def classify(text):
    here = pieces(text)
    scored = [(len(here & pieces(ex)) / len(here | pieces(ex)), cat, ex) for ex, cat in EXAMPLES]
    return max(scored)

NEW = [
    ("SWIGGY ORDER DELHI", "Food and dining"),
    ("APOLLO TYRES EMI", "Bills and utilities"),
    ("AMAZON PAY ELECTRICITY", "Bills and utilities"),
    ("UPI/9845061122/PAYMENT", "Transfers to people"),
    ("SALARY CREDIT NOV 2026", "Income"),
]

for text, truth in NEW:
    score, guess, nearest = classify(text)
    verdict = "right" if guess == truth else "WRONG"
    print(f"{text:29} -> {guess:20} {score:.2f}  {verdict:5}  (nearest: {nearest})")
```

Three things are happening. `EXAMPLES` is the training data: twelve transactions a person has already labelled. `pieces` chops a transaction into overlapping three-character fragments, so `MYNTRA` becomes `MYN`, `YNT`, `NTR` and so on - a crude way of letting two strings be similar without being identical. `classify` scores the new transaction against every example by what fraction of fragments they share, and returns the best match. That is the entire model. There is no training step to wait for, because for this kind of learner, keeping the examples is the training.

### What it prints

```text
SWIGGY ORDER DELHI            -> Food and dining      0.43  right  (nearest: SWIGGY ORDER BENGALURU)
APOLLO TYRES EMI              -> Health               0.24  WRONG  (nearest: APOLLO PHARMACY)
AMAZON PAY ELECTRICITY        -> Shopping             0.19  WRONG  (nearest: AMAZON IN ORDER)
UPI/9845061122/PAYMENT        -> Bills and utilities  0.03  WRONG  (nearest: TATA POWER BILL PAY)
SALARY CREDIT NOV 2026        -> Groceries            0.02  WRONG  (nearest: BIGBASKET GROCERY PUNE)
```

One right, four wrong, and the four are wrong in four different ways - which is the whole lesson.

**`SWIGGY ORDER DELHI` works** because a near-identical example was in the training data. This is the comfortable case and it is most of a real product's traffic.

**`APOLLO TYRES EMI` is the one to sit with.** The model learned that APOLLO means pharmacy, because that is the only Apollo it ever saw. It is a loan instalment on a tyre purchase. Nothing in the training data could have told it otherwise, and nothing in the output warns you.

**`AMAZON PAY ELECTRICITY` is the two-businesses problem.** One brand, several categories. A real model trained on millions of rows would do better here, and it would still get the ambiguous ones wrong, because the ambiguity is in the world, not in the model.

**`UPI/9845061122/PAYMENT` scores 0.03** - near nothing matches - and the model answers anyway, picking the least-unlike example. This is Transfers to people, the row the eval sheet shows at 15 right out of 42, and the reason is visible here: the merchant text carries no signal about what the payment was for.

**`SALARY CREDIT NOV 2026` could not have been right.** There is no Income example in the training data, so Income was not among the answers available. The eval sheet's 0 right out of 20 for Income has the same character. **A model can only return an answer it was shown**, and that is a data decision, not a quality problem.

### Watching it be confident and wrong

Run this second program to see the top three matches rather than only the winner.

```python
EXAMPLES = [
    ("SWIGGY ORDER BENGALURU", "Food and dining"),
    ("ZOMATO ONLINE MUMBAI", "Food and dining"),
    ("BIGBASKET GROCERY PUNE", "Groceries"),
    ("DMART STORE THANE", "Groceries"),
    ("UBER INDIA TRIP", "Transport"),
    ("OLA CABS RIDE", "Transport"),
    ("AIRTEL PREPAID RECHARGE", "Bills and utilities"),
    ("TATA POWER BILL PAY", "Bills and utilities"),
    ("MYNTRA ORDER", "Shopping"),
    ("AMAZON IN ORDER", "Shopping"),
    ("APOLLO PHARMACY", "Health"),
    ("PVR CINEMAS TICKET", "Entertainment"),
]

def pieces(text):
    padded = " " + text.upper() + " "
    return {padded[i:i + 3] for i in range(len(padded) - 2)}

def ranked(text):
    here = pieces(text)
    scored = [(len(here & pieces(ex)) / len(here | pieces(ex)), cat, ex) for ex, cat in EXAMPLES]
    return sorted(scored, reverse=True)

for text in ["APOLLO TYRES EMI", "SALARY CREDIT NOV 2026"]:
    print(text)
    for score, cat, ex in ranked(text)[:3]:
        print(f"   {score:.2f}  {cat:20} because it looks like: {ex}")
    print()
```

```text
APOLLO TYRES EMI
   0.24  Health               because it looks like: APOLLO PHARMACY
   0.00  Transport            because it looks like: UBER INDIA TRIP
   0.00  Transport            because it looks like: OLA CABS RIDE

SALARY CREDIT NOV 2026
   0.02  Groceries            because it looks like: BIGBASKET GROCERY PUNE
   0.00  Transport            because it looks like: UBER INDIA TRIP
   0.00  Transport            because it looks like: OLA CABS RIDE
```

Look at the gap. For `APOLLO TYRES EMI` the winner scores 0.24 and everything else scores zero. By any ordinary reading of a confidence score that is as certain as this model ever gets - no second opinion, no close contender, nothing to argue with - and the answer is wrong. That is the lesson from "Models are wrong in patterns, not at random" made physical: **the score measures how far ahead the best match is, not whether the best match is true.** A model is most confident when the input resembles one training example and nothing else, which is also what happens when the input is something it has never properly seen.

The second case is different and worth distinguishing. `SALARY CREDIT NOV 2026` wins at 0.02, which is nearly nothing, and a product can act on that: a threshold would catch it and show Uncategorised instead. A threshold would not catch the Apollo case. **Low confidence is catchable; confidently wrong is not**, and no amount of threshold-tuning fixes a category that was never in the training data.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Reading a confidence score | Treat 0.9 as a nine-in-ten chance of being right | Treat it as how far ahead the best match was, and nothing more |
| Setting an unsure threshold | Pick a number that holds back a comfortable share | Pick it from what a wrong answer costs, then measure what you held back |
| A category is missing from the training data | Expect the model to work it out | Accept it cannot return that answer at all, and decide what shows instead |
| A brand means two things | Ask for a better model | Ask whether the input contains anything that could tell them apart |
| Demoing the feature | Show the cases that work | Show one that fails confidently, in the same demo |
| Judging a model from a demo | Watch five good answers | Ask for the twenty it gets wrong, and read them |

The row that costs companies money is the last one. Watching good answers is what a demo is for and nobody is being dishonest. It is that a model's good answers all look the same and tell you nothing you did not already assume, while twenty failures tell you where the product will generate tickets - and twenty failures take ten minutes to read.

## Example

This fictional exchange is a Friday at Pocketwise, with Rukmini Deshpande, after you showed her this program.

> **Rukmini Deshpande:** So the one about Apollo. It was sure and it was wrong. Is that a bad model or a small model?
>
> **You:** A small one, here. But the shape of that failure does not go away with size. It gets rarer and it keeps looking exactly like that.
>
> **Rukmini:** Then show me the threshold. We hold back anything below, I do not know, 0.3.
>
> **You:** That catches the UPI row and the salary row, which is real value. It does not catch Apollo, which scored 0.24 with every alternative at zero - raise the threshold past that and you also start holding back correct answers like the Swiggy one.
>
> **Rukmini:** So some wrong answers are going to be shown to users.
>
> **You:** Yes. That is the trade module 1 described and this is what it looks like in a number.
>
> **Rukmini:** I do not love it. What makes it survivable?
>
> **You:** That a wrong category costs a tap and the tap teaches it. Which is also my argument for why we are not putting a model anywhere near a payment.
>
> **Rukmini:** Use this in the board pack. Not the code, just the five lines of output.
>
> **You:** I will add the one it got right. The board should see the ratio, not the horror show.

Rukmini's threshold instinct was correct, specific and insufficient, and that is the useful kind of pushback: it forced the exact sentence - some wrong answers reach users, by design - into a room where it had previously been implied. The second thing that worked was refusing to show only failures. A board shown five failures draws the wrong conclusion as reliably as a board shown five successes.

## Common mistakes

- **Reading a confidence score as a probability.** `APOLLO TYRES EMI` scored 0.24 with every alternative at zero. The number says the best match was far ahead, and says nothing about whether it is true.
- **Expecting a threshold to catch the bad answers.** It catches the uncertain ones. Confidently wrong answers sit above any threshold you can afford to set, which is why some wrong answers reach users by design.
- **Assuming more data lifts everything.** Adding examples fixes the cases those examples resemble. A row that fails because the signal is not in the input stays broken however much you add.
- **Forgetting that a missing answer is not an available answer.** No Income example meant Income could not be returned. That is a decision about what you collected, not a quality problem.
- **Judging a model from the answers it gets right.** Good answers all look the same and confirm what you already assumed. Ask for twenty failures and the score each one carried.
- **Treating this program as how real models work.** The mechanism that matters is shared - everything it says came from its examples - but real systems learn a compressed representation rather than keeping every row, and they fail at larger scale in the same shapes.

## Try it

Add one line to the `EXAMPLES` list in the first program - `("SALARY CREDIT OCT 2026", "Income")` - and run it again.

Predict before you run it: which of the five test rows change, and which do not.

**Expected result:** only `SALARY CREDIT NOV 2026` changes. It becomes Income at 0.63, because an almost identical example now exists. **Nothing else moves at all.** `APOLLO TYRES EMI` is still confidently Health; `UPI/9845061122/PAYMENT` is still near zero and still wrong. That is the point of the exercise: adding examples of a missing answer fixes the rows that were missing that answer and does nothing for the rows that fail for other reasons. If you predicted that the overall quality would rise broadly, you have found the most common wrong model of how training data works - it is not fuel that lifts everything, it is examples that fix the specific cases they resemble. This is also why module 1 insisted the evaluation sample must represent the slices you care about: adding Income rows to the training data without adding them to the sample means the improvement happens and nobody can see it.

### The confidence check

Run these five questions against any confidence score or certainty figure a model, a vendor or a dashboard shows you.

```text
CONFIDENCE CHECK                                 <model or vendor>, <date>
================================================================================
[ ] What is this number measuring - distance from the next best answer,
    or an estimate of being correct? Ask the person who built it, in those words.
[ ] Of the answers above our threshold, what share were actually right?
    <- measured on <named sample of n>; if nobody has measured it, that is the finding
[ ] Of the answers we held back, what share would have been right?
    <- this is what the threshold costs us
[ ] Which answers can the model not return at all, because no example of them
    exists in the training data? List them by name.
[ ] Show me twenty it got wrong, and the score each one had.
    <- any wrong answer with a high score is a case a threshold will never catch
```

## Recap

- A nearest-neighbour classifier keeps labelled examples and copies the label of whatever a new item most resembles. Everything it can say came from those examples, and nothing else.
- A model cannot return an answer that was never in its training data. Pocketwise's 0 right out of 20 on Income has that character, and it is a data decision rather than a model-quality problem.
- A confidence score measures how far ahead the best match was, not whether it is true. `APOLLO TYRES EMI` scored 0.24 with every alternative at zero and was wrong.
- Low confidence is catchable with a threshold; confidently wrong is not. Setting the threshold higher buys you fewer wrong answers and more correct ones withheld, and that trade is yours to make.
- Pocketwise figures are illustrative. In any demo, ask for the twenty it gets wrong and the score each one had; the good answers tell you nothing you had not already assumed.
