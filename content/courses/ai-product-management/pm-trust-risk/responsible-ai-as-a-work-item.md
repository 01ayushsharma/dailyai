> **Before you start:** modules 1 and 6 first; this lesson turns principles into the same kind of testable lines module 6 wrote into the spec. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Rukmini Deshpande wants a slide for the investor update: "Our responsible AI principles". Dhruv Bhatia has drafted five - fair, transparent, private, accountable, human-centred - and they read well. Nobody in the room disagrees with any of them, which is the problem. Ask in three months what changed because of the slide and the honest answer is nothing, because none of the five has a person, a date or a way to fail.

The slide also costs something. A principle you publish is a promise a journalist, a regulator or an angry user can quote back at you, and a promise with no check behind it is one you will break without noticing. The work in this lesson is converting each principle into something that appears in a sprint, or removing it.

## The idea

**Responsible AI** is the practice of naming the specific ways a feature can harm people and putting controls on each one that a named person owns and can show working. The definition is deliberately operational. It does not say "values" and it does not say "ethics", because neither of those can be assigned to someone on a Monday.

### Four things every principle has to become

A principle is finished when it has turned into four things. If any one is missing, it is still a sentence.

1. **A check** - something that can pass or fail on a specific date. "Fair" is not a check; "no category is right less than half as often as the overall rate, on the last eval" is.
2. **An owner** - one named person, not a team. A principle owned by "product and data science" is owned by whoever loses the argument about it.
3. **A document** - the place the result is written down and dated, so the next person can see it ran.
4. **A test that repeats** - the trigger that makes the check run again: every model change, every quarter, every new category.

The order matters less than the count. Four out of four is a control; three out of four is an intention with paperwork.

### The four principles, converted for smart categorisation

Here is Dhruv's draft run through the conversion for the first Pocketwise feature. Every figure is from the course's eval sheet.

| Principle | The check | Owner | Where it is written | What makes it run again |
|---|---|---|---|---|
| Fair | Every eval is sliced by category, and any category right on less than half the overall rate is named in the release note. Overall is 362 of 500 (72.4%), so the line is 36.2%: Income (0 of 20) and Transfers to people (15 of 42, 35.7%) both fail it today | Tara Mukhopadhyay | The eval report, one page per run | Every model or prompt change |
| Transparent | Every category on screen says whether the pattern table or the model produced it | Felix Noronha | The spec's behaviour section | Every release; a reviewer opens ten transactions and checks |
| Private | Only the merchant text and the amount leave Pocketwise for the model provider; no identifier, no balance | Arjun Velayudhan | The spec's guardrail table, with its test | Every change to how a request is built |
| Accountable | Every row in the risk register has an owner and a review date, and a row past its date is raised at the weekly review | You | The risk register | Weekly |

Two things fall out of building that table. The fairness row is the one that will hurt, because it already fails: the rules are right on 72.4 per cent of all 500 rows, on none of the 20 Income rows and on 35.7 per cent of the 42 Transfers rows, so the first run of the check produces a finding rather than a tick. That is the check working. And none of the four is the consent question, which module 4 left scoped and conditional with two conditions unmet. A principles slide that says "private" while that is open is claiming more than the company has decided, and the conversion makes that visible instead of hiding it.

### What to drop

Dhruv's fifth principle, "human-centred", produced no check. Every attempt came out as a restatement ("we design for people") or as one of the other four. The rule is blunt: **if you cannot write the check that would fail, the principle is not ready for this feature**, and it comes off the slide. You can keep it in an internal document as something to work out. You cannot publish it, because a published principle nobody can fail is exactly the kind of claim that reads as cover once something goes wrong.

Dropping is not the same as not caring. Often the dropped principle is hiding a real harm that nobody has named yet. "Human-centred" might have meant "a person can always reach a human when the product is wrong about their money", which is a check, with an owner in support and a test on response time. Name the harm and it comes back as a ticket.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks for principles for the deck | Five adjectives and a paragraph each | Four principles, each with its check, owner and date in an appendix row |
| A principle produces no check | Keep it because it sounds right | Drop it from anything published and log the harm it might be pointing at |
| Assigning the fairness check | "Data science owns fairness" | "Tara runs the slice on every eval; you decide what happens when a category fails it" |
| The first fairness run fails | Hold the slide until the number improves | Publish the check and say the first run found two categories under the line, with what happens next |
| Privacy goes on the slide | "We never share your data" | "Only merchant text and amount reach the model provider", which is the sentence the guardrail test proves |
| Three months later | Nobody re-reads the principles | The weekly review shows each check's last run date, and a stale one is a red line |

The fourth row is where both columns look defensible. Holding the slide until the number improves feels responsible and protects the company from an awkward line. It also means the principle only goes public once it is easy, which is the reverse of what a principle is for. The honest column publishes the failing check with its plan, and accepts that it is a harder sentence to say in an investor update.

