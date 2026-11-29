# Forward Deployed Engineer: style decisions

Derived from the first finished module (`fde-role`) after its independent review, and **binding on modules 2-22**.
It sits on top of `docs/CONTENT_GUIDE.md` and sections 2-3 of `FDE_COURSE_PIPELINE.md`; where this file is more
specific, this file wins. The engagement bible (`docs/content/forward-deployed-engineer-outline-notes.md`,
sections 2-5) is the factual authority for cast, data, `waterline/` and plot; this file is the authority for how
to write them.

Later writers and reviewers: follow this. **Flag, do not silently change**, anything that needs to differ -
especially anything under **Naming that must not drift** or **Plot discipline**. Every rule here is meant to be
checkable by a reviewer reading the file.

---

## Audience and tone

- **Who:** a working engineer, intermediate to advanced. They can write Python, read `CREATE TABLE`, call an HTTP
  API and run `pytest`. Several years of experience is a safe assumption. What they have *not* done is deliver
  software inside somebody else's organisation.
- **Never re-explain:** Python syntax, SQL basics, HTTP, virtual environments, JSON, prompt wording, embeddings.
  Those belong to `python-for-ai`, `prompt-engineering`, `ai-engineer` and `rag-engineering`. Link out once, in the
  `Before you start` line, and do not apologise for assuming them.
- **Do explain, in bold at first use in each module:** anything field-specific - sponsor, champion, blocker,
  scope line, baseline, guardrail, acceptance check, RAID log, change request, runbook, handover, non-goal,
  statement of work, margin - and anything Kestrel-specific - premise, estimated bill, priority services register,
  work order, cumulative meter face. One plain sentence, then reuse the same word. No synonyms for a defined term.
- **Person:** second person ("you") in Lessons, Case Files, Field Kits and Builds. First person ("I") only inside
  Interview Questions model answers, which are the candidate speaking.
- **Register:** the senior field engineer explaining, at a whiteboard, why the obvious move is wrong. Direct,
  specific, unsentimental, honest about what the job actually costs. The course has opinions and states them
  ("you succeed when it runs without you"). Never breathless, never a sales pitch for consulting, never
  motivational-poster writing about "partnership" or "stakeholder journeys".
- **Field skills are taught as concretely as code.** No lesson may end with "communicate clearly" or "build
  trust". Every field claim resolves into a sentence you could say, a line you could write on a page, or a check
  you could run. This is the single most important rule in the file.
- **Spelling:** British (organisation, behaviour, prioritised, recognise). Straight quotes only. **No em or en
  dashes** - use a spaced hyphen ` - ` for a parenthetical. No emojis.
- **Money:** `£75`, `£294.10` in prose, with the pound sign. The schema field stays `amount_gbp` and is a float
  (see below). Thousands separators in prose (`1.1 million accounts`), none in code or pasted output.
- **Module cross-references:** "(module 13)" or "module 10 does this properly". Name the number, never the title,
  never a lesson id. Forward references are one clause at most, and never spoil a plot beat (see **Plot
  discipline**).
- **Link-outs** use the hash router: `](#/item/<course-id>)`. `](/courses/<id>)` and `#/courses/<id>` are dead
  links. Valid targets: `#/item/python-for-ai`, `#/item/prompt-engineering`, `#/item/ai-engineer`,
  `#/item/rag-engineering`, `#/item/agentic-ai-engineer`. One per unit, in the `Before you start` blockquote.

### Banned words and tics

Reviewers should grep for these.

- **Words:** simply, just (as a minimiser), obviously, of course, seamlessly, robust, leverage, utilise,
  synergy, journey (of a stakeholder), buy-in, "at the end of the day", "it's important to note", "delve".
- **Consulting mush:** "align stakeholders", "drive outcomes", "best practice", "value-add", "trusted advisor".
  Say what you would actually do, with a name attached.
- **The superlative closer** - a trailing clause that crowns the point ("- which is the whole job"). **At most one
  per unit.** Module 1 is at its limit here; do not copy the habit.
- **The not-X-but-Y reframe** ("it is not a boundary problem, it is a precedent problem"). **At most one per unit.**
- **The one-line dramatic paragraph** as a closer. One per unit, maximum.
- **Rhetorical questions as section openers.** At most one per unit, in `Why this matters`.
- **The maxim.** Module 1 coins several ("every blocker is somebody else's queue", "the difference is the clock",
  "the first ticket you take is a precedent"). They are good and they are now *spent*. **Reuse module 1's maxims by
  reference, do not coin more than two of your own per module**, and never end three sections in a row with one.
- Do not repeat the same analogy, the same worked exchange or the same opening move two modules running.

---

## Unit shapes

