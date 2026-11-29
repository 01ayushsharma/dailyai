# Module notes: `forward-deployed-engineer` / `fde-role`

Stage 2 (writing), module 1 of 18 own modules. This is the **first module written for this course**, so the
decisions below set the house style for the seventeen that follow.

## Files written

| Unit | File | Type | Prose words |
|---|---|---|---|
| 1 | `a-week-in-the-field.md` | lesson | 1544 |
| 2 | `role-boundaries.md` | lesson | 1538 |
| 3 | `kestrel-water-brief.md` | lesson | 1515 |
| 4 | `engagement-data-model.md` | lesson | 1376 |
| 5 | `case-alert-sent-to-everyone.md` | lesson (Case File) | 1534 |
| 6 | `kit-engagement-one-pager.md` | task (Field Kit) | 814 + two filled templates and two blanks |
| 7 | `check-fde-role.json` | quiz | 8 questions |
| 8 | `interview-fde-role.md` | lesson (Interview) | 12 Q&A blocks, 2272 |

"Prose words" excludes `<figure class="diagram">` blocks, fenced code/template blocks and markdown tables, which is
the fairest measure against the 900-1500 band. Four lessons land 15-40 words over 1500 on that measure; the brief's
band is a guideline and trimming further would have cost the dialogue or the good/bad table that the field-skill
rules require. Total rendered words per lesson (ex-diagram) are 1534-2112.

## Style decisions set here for the rest of the course

1. **Lead paragraph** - every lesson opens with a `> **Before you start:**` or `> **Case File.**` /
   `> **Field Kit.**` callout, matching the Agentic course's convention.
2. **Fiction label** - the first callout of any lesson that uses Kestrel data says the data is fictional, and the
   Recap repeats it where the lesson is mostly engagement material.
3. **Field-skill lesson shape** - `Why this matters` -> `The idea` (with a `### What good looks like / what bad
   looks like` table) -> `Example` (a dialogue or email exchange) -> `Common mistakes` -> `Try it` ->
   a reusable `### <name> card / template` fenced `text` block -> `Recap`. The reusable template sits inside
   `## Try it` so the six-heading template from `docs/CONTENT_GUIDE.md` is preserved.
4. **Dialogue formatting** - email exchanges as nested blockquotes with `**From:** / **To:** / **Subject:**`
   lines; spoken dialogue as blockquote with `**Name:**` speaker labels.
5. **Pronouns** - the bible's pronouns are used on first mention of each person in `kestrel-water-brief.md` and
   nowhere else, so later modules do not have to repeat them. They/them for Noor Abubakar, Dev Okonjo and
   Cal Rutherford.
6. **The learner is "you"**; the vendor is "Ostrava"; the engagement is referred to as "the engagement", never
   "the project" when the client's own projects are also in play.
7. **Money** is written `£75` with the pound sign; the schema field stays `amount_gbp`.

## Fixed identifiers introduced here (later modules must match)

These are the first concrete Kestrel values in the course. They are not in the bible, so they are recorded here as
the canonical examples; later modules should reuse them rather than inventing new ones.

| Thing | Value |
|---|---|
| Account | `KW-100417` (holder "H. Ferreira", 14 Tallow Row, `WX7 2QD`, `metered_standard`, opened 2019-04-02, `active`) |
| Premise | `PRM-88213` |
| Meter | `MTR-4471902` |
| Readings | `9001` 2025-09-30 412.0 `estimate`/`ok`; `9002` 2026-01-05 498.5 `customer`/`ok` |
| Bills | `BIL-2025-00881` (estimated, 18.0 m3, £61.20, paid); `BIL-2026-00214` (measured, 86.5 m3, £294.10, disputed) |
| Contact | `CNT-20260112-0831` |
| Work order | `WO-10233` (`meter_read`, priority 3) |
| Policy rule | `POL-REF-02` (`billing_dispute`, `max_refund_gbp` 75.00, `requires_human` 1, `kw-billing-policy-v4.pdf`) |
| Id formats | accounts `KW-######`, premises `PRM-#####`, meters `MTR-#######`, bills `BIL-<year>-#####`, contacts `CNT-<yyyymmdd>-<hhmm>`, work orders `WO-#####`, rules `POL-<TOPIC>-##` |
| Engagement dates | 12 Jan 2026 - 3 Apr 2026 (twelve weeks), on site Mon-Thu |
| Postcodes | `WX*` only - not a real UK postcode area, so no fictional address can collide with a real one |

