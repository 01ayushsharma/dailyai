> **Before you start:** read "Correction, undo, and turning both into training data" first - the hardest objection to a chat box is the one that lesson ran into. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

A chat box is the easiest interface in the world to specify and the hardest one to be responsible for. It is one text field, one send control and one scrolling list, and it ships in a fortnight. Then it accepts every question a million people can think of, about their own money, and it answers all of them.

Pocketwise has two decisions on the record about Ask Pocketwise and neither was about design: module 5's build-or-buy work found no road this quarter, and module 6's specification ended "specified, not approved to ship". If both cleared tomorrow the interface question would still be unanswered, so this lesson answers it separately.

## The idea

**A chat box is a blank input with no affordances.** Everything else follows from that. A button says what it does. A form says what it needs. A text field says nothing, so the user supplies what the interface did not.

### Four costs a chat box moves onto the user

**Discovery.** The user has to invent the question. Not knowing what the product can answer, they ask something small and safe and never try anything larger, so the feature is judged on the narrowest use anyone attempted.

**Expectation.** A field that accepts anything implies it can answer anything. That is the promise again, made by a shape rather than by words, and it is the hardest kind to walk back because nobody wrote it down. A product that invites more confidence than it can support is the subject of this module's Case File.

**Evaluation.** The user has to judge the answer with nothing to judge it against, which is why the source display from the previous lesson is the only thing standing between a chat user and pure trust.

**Correction.** There is no control for correcting a paragraph, so the feedback a chat interface collects is the weakest kind, a bare negative - and the feature improves most slowly exactly where it is dearest to be wrong.

A button carries none of those four costs. The point is not that buttons are better, but that a chat box spends four things and a feature has to be worth all four.

### Five alternatives, and the test for each

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="iw-t iw-d">
<title id="iw-t">Which interface fits, by whether you know the question and whether the user is waiting</title><desc id="iw-d">A two by two grid with a fifth box beneath it, showing which interface fits which situation. The horizontal axis is labelled do you know what the user wants, running from no on the left to yes on the right. The vertical axis is labelled is the user present and waiting, running from yes at the top to no at the bottom. The top left cell, where you do not know the question and the user is waiting, holds a chat box, marked as the only cell it fits and as the most expensive cell to serve. The top right cell, where you know the question and the user is waiting, holds a button for one fixed question and a form where the question has parameters. The bottom right cell, where you know the question and the user is not waiting, holds a background job whose result is a changed screen. The bottom left cell, where you do not know the question and the user is not waiting, holds a notification, for the case where the product noticed something the user would never have asked about. A box beneath the grid reads: if you can name the five questions users ask, the top right cell is where your feature belongs, and a chat box is a worse version of five buttons.</desc>
<text class="d-label" x="100" y="16">DO YOU KNOW WHAT THE USER WANTS TO ASK?</text>
<text class="d-label" x="232" y="34">NO</text>
<text class="d-label" x="512" y="34">YES</text>
<rect class="d-box warn" x="100" y="44" width="280" height="62" rx="8"/>
<text class="d-txt" x="240" y="68">A CHAT BOX</text>
<text class="d-sub" x="240" y="86">the only cell it fits - and the dearest</text>
<rect class="d-box good" x="384" y="44" width="280" height="62" rx="8"/>
<text class="d-txt" x="524" y="68">A BUTTON, OR A FORM</text>
<text class="d-sub" x="524" y="86">one fixed question / one with parameters</text>
<rect class="d-box alt" x="100" y="112" width="280" height="62" rx="8"/>
<text class="d-txt" x="240" y="136">A NOTIFICATION</text>
<text class="d-sub" x="240" y="154">it noticed; they would not have asked</text>
<rect class="d-box good" x="384" y="112" width="280" height="62" rx="8"/>
<text class="d-txt" x="524" y="136">A BACKGROUND JOB</text>
<text class="d-sub" x="524" y="154">the result is a changed screen</text>
<text class="d-label" x="10" y="74">WAITING</text>
<text class="d-label" x="10" y="142">NOT HERE</text>
<line class="d-line" x1="382" y1="44" x2="382" y2="174"/>
<line class="d-line dash" x1="100" y1="109" x2="664" y2="109"/>
<rect class="d-box" x="100" y="186" width="564" height="40" rx="8"/>
<text class="d-sub" x="382" y="211">name the five questions users ask and chat is a worse version of five buttons</text>
</svg>
</figure>

**A button** is one question, asked often, the same shape every time. "What did I spend on food last month?" is a button: arithmetic over the user's own rows, identical every time it is asked, free per request because no model is involved. **A form** fits when the question carries two or three parameters - a category, a date range, a comparison - and showing them teaches the user what can be varied, where a chat box hides them and asks the user to guess the vocabulary.