Prose word counts **exclude** fenced blocks, `<figure>` markup, markdown tables, blockquoted dialogue or email, and
the `Before you start` line. Count prose only.

### Length bands - settled, do not re-fight

The orchestrator has ruled on this after module 1's review raised it. These are the bands:

| Unit | Prose band | What does not count |
|---|---|---|
| Engineering Lesson | **900-1500** | code, diagrams, tables |
| **Field Lesson** | **900-1800** | code, diagrams, **the good/bad table, the dialogue or email blocks, the end template** |
| Case File | 900-1500 | diagrams |
| Build | **1200-2000** | full source listings, file tree, pasted test output |
| Field Kit | **800-1500** | all template blocks, filled and blank |
| Interview Questions | 1400-2400 total | - |

A field lesson that runs long because of its required apparatus is **not padded**; a field lesson under 900 prose
words is thin, not tight. Writers do not trim a dialogue, a good/bad table or a template to hit a number, and
reviewers do not ask them to. If a lesson needs more than 1800 prose words it is two lessons - raise it.

### Lesson (`type: lesson`)

`> **Before you start:** ...` one- or two-sentence blockquote (prerequisite, and the fiction label if the lesson
uses Kestrel data), then exactly:

`## Why this matters` → `## The idea` → `## Example` → `## Common mistakes` → `## Try it` → `## Recap`

No `#` title. `###` subsections allowed inside `The idea` and `Example` only; two to four, never more.

- `Why this matters`: a concrete situation, cost or failure in 3-6 sentences. No definitions, no theory.
- `The idea`: plain words first, then precise. Bold-define every new term. At most one `<figure class="diagram">`.
- `Example`: for an engineering lesson, one complete runnable block plus its real output and a short notice list
  ("Three things to notice."). For a field lesson, see below.
- `Common mistakes`: 4-7 bullets, each opening with a **bold symptom or wrong move**, then cause and fix.
- `Try it`: one task, then `**Expected result:**` giving the actual answer - including what it means if the reader
  reached a specific plausible wrong one. Any number asserted here has been reproduced by running it.
- `Recap`: 3-5 bullets, each a complete statement. Where the lesson is mostly engagement material, one bullet
  repeats that the data is fictional.

### Field-skill lesson - the extra shape the brief requires

Every lesson in modules 1, 8, 14, 15, 16, 17, 18, 19, 20 (and any field lesson elsewhere) carries **three extra
things**, inside the six standard headings. Do not add headings to carry them.

1. **A good/bad comparison**, as a `### What good looks like / what bad looks like` table at the end of
   `## The idea`. Five to seven rows. Columns: the moment, then Bad, then Good - in that order, so the reader's eye
   lands on the right answer last. Each cell is a concrete action, not a quality: "Note it in your backlog and
   raise it on Friday" / "Name the owner and start their process the same hour". Never "poor communication" /
   "good communication". One row should be the uncomfortable one, where both columns look reasonable and the prose
   underneath says which is honest.
2. **A realistic dialogue or email from the engagement**, as `## Example`. Prefaced with one line saying it is
   fictional and when it happens ("This fictional exchange is week two at Kestrel, in the corridor"). Then 2-4
   short paragraphs after it: "Three things to notice", naming what the move was.
   - **Email** as a blockquote with `**From:**` / `**To:**` / `**Cc:**` / `**Subject:**` lines, then the body. A
     reply is a second blockquote.
   - **Spoken** as a blockquote with `**Name:**` speaker labels.
   - **The other party must push back.** A dialogue where the client agrees is decoration, not teaching. Maja
     answers with a ticket queue and a five-day lead time; Tomasz asks for something out of scope. That friction is
     the lesson.
   - Keep it to what one screen can hold: six to twelve speaker turns, or one email and one reply.
3. **A reusable checklist, card or template**, as a `### <name>` subsection at the end of `## Try it`, in a fenced
   `text` block. It must be usable at a real client on Monday with nothing from Kestrel in it except as an
   example. Module 1's precedents: *The template you can reuse on Monday* (week plan + Friday note), *The boundary
   card*, *The engagement card*.

### Case File (`type: lesson`, title starts with `Case File:`)

Opens with the standing blockquote, not a `Before you start`:

`> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.`

Then five sections - **no `## Example`**, because the unit has no code:

`## Why this matters` → `## The idea` (with `### What happened` and `### What the investigations found`, or
`### What this means on an engagement`) → `## Common mistakes` → `## Try it` → `## Recap`

- `### What happened`: facts only, past tense, sources named by organisation and document type in the first two or
  three sentences.
- The findings section: 3-5 **bold lead-in** paragraphs, each one finding, then a closing paragraph naming the
  common thread.