Two deliberate teaching points that later modules must not contradict:

- `policy_rules.requires_human` and `policy_rules.max_refund_gbp` are **two independent gates**. `POL-REF-02`
  has `requires_human = 1`, so every decision under it is reviewed whatever the amount; the £75 ceiling is the
  second gate. Module 11 (`decide.py`, `review.py`) must implement both.
- `bills.amount_gbp` is `REAL` because that is what the client's export gives us. The lesson tells learners never to
  compare two amounts with `==`, to round to pence at the boundary and to compare with a tolerance. This is
  deliberately *different* from the Agentic course's integer-pence rule, and the difference is explained as
  inheriting a client's choice rather than making your own.

## Plot discipline

- The module carries **week 1 only** (arrival, access, meeting the cast, the data you are handed).
- The week-four data problem (estimated readings recorded with `source='smart'`) is **foreshadowed and not
  revealed**: Maja Thornbury's reply in `a-week-in-the-field.md` says the answer to "what sets
  `meter_readings.source`?" "is not simple", and `engagement-data-model.md` tells the learner to ask who sets
  `source` and `quality` rather than assuming. No lesson states the answer. Module 10 owns the reveal.
- The `decisions` and `audit_log` tables are **not mentioned at all**, per section 3 of the bible.
- Gaurav Lindqvist's week-five resignation is **not revealed**. `kit-engagement-one-pager.md` lists "sponsor and
  champion are the same person" as risk R1 with a mitigation, which sets it up honestly without spoiling it, and
  `interview-fde-role.md` Q9 asks the champion-leaves question generically, naming nobody.

## Case File: source and verification

**Used the real incident**, not a hypothetical.

- **Incident:** the false ballistic-missile alert sent to the state of Hawaii on **13 January 2018** during an
  internal drill at the Hawaii Emergency Management Agency; no correction went out through the same wireless
  alerting system for **38 minutes**.
- **Sources named in the lesson:** the **Federal Communications Commission's** published investigation (Public
  Safety and Homeland Security Bureau) and the **State of Hawaii's** own published internal review (state
  Department of Defense). Both are named by organisation and document type, as the rules require.
- **Numbers, dates and quotes used:** the date (13 January 2018), the 38-minute gap, and the alert's closing
  phrase "THIS IS NOT A DRILL". Nothing else is quantified. No individual is named (the published reports do not
  name the employee, and nor do we). No dollar figures, no staff counts, no report publication dates, no
  quotations from either report.
- **Findings used:** drill run on the live alerting system; ambiguous drill wording mixing exercise and live
  phrasing; test and live options in the same menu behind a confirmation that did not restate the consequence;
  no prepared cancellation message or procedure; safeguards insufficient to stop one person transmitting a
  statewide false alert. All are characterised at the level both published reviews support, in our own words.
