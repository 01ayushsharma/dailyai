> **Before you start:** read "Neural networks without the maths, and the three families worth naming" first. No maths beyond multiplication and no code. Pocketwise, its cost sheet and every figure here are **fictional and illustrative**.

## Why this matters

Ask Pocketwise has not been built and it already has an invoice. At the module 1 cost sheet's illustrative prices one answer costs about **₹0.94**, and if 12 per cent of 412,000 monthly actives asked six questions a month that is about 296,600 answers and roughly **₹2.79 lakh a month** - against Plus revenue of about ₹36.7 lakh. Nobody has written a line of the feature and the margin conversation is already available.

What makes this strange, compared with every software feature you have shipped, is that the bill moves with how the product is built and how users phrase their questions. Three decisions change it by multiples, and all three are made in design reviews, by you, usually before anyone has said the word cost. This lesson is about recognising those three moments.

## The idea

### What the model is doing when it answers

A large language model, which module 1 defined, answers by predicting what comes next, repeatedly. Give it the text so far and it produces the most likely continuation, one piece at a time, each piece added to the text so far before the next one is produced. There is no lookup, no stored document, no sentence being retrieved. That single mechanism explains both the fluency and the failure: a plausible continuation and a true one are not the same thing, and the model is optimising for the first.

### A token is not a word, and that costs you money

A **token** is the unit a model reads and writes: roughly a common word, a word fragment, a punctuation mark or a space. Models are priced per thousand tokens, in both directions, so the token count is the meter.

The rule of thumb for ordinary English is that a token is about three quarters of a word. The rule breaks exactly where product data lives. Merchant strings like `UPI/9845061122/PAYMENT` are split into many small pieces because no model saw that string often enough to learn it as one. Amounts written Indian-style, `₹1,23,456`, cost several tokens. Hindi or Tamil text in a transaction description typically costs more tokens per character than English. So the input that is hardest for the model to get right is also the input that costs the most to send - and a cost estimate built from English prose will be wrong on the data your product actually carries.

**The practical move:** when you estimate, estimate on real rows from your own data, not on a paragraph of English. Ask your engineering lead to count tokens on a hundred actual transactions.

### The context window is a budget, not a memory

The **context window** is the maximum amount of text a model can consider in one request, input and output together. Everything the model will use must be inside it: the instruction, whatever history you chose to include, the retrieved data, the user's question and the answer it is about to write.

Two things follow that people get wrong in product meetings.

**A bigger window is not a memory.** Nothing persists between requests. If an assistant appears to remember the last question, something in your code sent the last question again, and you paid for it again. "Make it remember" is a decision about what you re-send, and it has a price per message.

**Filling the window is a choice with a bill attached.** The Ask Pocketwise line on the cost sheet assumes **2,400 input tokens and 220 output tokens on the large model**, which at ₹0.25 per 1,000 input and ₹1.00 per 1,000 output is ₹0.60 of input and ₹0.22 of output - ₹0.82 of model cost, plus ₹0.07 for retries and ₹0.05 for retrieval and serving, giving **₹0.94**. Send the user's last twenty messages instead of their last two and the input figure moves by a multiple, every request, for every user.

**Real model prices change often and vary by provider; look up the current published price list before using any of this for a real decision.** The prices above are the course's illustrative sheet.

### The three levers

| Lever | The decision that moves it | Who usually makes it today | What it does to the bill |
|---|---|---|---|
| How much goes in | history re-sent, data retrieved, instruction length | whoever writes the code, silently | input tokens, every request |
| How much comes out | answer length, format, whether it explains itself | the designer, in a mock-up | output tokens, priced several times higher than input |
| Which model | small or large, one model or two | engineering, once, early | the per-thousand rate for both directions |

Output is usually priced well above input - four times, on the course's illustrative sheet - which produces a result most teams find counter-intuitive: **a chattier answer costs more than a much longer question.** "Answer in one sentence and show the figure" is a cost decision wearing a copy decision's clothes, and it is Felix's to write and yours to approve.

### The fourth lever nobody lists

Volume. Categorisation at ₹0.0030 a transaction looks free until it meets 24.3 million transactions, which is about **₹72,900 a month**, and only about ₹13,500 if you run it on the 4.5 million the pattern table misses instead of all of them. Same model, same price, one scoping decision, a fifth of the bill. Module 11 teaches the economics properly; what belongs here is the habit of asking "times how many?" in the room where the design is being decided rather than in the board meeting where the margin is.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Estimating cost per answer | Use the vendor's example in English | Count tokens on a hundred of our own rows, including UPI strings |
| A designer asks for a friendlier answer | Approve it as a copy change | Approve it and say what it costs per answer and per month |
| "Can it remember the conversation?" | "Yes, the window is large" | "We can re-send what we choose. Here is the cost of the last two turns versus ten" |
| Choosing the model | Take the strongest available | Run both on the eval sample; take the small one where it holds |
| Scoping a batch feature | Run it on everything | Run it where the current answer is missing, and say what that saves |
| Reporting cost upward | "About a rupee an answer" | "₹0.94 per answer at these assumptions, which move with answer length" |

The row that hides a real argument is the second. Approving friendlier copy is not wrong and a designer should be able to make the product warmer. What goes wrong is that the cost of the change is invisible at the moment it is approved and arrives three months later as a margin problem with no owner, by which time the warmth is what users like about the feature. Say the number in the review and the decision stays a decision.