- `## Try it` applies the incident to **Kestrel**, never to the incident's own organisation.
- `## Recap`: the first bullet restates the incident and the source; the rest are the engagement lessons.
- One diagram at most, and only if it shows the system or the gap that failed.

**Accuracy rules - non-negotiable.**

- **Real and publicly reported only.** A regulator's published investigation, a court or tribunal decision, a
  national audit office report, a legislative committee report, a peer-reviewed analysis, or an organisation's own
  published postmortem, results statement or disclosure.
- **Name the source by organisation and type**, in the body, not in a footnote: "the Federal Communications
  Commission - the United States' national communications regulator - investigated through its Public Safety and
  Homeland Security Bureau and published a report". Never "reports said", never "it is widely known".
- **Invent nothing.** No number, amount, percentage, name, job title, quotation or date that is not in the source.
  Name no individual. Use the year alone if the exact date is not certain.
- **If a claim cannot be verified, cut it. Do not soften it.** "Reportedly" is not a source. Module 1's review
  rewrote five claims that had drifted a few degrees past what the FCC report actually says; that is the standard.
- **Do not half-quote a conclusion.** If the official finding is "a combination of human error and inadequate
  safeguards", you may not reduce it to "they found a design problem" because the design half is the teachable
  half. State the whole finding, then say which half an engineer can act on.
- **Correct the press framing** where the popular version differs from the finding, in its own paragraph.
- **Fall back to a clearly labelled hypothetical** whenever the facts cannot be confirmed. This is always allowed
  and never a failure. Label it in the opening blockquote - `> **Case File: a hypothetical.** No real incident is
  described; this scenario is constructed to show a failure mode.` - keep the same five sections, and record the
  fallback in the module notes.
- Use the candidate the bible's section 6 names for your module, or a better-sourced one; never the incident a
  reference course pairs with the same topic. Record the Case File and its sources in the module notes.
- **Standing instruction to reviewers:** challenge every factual claim against the primary source, obtain the
  source, and name in the review each claim you could not confirm. A Case File is never signed off on the
  writer's word.

### Field Kit (`type: task`, title starts with `Field Kit:`)

Opens with: `> **Field Kit.** A template you can use on a real engagement on Monday, with a worked Kestrel Water version and a blank to copy. Everything about Kestrel is **fictional**.` - plus "No code in this one - the artefact
is the deliverable", where that is true.

Then exactly these sections, in order:

`## Goal` → `## Why this, and not <the heavier thing people reach for>` → `## How to use it` →
`## The filled example: Ostrava Analytics at Kestrel Water` → `## The blank you copy` → `## Self-check` →
`## Stretch goal`

- `## Goal`: what exists at the end, named as artefacts, and how long they take to write. Two or three paragraphs.
- `## Why this, and not ...`: answers the objection a sceptical senior engineer would raise, as two named failure
  modes the artefact prevents. Module 1's are "nobody ever agreed what success was" and "you discover in week six
  that you needed something in week two".
- `## How to use it`: 4-6 bullets about the artefact's *life* - when to draft it, who to walk it round, when to
  reissue it, what it means when nothing changes between versions.
- `## The filled example`: a **complete, substantive** Kestrel version in a fenced `text` block, with real names,
  real dates from the engagement, real identifiers and real numbers. It must be usable as a model at an actual
  client. Monospaced column layout is fine and reads well; keep lines under 88 characters.
- `## The blank you copy`: a **genuinely blank** version - the filled one with its content removed is not
  acceptable. Placeholders say what goes there and why: `Primary    <one number, with its unit and its
  denominator>`, `Target     <value and date - blank until the baseline exists>`. A reviewer checks this
  specifically.
- `## Self-check`: 8-12 `- [ ]` items, each independently observable by looking at the artefact. State the test,
  not the virtue: "The problem sentence contains **no solution**. If 'chatbot', 'model' or 'dashboard' appears,
  you wrote an answer, not a problem."
- `## Stretch goal`: one extension that changes a premise (the measure comes back badly; the sponsor leaves), with
  its own `**Expected result:**` that names the failure mode the reader should *not* produce.

### Build (`type: task`, title starts with `Build:`)

Opens with: `> **Build.** You extend the \`waterline/\` package. Everything runs offline, with no API key and no network. Python 3.11 or newer. All Kestrel data is fictional.`

Then exactly:

`## Goal` → `## Scenario` → `## Files this Build adds or changes` → `## Step by step` → `## Expected output` →
`## Self-check` → `## Stretch goal` → `## The full code` → `## Run the tests`

- `## Files this Build adds or changes`: a `text` tree of **every path**, with a one-line `<-` comment on each,
  plus the sentence stating that nothing outside these files is touched and nothing depends on a later module.
  Changed files are marked as changed, with what changed.