**An inline suggestion** fits when you know the question from context and the user only approves or rejects; the suggested category is this shape, and the rejection is useful because the answer space is closed. **A background job** fits when the user need not be present, and is most of what people imagine an assistant doing, with a conversation bolted on for no reason. **A notification** fits when the product noticed something the user would never have thought to ask about. "Your electricity bill is 40 per cent above your usual" is worth more than any answer they would have typed a question for, precisely because they would not have typed it.

### The test, in one sentence

**If you can name the five questions users actually ask, a chat box is a worse version of five buttons.**

You usually can, because they are already in your support queue. Pocketwise's November ticket sample has ten themes summing to 6,610, and two are question-shaped: "asked for advice" at 300 and "savings goal maths" at 330. That is 630 tickets, about nine and a half per cent of the month, and the two piles want opposite things. The savings-goal pile is arithmetic with parameters, which is a form. The advice pile is the one Shalini Iyer will not let the product answer at all, and a chat box answers it by default unless something stops it. So the sample does not say "build a chat box to find out what people ask"; it says the known questions sort into a form and a refusal, and neither of those is a conversation.

### Where chat is genuinely right

Four conditions, and a chat box needs all four. The question set is **genuinely open** and does not stabilise with use. A wrong answer is **low cost and recoverable**, in the sense module 1 fixed: undone in a tap. The user can **tell immediately** whether it is right, from their own knowledge. And the **conversation carries value**, meaning the second message depends on the first in a way a form could not express.

Drafting, exploring unfamiliar material and open-ended search clear all four. "How much rent did I pay in October?" clears none: the question set is small, the answer is checkable only against data the product itself holds, a wrong figure is the failure R6 left over, and there is no second turn.

The arithmetic is secondary and points the same way. An answer from Ask Pocketwise costs ₹0.94 on the course cost sheet against ₹0.0030 for a categorisation request, and at 296,600 answers a month that is about ₹2.79 lakh against Plus revenue of ₹36.7 lakh. Module 11 owns the pricing conclusion; what matters here is that a button answering deterministically costs nothing per request and cannot be wrong, so every question moved out of the box improves two numbers at once. Published model prices change often and vary by provider; look up a current price list before deciding anything real.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A competitor ships a chat box | Add one to the roadmap this quarter | List the five questions yours would answer and check whether any of them needs a text field |
| The team cannot name what users will ask | Ship chat and find out | Read the support queue, which has been answering that question for years |
| A question has two parameters | Let the user phrase it | A form with both parameters visible, which also teaches what can be varied |
| The product spots something unusual | Wait for the user to ask | A notification, because they were never going to ask |
| Users ask for financial advice | Let the model decline politely each time | Decide the refusal at the interface level, so the shape of the product does not invite the question |
| Growth wants a visible AI surface | Refuse on principle and lose the argument | Offer the inline suggestion, which is visible, measurable and correctable |

Row five is the one where both columns are defensible, since a well-written refusal is a real control and module 6 specified one. The second column is still honest, for the reason this module's Case File turns on: a shape that invites a question is making a promise a refusal then has to break, one user at a time, forever.

## Example

This fictional exchange is the quarterly planning review, with Dhruv Bhatia, head of growth.

> **Dhruv Bhatia:** Two competitors shipped an assistant this quarter. I need something I can put in a release note.
>
> **You:** Ask Pocketwise is not approved. The data work is open and the build-or-buy matrix found no road this quarter.
>
> **Dhruv:** I know, and I am not asking you to break either of those. I am telling you that "we are being careful" is not a release note and activation is my number.
>
> **You:** What is the release note for, specifically? Press, or the app store, or the people already using the product?
>
> **Dhruv:** The people already using it. Plus conversion is 6.0 per cent of actives. I need a reason for the other 94 per cent to notice we are doing something.
>
> **You:** Then a chat box is a poor instrument for it even if everything cleared. It is a blank field; most people will try it twice and stop, and I cannot tell you afterwards what they wanted.
>
> **Dhruv:** You are describing a measurement problem. I have a conversion problem.
>
> **You:** They are the same problem here. Give me a surface where the product proposes something and the user accepts or rejects in one tap, and I can report accept rate per surface per week. A chat box gives you a message count.
>
> **Dhruv:** What is the surface?
>
> **You:** The suggested category on the blank rows. It is the thing we are actually building, it is visible to every user who has an unmatched transaction, and it is one tap in both directions.
>
> **Dhruv:** That is not an assistant. It is a feature.
>
> **You:** It is a feature that works and that you can measure by Friday. The assistant is still coming, and on the day it does, I want to point at a number rather than at a demo.
>
> **Dhruv:** Then give me accept rate weekly, broken down by whether the row was blank before. If it moves, I will stop asking for the box.

