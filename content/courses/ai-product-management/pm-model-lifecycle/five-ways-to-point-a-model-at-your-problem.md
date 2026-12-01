> **Before you start:** read "Tokens, context windows and why the invoice grows" first. No maths and no code. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

"Should we fine-tune it?" is the most common technical question a product manager is asked to have an opinion about, and it is almost always the wrong question at the moment it is asked. There are five ways to aim a model at a problem, they differ by a factor of hundreds in cost and time, and four of the five are usually tried in the wrong order.

The order matters because of what each one is actually for. Three of the five fix different problems, and a team that reaches for the wrong one spends six weeks fixing a problem it did not have. You do not pick the route - module 5 makes that decision properly, with the economics and the exit plan. What you need now is to recognise which problem you are looking at, because that is what decides the route, and it is a product question.

## The idea

### The five routes, by what each one changes

<figure class="diagram">
<svg viewBox="0 0 760 232" role="img" aria-labelledby="rt-t rt-d">
<title id="rt-t">What each of the five routes changes</title><desc id="rt-d">Five stacked options showing what each route alters. Prompting changes only the instruction sent with each request and leaves the model untouched. Retrieval changes what facts are placed in front of the model at the moment of the request, and also leaves the model untouched. Fine-tuning changes the model's own parameters using your examples. Training from scratch builds a new model from your data. Agents leave the model untouched and instead add a loop around it that can take actions and call tools. The first two and the last are things you build around a model; only the middle two change the model itself.</desc>
<text class="d-label" x="20" y="20">WHAT YOU ARE ACTUALLY CHANGING</text>
<rect class="d-box" x="20" y="30" width="720" height="34" rx="8"/><text class="d-txt" x="150" y="52">1 prompting</text><text class="d-sub" x="470" y="52">the instruction sent with each request - the model is untouched</text>
<rect class="d-box" x="20" y="70" width="720" height="34" rx="8"/><text class="d-txt" x="150" y="92">2 retrieval</text><text class="d-sub" x="470" y="92">the facts placed in front of the model - the model is untouched</text>
<rect class="d-box warn" x="20" y="110" width="720" height="34" rx="8"/><text class="d-txt" x="150" y="132">3 fine-tuning</text><text class="d-sub" x="470" y="132">the model's own parameters, using your labelled examples</text>
<rect class="d-box alt" x="20" y="150" width="720" height="34" rx="8"/><text class="d-txt" x="150" y="172">4 training from scratch</text><text class="d-sub" x="470" y="172">everything - a new model, built from your data</text>
<rect class="d-box good" x="20" y="190" width="720" height="34" rx="8"/><text class="d-txt" x="150" y="212">5 agents</text><text class="d-sub" x="470" y="212">a loop around the model that can take actions - the model is untouched</text>
</svg>
</figure>

**1. Prompting.** You send an instruction with each request: what the model is, what it must do, what it must never do, and often a few worked examples. Nothing about the model changes. It is the cheapest route by a wide margin, it changes in an afternoon, and it is where every project should start, because it tells you whether the problem is solvable at all before anyone commits to a month.

**2. Retrieval.** The model has never seen your data, so you look up the relevant facts yourself and put them in front of it with the question. **Retrieval-augmented generation**, usually shortened to RAG, is the standard name. For Ask Pocketwise this is not optional: the model cannot know what a particular user spent on fuel in September, and no amount of training would tell it, because the fact did not exist when the model was built and belongs to one person. Retrieval is also what lets an answer cite where it came from.

**3. Fine-tuning.** You take an existing model and continue training it on your own labelled examples, which changes its parameters. It is for **behaviour**, not for facts: making outputs follow your format, your tone, your category definitions, your refusals. It needs labelled examples in the thousands, a retrain whenever you want to change it, and your own evaluation to tell whether it helped.

**4. Training from scratch.** A new model from your data. For almost every product team the answer is no - the cost, the data volume and the expertise are all orders of magnitude beyond the alternatives, and the result is usually worse than a hosted model with retrieval. It is a real option for narrow, non-language problems where your data is unlike anybody else's and the model is small: a transaction classifier is a far more reasonable candidate than an assistant.