- `## Step by step`: numbered **bold** steps, one action each, explaining *why* this shape, not only what to type.
- `## Expected output`: the real run and the real `pytest -q` summary, pasted from an actual run, with "Your
  timing will differ; the count should not."
- `## Self-check`: 6-12 `- [ ]` items, each observable by running something.
- `## The full code`: a `### \`path\`` heading per file, then that file **complete**, in the same order as the file
  tree. Every path listed must appear here in full. A reviewer checks this programmatically.
- `## Run the tests`: the command `python -m pytest tests -q`, and one sentence.
- Each Build re-runs the whole suite and reports the cumulative count. A later Build must never break an earlier
  one's tests; if it would, that is a design change to escalate, not a test to delete.

### Check (quiz JSON, title starts with `Check:`)

- A JSON array, **6-8 questions** (module 1 set the precedent at 8), 4 options each, one correct, `answer` the
  0-based index.
- **Spread the answer positions.** Every index 0-3 used at least once; no run of the same index. Module 1's
  sequence after correction was 1, 3, 0, 2, 0, 1, 3, 2. A first draft that keys everything to index 1 is a known
  failure mode - check before submitting.
- An `explain` on **every** question: one paragraph saying why the keyed option is right **and** why each wrong
  option is wrong. Wrong options are plausible misconceptions a real engineer holds, never silly.
- Scenario questions ("here is what the client said, what do you do") beat definition questions. No trick
  questions, no "all of the above", no negation in the stem unless bolded.
- Coverage spans the whole module: at least one question per Lesson, one on the Case File, and one on the Build or
  Field Kit. Module 1 missed the Field Kit; do not repeat that.
- A question may test an earlier module; never a later one.
- The reviewer answers every question independently **before** looking at the key.

### Interview Questions (`type: lesson`, title starts with `Interview Questions:`)

- No `Before you start` blockquote. One short intro paragraph: who asks these, answer before reading, say it out
  loud, under a minute each, they become flashcards. Then a second short paragraph on evidence - module 1's is the
  model: tell the reader to replace "I would" with "at X, I did", and that the Kestrel engagement is a legitimate
  worked example **as long as they say plainly that it is a course project**. Reuse that note.
- Then **8-12** blocks, each `**Q1. Question?**` on its own line followed by the model answer. Numbering is
  continuous and starts at 1. The flashcard generator counts these blocks, so nothing else in the file may use
  that bold form.
- Answers are **first person**, **3-8 sentences** (module 1 sits at 4-6), speakable in under a minute. No bullets,
  no code, no headings inside an answer.
- Order runs **basic → senior**: definition and rationale first, then the first week and a concrete refusal, then
  scoping and measurement, then senior judgement - loyalty, money, a departing sponsor, when to recommend
  stopping, what is hardest about the job.
- Every answer must agree with what the module's Lessons actually say, **including the hedges**. If a Lesson
  softened a claim, the answer softens it too.
- Answers obey **Plot discipline**: generalise anything that would name a later beat.

---

## Code conventions

- **Python 3.11**, type hints on every function and field, small functions, `snake_case`, double-quoted strings,
  4-space indent. Docstrings are one line and say what the thing is for.
- **Lesson code is shown inline in the lesson.** **No `waterline/` directory is created in the repo.** Check how
  `agentic-ai-engineer` handles `delaydesk/`: there is no `delaydesk/` folder in the repo either - the package is a
  fiction the lessons describe and list in full inside `## The full code`. Follow that exactly. Writers do not
  create, and reviewers do not look for, project directories outside `content/courses/`.
- **Every example runs offline**, against SQLite, the standard library, or the `ScriptedModel` pattern. Never a
  network call in a block we tell the reader to run. A block that needs an uninstalled package is parse-checked
  with `ast.parse`, its API usage verified against the official documentation for the pinned version, and listed in
  the module notes as "verify on a machine with the package installed".