His third line is the one that turned the exchange. "We are being careful" is not a release note is a true statement about the business, and refusing a chat box on design grounds alone would have left it standing. The move that worked was asking what the release note was for, which converted a demand for a shape into a demand for an outcome, and the outcome had a better instrument available. What Dhruv got is real rather than a consolation: an accept rate per surface is a measurement a chat box cannot produce.

## Common mistakes

- **Choosing the interface before naming the questions.** Write the five sentences a user would type. If you can write them, you have the specification for five controls and no need for a field.
- **Reading a competitor's chat box as evidence.** It tells you what they shipped, never what their users asked or what it cost to answer. Your support queue is better evidence and you already own it.
- **Shipping a text field to discover demand.** It is the most expensive research method available, biased towards whoever is comfortable typing at a product, and the answers arrive as a pile you cannot correct.
- **Treating a refusal as the fix for a bad invitation.** A refusal is paid out one user at a time for the life of the product; not inviting the question costs nothing after launch.
- **Forgetting the user is not always present.** Much of what gets drawn as a conversation is a background job whose result belongs on the screen when they next open it.
- **Letting "we need an AI surface" go unexamined.** Visible, measurable and correctable is usually the real requirement, and an inline suggestion satisfies all three.

## Try it

Rukmini Deshpande asks for a one-page recommendation on what interface Ask Pocketwise should have if it is ever approved. Decide, using the November ticket themes as your evidence.

**Expected result:** a form, a refusal and a notification, and no text field. The two question-shaped themes are "savings goal maths" at 330 tickets and "asked for advice" at 300, out of 6,610 in November. The first is arithmetic with parameters - a goal, an amount, a date - which a form expresses precisely and which needs no model once the parameters are visible. The second is the one Shalini Iyer will not permit the product to answer, and the cheapest way to honour that is to not build the shape that solicits it. What remains is the material a notification serves better than any question: a bill above its usual size, a goal about to be missed. None of this changes the two decisions already on the record, which is the point. If you reached "ship a small chat box to learn what people ask", you have proposed the most expensive instrument for a question the support queue has been answering for years.

### The interface brief

Written by the product manager before design starts and handed over with the spec. One page, and it settles the shape rather than the pixels.

```text
INTERFACE BRIEF                            <product>, <feature>, <date>
================================================================================
THE FIVE SENTENCES    the actual words a user would type or tap for
  1 "<...>"      source: ticket theme <...>, <n>/month
  2 "<...>"      source: <...>
  3 "<...>"      source: <...>
  4 "<...>"      source: <...>
  5 "<...>"      source: <...>
  COULD YOU FILL ALL FIVE FROM EVIDENCE?   yes / no
     if yes, a text field is probably a worse version of five controls
     if no, say where the evidence would come from - not from a chat box
================================================================================
PER SENTENCE
  is the user present and waiting?       yes / no
  do we know the question in advance?    yes / no
  how many parameters does it carry?     <n>
  same answer every time it is asked?    yes / no   <- if yes, no model needed
  THEREFORE                              button / form / inline suggestion /
                                         background job / notification / chat
================================================================================
THE FOUR COSTS OF A BLANK FIELD    (fill only if "chat" survived above)
  discovery   who tells the user what to ask?           <...>
  expectation what does the shape promise?              <...>
              is that promise in the spec?   yes / no
  evaluation  what does the user check the answer against?   <...>
  correction  draw the control that fixes a wrong answer     <...>
              COULD YOU DRAW IT?   yes / no   <- if no, change the output shape
================================================================================
THE REFUSALS     questions the shape must not solicit
  <...>          why not: <...>        owner <name>
  designed out, or refused at answer time?   <...>
  if refused at answer time, cost per refusal x <n>/month = <...>
================================================================================
WHAT GROWTH GETS      surface <...>   metric <accept rate / ... > per <period>
                      a message count is not an outcome
================================================================================
```

## Recap

- A chat box is a blank input with no affordances, and it moves four costs onto the user: discovery, expectation, evaluation and correction.
- Name the five questions first, from your own support queue. If you can name them, you have specified five controls and the field is the weaker version of them.
- A button, a form, an inline suggestion, a background job and a notification cover most of what gets drawn as a conversation, chosen by whether you know the question and whether the user is present.
- Chat earns its place only when the question set is genuinely open, a wrong answer is recoverable in a tap, the user can judge it themselves, and the second turn depends on the first.
- Designing a question out beats refusing it well, because a refusal is paid for one user at a time for the life of the product. The Pocketwise figures here come from the course ticket sample, analytics table and cost sheet and are illustrative.
