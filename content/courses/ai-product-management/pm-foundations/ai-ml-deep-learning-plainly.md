> **Before you start:** no maths and no coding. This is the first lesson of the course; Pocketwise, the product used in the examples, is introduced properly later in this module and everything about it is **fictional**.

## Why this matters

In your first week as an AI product manager, somebody senior will use "AI", "machine learning" and "generative AI" in one sentence as if they were interchangeable, and then ask you a question that only makes sense for one of them. "Can the AI tell us which users are about to leave?" is a sensible question with a boring answer. "Can the AI write the churn email?" is a different question with a different answer, a different cost and a different failure mode.

If you cannot tell the four words apart you will agree to the wrong project, and you will not notice, because the demo will work. This lesson is not about sounding technical. It is about hearing which of four very different things somebody has just asked you for.

## The idea

### The four words, nested

The four words are not four competing ideas. Three of them sit inside the one before.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="fw-t fw-d">
<title id="fw-t">How the four words nest</title><desc id="fw-d">Four nested boxes. The outermost is artificial intelligence, software that does something we would call intelligent, including hand-written rules. Inside it is machine learning, where the behaviour is learned from examples rather than written down. Inside that is deep learning, machine learning using many-layered neural networks. Inside that is generative artificial intelligence, deep learning models that produce new text, images, audio or code. Each inner box is a smaller subset of the one that contains it.</desc>
<rect class="d-box" x="20" y="24" width="720" height="190" rx="10"/>
<text class="d-label" x="36" y="48">ARTIFICIAL INTELLIGENCE</text>
<text class="d-sub" x="36" y="66" text-anchor="start">software that does something we would call intelligent - including written rules</text>
<rect class="d-box alt" x="52" y="78" width="656" height="124" rx="10"/>
<text class="d-label" x="68" y="100">MACHINE LEARNING</text>
<text class="d-sub" x="68" y="117" text-anchor="start">the behaviour is learned from examples, not written down</text>
<rect class="d-box warn" x="86" y="128" width="588" height="62" rx="10"/>
<text class="d-label" x="102" y="148">DEEP LEARNING</text>
<text class="d-sub" x="102" y="164" text-anchor="start">machine learning with many-layered neural networks</text>
<rect class="d-box good" x="380" y="136" width="278" height="44" rx="8"/>
<text class="d-txt" x="519" y="155">GENERATIVE AI</text>
<text class="d-sub" x="519" y="171">produces new text, images, audio, code</text>
</svg>
</figure>

**Artificial intelligence** is the widest word: software that does something we would once have called intelligent. That includes systems with no learning in them at all. Pocketwise's current categoriser - a table of 4,000 merchant-name patterns written by two analysts - is artificial intelligence by most definitions, and there is not a shred of machine learning in it. This matters commercially: "we use AI" is a claim almost any product can make, which is precisely why it tells a buyer nothing.

**Machine learning** is the subset where the behaviour is **learned from examples instead of written down**. Nobody tells the system that "SWIGGY*ORDER" means Food and dining; you show it a few hundred thousand transactions humans have already categorised and it works out the association itself. The everyday version is your spam filter: nobody wrote a rule for every spam message ever sent, it learned from the ones people marked.

**Deep learning** is machine learning done with **neural networks that have many layers**. A layer is a stage that transforms what it received and passes it on, and stacking many of them lets the system pick up patterns too subtle to describe. For a PM, the useful property is that it needs more data and more computing power than simpler methods, and gives you less ability to explain any individual answer.

**Generative AI** is deep learning that **produces new content** - text, images, audio, code - rather than picking a label or a number. What people usually mean in 2026 when they say "AI" at work is a **large language model**: a model trained on an enormous amount of text to predict what comes next, which turns out to be enough to draft, summarise, answer and reformat.

### The one that is not a size, but a shape

The first three are nested by size. The fourth is a genuinely different shape of output, and that difference is the one that changes your job.

Pick a label, and your system can only be wrong by picking the wrong label. The set of possible wrong answers is known in advance - at Pocketwise, ten categories - so you can count them, measure them and show the user all of them in a dropdown. Generate text, and the set of possible outputs is unbounded: it can be wrong in ways nobody wrote down beforehand, from a confident number that is not in the data to a recommendation your compliance officer calls investment advice. That is why specifying a generative feature (module 6) and evaluating one (module 8) each need their own module, while a classifier can be specified in an afternoon.

### The one-sentence answers

You will be asked for these by someone who will repeat your words to someone else. Keep them short.

| Word | What you say to a CEO |
|---|---|
| AI | Software that does a job we used to need a person's judgement for. It is an umbrella word, so it tells you almost nothing on its own. |
| Machine learning | The system worked out the rule from examples instead of us writing the rule down. |
| Deep learning | Machine learning using layered networks. It handles messier inputs - speech, images, free text - and costs more to train and explain. |
| Generative AI | Instead of choosing an answer from a list, it writes one. That is what makes it useful and what makes it hard to test. |

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The CEO says "let's add AI" | Ask which model they want to use | Ask what the user would see on the screen, then name which of the four it needs |
| Writing the feature in the roadmap | "AI-powered categorisation" | "Categorisation learned from our users' corrections" |
| The marketing page | "Powered by advanced AI" | "Sorts your transactions automatically and learns when you correct it" |
| A vendor demo | Ask what model is underneath | Ask what it does when it does not know, and whether the output is a label or free text |
| Explaining a mistake to a user | "The AI got it wrong" | "We guessed the category from the merchant name and guessed wrong. Tap to fix it and it will remember" |
| Sizing the work with engineering | "How long for the AI?" | "Is this picking from a list or writing something? That changes how we test it" |

