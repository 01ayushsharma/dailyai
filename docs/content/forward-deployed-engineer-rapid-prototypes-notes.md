# Module 9 `rapid-prototypes`: writer's notes

Stage 2 notes for *Prototypes in Days, Not Months*, written against
`docs/content/forward-deployed-engineer-style.md` (including the orchestrator rulings),
the engagement bible sections 2 to 5 and 4b, and the module 2 Build.

## Units written

| id | type | prose words | notes |
|---|---|---|---|
| `week-sized-slice` | lesson | 1519 | one diagram (slug `sl`), one runnable block |
| `demoable-by-thursday` | lesson | 1535 | one runnable block, no diagram |
| `limits-label` | lesson | 1355 | runnable block plus the reusable `text` template in `Try it` |
| `prototype-code-and-product-code` | lesson | 1521 | advanced; runnable block, one table |
| `case-pilot-scaled-too-fast` | Case File | 1628 | real incident, see below |
| `build-four-day-slice` | Build | 2019 | five files, 19 new tests |
| `check-rapid-prototypes` | quiz | - | 8 questions |
| `interview-prototypes` | lesson | 1714 | 11 `**Qn.**` blocks, counted as 11 flashcards by the loader |

Counts are from a conservative counter that strips fenced blocks, `<figure>` markup, tables,
blockquotes and heading markers but keeps bullets and `- [ ]` items. It reads a few per cent
high against the counts the finished modules were reviewed on: for calibration it scores
`build-waterline-skeleton.md` at 1892, `case-signal-that-drifted.md` at 1521 and
`case-deploy-missed-one-server.md` at 1669. On that basis `build-four-day-slice` at 2019 and
`case-pilot-scaled-too-fast` at 1628 are both inside their bands; flagged here so a reviewer
can re-measure rather than take it on trust.

## The Build: what it adds to `waterline/`

Modules 10 and 11 extend this. **Public API added, nothing renamed or replaced.**

`waterline/intake.py`

- `Contact` - frozen dataclass, fields exactly the `contacts` columns in order, `as_row()`
- `IntakeError(ValueError)`
- `ACCOUNT_REF`, `MAX_BODY_CHARS = 8000`, `CHANNELS = ("email", "webform")`
- `contact_id_for(received_at) -> str` - builds `CNT-<yyyymmdd>-<hhmm>`, raises on non-ISO
- `find_account_id(*texts) -> str | None`
- `parse_email(raw, *, received_at, account_id=None) -> Contact`
- `parse_web_form(fields, *, received_at) -> Contact`
- `save_contact(conn, contact) -> str` - refuses `phone_note`

`waterline/draft.py`

- `UnknownAccount(LookupError)`
- `Evidence` - frozen dataclass, `.consumption_m3` property (difference of two meter faces)
- `Draft` - frozen dataclass: `contact_id`, `topic`, `rule_id`, `needs_human`, `reply_text`, `evidence_lines`
- `TOPIC_KEYWORDS`, `DEFAULT_TOPIC`, `SYSTEM_PROMPT`, `LIMITS`
- `topic_for(contact) -> str`
- `gather_evidence(conn, contact) -> Evidence`
- `evidence_lines(evidence) -> tuple[str, ...]`
- `build_messages(contact, evidence) -> list[Message]`
- `draft_reply(conn, model, contact) -> Draft`
- `limits_label(width=78) -> str`
- `render_for_demo(draft) -> str`

`scripts/demo_draft.py`, `tests/test_intake.py` (9), `tests/test_draft.py` (10).

Contracts honoured, and the places a later writer could break them:

- **Module 2's API is used exactly as published**: `config.Settings`, `models.ScriptedModel`,
  `models.Message`, `db.init_db`/`connect`/`get_contact`/`get_account`/`bills_for`/`readings_for`/
  `rule_for_topic`/`refund_needs_human`/`pence`. Nothing renamed, nothing re-implemented.
- **One connection per request.** `intake` and `draft` never open a connection; they take one.
  `api.create_app`'s `session()` helper stays the only place a request gets one.
- **`refund_needs_human` and `pence` are imported from `db`**, where module 2 put them.
  `waterline/policy.py` is **not** created here. Module 11 moves them with the same signature;
  the only line to change is `draft.py`'s `db.refund_needs_human(rule, 0.0)`.
