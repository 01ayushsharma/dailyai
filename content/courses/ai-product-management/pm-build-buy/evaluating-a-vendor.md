> **Before you start:** read "Four roads to a model, and what each one buys you" first - this lesson is what you do once you have chosen a road that has somebody else on it. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

The demo is excellent. It always is. Somebody has picked twenty transactions, run them through, and shown you twenty right answers in a clean interface, and the person showing you is good at their job.

Nine months later the thing you are living with is none of that. It is a price that went up at renewal, a model version you liked being retired with thirty days' notice, a support queue that answers in two working days, and a contract that is silent on whether your users' transaction descriptions were used to train anything. None of those appeared in the demo, and all of them were knowable before you signed.

A vendor evaluation is not an assessment of quality. It is an assessment of what this relationship looks like on its worst day, and what it costs to end it.

## The idea

Split everything you want to know into two questions that are asked of different people. **Is it good?** is an evaluation question, it is answered on your data against your sample, and module 8 teaches how to run it. **What is this to live with?** is the question this lesson is about, and it is answered by reading terms and asking people who already pay them.

### Seven questions that separate a demo from a dependency

Ask these before any pilot, in writing, and keep the answers.

**One: what happens to our data?** Not "is it secure" - that gets a yes from everyone. Where is it processed, what is retained and for how long, is it used to train or improve any model, and can that be switched off in the contract rather than in a settings page. Shalini Iyer will want the clause, not the assurance.

**Two: how do versions change?** Can we pin a specific model version? How much notice before one is retired, and is that notice period in the agreement or in a blog post? A thirty-day deprecation notice is a product decision you have outsourced.

**Three: how does the price change?** What can be re-priced at renewal, what can be re-priced mid-term, and are there rate limits or quotas that effectively re-price us by forcing a tier upgrade.

**Four: what is the support path when it is wrong in production?** A named channel, a response time, and whether their alert reaches a person of ours. Ask what their last incident was and how customers found out.

**Five: can we run our own evaluation before we sign?** On our data, our sample, our definition of correct. A vendor that cannot accommodate a pilot on a few thousand of your own rows has told you something about the next three years.

**Six: who else like us uses it?** Not a logo wall. A customer of your size, in your domain, you may speak to without the vendor in the room.

**Seven: what do we have to build to leave?** Which brings us to the part most teams do last.

### Lock-in is a price, not a danger

**Lock-in** is the cost of switching to an alternative, counted in engineer-weeks and in what breaks while you do it. It is not a reason to refuse a vendor. Everything you buy has some, including the cloud Pocketwise has been on since 2019, and the right response is to know the number and decide whether the thing you are getting is worth it.

Four things actually lock you in, and only the first is obvious.

- **Data in their shape.** Logs, embeddings, feedback and labels stored in a format only their system reads. The fix is a scheduled export of your own data in a form you can read without them.
- **Prompts and settings tuned to their model.** Months of small adjustments that do not transfer. The fix is to keep the eval that proved each adjustment worked, so the tuning can be redone against evidence rather than from memory.
- **A fine-tune bound to their base model.** The model does not travel. The examples do, which is why the previous lesson said to store those.
- **An evaluation sample shaped around their outputs.** The subtlest one. If your golden set was built by correcting their answers, it quietly encodes their behaviour, and a competitor will score badly for reasons that are about your sample.

The exit plan is cheap on day one and expensive in month twenty. It is four lines, and none of them is "build an abstraction layer" - an abstraction over two things you have never both used is usually fiction. Write down: where our data is exported to and how often; which eval we would re-run against an alternative and who owns it; the named alternative we would move to; and the number of engineer-weeks a move would take, agreed with the engineering lead and revisited twice a year. That number is the real answer to "how locked in are we".

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The demo ends | Ask for pricing | Ask for a pilot on 2,000 of our own transactions, scored against our eval sample |
| The vendor says data is never used for training | Write it in the summary deck | Ask which clause says so, and send that clause to Shalini |
| Asked for an exit plan | "We would migrate if we had to" | "Export weekly to our storage, re-run the eval against a named alternative, four engineer-weeks, reviewed in June" |
| A deprecation notice arrives | Schedule the upgrade | Check whether the notice period matches what the contract promised, and raise it at renewal if it does not |
| Choosing between two vendors on price | Take the cheaper per-request number | Compare what each costs to leave, because that is what you are also buying |
| A reference customer is offered | Take the call with the vendor dialling in | Ask to speak to a customer of our size without them on the line |

The third row is the one where both columns sound reasonable. "We would migrate if we had to" is not a lie and is usually true - teams do migrate when they must. What makes it the bad column is that it is unfalsifiable, so it never gets costed and never gets cheaper. The good column is worse news on purpose: four engineer-weeks is a number somebody now has to defend, and the first person it embarrasses is you.

## Example

This fictional exchange is the compliance review before the categorisation pilot, with Shalini Iyer, the compliance officer.