## Example

This fictional exchange is your first week on the principles work, with Dhruv Bhatia, the head of growth.

> **Dhruv Bhatia:** I need the principles page live before the March launch. Growth uses it, sales uses it. Can we publish the five as drafted?
>
> **You:** Four of them, once each has a check behind it. "Human-centred" goes, because I cannot write a test it would fail.
>
> **Dhruv:** It costs us nothing to say it. Every company says it.
>
> **You:** It costs us the day someone quotes it next to a wrong number. R6 left over one bad figure. If a user like that finds our page, "human-centred" is the line they quote.
>
> **Dhruv:** Fine, cut it. But "private" stays, and in big type. We had 260 privacy tickets in November. That is a growth problem, not a compliance one.
>
> **You:** I was going to soften "private" because consent is still open.
>
> **Dhruv:** Then you would be hiding the one principle users are actually asking about. Make it specific instead of smaller.
>
> **You:** That is fair. Then it says exactly what the guardrail test proves, that only merchant text and the amount reach the model provider, and nothing about training until Shalini has closed the two consent conditions. And it goes to her before it goes anywhere.
>
> **Dhruv:** Specific I can sell. Vague I cannot.

You arrived intending to shrink the privacy principle because part of it was unresolved; Dhruv's 260 tickets turned that into a reason to make it precise rather than quiet. What held was the line between what a test proves today and what is still open, and the sentence that went forward names one and stays silent on the other.

## Common mistakes

- **Publishing principles before the checks exist.** The page goes live in a week and the checks never arrive, because the pressure that produced them was the page. Write the conversion table first and publish from it.
- **Assigning a principle to a team.** "Data science owns fairness" means the data scientist measures and nobody decides. Name who runs the check and, separately, who decides what happens when it fails.
- **Treating a failing first run as a reason to wait.** The first run of a real fairness check usually finds something. That is evidence the check is real, not evidence the principle should be quieter.
- **Keeping a principle that produces no check.** If every attempt to test it restates another principle, it is decoration. Drop it publicly and keep looking for the harm it was gesturing at.
- **Writing the published sentence wider than the test.** "We never share your data" is broader than any test you have run. Publish the sentence the guardrail test proves, word for word.
- **Letting checks go stale silently.** A check that ran once in December is a record, not a control. Put the last-run date where the weekly review cannot miss it.

## Try it

Felix Noronha brings you a sixth principle for the spending insights feature, the one that writes lines like "your food spend is 38 per cent above your own three-month average": "We are transparent about when AI is used." Convert it into the four things for that feature, or decide to drop it.

**Expected result:** it converts, and the check is more than a label. A workable version: the check is that every insight names the period and the category it compared, and opens to the transactions it was computed from, so a user can find the rows behind the 38 per cent; the owner is Felix, who owns the screen; it is written in the spec's behaviour section; and it runs again on every change to how insights are generated, with a reviewer opening ten insights and following each to its transactions. If you reached "add an 'AI-generated' badge to every insight", you have satisfied the words and missed the user. R3 trusts the total and not the breakdown, and a badge tells R3 where the number came from without letting them check it. A badge can be part of the answer; it is not a check that can fail.

### The principle-to-ticket sheet

One row per principle, per feature. A row that cannot be filled in is a principle you do not publish yet.

```text
PRINCIPLE-TO-TICKET SHEET                               <feature>, <date>
================================================================================
PRINCIPLE      <the word as it would appear on a public page>
THE HARM       <what goes wrong for a named kind of user if this is ignored>
THE CHECK      <a condition that can pass or fail on a date, with its number>
               would it fail today?  yes / no / not yet measured
RUNS BY        <one named person>
DECIDES        <one named person, if a failure needs a product decision>
WRITTEN IN     <the document, and where in it>
RUNS AGAIN     <trigger: model change / release / weekly / new segment>
PUBLIC WORDS   <the exact sentence the check proves, and no wider>
--------------------------------------------------------------------------------
NO CHECK?      drop from anything published.  log the harm here: <...>
================================================================================
```

## Recap

- Responsible AI is a list of named harms, each with a control a named person owns and can show working; a principle is finished only when it has a check, an owner, a document and a trigger that makes it run again.
- A principle that produces no failing check is dropped from anything published, and the harm it may be hiding is logged to be found.
- The first honest fairness check on Pocketwise already fails - Income is right on 0 of 20 eval rows and Transfers on 15 of 42, against 362 of 500 overall - and that is the check working, not a reason to wait.
- Publish the sentence the test proves and nothing wider; Pocketwise's consent position from module 4 is still scoped and conditional, so no principle may imply it is settled.
- The Pocketwise figures are from the course's illustrative eval sheet.