**5. Agents.** A loop around the model: it decides on a step, takes it using a tool you gave it, reads the result, and decides again. This is the route that can do things rather than say things, and it is the one that needs the most product care, because the failure mode stops being a wrong sentence and becomes a wrong action. Module 15 evaluates Pocketwise's bill-payment agent and writes the memo.

### The three problems, and which route fixes which

This is the part that saves the six weeks.

| The symptom | The problem | The route |
|---|---|---|
| "It does not know our data" | missing facts | retrieval - never fine-tuning |
| "It knows, but says it wrong" | wrong behaviour or format | prompting first, then fine-tuning |
| "It cannot do the thing, only describe it" | no ability to act | an agent, with every action gated |

Fine-tuning does not teach facts reliably, and a model fine-tuned on your documents will produce text that sounds like your documents while inventing the details. This is the single most expensive confusion in this list, because it fails in a way that looks like success in a demo.

### What each route costs you

| Route | Time to first result | Data needed | Who owns the result | Changing your mind |
|---|---|---|---|---|
| Prompting | hours | none | you - it is text in your code | edit and redeploy |
| Retrieval | days to weeks | your own content, kept current | you - the content is yours | change what is retrieved |
| Fine-tuning | weeks | thousands of labelled examples | shared - the tuned model sits with a provider or in your stack | retrain, then re-evaluate everything |
| From scratch | months | very large, and yours | you, completely | start again |
| Agents | weeks, then longer on guardrails | the tools and their permissions | you own the actions, whatever the model did | restrict the tools |

### The Pocketwise question each one answers

- **Prompting:** "Can a model phrase the spending-insight sentence from templates Shalini has approved?" An afternoon tells you.
- **Retrieval:** "How much did I spend on fuel last quarter?" The figure comes from this user's own transactions, fetched and handed over.
- **Fine-tuning:** "Can categorisation learn our ten category definitions, including that Transfers means person-to-person and not a bill payment?" That is behaviour, and 541,000 corrections a month is the supply.
- **From scratch:** probably nothing, and if anything, the categoriser - small, narrow, and trained on data nobody else has.
- **Agents:** "Notice the electricity bill and pay it." Two hard stops already stand against it in module 1's kit, and module 15 is where that is settled.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Someone proposes fine-tuning | Ask how much it costs | Ask which of the three symptoms it is fixing |
| "It does not know our products" | Plan a fine-tune on the catalogue | Plan retrieval, and ask who keeps the content current |
| The first week of a generative feature | Scope the full build | Spend a day on prompting to find out whether it is possible at all |
| A fine-tune is genuinely needed | Approve it | Approve it with the re-evaluation attached, because every later change now costs a retrain |
| An agent is proposed | Discuss autonomy in the abstract | List the actions it could take, and gate each one in code |
| Comparing routes in a document | Compare cost | Compare cost, time, who owns it, and what changing your mind costs |

The row that looks like diligence and is not is the first. Asking what a fine-tune costs is a sensible question that implicitly accepts the premise, and the premise is wrong most of the time. The cheap version of that conversation is one question earlier: what symptom are we fixing. If the answer is "it does not know things about our users", the cost of the fine-tune is irrelevant because it will not work.

## Example

This fictional exchange is March at Pocketwise, with Tara Mukhopadhyay and Rukmini Deshpande.

> **Rukmini Deshpande:** The board asked whether we are building our own model. I said we were evaluating it.
>
> **Tara Mukhopadhyay:** We are not, and we should not be. For the assistant we would need more text than this company will ever have.
>
> **You:** For the assistant I agree. For the categoriser I am less sure it is a silly question.
>
> **Tara:** Go on.
>
> **You:** We have six years of Indian merchant strings and 541,000 corrections a month, which is data nobody else has at this shape. The model is small, the output is ten labels, and we would own it outright with no per-request bill at 24.3 million transactions.
>
> **Tara:** That is a fair argument and I still think it loses. Our data is unlabelled for Income and almost unlabelled for Transfers - 0 right out of 20 and 15 out of 42 on the eval sheet is the rules, but our corrections come from the same thin rows. We would train our own model to be bad in exactly the places we are bad now.
>
> **You:** That is the answer, and it is a better one than cost. So: no to from-scratch for now, and the thing that would change it is not budget, it is getting labels for the two categories nobody has.
>
> **Rukmini:** What do I tell the board?
>
> **You:** That we are not building a model, we are building the data that would make it worth building - and that I will show you the Transfers and Income label counts every month so you can see whether the answer is still no.