> **Shalini Iyer:** You want to send transaction descriptions to a company outside this one. What have they told you about what they do with them?
>
> **You:** That nothing we send is used to train their models, and that requests are retained for thirty days for abuse monitoring.
>
> **Shalini:** Told you where?
>
> **You:** On a page of their documentation.
>
> **Shalini:** Then it is a page they can edit. I need the clause in the agreement, and I need to know what "retained" means - retained where, readable by whom.
>
> **You:** Fair. Their sales engineer says the enterprise agreement has it. That is three weeks of legal back and forth, and the pilot was meant to start Monday.
>
> **Shalini:** The pilot can start Monday if what leaves the building is not personal data. What is in the request?
>
> **You:** Merchant text and an amount. No user id, no account, no balance.
>
> **Shalini:** Does the merchant text ever contain a person's name?
>
> **You:** On transfers to people, yes. That is the whole category.
>
> **Shalini:** Then exclude Transfers to people from the pilot and we start Monday on the other nine categories. Bring me the clause before anything touches that tenth one.
>
> **You:** And if the clause never comes back acceptable?
>
> **Shalini:** Then you have a nine-category feature and a decision to make about the tenth, which is a better position than the one you walked in with.

The plan changed twice in nine turns and the date did not move. What did it was answering "what is actually in the request" instead of defending the vendor's assurance - and Shalini's own pushback produced the better plan, which is worth noticing, because the instinct in that room is to treat her as an obstacle to be routed around. The documentation page is still the wrong evidence; that part she won outright.

## Common mistakes

- **Evaluating the vendor instead of the dependency.** Quality is one question and answered by an eval on your own data. The rest of the evaluation is about terms, versions, support and exit, and it is read rather than demonstrated.
- **Accepting a documentation page as a commitment.** A page can be edited and a clause cannot. Where the answer matters to compliance, ask which clause says it.
- **Signing without having run your own sample through it.** A vendor who cannot pilot on a few thousand of your rows has answered a different question than the one you asked.
- **Treating lock-in as a yes or no.** It is a number of engineer-weeks. Get the number from your engineering lead, write it down, and revisit it twice a year.
- **Building a golden set out of the vendor's corrected answers.** Your sample then encodes their behaviour and any alternative scores badly for the wrong reason. Build the sample from what is correct, not from what they produced.
- **Leaving the exit plan until there is a reason for one.** It costs an afternoon before you sign and a quarter afterwards, and the afternoon is the version that gets done.

## Try it

A vendor has offered Pocketwise categorisation as a service. Their pilot results look strong, their price is comparable, and their standard agreement allows them to retire a model version on thirty days' notice and to re-price annually at renewal.

Decide whether those two terms are acceptable, and name what you would do about each.

**Expected result:** neither term is unusual and neither is a reason to walk away; both are reasons to change something on your side. Thirty days is not enough time to re-measure a replacement model against the eval sample, re-tune whatever was tuned, and roll out safely - so either you negotiate the notice period, or you accept it and fund the thing that makes thirty days survivable, which is an eval you can re-run in a day and a named alternative already tested against it. Annual re-pricing is acceptable because the contract is annual; what matters is whether your product can absorb it, which means knowing what the feature costs per month and what a thirty per cent rise would do to that line before you sign, not after the renewal email. If you decided to reject the vendor over the deprecation clause, notice that the clause is in everyone's agreement, including the one you would move to - refusing it does not remove the risk, it only removes this vendor.

### The exit sheet

One page per vendor, written before you sign and updated at every renewal. It is not a plan to leave. It is the price of being able to.

```text
EXIT SHEET                            <vendor>, <service>, <date>, v<n>
================================================================================
WHAT WE BUY FROM THEM   <the layer, from the stack inventory>
WHAT WE PAY             <amount> per <unit>    this month: <amount>
CONTRACT ENDS           <date>     notice we must give: <n> days
THEIR NOTICE TO US      deprecation <n> days   re-pricing <when>
                        in the agreement? yes / no / documentation page only
================================================================================
WHAT WOULD BE STRANDED IF THEY STOPPED TOMORROW
  data held only in their format     <what>        export runs <how often>
  tuning that does not transfer      <what>        evidence kept? yes / no
  a fine-tune on their base model    yes / no      examples kept? yes / no
  an eval sample built from their outputs   yes / no   <- rebuild if yes
================================================================================
THE MOVE, COSTED
  named alternative        <who>     last tested against our eval <date>
  engineer-weeks to move   <n>       agreed with <eng lead> on <date>
  what degrades meanwhile  <what the user sees>   for <how long>
  revisit this number on   <date>    and at every renewal
================================================================================
TRIGGERS THAT START THE MOVE  (a number, not a feeling)
  price per <unit> passes <value>        |  notice period shortens below <n>
  our eval score drops below <value>     |  <named term> changes
WHO WATCHES EACH TRIGGER   <name>        REVIEWED <date>
================================================================================
THE SENTENCE FOR THE RENEWAL MEETING
  "leaving <vendor> costs <n> engineer-weeks and <what degrades>, which is
   why we are / are not accepting <the term they want to change>"
```

## Recap

- A vendor evaluation answers two separate questions: is it good, which is an eval on your own data, and what is this to live with, which is read in the terms.
- Ask about data handling, version deprecation, re-pricing, the support path, a pilot on your own rows, a reference customer of your size, and what leaving would take - in writing, before any pilot.
- Lock-in is a number of engineer-weeks rather than a danger. Four things create it: data in their format, tuning that does not transfer, a fine-tune on their base model, and an eval sample built from their outputs.
- The exit plan costs an afternoon before signing and a quarter afterwards. Export, a named alternative, an eval you can re-run, and an agreed number of weeks.
- Pocketwise's figures and vendors here are illustrative. Real terms, prices and notice periods vary by provider and change; read the current agreement and involve compliance before any real decision.