- **Never a key, real or fake-looking**, anywhere - code, output, prose or JSON. Keys are read from environment
  variables at call time (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`), and a missing key raises a named exception.
- **Pin versions in every install line**: `python -m pip install "fastapi==0.115.7"`. Never bare `pip`.
- **Expected output is pasted from a real run**, byte for byte, in a `text` block headed `Output:`. If you edited
  the code, re-run it and re-paste. Never hand-write what you think it prints.
- **Tests are plain `assert` functions** in `tests/test_*.py`, runnable as `python -m pytest tests -q` and as
  `python tests/test_x.py`. Test names are sentences.
- **Shell blocks are `powershell`** (this is a Windows repo); give the POSIX equivalent only where the two
  genuinely differ. Output blocks are `text`, Python is `python`, SQL is `sql`, JSON is `json`.
- **Domain names, not framework names**: `refund_needs_human`, `consumption_between`, `raise_work_order` - never
  `LLMPolicyHandler`. Prefixes already in use and to be continued: `find_*` for a lookup that may return `None`,
  `load_*` for something that reads and validates, `*_gbp` for money, `*_m3` for volume, `_id` for a key,
  `*_on` for a date, `*_at` for a timestamp.
- The provider pattern mirrors `delaydesk.models`: a `ChatModel` protocol, a deterministic `ScriptedModel` that
  every test and Build uses, and thin adapters that read their key from the environment and are never exercised in
  a test.

### Diagrams

One per Lesson at most, only for a loop, a flow, a boundary, an architecture or a split of time. Never for a list.
Copy module 1's conventions exactly: `viewBox` width always **760**, height 200-260; a short slug unique to the
lesson used for both the `aria-labelledby` ids and the marker id (`wk`, `rb`, `kw`, `dm`, `hi`); classes only
(`d-box` + `alt`/`good`/`warn`, `d-txt`, `d-sub`, `d-label`, `d-line` + `dash`), never inline fills or new
classes, which would break light mode; mandatory `<title>` and `<desc>`, with the `<desc>` describing the diagram
fully enough to be usable without seeing it; no `figcaption`.

---

## Naming that must not drift

The bible (sections 2-4) is the authority. These are the parts module 1 has already put in front of learners, so
they are now fixed.

### The cast, with pronouns

Use these names and pronouns exactly. Do not invent a new person without adding them to the bible first.

**Kestrel Water** - Priya Dalgleish (she/her), Head of Customer Operations · Gaurav Lindqvist (he/him), Head of
Digital · Noor Abubakar (**they/them**), IT Security Lead · Tomasz Brennan (he/him), Field Operations Manager ·
Eleni Marchetti (she/her), Finance Controller · Dev Okonjo (**they/them**), senior contact-centre agent of 14
years · Maja Thornbury (she/her), data engineer, part-time on the project.

**Ostrava Analytics** - Serafina Oyelaran (she/her), account and engagement lead, your manager · Cal Rutherford
(**they/them**), product manager at HQ · the learner, always "you".

Pronouns are given on first mention **only in module 1's cast table**. Later modules just use the right pronoun;
they do not re-introduce the cast. People behave consistently with their one-liner: Noor asks for evidence and is
immovable, Eleni asks where every number came from and has a different one, Dev is sceptical then becomes the best
source of edge cases, Tomasz distrusts anything that adds noise for his crews.

**Blocklisted names, never to appear:** Larkfield, Harbourline, Joan, Viktor, Rafael.

The vendor is **Ostrava** on second reference. The client is **Kestrel**. The thing you are building is
**Waterline Assist**. The twelve weeks are **the engagement**, never "the project" - the client has projects of
their own.

### The six tables

`accounts`, `meter_readings`, `bills`, `contacts`, `work_orders`, `policy_rules` - field lists exactly as in bible
section 3 and in `engagement-data-model.md`. Fields are fixed. **Do not add a private extra column**: that is how
two modules quietly disagree. New tables are added only by the module that owns them - `decisions` in module 11,
`audit_log` in module 13 - and must not be mentioned anywhere before.

Conventions set in module 1 and binding: `value_m3` is a **cumulative meter face**, so consumption is a
difference; `premise_id` is the place and `account_id` is the payer, and work orders carry both; `contacts.body`
is **untrusted public text**, a security boundary as well as a data-quality one; dates are `DATE` and moments are
`TIMESTAMP`, both ISO-8601 text; flags are `INTEGER` 0/1.

### Fixed identifiers

| Thing | Format | The canonical example |
|---|---|---|
| Account | `KW-######` | `KW-100417` ("H. Ferreira", 14 Tallow Row, `WX7 2QD`, `metered_standard`, opened 2019-04-02, `active`) |
| Premise | `PRM-#####` | `PRM-88213` |
| Meter | `MTR-#######` | `MTR-4471902` |
| Readings | integer | `9001` 2025-09-30 412.0 `estimate`/`ok`; `9002` 2026-01-05 498.5 `customer`/`ok` |
| Bill | `BIL-<yyyy>-#####` | `BIL-2025-00881` (estimated, 18.0 m³, £61.20, paid); `BIL-2026-00214` (measured, 86.5 m³, £294.10, disputed) |
| Contact | `CNT-<yyyymmdd>-<hhmm>` | `CNT-20260112-0831` |
| Work order | `WO-#####` | `WO-10233` (`meter_read`, priority 3) |
| Policy rule | `POL-<TOPIC>-##` | `POL-REF-02` (`billing_dispute`, `max_refund_gbp` 75.00, `requires_human` 1, `kw-billing-policy-v4.pdf`) |
| Postcodes | `WX*` only | `WX7 2QD`. `WX` is not a real UK postcode area, so no fictional address can collide with a real one. Never use a real postcode. |

**Engagement dates: 12 Jan 2026 - 3 Apr 2026**, twelve weeks, on site Monday to Thursday. Every date in every
lesson, kit, email and template falls inside that window and on the right weekday. Reuse the canonical account
rather than inventing a second one, unless your module genuinely needs a new case - then record it in your module
notes so the next writer can reuse it.

### The two teaching points module 1 fixed

1. **`requires_human` and `max_refund_gbp` are two independent gates.** `POL-REF-02` has `requires_human = 1`, so
   every decision under it is reviewed whatever the amount; the £75 ceiling is the *second* gate. A refund of £40
   under that rule still needs a human. Module 11's `decide.py` and `review.py` implement both. No lesson may
   reduce this to "refunds over £75 need approval" - that is the misreading the lesson exists to prevent.
2. **`bills.amount_gbp` is `REAL`**, because that is what the client's export gives you. You did not choose it and
   you cannot change it, so **never compare two amounts with `==`**: round to pence at the boundary and compare
   with a tolerance. This is deliberately different from the Agentic course's integer-pence rule, and the
   difference is explained as inheriting a client's choice rather than making your own. Do not "fix" it.

Also fixed by module 1 and not to be contradicted: the £75 approver limit is **Eleni Marchetti's**, lives in
`policy_rules` and is **checked in code, never in a prompt**; anything with `kind='safety'` is always reviewed by a
person; no customer-facing message is sent without an agent approving it.

---

## Plot discipline

The twelve-week plot is bible section 5. **A module may use the beats up to and including its own week, and must
not reveal a later one.** Module 1 covers **week one only**. The kickoff plan printed in `kestrel-water-brief.md`
is the sanitised version the client agreed in week one - later modules show how much of it survives, which is the
point.

| Beat | Week | Module that reveals it | Before that, you may |
|---|---|---|---|
| Arrival, access, the cast, the data handed over | 1 | 1 | - |
| The ask is a chatbot, the need is fewer repeat contacts | 1-2 | 8 | hint the ask is a symptom |
| The four-day slice demoed with its limits labelled | 3 | 9 | - |
| **The data problem**: estimated readings recorded with `source='smart'` | **4** | 10 | say only "ask who sets `source` and `quality`" |
| **The champion leaves**: Gaurav Lindqvist resigns, Priya inherits | 5 | 16 | flag "sponsor and champion are the same person" as a risk |
| Identity, roles, a network you do not control | 6 | 12 | - |
| **The security review** with Noor | 6-7 | 13 | book the slot, ask for the questionnaire |
| The business learned properly; Dev's edge cases | 7-8 | 14 | - |
| **The scope dispute**: Tomasz's automatic safety work orders vs Eleni's caps | 8 | 17 (commercial reading in 18) | - |
| Evals with two senior agents; the review queue; the money limit | 9-10 | 11 | - |
| **Go-live**, phased, with a rollback | 11 | 17 | - |
| Training, runbook, handover, value report, feedback brief, closeout | 12 | 17, 18, 19, 20 | - |
| The check thirty days after you left | +30 | 17 | - |

Rules that follow:

- **Foreshadow, do not reveal.** Module 1's handling is the model: Maja says the answer to "what sets
  `meter_readings.source`?" "is not simple" and the lesson tells the reader to ask rather than assume. The string
  `source='smart'` does not appear anywhere in module 1. Do the same for your own forward beats.
- **A correction already applied, as precedent:** `interview-fde-role.md` Q9 originally said the champion "leaves
  in week five", which telegraphs a beat module 16 owns. It was generalised to "leaves part-way through the
  engagement". **Interview answers and Case File `Try it` tasks are the two places this leaks** - generalise the
  week, keep the lesson.
- **`decisions` and `audit_log` do not exist** before modules 11 and 13 respectively. Do not name them.
- **Known inconsistency to settle:** `kit-engagement-one-pager.md` risk R2 says the data is profiled "in week 3",
  while the plot puts the data problem in **week 4**. R2 is a mitigation that deliberately pulls work earlier, so
  it was left as written. **Module 10's writer treats week 4 as canonical** and must not read week 3 as the beat.
- A module that needs a beat earlier than its owning module takes it to the orchestrator; it does not borrow it.

---

## Terminology to reuse

Field: engagement, sponsor, champion, operational owner, blocker, queue, access request, scope line, non-goal,
baseline, primary measure, denominator, guardrail, target, acceptance check, hard limit, risk and mitigation,
RAID log, change request, status note, bad-news note, demo, go-live, phased rollout, rollback, runbook, handover,
closeout, statement of work, margin, product feedback brief. Say you **raise** an access request, **join** a
queue, **walk** a page round, **send** a note in writing, **book** a slot, **sit with** front-line staff.

Kestrel: account, premise, holder, tariff, meter, reading, cumulative meter face, estimated bill, consumption,
dispute, refund, contact, repeat contact, triage label, work order, crew, priority services register
(`vulnerable_flag`), policy rule, human approver.

Engineering: scripted model, provider adapter, untrusted text, prompt injection, eval set, review queue, audit
trail, threat sheet, security questionnaire, data request, profiling, quality assertion, lineage, data
minimisation, retention, deny by default, least privilege.

One concept, one name, course-wide. If module 10 calls it a quality assertion, module 22 does not call it a sanity
check.

---

## Avoid

- Invented statistics, quotes, testimonials, or claims about named real companies. The only figure about the
  outside world in module 1 is Kestrel's 1.1 million accounts, labelled fictional in three places.
- Legal advice wording. Describe laws and standards (GDPR, India's DPDP Act, SOC 2, ISO 27001, HIPAA) at a high
  level, name the official source, and add "check with the client's legal team" wherever a real decision follows.
- Unverified APIs. If you are not sure a method exists, teach the concept in plain Python and say so.
- Fiction as decoration. Kestrel exists to make the teaching concrete. A paragraph of colour about the contact
  centre that teaches nothing gets cut; a paragraph where Maja's five-day ticket queue *is* the lesson stays.
- Reteaching Python, SQL, HTTP or prompt wording. Link out once.
- Repeating a warning already given. Link back: "the limit belongs in code, not a prompt (module 1)".
- Reusing module 1's prose, maxims, analogies or Case File framing. Reuse the **data** and the **cast**, not the
  **sentences**.
- Any unit shorter than its band because the writer ran out of concrete material. Go and make the example
  specific instead.
- Creating files outside `content/courses/forward-deployed-engineer/<module>/` and your own module notes.

---

## Open questions for the orchestrator

1. **Field Kit headings are not identical to the brief's wording.** This file fixes seven sections, derived from
   module 1 and the brief's "goal, how to use it, filled example, blank, self-check, stretch goal". Module 1's
   second heading is phrased per-kit (`## Why these two, and not a project plan`). Confirm that per-kit phrasing of
   that one heading is intended, or fix a single wording for all ten kits.
2. **The quiz does not have to cover the Field Kit, and module 1's did not.** This file now requires it. Confirm,
   or accept module 1's gap as the precedent and relax the rule.
3. **Module 1 ran a Field Kit with two artefacts** (one-pager *and* week-one plan) plus two blanks, and the bible
   plans several more multi-artefact kits (modules 15, 16, 17, 18, 20). The 800-1500 prose band is comfortable for
   one artefact and tight for three. Should multi-artefact kits get a stated prose allowance, or is "prose only,
   templates free" sufficient? This file assumes the latter.
4. **Interview Questions total word band.** Module 1's is 2272 words over 12 blocks, above the Agentic course's
   1400-1900. This file sets 1400-2400 to accommodate it. Confirm.
5. **The cast has no one in IT operations or change management**, yet module 12 covers change-management gates and
   module 17 covers go-live and rollback. Either Noor absorbs the change gate, or a new name goes in the bible.
   Recommend deciding before module 12 is written, not during it.
6. **The capstone (module 22) is listed as adding `workorders.py`**, which means the course teaches work-order
   creation only at the very end although `work_orders` is in the module 1 schema and Tomasz asks for automatic
   safety jobs in week 8. Confirm this is deliberate, or move the file earlier.

---

## Orchestrator rulings on the open questions

Settled. Writers and reviewers follow these; do not re-open them.

1. **One fixed wording for all ten kits.** The second heading is `## Why this kit, not something heavier`. Module 1's
   per-kit phrasing (`## Why these two, and not a project plan`) is normalised to it in the whole-course review;
   every kit from module 8 onward uses the fixed wording from the start.
2. **Field Kit coverage in the Check is required** from module 8 onward. Module 1 stands as written: it is already at
   the 8-question ceiling, so a ninth question is not available, and its Q2 reaches the kit indirectly.
3. **"Prose only, templates free" is sufficient.** A multi-artefact kit keeps the 800-1500 prose band however many
   artefacts it carries - the artefacts are templates and do not count. Every artefact still needs both a filled
   Kestrel version and a genuine blank. If a kit cannot be explained in 1500 prose words, it is carrying one artefact
   too many: drop one rather than overrun.
4. **Interview Questions band 1400-2400 confirmed.**
5. **Cast gap filled.** **Ifeoma Vasquez** (they/them), Head of IT Operations and Change at Kestrel, is now in the
   bible: chairs the change advisory board, owns the release calendar and the freeze windows. Not hostile, just
   booked - the question is never "may we?" but "which Thursday?". Noor Abubakar keeps security review and does
   **not** absorb change management; they are different gates and the course should show both. Ifeoma belongs in
   modules 12 (change-management gates), 13 (alongside Noor, distinct role), 17 (go-live, rollback, cadence) and 22.
6. **`workorders.py` moves from module 22 to module 12**, and the bible is updated. Writing a work order into the
   client's field system is a dependent-system integration, which is exactly module 12's subject, and it must exist
   before Tomasz's automatic safety jobs become a week-8 scope dispute. The capstone now adds only the go-live check
   and the handover pack, and extends `workorders.py` rather than introducing it.

---

## Further orchestrator rulings (after module 14)

7. **Case File length.** A Case File may run to **1700 prose words** when it carries more than one primary source
   or a multi-part published finding. Accuracy outranks the band: never drop a sourced cause, a named finding or an
   attribution to meet a word count. Trim engagement commentary instead. Case Files with a single source stay at
   900-1500. (Module 2's is ~1735 with the SEC order's six violations; module 14's is 1608 with two Senate/JPMorgan
   primary sources and seven findings. Both accepted.)
8. **A lesson within ~2% of a band ceiling is inside it.** The prose counters disagree by a few per cent; do not
   cut sourced or load-bearing material to chase the last twenty words.
9. **Stopping a server: stop only your own, by process id.** Several agents, and a second unrelated pipeline, run
   servers in this repo at the same time. Module 14's reviewer stopped **four** `node server/index.js` processes
   when it meant to stop one. Record the PID when you start your server and stop that PID alone. Never kill by
   process name, image name or a pattern over the whole process list, and never use a blanket
   `taskkill /IM node.exe`. If you cannot identify your own PID, leave the server running and say so in your report.

---

## Further orchestrator rulings (after module 9)

10. **Link-outs: where they earn their place, not one per unit.** The old "one per unit, in the `Before you start`
    blockquote" is withdrawn - no module has ever met it (module 1 carries none, modules 2 and 9 one each) because
    most units do not lean on another course. Link out **where a unit genuinely rests on material another course
    owns** (`python-for-ai`, `prompt-engineering`, `ai-engineer`, `rag-engineering`, `agentic-ai-engineer`), at most
    once per unit, using the hash router `](#/item/<course-id>)`. A unit that stands on its own needs no link.
11. **A `###` template card under `## Try it` is allowed** when the card is a reusable artefact the learner takes to
    work (see `rapid-prototypes/limits-label.md`). The "`###` only under The idea and Example" rule stands
    everywhere else. Never cut a good reusable template to satisfy a heading rule.
12. **Band tolerance is ~2.5%, not 2%** (ruling 8 is widened). `demoable-by-thursday` at 1538 against 1500 is
    accepted: the counters disagree by a few per cent and the overrun is load-bearing prose.
13. **Opening a paid course's lessons over HTTP - the recipe. Every writer and reviewer uses this.**
    `GET /api/items/.../chapters/<id>` returns **403** without a signed-in owner, so an in-process render is not a
    substitute: it cannot catch layout defects. Module 9's reviewer found a real 360 px overflow this way that the
    in-process path had missed.
    1. Start the server with `DB_FILE` at a **throwaway** database, `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`.
       **Record the PID** from the log's `(node:NNNNN)` line.
    2. `POST /api/auth/request` with `{"identifier":"reviewer@example.com"}`; the reply carries the code in `devOtp`.
    3. `POST /api/auth/verify` with that code, keeping cookies (`curl -c jar`), which sets the httpOnly `sid`.
    4. Grant access by inserting into the throwaway DB while the server runs:
       `INSERT OR IGNORE INTO entitlements (user_id,scope,target,created_at) VALUES (<id>,'all','all',<now>)`.
       `catalog.hasAccess` takes `scope` of `all` | `section` | `item`; `all` unlocks everything.
    5. Units then return 200 with `"access":"granted"`.
    Four traps that cost earlier agents time:
    - The client route is **`#/read/<course>/<unit>`**, not `#/item/...`. `#/item/...` silently renders the course
      landing page and looks like a pass.
    - **`catalog` is cached in the server process** - restart your own PID after editing content, or you verify the
      old text.
    - Flashcards are **`GET /api/practice/session?item=...&chapter=...&mode=all`**, not `/practice/cards`.
    - `curl` sends no `Origin`, so the cross-site guard lets POSTs through unchanged.
    For 360 px, use the installed `@playwright/test` + chromium at a 360x780 viewport and assert
    `scrollWidth === clientWidth`. Watch for long **inline** `<code>` spans: unlike `<pre>`, they do not scroll and
    they widen the page.