- **The two gates stay independent.** `draft_reply` passes `0.0` as the amount, so
  `POL-REF-02`'s `requires_human = 1` is the gate that fires; a second test exercises
  `POL-LEAK-01`'s ceiling at £250 and £260 with the flag clear.
- **No new table, no new column, no new seed row.** The three seeded contacts are reused.
- `amount_gbp` is compared only through `db.pence`.
- No `decisions`, no `audit_log`, no `triage.py`, no `source='smart'`.

Cumulative suite: **54 tests** (module 2's 35 plus 19), `python -m pytest tests -q`.

## Checks run

1. **Code blocks.** Every `python` block extracted to `.tmp/check-proto/blocks/` and run with
   `python -I`. The four lesson blocks each have an `Output:` block and all four match the real
   run **byte for byte** (one alignment mismatch in `week-sized-slice` was found and corrected).
   The Build's five blocks are package files, parse-checked with `compile()` and, more usefully,
   **the whole project was rebuilt from the markdown** - module 2's `### \`path\`` blocks plus
   this module's into a clean directory - and `python -m pytest tests -q` reported **54 passed**.
   The Build's pasted demo output and `python tests\test_draft.py` output were compared against
   that rebuilt project's real runs and match byte for byte.
   **Nothing was parse-only for want of a package**; no package was installed.
2. **Quiz.** 8 questions, every `answer` index in range, an `explain` on each, answers re-derived
   from the lesson text. Sequence **2, 0, 3, 1, 0, 3, 1, 2** - all four indices used, no run.
   Option lengths within a few characters per question (Q7's keyed option was shortened after the
   first draft made it the longest by 50 characters).
3. **Originality.** `node scripts/check-originality.js --fuzzy <A> <B> <C> forward-deployed-engineer`
   -> **No matching titles.**
4. **`npm test`** -> **157 pass, 0 fail.**
5. **Server.** Started on port **8791** with `DB_FILE=.tmp/check-proto/db/throwaway.db`
   (`data/dailyai.db` never touched). `/courses/forward-deployed-engineer` and
   `/item/forward-deployed-engineer` both 200; the catalogue lists *Build: four days to a drafted
   reply* as ready. The eight units were rendered through `catalog.chapterHtml` in-process - six
   `<h2>` in each lesson, five in the Case File, nine in the Build, one `<svg>` in
   `week-sized-slice`, and the quiz parsed to 8 questions - and the flashcard extractor counts
   **11 cards** from `interview-prototypes`. The server was then stopped.
   **Caveat for the reviewer:** `GET /api/items/.../chapters/<id>` returns **403** without a
   signed-in owner, because the course is paid, so the eight units were not opened through the
   HTTP chapter endpoint and the quiz was not submitted through it. The in-process render
   exercises the same markdown, flashcard and quiz-loading path. A 360 px check was not possible
   without a browser; the diagram uses the mandated `viewBox="0 0 760 236"` and the widest
   template line is 80 characters.

## Case File: the source, and how half-quoting was avoided

**Real incident, not a hypothetical.** Zillow Group, Inc.'s wind-down of Zillow Offers.

**Source, primary only:** the company's **Form 8-K** filed with the United States Securities and
Exchange Commission on **2 November 2021**, accession `0001617640-21-000085`, and its exhibits -
Exhibit 99.1 (the third-quarter 2021 earnings press release), Exhibit 99.2 (reported consolidated
results) and Exhibit 99.3 (the third-quarter 2021 shareholder letter). Retrieved from SEC EDGAR
because `investors.zillowgroup.com` renders client-side and the shareholder letter PDF on the
company's CDN returns 403. No news article, encyclopaedia or press summary was used for any fact.

**How the half-quoting defect was avoided.** The popular retelling of this incident is "the
algorithm was wrong". The filings give **five** reasons together, and the lesson gives all five, each sourced to the filings (corrected after review: the lesson does NOT keep the documents' own
order - the shareholder letter puts the equity-capital/ROE judgement second and the lesson puts it fourth,
and the letter's single capacity-and-volatility passage is split in two. The substance and the first and last
reasons match every document; the ordering is the lesson's own):

1. inability to forecast home prices accurately "at different times in both directions";
2. capacity constraints and operational challenges, including industry-wide renovation labour
   shortages and supply chain interruptions lengthening holding times;
3. volume volatility as "an impediment to ramp a scaled operation";
4. the judgement that the required scale "would require too much equity capital, create too much
   volatility" and gave too little return on equity;
5. conversion of "only about 10% of the serious sellers who ask for a Zillow Offer", serving
   "too narrow a portion of our customers".

There is then a dedicated `### What the popular version gets wrong` section naming the two halves
the retelling drops (the operational causes and the strategic judgement) and saying why dropping
them changes the lesson. The quiz's Case File question keys on the multi-cause answer, and the
distractor is the single-cause retelling.

**Every figure in the lesson is from those filings:** Homes segment revenue about $1.2 billion,
loss before income taxes $(422) million, $304.4 million inventory write-down in Q3, $240-265 million
expected in Q4 on homes under contract at 30 September, $175-230 million of wind-down charges,
9,680 homes purchased, 3,032 sold, 9,790 in inventory, 8,172 under contract, workforce reduction
of approximately 25%, wind down "expected to take several quarters", board determination
2 November 2021.

**Deliberately omitted because unverified from these documents:** the employee headcount behind
the 25%; the programme's launch date, market count or any pre-2021 history; the date of the
earlier announcement suspending new contracts (the letter says only "two weeks ago"). The unit
title calls it "the pilot that was scaled" - the filings support the *scaling* language
("further scaling up", "ramp a scaled operation") but say nothing about an earlier pilot phase,
so the lesson never asserts one. **No individual is named**, including the chief executive whose
statement is quoted; the quote is attributed to the role as the press release gives it.

`## Try it` applies to Kestrel (extending the Waterline Assist pilot beyond one team) and never
to Zillow.

## Plot discipline

Week 3, 26-29 January 2026 (Monday to Thursday, inside the 12 Jan - 3 Apr window, correct
weekdays). Gaurav Lindqvist is present and is the one who wants the demo; Priya Dalgleish and
Dev Okonjo are in the room. Nothing later than week 3 appears: no `source='smart'`, no
resignation, no scope dispute, no `decisions` or `audit_log`, no freeze window, no Ifeoma
Vasquez. Forward references are single clauses naming a module number only (module 10, 11, 12,
17). `meter_readings.source` values appear only as the seed data already published in module 2.

## Deviations from the outline

- The outline's one-line plan for the Check says "Seven questions"; this Check has **eight**,
  because the style file requires coverage of every Lesson plus the Case File plus the Build, and
  eight was needed to do that without doubling up. The 6-8 band allows it.
- The outline's Build plan says the draft is "printed with a standard limits label" and does not
  mention the service. **`waterline/api.py` is not changed**: wiring the draft behind an endpoint
  is the Stretch goal instead. This keeps the Build inside its prose band, avoids restating
  module 2's longest file in `## The full code`, and leaves `api.py` untouched for module 10.
- `scripts/demo_draft.py` is not in the bible's `scripts/` list (which names `check_export.py`
  and `golive_check.py`). It is demo furniture rather than package code and nothing later depends
  on it; flagged here so the orchestrator can rule if it should move or go.

## Roadmap links to add

`content/roadmap-topics.json` was **not** edited (out of bounds for this writer). Proposed:

| Topic | Proposed link |
|---|---|
| `fde-pilot` | `forward-deployed-engineer/rapid-prototypes` (module), or `week-sized-slice` |
| `fde-usecase` | lesson `week-sized-slice` |
| `fde-demo` | lesson `demoable-by-thursday` (currently points at module `communication`; a lesson-level link here is more exact and does not displace it) |
| `fde-process` | lesson `prototype-code-and-product-code` |
| `fde-risk` | lesson `limits-label` |

## Three units a reviewer should check hardest

1. **`case-pilot-scaled-too-fast`** - every figure and quoted fragment against the EDGAR
   documents named above, and specifically whether all five reasons are present with the weight
   the filings give them.
2. **`build-four-day-slice`** - rebuild it from the markdown together with module 2's and run
   `python -m pytest tests -q`; confirm 54 passed, that module 2's 35 are untouched, and that
   nothing imports or invents `waterline/policy.py`.
3. **`prototype-code-and-product-code`** - the advanced lesson, and the one whose claims about
   what changes between prototype and product have to agree with modules 10 to 13 and 17 without
   revealing any of their beats.
