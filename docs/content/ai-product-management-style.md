# AI Product Management: style decisions

Derived from the first finished module (`pm-foundations`) after its independent review and a separate style pass,
and **binding on modules 0 and 2-17**. It sits on top of `docs/CONTENT_GUIDE.md` and sections 2-3 of
`AIPM_COURSE_PIPELINE.md`; where this file is more specific, this file wins. The `decisions` block of
`docs/content/ai-product-management-pipeline.json` holds the orchestrator's rulings; they are restated here and are
**not open for relitigation**. `content/courses/ai-product-management/pm-foundations/pocketwise-and-its-numbers.md`
is the factual authority for the cast and the five data tables; this file is the authority for how to write them.

Every writer and every reviewer reads this file before starting. **Flag, do not silently change**, anything that
needs to differ - especially anything under **The Pocketwise canon**. Every rule here is meant to be checkable by a
reviewer reading the unit.

---

## 1. Verdict on module 1, and what this file rules differently

Module 1 is a good template and is adopted as the model, with four corrections.

**What it got right and should be copied.** It follows the `CONTENT_GUIDE` lesson template exactly
(`Why this matters` → `The idea` → `Example` → `Common mistakes` → `Try it` → `Recap`, no `#` title). It hits the
audience: no code anywhere, no maths beyond percentages and one multiplication, every technical term bold-defined
at first use, and the one piece of engineer-grade material sits in a single clearly marked "For technical readers"
box. The three mandated elements are each doing real work rather than padding - the good/bad tables are concrete
moments with an action in every cell, the dialogues all contain genuine pushback that changes the outcome (Arjun
refuses the per-category floor, Tara says she would game an overall number, Dhruv defends his vendor), and the six
closing cards are six genuinely different reusable artefacts, not six restatements. The canon lesson is correct
arithmetic throughout and is the right thing to have written first.

**Four things ruled differently here.**

1. **The transition sentences have become a ritual.** All six lessons close the good/bad table with "The
   uncomfortable row is the Nth" and close the dialogue with "Three things to notice". The *moves* are right and
   stay mandatory; the *wording* repeated 6/6 in one module would be 100 identical paragraphs across the course.
   Rule 4.6 caps each exact phrase at twice per module.
2. **The PM Kit's section set is not the `CONTENT_GUIDE` task shape** and should not pretend to be. Module 1's kit
   has no "step-by-step instructions" and is better for it: the artefact is the deliverable. Section 3.3 fixes the
   seven PM Kit headings for the whole course rather than leaving each writer to re-derive them.
3. **The Case File has no `## Example` section.** That is a deliberate departure from the guide's six headings
   (there is no code and no fictional scenario to run), and it matches the FDE precedent. Section 3.2 makes it the
   rule rather than a module-1 accident.
4. **Prerequisites are named by lesson title inside a module, by module number across modules.** Module 1 does
   both and the distinction was never stated. Section 5.4 states it.

Module 1 is **not** dense or lecturing. It is long, and the orchestrator has already ruled on the band (3.0). What
it is at risk of is formulaic, which is rule 4.6's job.

---

## 2. The Pocketwise canon

**The canonical copy lives in `content/courses/ai-product-management/pm-foundations/pocketwise-and-its-numbers.md`.**
Everything in this section is a restatement for convenience; if the two ever disagree, the lesson wins and you
raise it.

**Orchestrator ruling `canon_arithmetic`, restated:** the five tables are canon for modules 2-17. A later module
that needs a number **cites a row** rather than inventing one. A module that needs a number the canon lacks
**adds it to the canon lesson** and records the addition in the pipeline `decisions` block - it never invents a
local figure. There is one baseline and, from module 8, one golden set; module 17 reuses module 8's 40 rows and
does not build a second.

### 2.1 The product

Fictional Indian personal-finance app, launched 2019. Spending tracker, bill reminders, savings goals. **No machine
learning in the product today**: categorisation is a table of about **4,000 merchant-name patterns** maintained by
two support analysts. Paid tier **Pocketwise Plus, ₹149 per month**. You join in **December 2026** as its first AI
product manager; nobody at the company has shipped an ML feature before.