The uncomfortable row is the vendor demo. Asking which model is underneath feels like the technical question and is nearly useless: the answer changes next quarter and every vendor reaches much the same models. What it does when it does not know is the answer you will still be living with in a year.

## Example

This fictional exchange is your first week, in a product review with Rukmini Deshpande, Pocketwise's CEO.

> **Rukmini Deshpande:** Four things from the board. They want AI in the app.
>
> **You:** Can you give me the four, as things a user would see?
>
> **Rukmini:** One: transactions should stop saying Uncategorised. Two: tell people when they are about to overspend. Three: a chat box they can ask about their money. Four: our support team should stop answering the same ticket four hundred times a month.
>
> **You:** Those are three different technologies and one of them may not need any.

Take them one at a time.

**"Stop saying Uncategorised" is machine learning, picking a label.** The output is one of ten categories, we already have the examples because 74,000 users a month correct one by hand, and we can count every error. Cheapest of the four, and safest to be wrong at.

**"Tell people when they are about to overspend" is machine learning, predicting a number.** The error is not "wrong category", it is "told someone they were fine when they were not", which is a bigger deal and a conversation with Shalini.

**"A chat box" is generative AI.** The output is written text about the user's own money. It can be wrong in ways we have not listed, it cannot be checked by counting, and compliance has a view on where information becomes advice. The slowest and most expensive of the four, and the one the board will ask about first.

**"Stop answering the same ticket four hundred times" might need no AI at all.** Nine hundred and forty tickets in November said transactions had stopped appearing. If one bank feed breaks for a known reason, the fix is a status banner and an email, which takes a week and works every time.

Three things to notice. The user-visible description, not the technology word, is what sorted them. Two of the four turned out to be the same technology with very different error costs. And the fourth was not an AI question at all, which you could only see because you asked what the user would see.

## Common mistakes

- **Treating "AI" as a specification.** It is a category, roughly as specific as "software". Every time it appears in a document of yours, replace it with what the thing does and what shape its output has.
- **Calling a rules engine AI internally.** Externally it may be defensible. Internally it costs you the ability to say "this is the first learned component we have shipped", which is the sentence that gets you the testing and monitoring budget.
- **Assuming generative AI is the advanced version of machine learning.** It is a different output shape with a different failure mode, not a better tier. Plenty of problems are best solved by the dullest, most measurable method available.
- **Letting "deep learning" into a conversation that does not need it.** Whether the model has two layers or two hundred changes nothing you own. Data volume, cost and explainability do - talk about those instead.
- **Correcting people's vocabulary in public.** You will lose the room and gain nothing. Translate silently, then write the precise version down in the document, where it will survive.

## Try it

Dhruv Bhatia, Pocketwise's head of growth, sends you one line: "Can AI write the push notification that brings lapsed users back?"

Decide which of the four words this is, and write the two questions you would send back before agreeing to anything.

**Expected result:** it is generative AI, because the output is written text that did not exist before. The two questions are about the output and the error, not the model. First: **who approves the text before it is sent?** A push notification cannot be undone, so either a human approves each one, or the model generates from a fixed set of approved templates, or an unreviewed sentence about someone's money goes to their lock screen. Second: **what are we measuring, against what?** "Written by AI" is not a result; against a notification Dhruv wrote, on reopen rate, is. If you answered that the hard part is picking which users to target, you have found something real - but targeting is a label-picking problem and belongs in a separate scope.

### The four-word triage card

Use this on any incoming "can we use AI for" request, before you estimate anything.

```text
AI TRIAGE                                        <request>, <date>
================================================================================
WHAT THE USER SEES     <one sentence, no technology words>
OUTPUT SHAPE           label from a list  /  a number  /  free text  /  an action
WHICH WORD             rules  /  machine learning  /  deep learning  /  generative
COULD A RULE DO IT     yes - and here is the rule  /  no, because <reason>
WORST WRONG ANSWER     <the specific wrong output, and what it costs the user>
WHO APPROVES IT        <nobody - it ships>  /  <named person>  /  <the user, by acting>
WHAT WE MEASURE IT     <number>, against <the current way of doing it>
AGAINST
```

## Recap

- AI contains machine learning, which contains deep learning, which contains generative AI. A hand-written rules engine counts as AI, which is why "we use AI" tells a buyer nothing.
- Machine learning means the behaviour was learned from examples rather than written down; deep learning is the many-layered version that handles messy inputs and costs more in data, compute and explainability.
- Generative AI is not a higher tier - it is a different output shape. Picking a label has a known set of possible wrong answers; writing text does not, which is why it needs its own specification and evaluation methods.
- Sort incoming requests by what the user would see and what shape the output has, never by the technology word in the request.
- Before agreeing to any AI request, answer four things: the output shape, whether a rule would do, the worst wrong answer, and what number you will compare against today's way of doing it.