- **Reviewer note:** the single claim worth re-checking hardest is the menu/confirmation description. It is
  stated at a deliberately general level ("same list, similar labels, confirmation did not force the operator to
  confront what was being sent and to whom") rather than quoting specific menu-item names, precisely because the
  exact strings vary between accounts. If a reviewer is uncomfortable with it, deleting that one paragraph leaves
  the other three findings and the lesson intact.
- **Overlap check:** neither reference course pairs this incident with an introductory role module.

## Code checks

One Python block in the whole module.

| Block | File | Status |
|---|---|---|
| 1 | `engagement-data-model.md` | **Run** with `python` (3.11, stdlib `sqlite3` only). Output in the lesson matches the run byte for byte. |

- Extracted to `.tmp/check/engagement-data-model-1.py` and executed with `PYTHONIOENCODING=utf-8`.
- **Parse-only blocks: none.** No block in this module needs network, a key or an uninstalled package.
- No block is meant to raise an error, so there is nothing to verify as "produces exactly that error".
- Other fenced blocks are `sql` (the six-table schema, not executed on its own - it is the same DDL the Python
  block runs via `executescript`), and `text` (the one-pager, week-one plan, boundary card, engagement card and
  Friday-note templates).

## Checks run

1. **Code** - the one Python block run; output matches. No parse-only blocks.
2. **Quiz** - 8 questions; every `answer` index validated programmatically and each `explain` re-read against the
   option it points at. Answer positions were deliberately spread (1, 3, 0, 2, 0, 1, 3, 2) after the first draft
   put the correct option at index 1 in all eight. Submitted through the live API: **8/8**.
3. **Originality** - `node scripts/check-originality.js --fuzzy <reference A> <reference B> <reference C>
   forward-deployed-engineer` -> **"No matching titles."**
4. **Tests** - `npm test` -> **157 pass, 0 fail**.
5. **Server** - started on port **5177** with `DB_FILE` pointed at a throwaway database under `.tmp/check/srv/`
   so `data/dailyai.db` was never touched. All 8 units returned `access: granted` with 5-7 `<h2>` headings, the
   diagrams as inline `<svg>`, code and template blocks as `<pre>`, and the tables rendered. The quiz graded 8/8.
   The practice deck for `forward-deployed-engineer` picked up **12 flashcards** from the Interview lesson.
   `engagement-data-model` and `kestrel-water-brief` checked in a 360 px viewport: no horizontal overflow, no
   page errors, diagram legible. The server was stopped and port 5177 confirmed free.
6. `node scripts/content-status.js` was **not** run, per the isolation rules for this pipeline run.

## Deviations from the outline

| Deviation | Why |
|---|---|
| The quiz has **8** questions, not the "seven" in the review sheet's one-line plan | `course.json` fixes only the unit, and both the content guide and the brief allow 6-8. Eight was needed to cover role boundaries, engagement shapes, the brief, three separate data-model points and the Case File without doubling up. |
| The Interview lesson has **12** Q&A blocks, not the "ten" in the one-line plan | The brief allows 8-12. The two extra blocks are the senior-level ones (when to recommend stopping an engagement; what is hardest about the job), which the one-line plan's "basic to senior" range needs. |

No unit was added, removed, renamed or reordered. All ids and titles match `course.json` exactly.

## Roadmap links to add

The orchestrator applies these to `content/roadmap-topics.json`; this module wrote nothing outside its own folder.

```
fde-role      -> {type: "lesson", ref: "forward-deployed-engineer/role-boundaries"}
fde-process   -> {type: "lesson", ref: "forward-deployed-engineer/a-week-in-the-field"}
fde-usecase   -> {type: "lesson", ref: "forward-deployed-engineer/kestrel-water-brief"}
fde-sources   -> {type: "lesson", ref: "forward-deployed-engineer/engagement-data-model"}
fde-scope     -> {type: "lesson", ref: "forward-deployed-engineer/kit-engagement-one-pager"}
work-scope    -> {type: "lesson", ref: "forward-deployed-engineer/role-boundaries"}
```

Notes for the orchestrator: `fde-role` already links to the module `forward-deployed-engineer/fde-role` and keeps
that link; the lesson link is added after it. `fde-sources` and `fde-scope` are repointed or extended by later
modules (10 and 8 respectively) that cover them in depth - these are introductory links, so list them **after** any
link those modules add. Do not link `fde-success` here: the baseline material belongs to module 8.

## The three units a reviewer should check hardest

1. **`case-alert-sent-to-everyone.md`** - every factual claim, especially the menu/confirmation paragraph. Nothing
   else in the module makes claims about the real world.
2. **`engagement-data-model.md`** - it is the contract for seventeen later modules. Check every field name and type
   against section 3 of the bible, and check that the two-gate reading of `policy_rules` is what module 11 will
   want to implement.
3. **`kit-engagement-one-pager.md`** - the first Field Kit, so it sets the shape for nine more. Check that the
   filled Kestrel version is genuinely usable at a real client and that the blank is a true blank rather than the
   filled one with the words removed.