**Feature order, fixed:** smart categorisation and spending insights first (a wrong answer costs a tap) → Ask
Pocketwise second (it needs the first one's corrections) → the **agentic bill-payment helper**, which module 15
evaluates and refuses. Module 15 must not soften the two hard stops the module 1 kit records against it (payment
consent does not exist; payment initiation is regulated).

### 2.2 The cast

Names, pronouns and remits are fixed. **Do not invent a seventh person** without raising it with the orchestrator
and adding them to the canon lesson. Later modules do not re-introduce the cast and do not restate pronouns - only
module 1's cast table gives them.

| Name | Pronouns | Role | Voice: how they argue |
|---|---|---|---|
| **Rukmini Deshpande** | she/her | Co-founder and CEO | Asks for a date first, detail second. Accepts "not yet" with a reason and a number |
| **Arjun Velayudhan** | he/him | Engineering lead | Refuses estimates he cannot defend: "a two-week answer or a six-week guess" |
| **Tara Mukhopadhyay** | she/her | Data scientist, the first and only one | Will not say "accuracy" until you say accuracy on what |
| **Felix Noronha** | they/them | Product designer | Opens every review with the failure state, not the happy path |
| **Shalini Iyer** | she/her | Compliance officer, twelve years in retail banking | Polite, specific, immovable. Asks what the user will do after reading the answer |
| **Dhruv Bhatia** | he/him | Head of growth | Owns activation and Plus conversion. Ships fast unless given a visible guardrail |

The learner is always **"you"**, the AI PM. **Nobody on the list reports to you** - every unit that has one of them
agree must earn it. Research participants are coded **R1-R6**, never named.

### 2.3 Table 1: product analytics (Sep-Nov 2026)

| Metric | Sep 2026 | Oct 2026 | Nov 2026 |
|---|---|---|---|
| Registered users | 968,000 | 991,000 | 1,014,000 |
| Monthly active users (MAU) | 404,000 | 409,000 | **412,000** |
| Transactions seen | 23,200,000 | 23,800,000 | **24,300,000** |
| Categorised by the pattern table | 18,900,000 | 19,400,000 | **19,800,000** |
| Left "Uncategorised" | 4,300,000 (18.5%) | 4,400,000 (18.5%) | **4,500,000 (18.5%)** |
| Users who corrected at least one category | 71,000 | 73,000 | **74,000** |
| Manual recategorisations | 512,000 | 528,000 | **541,000** |
| Plus subscribers | 23,100 | 23,800 | **24,600** |
| Plus conversion (of MAU) | 5.7% | 5.8% | **6.0%** |
| 30-day retention of new users | 31% | 31% | **32%** |
| Support tickets opened | 6,200 | 6,450 | **6,610** |

Derived figures module 1 has already put in front of learners and that you may reuse: **~59 transactions per MAU
per month**, **18% of actives correct a category each month**, **₹36.7 lakh Plus revenue a month**
(24,600 x 149 = ₹36.65 lakh).

### 2.4 Table 2: the support-ticket sample (November 2026)

Ten themes, ids `PW-2026-11-####`: wrong category 1,180 · missing transactions 940 · nothing categorised 870 ·
reminder fired late 610 · duplicate transaction 520 · savings goal maths 330 · asked for advice 300 · privacy
question 260 · Plus billing 240 · everything else 1,360. Ticket wording is illustrative.

### 2.5 Table 3: user research (six interviews, 45 min, Nov 2026, run by Felix)

R1 correction fatigue ("fixed them for two months then stopped") · **R2 business and personal cards in one list**
(the highest-value user the average model fails) · **R3 "I trust the total. I do not trust the breakdown"** ·
R4 wants a judgement, which is where Shalini's line sits · R5 pays for work removed, not for intelligence ·
**R6 left over one wrong figure and still remembers it**. R2, R3 and R6 are the three later modules lean on.

### 2.6 Table 4: the cost sheet (illustrative, ₹)

Small model ₹0.02 / ₹0.06 per 1,000 input/output tokens; large model ₹0.25 / ₹1.00. Categorisation request 120 in
/ 10 out on the small model = **₹0.0030 per transaction**. Ask Pocketwise request 2,400 in / 220 out on the large
model = ₹0.82 model + ₹0.07 retries (8%) + ₹0.05 retrieval and serving = **₹0.94 per answer**. Human review
**₹22 per flagged item** (analyst ₹330/hour, 15 items/hour). Plus price **₹149**.

Derived and reusable: all 24.3m transactions ≈ **₹72,900/month** (≈ ₹0.18 per MAU); the 4.5m uncategorised only ≈
**₹13,500/month**; 12% of MAU asking 6 questions a month = **296,600 answers ≈ ₹2.79 lakh/month**.

Every unit that quotes a model price repeats the sheet's warning in some form: **real model prices change often
and vary by provider; look up the current published price list before using any of this for a real decision.**

### 2.7 Table 5: the eval sheet - the course baseline

The current rules over **500 hand-labelled November 2026 transactions**, ten categories:
**362 right, 45 wrong, 93 left uncategorised.**

| True category | In sample | Right | Wrong | Nothing |
|---|---|---|---|---|
| Food and dining | 96 | 81 | 7 | 8 |
| Groceries | 74 | 59 | 9 | 6 |
| Transport | 63 | 54 | 4 | 5 |
| Bills and utilities | 58 | 51 | 3 | 4 |
| Shopping | 61 | 44 | 8 | 9 |
| Rent and housing | 23 | 15 | 3 | 5 |
| Health | 29 | 19 | 4 | 6 |
| Entertainment | 34 | 24 | 3 | 7 |
| Transfers to people | 42 | 15 | 3 | 24 |
| Income | 20 | 0 | 1 | 19 |
| **Total** | **500** | **362** | **45** | **93** |

### 2.8 The arithmetic invariants

A reviewer re-derives these. Any unit that breaks one is wrong, however good its prose.

1. **Categorised + uncategorised = transactions seen**, every month. November: 19.8m + 4.5m = 24.3m.
2. **The uncategorised rate is 18.5%** in the analytics table (4.5/24.3 = 18.52%) and **18.6%** in the eval sheet
   (93/500). They agree; do not "tidy" either to match the other exactly.
3. **The ten ticket themes sum to exactly 6,610**, which equals the analytics table's November ticket count. Add a
   theme and you must take the count from another.
4. **Every eval row sums across** (96 = 81+7+8, and so on for all ten) and **every column sums to 500 / 362 / 45 /
   93**.
5. **362 / 500 = 72.4%** right overall; **45 / 500 = 9.0%** wrong overall.
6. **362 / 407 = 88.9%** right when a rule fires at all (88.94, **never written as 89.0**); **45 / 407 = 11%**
   wrong when it fires. Modules 2 and 8 derive precision and recall from these, so the rounding matters.
7. **The cost sheet multiplies out**: 120x0.02/1000 + 10x0.06/1000 = ₹0.0030; 2,400x0.25/1000 + 220x1.00/1000 =
   ₹0.82; +8% = ₹0.07; + ₹0.05 = ₹0.94; ₹330/15 = ₹22.
8. **Every percentage carries its denominator.** This is the course's own rule and module 1 breached it once in
   draft. "9 per cent" and "11 per cent" are both true of the same table and mean different things.

---

## 3. Unit anatomy

Prose word counts **exclude** fenced blocks, `<figure>` markup, markdown tables, blockquoted dialogue, the
`Before you start` line and `##`/`###` heading text. Count prose only.

### 3.0 Length bands - settled by the orchestrator, do not re-fight

Restating ruling `lesson_length_band`:

| Unit | Prose band |
|---|---|
| Lesson (including Deep Dive) | **900-1600** |
| Case File | **900-1600**, up to **1900** when it carries more than one primary source or a multi-part finding |
| PM Kit | **800-1500**, plus the templates (templates are free) |
| Interview Questions | **1400-2400** total, outside the lesson band |
| Check (quiz) | n/a |

Accuracy and sourced material outrank the count: **never cut a sourced claim or a mandated element to meet a
number**. A unit within ~2.5% of a ceiling is inside it. **But** every unit over 1400 is explicitly tested for
padding - restatement, throat-clearing, a third example where two sufficed - and trimmed; the band is not a licence
to pad. A lesson that genuinely needs more than 1600 is two lessons: raise it. A lesson under 900 is thin, not
tight - go and make the example specific instead.

### 3.1 Lesson (`type: lesson`)

**Do not add a `"type": "lesson"` key** to plain lessons in `course.json` (ruling `lesson_type_absent`: the loader
resolves a missing type to `lesson` and every other course in the repo omits it).

Opens with `> **Before you start:** ...`, one or two sentences: the prerequisite, and the fiction label whenever the
lesson uses Pocketwise data. Then exactly:

`## Why this matters` → `## The idea` → `## Example` → `## Common mistakes` → `## Try it` → `## Recap`

No `#` title. `###` subsections inside `The idea` only (two to five), plus the one card subsection under `Try it`.

- **`Why this matters`** - a concrete situation, cost or failure, 3-6 sentences. No definitions, no theory. Module 1's
  model: the support analyst who can answer "why did my rent show as Shopping?" today and cannot tomorrow.
- **`The idea`** - plain words first, then precise. **Bold-define every new term at first use** (section 4.1). At most
  one `<figure class="diagram">`. Ends with the good/bad table (below).
- **`Example`** - the dialogue (below). Never code.
- **`Common mistakes`** - 4-6 bullets, each opening with a **bold symptom or wrong move**, then the cause and the fix.
- **`Try it`** - one decision the learner makes, then `**Expected result:**` giving the real answer, including what
  it means if they reached a specific plausible wrong one ("If you reached 'no, too expensive', re-read the cost
  sheet"). Any number asserted here is re-derived from the canon. Then the card subsection.
- **`Recap`** - 3-5 bullets, each a complete statement, not a heading. Where the unit leans on Pocketwise figures, one
  bullet repeats that they are illustrative.

**The three mandated elements, inside those six headings. Do not add headings to carry them.**

1. **A good/bad comparison**, as a `### What good looks like / what bad looks like` table at the end of `## The idea`.
   Five to seven rows. Columns: **the moment, then Bad, then Good** - in that order, so the reader's eye lands on the
   right answer last. Every cell is a concrete action or a sentence someone says, never a quality: not "poor
   communication" / "good communication". **One row is the uncomfortable one**, where both columns look reasonable,
   and the prose underneath names which is honest and why.
2. **A dialogue**, as `## Example`. One line of preface saying it is fictional and when it happens ("This fictional
   exchange is week two at Pocketwise, with Arjun Velayudhan, the engineering lead"). A blockquote with
   `**Name:**` speaker labels - **full name on a speaker's first turn, first name afterwards**. Six to twelve turns,
   one screen. **The other party must push back**; a dialogue where the cast agrees is decoration, not teaching, and
   the pushback must change what you do. Then a short paragraph naming the moves that worked.
3. **A closing decision card or checklist**, as a `### <name>` subsection at the end of `## Try it`, in a fenced
   `text` block. It is the brief's "decisions, not definitions" rule made physical: a learner takes it to their own
   product on Monday, with nothing Pocketwise-specific in it except as an example. Lines under 88 characters.
   **Spent already, do not re-coin:** the four-word triage card, the promise card, the six-habit audit, the decision
   card, the stage card, the product card. Yours must be a new artefact, not a renamed one of those.

**"For technical readers" boxes.** **At most one per module**, as a `> **For technical readers.**` blockquote inside
`## The idea`. Justified only when there is a precise technical fact that changes a PM's decision and would be wrong
to simplify - module 1's is that temperature 0 does not make a language model reproducible, so an acceptance
criterion must not assume it. It is never a place to show off, and a module may have none. It still contains no code.

### 3.2 Case File (`type: lesson`, title starts with `Case File:`)

Opens with the standing blockquote in place of a `Before you start`:

`> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.`

Then **five sections - no `## Example`**, because there is no fictional scenario and no code:

`## Why this matters` → `## The idea` (with `### What happened`, the findings, and `### What the primary documents do not say`) → `## Common mistakes` → `## Try it` → `## Recap`

- `### What happened` - facts only, past tense. **Name the sources by organisation and document type in the first
  two or three sentences** ("documents Zillow Group filed with the United States Securities and Exchange Commission
  on 2 November 2021: a Form 8-K and the exhibits filed with it"). Never "reports said", never "it is widely known".
- The findings - 3-5 **bold lead-in** paragraphs, one finding each.
- `### What the primary documents do not say` - **correct the press framing in its own section**, wherever the
  popular version differs from the source. Module 1's is the model: the word "algorithm" appears in none of the
  filings and the Zestimate is mentioned only favourably.
- `## Try it` applies the case **to Pocketwise**, never to the case's own organisation, and the expected result
  says what it means if the learner reached for the obvious wrong answer.
- `## Recap` - the first bullet restates the event and the source; the rest are the product lessons.
- No good/bad table, no dialogue, no closing card: a Case File carries primary-source material instead, and the
  `Common mistakes` bullets do the card's job. One diagram at most, and only if it shows the mechanism that failed.

**Accuracy rules - non-negotiable.**

- **Real and publicly reported only**: a regulator's published decision or order, a court or tribunal decision, a
  company's own filing, earnings release, shareholder letter or published postmortem, an institutional audit, or a
  peer-reviewed study. Ruling `case_file_sources`: the outline names only the **source type** for each of the 15
  Case Files, deliberately, so no unverified claim is baked into the outline. **The writer establishes the company,
  the date and every figure against a primary source and names it; the reviewer challenges every factual claim
  against that source and names in the review anything it could not confirm.** A Case File is never signed off on
  the writer's word.
- **Invent nothing.** No number, amount, percentage, name, job title, quotation or date that is not in the source.
  Use the year alone if the exact date is not certain. If a claim cannot be verified, **cut it - do not soften it**;
  "reportedly" is not a source.
- **Do not half-quote a conclusion.** Where a filing gives several reasons together, give them together. Reducing
  Zillow's three stated reasons to "the model was wrong" produces the one lesson the documents do not support.
- **Say which kind of number you are reporting.** Module 1's reviewer caught a swing being compared to a tolerance:
  a swing is not a breach and a breach is not a bias. Name which, every time.
- **Titles must be defensible from the primary source** (ruling `case_file_title_myth`). The outline title
  "Case File: the algorithm that bought too many houses" asserted the exact claim the lesson refutes and was renamed
  to "Case File: the forecast that missed by more than the plan allowed". A catalogue title reaches far more
  learners than the correction inside the lesson. **Never title a unit with the myth it debunks.** If the outline's
  title fails this test, rename the title, keep the lesson id (so roadmap links resolve), and record it.
- **A company another course already used** needs an explicit test and an orchestrator note (ruling
  `case_file_zillow_overlap`). The angle and the lesson drawn must be genuinely different. Ruling
  `fde_quote_overlap_corrected`: **overlap is judged on the reading and the lesson drawn, not on whether two courses
  quote the same sourced fact** - the facts of an event are nobody's property, and a writer must not claim
  "disjoint quotations" without checking. What must not be reused is the other course's *reading*: its thesis, its
  framing sentences, its bullets. **Zillow is now spent**: no further AIPM Case File may use it.
- **The labelled-hypothetical fallback is always allowed and is never a failure.** If the facts cannot be confirmed
  from a primary source, write a clearly labelled hypothetical instead: label it in the opening blockquote -
  `> **Case File: a hypothetical.** No real incident is described; this scenario is constructed to show a failure mode.` -
  keep the same five sections, and record the fallback in the module notes.
- Record the Case File, its sources and the verification in the module notes, claim by claim.

### 3.3 PM Kit (`type: task`, title starts with `PM Kit:`)

Opens with:
`> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.`

Then exactly these seven sections, in this order and with this wording:

`## Goal` → `## Why this kit, not something heavier` → `## How to use it` → `## The filled example: Pocketwise, <month year>` → `## The blank you copy` → `## Self-check` → `## Stretch goal`

- `## Goal` - what exists at the end, named as artefacts, and how long it takes to produce. Two or three paragraphs.
- `## Why this kit, not something heavier` - the objection a sceptical senior would raise, answered as **two named
  failure modes the artefact prevents**. Module 1's are "the idea that should have been a rule" and "the idea
  stopped by something no amount of engineering can fix".
- `## How to use it` - 4-6 bullets about the artefact's *life*: when to draft it, who is in the room, when to re-run
  it, what it means when nothing moves between versions.
- `## The filled example` - a **complete, substantive** Pocketwise version, in markdown tables (the brief's format)
  or a fenced `text` block where a form reads better. Real cast names, real dates, every figure from the canon, and
  an **evidence line behind every extreme score or claim**, with the number, the document or the named person and a
  date.
- `## The blank you copy` - a **genuinely blank** template in a fenced `text` block. The filled one with its content
  deleted is not acceptable: placeholders say what goes there and why (`<one number, with its unit and its
  denominator>`). A reviewer checks this specifically.
- `## Self-check` - 8-12 `- [ ]` items, each independently observable by looking at the artefact. State the test,
  not the virtue.
- `## Stretch goal` - one extension that changes a premise, with its own `**Expected result:**` that names the
  failure mode the learner should **not** produce.

A kit may carry more than one artefact; the prose band is unchanged, because templates are free. If a kit cannot be
explained in 1500 prose words it is carrying one artefact too many.

### 3.4 Check (`type: quiz`, JSON, title starts with `Check:`)

- A JSON array of **6-8 questions** (module 1 set the precedent at 8), **4 options each**, one correct, `answer` the
  0-based index, an `explain` on every question.
- **Scenario questions, not definition questions.** Every stem is a situation with a named person, a number from the
  canon, or both, and asks what you do. No trick questions, no "all of the above", no negation in the stem unless
  bolded.
- **Every unit of the module gets at least one question**, including the Case File and the PM Kit. Module 1's
  reviewer had to rewrite a question because `idea-to-retirement` had none; at 6-8 questions for 8-10 units some
  questions must cover two units, which is fine - what is not fine is a unit with nothing.
- **No question may reproduce a lesson's `Try it` exercise.** Module 1's draft Q4 repeated the
  `what-breaks-in-the-old-playbook` exercise almost verbatim and was rewritten. A question may test the same idea
  from a different situation; it may not reuse the scenario or the numbers.
- **Spread the answer indices.** Every index 0-3 used at least once, no long run of one index. Module 1's final key
  is `2, 1, 3, 0, 2, 1, 2, 1`. A draft keyed mostly to one index is a known failure mode - check before submitting.
- `explain` says why the keyed option is right **and** why each wrong option is wrong. Wrong options are plausible
  positions a real PM holds, never silly.
- A question may test an earlier module; never a later one.
- **The reviewer answers every question independently before looking at the key**, and submits the quiz over HTTP.

### 3.5 Interview Questions (`type: lesson`, title starts with `Interview Questions:`)

- No `Before you start`. One short intro paragraph (who asks these, answer before reading, out loud, under a minute
  each, they become flashcards), then **the evidence paragraph**: tell the reader to replace "I would" with "at X, I
  did", and that the Pocketwise work is a legitimate worked example **as long as they say plainly that it is a
  course project and the figures are illustrative**. Reuse module 1's note.
- Then **8-12 blocks**, each `**Qn. Question?**` on its own line followed by the model answer, numbered
  continuously from 1. The flashcard generator counts these blocks, so **nothing else in the file may use that bold
  form**.
- Answers are **first person**, **3-8 sentences**, speakable in under a minute. No bullets, no code, no headings
  inside an answer.
- Order runs **basic → senior**: vocabulary and rationale, then the first month and a concrete refusal, then scoping
  and measurement, then senior judgement - holding a bar under pressure, what is hardest about the job.
- Every answer must agree with what the module's lessons say, **including their hedges**. If a lesson softened a
  claim, the answer softens it too.

### 3.6 Deep Dive (`optional: true`)

Three exist in the whole course (`deep-dive-a-classifier-in-twenty-lines` in module 2,
`deep-dive-precision-and-recall-in-a-spreadsheet` in module 8, `deep-dive-the-cost-model-in-a-spreadsheet` in module
11). Same lesson anatomy as 3.1, badged "Deep dive", stating its prerequisite in the `Before you start` line.

**This is the only place code may appear**, and only in module 2's: pure Python 3.11, standard library only, no
installs, no network, no keys, runnable offline exactly as printed, with its real output pasted from an actual run.
The two spreadsheet Deep Dives contain **formulas, not code** - `COUNTIFS` and arithmetic a PM types into a sheet.
A Deep Dive is never a prerequisite for a required unit, and the module's PM Kit must cover the same ground for
readers who skip it.

### 3.7 Diagrams

At most one per unit, and only for a nesting, a flow, a boundary, a split of ownership or a lifecycle - never for a
list. Copy module 1's conventions exactly: `viewBox` width **760**, height 200-260; a short slug unique to the
lesson for the `aria-labelledby` ids and the marker id (module 1 used `fw`, `rg`, `dm`, `lc`); **classes only**
(`d-box` + `alt`/`good`/`warn`, `d-txt`, `d-sub`, `d-label`, `d-line` + `dash`), never inline fills or new classes,
which break light mode; mandatory `<title>` and `<desc>`, with the `<desc>` describing the diagram fully enough to
be usable without seeing it; no `figcaption`.

---

## 4. Voice and audience

**Who:** product managers, founders, designers and engineers moving into product. They have shipped software. They
do not code in this course and they do not do maths beyond percentages. **Engineers must still learn something** -
that is what the one technical box and the Deep Dives are for, not a licence to raise the floor.

**Register:** a senior AI PM explaining, at a whiteboard, why the obvious move is wrong. Direct, specific,
unsentimental, honest about what the job costs. The course has opinions and states them ("you may only buy
generalisation where you can afford to be wrong"). Never breathless, never a pitch for AI, never
motivational-poster writing about transformation or journeys.

**Person:** second person ("you") everywhere except Interview Questions model answers, which are first person.

### 4.1 Defining a term

**Bold the term at its first use in the course and define it in one plain sentence, then reuse the same word.** No
synonyms for a defined term. Analogies come from everyday products the audience already uses - the spam filter that
learned from what people marked, the pattern table a person maintains - never from brains, magic or sci-fi.

**Terms module 1 has already bold-defined. Do not re-define, rename or contradict them:** artificial intelligence,
machine learning, deep learning, generative AI, large language model, deterministic, probabilistic, drift, the gate,
the quality bar, the correction loop, hard stop. One concept, one name, course-wide: if module 8 calls it the
quality bar, module 14 does not call it the acceptance threshold.

### 4.2 Decisions, not definitions

**Every lesson ends with a decision the learner can make or a checklist they can use.** No lesson may end with
"understand your users" or "align with stakeholders". Every claim resolves into a sentence you could say in a
meeting, a line you could write in a spec, or a check you could run. This is the single most important rule in the
file.

### 4.3 The boundaries module 1 fixed

Not to be contradicted anywhere:

- **The evaluation *method* belongs to data science; the evaluation *sample* and *bar* belong to the PM**, because
  the sample is a statement about which users count.
- **You may promise the gate, never the model.** A promise about model behaviour cannot be kept; a promise about
  deterministic code in front of it can, and can be audited.
- **Only buy generalisation where you can afford to be wrong.** A model may be the last word on anything a user
  undoes in a tap, never on anything that moves money or crosses a regulatory line.
- **The seven PM decisions** (build at all, what it predicts, the bar and error costs, what happens when wrong,
  where a human reviews, the economics, what you will not do) and the five that are not yours (model, architecture,
  training approach, evaluation method, infrastructure).
- **The eight stages** (opportunity, data check, build-or-buy, specify, evaluate, launch, monitor, retire), each
  ending in a decision rather than a deliverable, with stages 2 and 5 the ones that say no.

### 4.4 Spelling, punctuation, money

- **British spelling** (organisation, behaviour, prioritised, recognise, categorisation). Indian English usage where
  it is natural to the setting: **lakh** for ₹100,000 in prose, written as "₹2.79 lakh".
- **No em or en dashes.** A spaced hyphen ` - ` for a parenthetical. Straight quotes only. No emojis.
- **Money is rupees with the symbol**: `₹149`, `₹0.94`, `₹0.0030`, `₹72,900`, `₹2.79 lakh`. Where a Case File quotes
  a foreign filing, keep the source's currency and units exactly as filed (`$304.4 million`, `basis points`) and
  explain the unit once in plain words.
- **Percentages are written out in prose** ("18.5 per cent", "72.4 per cent") and as digits in tables (`18.5%`).
- **Thousands separators in prose and tables** (`541,000`, `24,300,000`), never inside a template block.
- No code anywhere outside module 2's Deep Dive. The `text` blocks in lessons and kits are cards and templates, not
  code.

### 4.5 Banned words and tics

Reviewers grep for these.

- **Words:** simply, just (as a minimiser), obviously, of course, seamlessly, robust, leverage, utilise, synergy,
  journey (of a user or stakeholder), buy-in, "at the end of the day", "it's important to note", "delve",
  "game-changer", "unlock", "supercharge".
- **Product mush:** "align stakeholders", "drive outcomes", "best practice", "North Star" used as a mood rather than
  a named metric, "AI-powered" in our own voice. Say what you would do, with a name attached.
- **The superlative closer** - a trailing clause that crowns the point ("- which is the whole job"). At most one per
  unit.
- **The not-X-but-Y reframe.** At most one per unit.
- **Rhetorical questions as section openers.** At most one per unit, in `Why this matters`.

### 4.6 The ritual rule (new in this file)

Module 1 closes every good/bad table with **"The uncomfortable row is the Nth"** and every dialogue with **"Three
things to notice"**, six times out of six. The moves stay mandatory; the wording does not.

**Each of those exact phrases may appear at most twice in a module.** Elsewhere, make the same move in your own
words: name the row and say which column is honest; name what worked in the exchange. Equally, do not let the
*count* become a tic - if two things are worth noticing, say two.

Likewise: do not open two lessons in a row with the same move, do not reuse an analogy or a worked exchange from
another module, and **never reuse module 1's sentences, cards or Case File framing**. Reuse the cast and the five
tables, not the prose.

---

## 5. Numbers, references and discipline

### 5.1 Illustrative figures

Every Pocketwise figure is **illustrative** and is labelled as such where it appears: in the `Before you start`
line of a lesson, in the standing blockquote of a kit, and **on every canon table** (module 1's reviewer found the
eval sheet was the one table without a label). A unit that reuses a canon figure does not have to re-label every
instance, but must not let a figure escape into a sentence that reads like a market fact.

### 5.2 Real-world statistics

**Never present an invented statistic as fact.** Costs, prices, adoption rates, market sizes and model benchmarks
go stale and are easy to invent.

- Use clearly labelled illustrative numbers for Pocketwise, **show how to calculate**, and **tell learners how to
  look up the current figure** - name the kind of source (a provider's published price list, a regulator's
  published decision, a company's own filing), not a URL.
- A real-world number may appear only when it comes from a primary source named in the text, which in practice
  means inside a Case File.
- Model prices, context limits and capability claims are dated by nature: where a unit depends on one, say the date
  and say that it moves.

### 5.3 Regulation

Described at a **high level**, with the **official source named** (the EU AI Act, India's Digital Personal Data
Protection Act, the GDPR) and a note to involve legal or compliance for any real decision. **No legal advice**, no
advising a learner on their own obligations. In the fiction, that line is Shalini's and she is the one who answers.

### 5.4 Cross-module references

- **Across modules, name the number only**: "module 8 does this properly", "(module 11)". Never the module title,
  never a lesson id, never a link.
- **Within a module**, a prerequisite may name the lesson by title in the `Before you start` line ("read 'What an AI
  product manager actually decides' first").
- **A forward reference is one clause at most and spends nothing.** Name that the topic has a home and move on; do
  not summarise the later module's conclusion, do not pre-empt its worked example, and do not quote figures it owns.
- **Do not repeat a warning another module owns.** Point back instead: "the limit belongs in code, not a prompt
  (module 1)".

### 5.5 Who owns what

From the outline. A module teaches its own topics properly and touches others only in passing.

| Module | id | Owns |
|---|---|---|
| 0 | `pm-placement` | the placement check mapping to modules 1-6 (written **last**) |
| 1 | `pm-foundations` | the four words, deterministic vs probabilistic, the six broken habits, the seven decisions, the eight stages, **the Pocketwise canon** |
| 2 | `pm-model-lifecycle` | learning types, model shapes, neural families, tokens and context, prompting/RAG/fine-tuning/agents as routes, the model lifecycle and drift, **precision and recall derived from the eval sheet begins here** |
| 3 | `pm-opportunities` | the AI capability map, platform vs feature AI, finding opportunities, when not to use AI, feasibility/value/risk scoring, assistive vs automated vs agentic, **the opportunity scorecard** |
| 4 | `pm-data` | data readiness, pipelines and storage for PMs, labelling and feedback loops, consent, DPDP and GDPR at a high level, data moats |
| 5 | `pm-build-buy` | the AI stack, API vs open vs fine-tune vs custom, vendor evaluation, lock-in, total cost of ownership |
| 6 | `pm-specs` | AI PRDs, behaviour examples, acceptance thresholds, failure modes and fallbacks, human-in-the-loop, guardrail requirements |
| 7 | `pm-ux` | expectation setting, showing confidence and sources, correction and undo, feedback capture, onboarding, when chat is wrong |
| 8 | `pm-evals` | accuracy/precision/recall/F1/confusion matrices, golden sets, rubrics, LLM judges, offline vs online, "good enough to ship", **the 40-row golden set** |
| 9 | `pm-launch` | shadow/canary/staged/flags, A/B tests for AI, MLOps for PMs, monitoring, incidents, responsible model updates |
| 10 | `pm-metrics-growth` | value metrics, north-star and guardrails, OKRs, adoption/retention/trust, attribution, benchmarking, growth loops, the growth tool stack, **experiment design** |
| 11 | `pm-go-to-market` | cost per request, margins, pricing models, B2B vs B2C, selling, positioning, AI washing, **all cost-sheet arithmetic** |
| 12 | `pm-trust-risk` | responsible AI in practice, bias and fairness checks, safety reviews, regulated domains, the EU AI Act and India's approach, model cards and risk registers |
| 13 | `pm-ai-native` | team shapes and roles, hiring, working with data scientists, estimating uncertain work, executives, hype, AI tools in a PM's own work |
| 14 | `pm-evolving` | AI into an existing product and a non-AI organisation, consultants and vendors, change management, prioritising, red and green flags, **the AI roadmap**, the industry tour |
| 15 | `pm-agents` | what agents can and cannot do, autonomy levels, **the bill-payment go/no-go memo**, emerging areas, reading trends critically |
| 16 | `pm-interviews` | interview formats and worked rounds, the interview prep pack (no Case File) |
| 17 | `pm-capstone` | the complete Ask Pocketwise pack, assembled from this course's templates only (no Case File, no new golden set) |

**Module 0 is written last** (ruling `module_order`), because its questions map learners into modules 1-6 and can
only be written once those exist.

---

## 6. The checks every writer and reviewer runs

1. **Originality.** `node scripts/check-originality.js --fuzzy "<reference A>" "<reference B>" "<reference C>"
   ai-product-management` reports **nothing**. Rename every flagged title. Never reuse a reference's titles, close
   paraphrases, module order or the incident it pairs with a topic.
2. **Canon arithmetic.** Re-derive every canon figure your unit quotes, from the table, by hand. Do not copy a
   derived number out of another unit: copy the row and redo the sum.
3. **Quiz.** Every `answer` index valid, four options each, every `explain` agreeing with its key, every unit of the
   module covered, no question reproducing a lesson exercise, indices spread. The reviewer derives the key
   independently **before** looking at it, then submits the quiz over HTTP and checks it scores full marks with the
   intended key and near zero with all-zeros.
4. **Case File.** Every claim checked against the primary document itself, not a summary. The reviewer names in the
   review anything it could not confirm.
5. **Word counts.** Prose only, with the exclusions in section 3. Report the count per unit in the module notes.
6. **Code.** If your module has the one Deep Dive with code, extract every block to `.tmp/check/<lesson-id>-<n>.py`
   and run it with `python`. Everywhere else, confirm there is no code.
7. **`npm test`** passes, and **`node scripts/content-status.js`** updates `content/CONTENT_PROGRESS.md`.
8. **Render.** Start the server, open **every unit of the module over HTTP**, check headings, tables, diagrams, quiz
   submit and the flashcards from the interview lesson, and check one table-heavy unit at **360 px**. An in-process
   render is not a substitute: a paid course's chapter endpoint returns 403 without a signed-in owner, and module
   1's checks found real defects only over HTTP.
9. **Roadmap links.** Add `lesson`/`module` links in `content/roadmap-topics.json` for the topics your module now
   covers. **Only add** - never change or remove an existing link - and edit line by line so the diff is small; a
   whole-file JSON rewrite reformats 491 topic lines and must be reverted.
10. **Notes.** Record decisions, departures from the outline, the Case File and its verification, the checks and
    the word counts in `docs/content/ai-product-management-<module>-notes.md`.

### 6.1 The server-PID rule

Restating ruling `server_pid`. **Three pipelines share this repo.**

- Start your server on a **non-default port** with `HOST=127.0.0.1`, `SHOW_DEV_OTP=true` and a throwaway
  `DB_FILE` (for example `.tmp/aipm/t.db`). **Record the PID** from the log's `(node:NNNNN)` line.
- **Stop that PID alone.** Never kill node by process name, image name or a pattern over the process list; never
  `taskkill /IM node.exe`. An FDE agent killed four servers that way.
- If you cannot identify your own PID, **leave the server running and say so in your report**.
- The catalogue is cached in the server process: restart your own PID after editing content, or you verify the old
  text. The read route is `#/read/<course>/<unit>`; `#/item/...` silently renders the course landing page and looks
  like a pass.

### 6.2 Scope

Write only your module's files under `content/courses/ai-product-management/<module>/`, your module notes, and
added roadmap links. Do not change the outline (if a planned unit really does not work, keep its id, adjust
minimally and record why). Do not touch `rag-engineering*` or `forward-deployed-engineer*` files except to read.
Local only: no pushing, no installs, no deploys. Never delete `data/dailyai.db` or `.env`.

---

## 7. Things module 1 settled by accident, now binding

1. **The `Before you start` blockquote carries the fiction label**, not just the prerequisite, in every unit that
   uses Pocketwise data.
2. **Dialogue speaker labels**: full name on a speaker's first turn in a unit, first name afterwards.
3. **The closing card is a fenced `text` block with a right-aligned `<feature>, <date>` header line** and lines
   under 88 characters. It is a `###` subsection under `## Try it`, which is the one place a `###` is allowed
   outside `## The idea`.
4. **The `Try it` expected result names the plausible wrong answer** and says what reaching it means. Do not drop
   this; it is the highest-value sentence in most lessons.
5. **Research participants are coded, not named** (R1-R6), so no fictional individual is quoted as a real user.
6. **No link-outs to other courses.** Module 1 carries none and the course does not rest on another course's
   material; the prerequisite line in `course.json` already says Prompt & Context Engineering is recommended. If a
   unit genuinely rests on another course, link out at most once with the hash router `](#/item/<course-id>)`.
7. **Checks run to 8 questions, not the outline's 7**, where eight are needed to cover every unit. 6-8 is the band;
   the outline's per-module count is indicative.
8. **The ten category names are fixed** by the eval sheet: Food and dining, Groceries, Transport, Bills and
   utilities, Shopping, Rent and housing, Health, Entertainment, Transfers to people, Income. **Transfers and Income
   are the two the rules barely touch**, and module 1 has already ruled, in dialogue, that Income is a rules problem
   and Transfers may be carved out of the model. Later modules may revisit that with evidence; they may not quietly
   assume the opposite.
9. **Two support analysts maintain the pattern table and labelled the 500-row sample.** They are unnamed and stay
   unnamed.
10. **`Common mistakes` bullets open with a bold symptom or wrong move**, not with a bold noun.

---

## 8. Open questions, and how this file rules on them

1. **Lesson length.** *Ruled by the orchestrator, restated in 3.0:* 900-1600 prose words for lessons, up to 1900 for
   a multi-source Case File, 800-1500 plus templates for kits. The brief's 900-1400 predates the three mandated
   elements. Never cut a mandated element or a sourced claim to hit a number; always test anything over 1400 for
   padding.
2. **Has the good/bad table become a ritual?** *No - but its framing sentence has.* The tables themselves are
   concrete and earn their place in all six lessons, and they stay mandatory. Rule 4.6 caps the repeated wording.
3. **Does the dialogue earn its place in every lesson?** *Yes, on one condition, now a rule:* the other party must
   push back and the pushback must change what you do. A dialogue where the cast agrees is cut and replaced with a
   good/bad row.
4. **Is the closing card a ritual?** *Not yet, and it is the one most at risk.* Six distinct artefacts in six
   lessons is a strong start; a seventh card that is a renamed decision card would be padding. 3.1 requires a new
   artefact and lists the six that are spent. Where a lesson's decision genuinely needs no card, a four-to-six item
   checklist under `Try it` satisfies the brief's rule - but it must be reusable, not a recap.
5. **How many "For technical readers" boxes?** *At most one per module, and a module may have none.* Module 1 wrote
   two and cut one; that was the right call. 3.1 states the test.
6. **Case File without `## Example`.** *Ruled here:* five sections, no `## Example`, no dialogue, no card. The guide's
   six-section template assumes code or a scenario and a Case File has neither.
7. **PM Kit headings.** *Ruled here:* the seven headings in 3.3 are fixed wording for all sixteen kits, so no later
   writer re-derives them. Module 1's kit already matches.
8. **Does a Check have to cover the PM Kit?** *Yes.* Module 1 does (Q7) and every later module must. At 6-8
   questions for 8-12 units, some questions carry two units.
9. **Quiz questions versus lesson exercises.** *Ruled here, from a real defect:* a question may test the same idea
   from a different situation and may not reuse a `Try it` scenario or its numbers.
10. **Reusing a company another course used.** *Ruled here, from rulings `case_file_zillow_overlap` and
    `fde_quote_overlap_corrected`:* allowed only with an explicit, written angle test and an orchestrator note;
    judged on the reading, not on shared sourced facts; **Zillow is spent**.
11. **Which module owns precision and recall?** *Module 8 owns the full treatment; module 2 may name the shape of
    the error pattern* (Food/Transport/Bills nearly solved, Transfers and Income barely touched) *without computing
    precision and recall.* Module 1 has already promised both in print.

---

## 9. For the orchestrator

- **A defect the writer and the reviewer both missed, now fixed.** The AI suitability checklist's column C
  (Ask Pocketwise) sums to **9**, not the **11** printed in the score table and the decision table. Corrected in
  both places; the band and every decision line are unchanged, and C now ties D on nine with the opposite decision,
  which the hard-stop row is there to produce. A sentence was added saying so, and the "an idea at 11 today" line in
  `## How to use it` was generalised. Columns A, B, D and E were re-added and are correct. Section 4 of the module
  notes also carried a stale quiz key (`3, 1` where the file reads `3, 0`); corrected.
- **This file adds three rules module 1 did not have**: the ritual cap (4.6), the fixed PM Kit headings (3.3) and
  the quiz-must-not-repeat-a-`Try it` rule (3.4). All three come from something observed in module 1.
- **Both of this section's former open questions are now ruled** in the pipeline state file, and the rulings are
  binding: `deep_dive_code` (standard library only, run as printed, never parse-checked; nothing uninstalled) and
  `case_file_titles_rule` plus `case_file_ids_rule` (each writer renames its Case File **title and id** to what its
  confirmed primary source supports, in the same commit, then re-runs the originality check).

---

## 10. Rules added after module 2

These come from defects found in module 2's review. They bind every later writer and reviewer.

**10.1 A writer's verification table is not evidence.** Module 2's claim-by-claim table marked as "confirmed" a
statement that was false: it accused a named regulator's published report of being internally inconsistent about a
total, when the three figures sat on three different bases (not equal to the centre grade / lower / higher, plus a
separate out-by-one-grade figure). The reviewer **re-retrieves every primary source itself** and re-derives every
claim. A source the fetch tool cannot read - a PDF served as bytes, for instance - is extracted locally
(`pdftotext -layout` worked here) and read. It is never skipped, and never taken on the writer's word.

**10.2 Never accuse a real organisation of an error.** A claim that a named body contradicted itself, got its own
figures wrong, or hid something is a factual assertion about a real institution and needs the same primary-source
proof as any other - plus a second reading of whether the numbers simply sit on different bases. Where the point
survives, teach it as *read the direction and the denominator before you quote a figure*, which is the transferable
lesson and needs no accusation.

**10.3 Name which kind of number you are quoting.** A raw share of candidates is not a probability; a swing is not
a breach; a descriptive table is not a model output. State the kind and the base in the sentence that quotes it.
Both Case Files so far have produced a defect of exactly this shape.

**10.5 Cite the provision and the document it actually sits in, not the wrapper.** Module 3's stipulated order
carries its own three provisions (a bankruptcy carve-out, a modification, continuing jurisdiction) while the
operative five-year prohibition sits in a Decision and Order at **Attachment A**, addressed to "Respondents". The
lesson first attributed the prohibition to the order itself. Name the instrument, the provision number and the
attachment; "the court's order says" is not a citation when the order has attachments.

**10.6 An absence is a claim, and needs the same proof as a presence.** Module 3 stated that a demographic effect
was "not measured on this deployment"; the complaint's paragraphs 44-46 allege exactly such a measurement. Before
writing that a source is silent on something, search it for that thing. Both Case File defects so far have been
about what a document does **not** say, in opposite directions - overstating an inconsistency, then overstating a
silence.

**Companies and bodies spent by this course** (do not reuse; see 3.2 and open question 10). Keep this list current:
every writer adds its own subject here in the same commit as its Case File.

| Module | Subject | Source type |
|---|---|---|
| 1 | Zillow Group (also spent by the FDE course) | SEC 8-K, exhibits, 10-K |
| 2 | Ofqual, summer 2020 A level standardisation | GOV.UK factsheet, Chair statement, research report |
| 3 | Rite Aid and the FTC; **facial recognition as a subject** | FTC complaint, stipulated order + Decision and Order |
| 4 | ICO reprimand to the UK Department for Education | ICO reprimand, ICO Annual Report 2022/23 |
| 5 | Epic Systems sepsis model / Michigan Medicine | Peer-reviewed study, JAMA Intern Med 2021 |
| 6 | NY DFS / Apple Card / Goldman Sachs | NY DFS investigation report, March 2021 |
| 7 | Tesla and NHTSA | Part 573 recall report, two ODI resumes |
| 9 | Microsoft / Tay | Official Microsoft Blog, Peter Lee, 25 Mar 2016 |
| 8 | Wynants et al., covid-19 prediction models living review (covid-PRECISE) | BMJ 2020;369:m1328, open access |
| 10 | Chegg, Inc. | SEC 8-K 1 May 2023, Exhibit 99.01 |
| 11 | DoNotPay and the US FTC (File No. 232-3042); SEC 2024-36 Delphia/Global Predictions used in a lesson | FTC complaint, Decision and Order, FTC releases 25 Sep 2024 and 11 Feb 2025; SEC release |
| 13 | Google / Duplex | Google AI blog and company blog posts, 8 May 2018 |
| 14 | DPD support chatbot, Jan 2024 | BBC News 19 Jan 2024, The Guardian 20 Jan 2024 (DPD statement quoted verbatim in both) |
| 15 | Cruise LLC and the California DMV | DMV statement 24 Oct 2023, NHTSA recall 23E-086 Part 573 report, Cruise report 2 Nov 2023 |
| 12 | Dutch Data Protection Authority / Dutch Tax Administration (childcare benefit nationality risk flag) | AP report 17 Jul 2020, AP fine decision 25 Nov 2021, AP English statements |

**Also unusable:** Air Canada / Moffatt (spent by the `agentic-ai-engineer` course). **Tried and rejected, available
to a later writer who can do better:** Datatilsynet / Grindr (retrievable, but notified-versus-imposed amounts and
four appeal stages make it a 10.3 trap); MD Anderson / IBM Watson (the audit is not retrievable from a primary host).

**10.7 The statutory-quotation exclusion covers QUOTED WORDS ONLY.** Module 4 believed it carried "530 words of
direct statutory citation" and was comfortably in band; in fact only **73 words sat inside quotation marks** and the
unit was in band by four. Paraphrasing a statute is your own prose and counts. Count the quoted words, not the
section that discusses them. The condition still binds: every quotation must be applied, and one that is only
displayed is either put to work or cut.

**10.8 Do not let a Case File depend on a URL.** Module 4's ICO reprimand moved host during the review: the cited
path and the regulator's own index both 404, and only a migrated media path still serves the document. Name the
instrument, its reference number and its date in the lesson so a reader can find it by citation alone, record the
working path in the module notes, and expect regulator links to keep decaying. Flag any that have moved in the
final report.

**10.9 Diagram text classes are not interchangeable.** `.d-label` in `public/styles.css` has **no** `text-anchor:
middle`, so it anchors at `start`, unlike `.d-txt` and `.d-sub`. Every `d-label` already in the course is a
left-anchored corner caption. Module 7 drafted three diagrams treating it as centred, which pushed panel headings,
an arrow label and a column heading outside their boxes at every width - caught only by the render pass, not by
reading the markup. Use `d-txt` or `d-sub` for anything centred, and render every diagram at 360 px before
committing. Do not add CSS to fix a diagram.

**10.4 The ritual cap (4.6) extends to quiz stems and Case File framings.** Modules 1 and 2 both close with
"Which statement is supported by <organisation>'s own <documents>...". Twice is the cap: a later module asking the
same thing changes the move, not just the organisation - for example asking which of four readings the source does
*not* support, or which sentence a reader could check first.