## Example

This fictional exchange is February at Pocketwise, with Felix Noronha and Arjun Velayudhan.

> **Felix Noronha:** For Ask Pocketwise I want the answer to restate the question, then give the figure, then offer a follow-up. It reads much better.
>
> **You:** How long is that, roughly?
>
> **Felix:** Three sentences instead of one.
>
> **Arjun Velayudhan:** Output is the expensive direction. Call it 220 tokens today and maybe 450 with that shape.
>
> **You:** So ₹0.22 of output becomes ₹0.45, and once the retry allowance and the serving line are added the answer goes from ₹0.94 to about ₹1.18. At 296,600 answers a month that is a difference of about ₹71,000.
>
> **Felix:** That feels like a lot for a nicer sentence.
>
> **Arjun:** It is also slower. Users see the last word later.
>
> **Felix:** Then I will fight for one of the three. The restatement, because people ask a question, look away and come back - if the answer does not say what it is answering, they do not trust the number.
>
> **You:** Take the restatement, drop the follow-up prompt, and we test whether the follow-up earns itself later. And write the sentence short: the restatement should be six words, not a paragraph.
>
> **Felix:** Can I have the follow-up in the version where we already know the answer is cheap?
>
> **You:** Yes - and put that in the spec as a condition rather than a wish, so it is not an argument again in April.

What made that work: the number arrived in the room where the decision was being made, not afterwards. Felix did not lose the argument, he chose which third of it mattered - and a designer given the cost will usually spend it better than a PM guessing which part they care about. The conditional version in the spec is what stops the dropped two-thirds coming back every fortnight.

## Common mistakes

- **Estimating tokens from English prose.** Your product's strings are not prose. UPI references, merchant codes, rupee amounts and non-English text all cost more tokens than they look like, and those are the rows your model is worst at.
- **Confusing a large context window with memory.** Nothing persists between requests. Anything the model "remembers" was re-sent and re-paid for, and "make it remember" is a scoping decision with a monthly bill.
- **Treating answer length as a copy decision.** Output is the expensive direction. Length, format and whether the answer explains itself are cost decisions made in a design review.
- **Reaching for the largest model by default.** Categorisation on the course's illustrative sheet is ₹0.0030 on the small model. The question is where the small one stops holding, which is a measurement, not a preference.
- **Quoting cost per request without the volume.** ₹0.94 is a number nobody can act on. ₹2.79 lakh a month against ₹36.7 lakh of revenue is a decision.
- **Letting a price list from a slide deck into a plan.** Model prices move and differ by provider. Date every cost estimate and say which published price list it came from.

## Try it

Dhruv Bhatia wants Ask Pocketwise to let a user keep asking follow-up questions in one session, "like a real conversation". He expects a session to run about eight turns.

Decide what you need to know before agreeing, and say what the honest answer to Dhruv is.

**Expected result:** the thing to establish is **what gets re-sent on turn eight**, because that is the whole question. If each turn re-sends the whole conversation so far, the input grows every turn and the eighth answer is several times the price of the first; eight turns is not eight times ₹0.94, it is more. The honest answer to Dhruv is yes with a named shape: keep the last two turns, re-send a short summary rather than the full history, and set a session length at which the product offers a fresh start. Then measure whether sessions actually run to eight turns, because the assumption is doing most of the work in the estimate. If you answered "fine, the context window is big enough", you answered a capability question with a capacity fact: the window says the request will not be refused, and says nothing about what it costs or whether the model gets better or worse with more history in front of it.

### The context budget

One per generative feature, filled in before the interaction is signed off. Every line is a decision somebody is making today, usually in code, usually without being asked.

```text
CONTEXT BUDGET                                   <feature>, <date>
================================================================================
PER REQUEST WE SEND   instruction      <n> tokens  <- fixed, written by <name>
                      retrieved data   <n> tokens  <- how many items, decided by
                      history          <n> turns = <n> tokens
                      user's question  <n> tokens  <- measured on real rows
                      TOTAL IN         <n> tokens
PER REQUEST WE GET    answer           <n> tokens  <- the copy decision
                      shape: <one line / three sentences / a table>
PRICES USED           in ₹<x>/1,000  out ₹<y>/1,000   model: <small / large>
                      source: <which published price list>, read on <date>
COST PER REQUEST      ₹<x>   x <requests/month>  =  ₹<y> a month
THE GROWING ONE       at turn <n> of a session, one request costs ₹<x>
                      we cap it by: <what we re-send instead of everything>
MEASURED ON           <n> real rows from our own data, not an English example
RE-CHECK              <date>  <- prices and our own volumes both move
```

## Recap

- A language model answers by predicting the next piece of text repeatedly, so fluency and truth are produced by the same mechanism and are not the same thing.
- A token is the billing unit and is not a word. Merchant strings, rupee amounts and non-English text cost more tokens than English prose, so estimate on your own rows.
- The context window is a per-request budget, not memory. Anything the product appears to remember was re-sent and re-paid for.
- Three levers move the bill: how much goes in, how much comes out and which model - and output is priced well above input, which makes answer length a cost decision made in a design review.
- Pocketwise figures are illustrative and real prices move; date every estimate. Quote cost with its volume: ₹0.94 an answer means nothing until it is ₹2.79 lakh a month against ₹36.7 lakh of revenue.