Tara's objection changed the decision, and notice what it was not about: not cost, not expertise, not time. It was that the route would inherit the exact weakness the product already has, which is an argument only someone who had read the eval sheet could make. The useful thing you did was convert "no" into a measurable condition, so the board gets a number each month instead of a position.

## Common mistakes

- **Fine-tuning to teach facts.** It produces confident text in your house style with invented details, which demos beautifully and fails in production. Facts go in through retrieval.
- **Skipping the prompting week.** A day of prompting answers "is this possible at all" for nothing, and that is the stage-two question module 1 says teams skip.
- **Treating retrieval as a one-off build.** Retrieved content goes stale, and a feature that cites last quarter's figures confidently is worse than one that says it does not know.
- **Calling a scripted sequence an agent.** If the steps are fixed and written by a person, it is a workflow, and a workflow is easier to test and safer to ship. The word agent should mean the model chooses the next step.
- **Comparing routes on cost alone.** The column that bites later is "changing your mind". A prompt change is a deploy; a fine-tune change is a retrain plus a full re-evaluation.
- **Letting "we trained our own model" be a positioning goal.** It is an engineering route, not a differentiator. What a buyer can tell apart is the result, which module 11 covers under honest claims.

## Try it

Shalini Iyer reviews the Ask Pocketwise plan and asks for one thing: the assistant must never describe a user's transaction using a category the user has already corrected. If a user has moved a merchant to Groceries, the assistant must use Groceries.

Decide which route delivers this, and name the part of it that is not a model problem at all.

**Expected result:** this is **retrieval**, and the reason is in Shalini's own sentence - "already corrected" is a fact about one user that changes whenever they tap. No fine-tune can hold it, because the fine-tune would be out of date the moment somebody corrected something, and no prompt can hold it, because the prompt is the same for everybody. So the user's own corrections are fetched with the question and handed to the model with the data. The part that is not a model problem is **the guarantee**: if the requirement is that the assistant must never use the superseded category, the dependable version of that is a deterministic check in front of the answer, exactly the gate module 1 described - retrieval makes the right answer likely, and the gate makes the wrong one impossible to display. If you answered "fine-tune on the corrections", you have chosen the route that fails invisibly: the model would learn the general shape of how people correct things, which is useful and is not what Shalini asked for.

### The route card

Fill this in before any route is chosen, in the meeting where someone first says "fine-tune". The first line is the one that decides the rest.

```text
ROUTE CARD                                       <feature>, <date>
================================================================================
THE SYMPTOM         it does not know our facts      -> retrieval
                    it knows but says it wrong      -> prompt, then fine-tune
                    it cannot act, only describe    -> agent, actions gated
                    which one: <pick exactly one, in writing>
WHAT WE TRIED FIRST prompting, for <n days>, result: <what it reached>
                    <- if this line is empty, stop and do it
THE FACTS           where they live: <system>   who keeps them current: <name>
                    how stale may they be: <n hours / days>
THE BEHAVIOUR       examples available: <n>   are they a person's answer: <y/n>
THE ACTIONS         <list every action the model could trigger>
                    each one gated in code by: <the rule, and who audits it>
CHANGING OUR MIND   this route costs <a deploy / a retrain + re-eval / a rebuild>
                    re-evaluation owner: <name>
WHAT WE ARE NOT DOING, AND WHY
                    <route>: <the specific reason, not "too expensive">
```

## Recap

- Five routes: prompting, retrieval, fine-tuning, training from scratch, and agents. Only two of them change the model; the rest change what is around it.
- Match the route to the symptom. Missing facts means retrieval, never fine-tuning; wrong behaviour means prompting first and fine-tuning only if that fails; an inability to act means an agent, with every action gated in code.
- Fine-tuning a model on your documents to teach it facts produces fluent text with invented details, and it looks like success in a demo.
- Start with prompting for a day. It answers whether the problem is solvable before anyone commits a month, and it costs nothing to abandon.
- Pocketwise figures are illustrative. Compare routes on four columns - cost, time, who owns the result, and what changing your mind costs - and write down which routes you refused and the specific reason.
