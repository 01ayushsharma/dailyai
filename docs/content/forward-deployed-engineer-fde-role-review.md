# Review: `forward-deployed-engineer` / `fde-role`

Stage 3 (independent review) of the pipeline in `FDE_COURSE_PIPELINE.md`. Module 1 of 18 own modules, so the
findings here set the bar for the seventeen that follow. The writer's notes
(`docs/content/forward-deployed-engineer-fde-role-notes.md`) were treated as claims to verify, not as evidence.

**Verdict: pass**, after the eleven direct fixes listed below. No blocking problems remain.

---

## 1. Code checks

One Python block in the module, in `engagement-data-model.md`. Extracted to
`.tmp/review/engagement-data-model-1.py` and executed with `python -I` (stdlib only, `sqlite3`, offline).

| Block | Status | Result |
|---|---|---|
| `engagement-data-model.md` block 1 | **run** | Exit 0. Output matches the lesson's `Output:` block line for line (the only difference is the platform's CRLF line endings). |

No parse-only blocks: there is no `fastapi`, `pydantic`, `httpx` or `streamlit` code in this module, and nothing
calls a real provider. The other seven fenced blocks are one `sql` display block and six `text` templates.

Two extra checks run on the Example code beyond re-running it:

- The `SCHEMA` string inside the Python block was executed and its `PRAGMA table_info` output compared with the
  `sql` display block earlier in the lesson. The six tables and all 51 columns agree.
- All eight sample rows from the markdown table were inserted into that executed schema. Every row has the right
  arity, passes the `CHECK` constraints on `meter_readings.source`, `contacts.channel` and `work_orders.kind`, and
  is referentially consistent: the work order's `premise_id` matches the account's, the readings' `meter_id`
  matches the account's meter, `498.5 - 412.0 = 86.5` matches the disputed bill's `consumption_m3`, and
  `contacts.triage_label` / `contacts.priority` are empty as the prose says.

## 2. Quiz verification (`check-fde-role.json`)

Eight questions (the outline planned seven; eight is an improvement, not a defect). Each answer was worked out from
the lesson text first, then compared with the stored `answer` index.

| # | Topic | Stored | Mine | Verdict |
|---|---|---|---|---|
| 1 | The boundary sentence against neighbouring roles | 1 | 1 | Correct. The three distractors are the *other* roles' success moments, each verbatim-consistent with `role-boundaries.md`. `explain` matches option 1. |
| 2 | Highest-value use of day one with no access | 3 | 3 | Correct. Matches `a-week-in-the-field.md` ("the single highest-leverage thing you do all week"). `explain` matches. |
| 3 | Correction the *embedded* shape needs | 0 | 0 | Correct. Options 1 and 2 are the corrections for the *project* and *pooled* shapes, and the `explain` says so explicitly, which removes any second defensible reading. |
| 4 | The two day-one limits enforced in code | 2 | 2 | Correct. Matches the bible's fixed facts (£75, `kind='safety'`). `explain` matches. |
| 5 | `value_m3` 412.0 → 498.5 | 0 | 0 | Correct, and arithmetically verified (86.5). Option 0 is carefully worded "across the whole span", which is the honest answer the lesson's Try it insists on. |
| 6 | Why `work_orders` carries both ids | 1 | 1 | Correct. `explain` matches. Option 2 is factually false against the schema (`order_id` is the PK), so it is not a trap. |
| 7 | `requires_human = 1`, `max_refund_gbp = 75.00`, £40 refund | 3 | 3 | Correct — and independently confirmed by running the lesson's own `refund_needs_human()`, which returns `True` for £40. This is the module's most load-bearing question and it is unambiguous. |
| 8 | What the Hawaii investigations found | 2 | 2 | Correct. See the note below. |

**No question has two defensible answers and none is a trick.** The one I pushed hardest on is Q8 option 1
("Require two operators to be present at every shift change"), because the FCC *did* find that HI-EMA did not
require confirmation from a second warning officer. But that finding is about second-person confirmation before
*sending an alert*, not about presence at a shift change, and option 2 is the only one that covers the set of
published findings. Left as is.

**Coverage:** Q1–Q3 cover `role-boundaries` and `a-week-in-the-field`, Q4 covers `kestrel-water-brief`, Q5–Q7 cover
`engagement-data-model`, Q8 covers the Case File. The Field Kit is reached only indirectly through Q2. That is
acceptable for a quiz of eight and is recorded as a minor observation, not a defect.

The `explain` for Q8 was rewritten as part of the Case File corrections (section 3).

## 3. Case File fact check (`case-alert-sent-to-everyone.md`)

**Source actually obtained and read:** *Report and Recommendations, Hawaii Emergency Management Agency,
January 13, 2018 False Alert*, a report of the **Public Safety and Homeland Security Bureau**, Federal
Communications Commission, April 2018 — `https://docs.fcc.gov/public/attachments/DOC-350119A1.pdf`
(15,157 words, extracted locally and read in full on the relevant sections). Corroborated by the FCC
Commissioner's statement on its release, `DOC-350128A1.pdf`, April 10 2018.

The State of Hawaii report is cited *inside* the FCC report as: Brigadier General (Ret.) Bruce E. Olivera,
Investigating Officer, *False Ballistic Missile Alert Investigation for January 13, 2018* (Jan. 29, 2018),
hosted at `dod.hawaii.gov` — which confirms the lesson's description of it as the state's own internal
investigation published by the state's Department of Defense.

| Claim in the lesson | Verdict | Evidence |
|---|---|---|
| 13 January 2018, Hawaii, alert on mobile phones and on TV and radio | **confirmed** | FCC report title and findings; alert went out over both WEA and EAS. |
| Message ended "THIS IS NOT A DRILL" | **confirmed** | Alert text quoted in the FCC report's opening. |
| Sent by a HI-EMA employee during an internal drill run at a shift change | **confirmed** | "HI-EMA's midnight shift supervisor begins a no-notice ballistic missile preparedness drill with day shift officers"; "the midnight shift supervisor specifically decided to drill at shift change". |
| Other staff understood it was an exercise; the sender believed it was real | **confirmed** | "While the other warning officers understand that this is a drill, the warning officer at the alert origination terminal believes that this is a real emergency"; the lesson's hedge ("the official reporting records that…") is correct, since the Bureau relayed this via HI-EMA and did not interview the employee. |
| 38 minutes before a correction went out through the same alerting system; social media sooner | **confirmed** | "38 minutes to issue a correction using EAS and WEA", preceded by the first authoritative announcement over social media. |
| FCC investigated through its Public Safety and Homeland Security Bureau and published a report | **confirmed** | Report cover page. |
| The State of Hawaii ran its own internal investigation, published by the state's Department of Defense | **confirmed** | Cited throughout the FCC report as the "HI-EMA Report", hosted on `dod.hawaii.gov`. |
| The drill's wording mixed exercise framing with the live-alert phrase | **confirmed** | The supervisor's recording "blended" the drill script with the live EAS message; "exercise, exercise, exercise" at the start and end with "This is not a drill" in the middle. |
| Test and live options in the same list with similar labels; the confirmation did not state what was being sent | **confirmed** | "the drop-down menu listed the options for an internal 'Test missile alert' together with the 'Missile alert' message on the same screen"; the prompt read "Are you sure that you want to send this Alert?", was identical for test and live, and "does not offer the officer an opportunity to review the message text". |
| The agency's safeguards were insufficient to prevent one person transmitting a false alert statewide | **confirmed** | "HI-EMA lacked procedures to prevent a single person from mistakenly sending a missile alert to Hawaiian public… did not require confirmation from a second warning officer". |
| The agency's own review examined drill supervision and the shift change | **confirmed** | FCC report quoting the HI-EMA Report on both. |
| "The exercise was conducted using the same alert-origination system… with no technical barrier" | **softened** | Over-stated as written: the drill itself was a simulated phone call, and the real finding is about the software. Rewritten to the FCC's own wording — one interface and one log-in for internal test and live alerts, against an industry norm of a separate domain or application with visual cues. |
| "No cancellation template existed… That is the direct cause of the 38 minutes" | **softened** | Two errors. HI-EMA *did* cancel further transmission, at 8:12 a.m.; what did not exist was a prepared correction / "all clear" message and a protocol for one. And the FCC says that absence "contributed to" the delay, not that it caused it. Rewritten to both. |
| "The official investigations did not find a bug… They found a screen, a procedure and safeguards…" | **softened** | True that no software defect was found, but the FCC's stated conclusion is "a combination of human error and inadequate safeguards", and its first factual finding is "the primary human error". The framing was corrected so the lesson does not quietly drop the human-error half. |
| "Both reviews looked past the individual to the safeguards" (Common mistakes) | **softened** | Not supportable: the HI-EMA report records a decade of performance concerns about that employee, and the FCC's first finding is the operator's error. Rewritten to "a *combination* of human error and inadequate safeguards, and only the second half is something you can design", which keeps the teaching point and loses the false claim. |

**No invented numbers, names, quotes or dates survive.** The lesson names no individual, invents no figure, and
quotes only "THIS IS NOT A DRILL", which is verbatim from the alert. Nothing had to be cut, and the case does not
need relabelling as a hypothetical.

## 4. The data model as a contract (`engagement-data-model.md`)

- **Field names and types:** diffed mechanically against section 3 of the bible, table by table and field by field.
  All six tables and all 51 column declarations, including every `CHECK` constraint list, match exactly.
- **Sample rows:** consistent, and verified by execution (section 1).
- **Fictional labelling:** present in the lead callout, in the `### Sample rows (fictional)` heading, and repeated
  in the Recap. Postcodes use the `WX` prefix, which is not a real UK postcode area.
- **The two independent gates:** stated unambiguously, and in four places that reinforce one another — the prose
  under `policy_rules`, the executed example whose output proves `refund_needs_human(…, 40.0)` is `True`, the
  Common mistakes bullet, and the Recap. Quiz Q7 tests it. This is the clearest part of the module.
- The disputed bill's period (Oct–Dec) does not contain the whole 86.5 m³ span (Sep 30 – Jan 5). This is
  **deliberate** and is the point of the lesson's Try it, which states the honest answer is that the split is
  unknown. Not a defect.

## 5. Level and accuracy

The module is pitched correctly for a capable engineer. Nothing teaches Python, HTTP or SQL from zero; the lead
callout of `a-week-in-the-field.md` says so explicitly, and `engagement-data-model.md` assumes the reader can read
a `CREATE TABLE`. Nothing is patronising.

Claims about how real organisations work are kept as craft observations ("every blocker is somebody else's queue",
"the first ticket you take is a precedent") rather than as assertions about named companies or laws. No law,
standard or regulator is described anywhere in the module except the FCC in the Case File, so the compliance-wording
rule does not bite here. No invented statistics: the only figure about the outside world is Kestrel's 1.1 million
accounts, which is labelled fictional in three places.

## 6. Field-lesson rules

| Lesson | Dialogue / email | Good vs bad | Reusable artefact |
|---|---|---|---|
| `a-week-in-the-field` | Email exchange with Maja Thornbury, with her reply | 6-row table | `### The template you can reuse on Monday` — week plan + Friday note |
| `role-boundaries` | Corridor dialogue with Tomasz Brennan | 6-row table | `### The boundary card` |
| `kestrel-water-brief` | Kickoff dialogue with Gaurav Lindqvist | 6-row table | `### The engagement card` |

All three satisfied. The dialogues are realistic — each one has the other party pushing back rather than agreeing,
which is the test these usually fail.

## 7. Field Kit rules (`kit-engagement-one-pager`)

Satisfied in full: `## Goal`, `## Why these two, and not a project plan`, `## How to use it`, a complete filled-in
Kestrel example (one-pager **and** week-one plan, both substantive), a genuinely blank version of **both** — not a
stripped copy but a real template with placeholders and guidance — a ten-item `## Self-check`, and a `## Stretch
goal` with an expected result. 814 prose words plus four template blocks, inside the 800–1500 band.

## 8. Template and length

All seven markdown units render with no `<h1>`, i.e. no `#` title. The five standard lessons follow
`## Why this matters` → `## The idea` → `## Example` → `## Common mistakes` → `## Try it` → `## Recap`, each Recap
with exactly five bullets and each Try it with an **Expected result**. The Case File omits `## Example`, which
matches the house pattern already established by `agentic-ai-engineer/model-as-component/case-telescope-demo-claim.md`
and is therefore not a deviation. The Field Kit and the Interview lesson use their own documented shapes per
`docs/CONTENT_GUIDE.md`.

On length: counting prose including markdown tables and blockquoted dialogue, the five lessons run 1506–2025 words,
above the writer's own reported figures (which exclude tables and dialogue). **I judge none of them padded.** The
overage is almost entirely the good/bad tables and the dialogues that the field-skill rules *require*, plus — in
`kestrel-water-brief` — the cast table and the twelve-week table, which are reference material seventeen later
modules depend on. Trimming any of it would remove the thing that makes the module useful. No trim applied.

## 9. Interview lesson

Twelve `**Q1.**`-style blocks (band is 8–12). Model answers are 4–6 sentences each, all inside the 3–8 band, and
verified mechanically. Progression is sound: definition and rationale (Q1–Q2) → the first week and a concrete
refusal (Q3–Q4) → scoping and success measures (Q5–Q6) → senior judgement about loyalty, money limits, a departing
champion, life after handover, and when to stop an engagement (Q7–Q12). The opening note telling learners to say
plainly that Kestrel is a course project is good practice and should be reused in later interview units.

The flashcard pipeline was verified against the real loader: all twelve cards are generated, and they come from
`interview-fde-role` only.

## 10. Consistency with the bible, and plot discipline

- **Names and pronouns:** all nine cast members match section 2 exactly, including they/them for Noor Abubakar,
  Dev Okonjo and Cal Rutherford. No invented cast member appears anywhere.
- **Identifiers:** the data model's fixed values are internally consistent and referentially sound (section 1).
- **Week-one scope:** verified. The module carries arrival, access, the cast and the data handed over.
- **No `source='smart'` reveal.** Searched the whole module: the string does not appear. The data problem is
  foreshadowed only as "ask who sets them" and Maja's "the answer is not simple", which is the right handling.
- **No `decisions` or `audit_log` table.** Searched: neither appears.
- **No champion resignation reveal.** `kestrel-water-brief` says "Your champion - for now"; the Field Kit flags
  sponsor-and-champion-being-one-person as risk R1. Both are legitimate foreshadowing. One leak was found and
  fixed: interview Q9 said the champion "leaves in week five", which names the week-five beat precisely. Changed
  to "part-way through the engagement".

## 11. Originality

```
node scripts/check-originality.js --fuzzy "<reference A>" "<reference B>" "<reference C>" forward-deployed-engineer
No matching titles.
```

Blocklist scan over the whole module for Larkfield, Harbourline, Joan, Viktor and Rafael: **no hits** (the only
grep match was the ordinary word "resignation"). The titles read in our own voice — "A week in the field, hour by
hour", "The six tables you are handed on day one", "Consultant, solutions engineer, support: where the lines fall"
— and none is a word-swap of a reference title.

## 12. Renders

Server started on port **3917** with `DB_FILE` pointed at a throwaway `.tmp/review/db/review.db`.
`data/dailyai.db` was never opened. **The server was stopped afterwards and the port confirmed closed.**

- The catalog loaded the course without a validation error, which is itself the check that the module JSON, the
  chapter structure and the quiz schema are all valid.
- All eight units appear in the outline with `ready: true` and the right `type` (`lesson` ×6, `task` for the Field
  Kit, `quiz` for the Check).
- All seven markdown units render to HTML: 12.9–21.0 KB each, every `<figure class="diagram">` emitted as inline
  `<svg>` (5 diagrams), tables and `<pre>` blocks intact, no `<h1>`.
- The quiz loads with its eight questions through the catalog's `validQuiz`, which range-checks every `answer`
  index.
- Flashcards: 12, all from `interview-fde-role`.
- 360 px: the shared stylesheet gives `.prose figure.diagram svg { width: 100%; height: auto; }` and
  `.prose table { display: block; overflow-x: auto; }`, so the 760-unit viewBox diagrams scale down and the wide
  good/bad tables scroll rather than breaking the layout. No lesson introduces a construct that escapes those rules.

## 13. `npm test`

Passes, exit code 0.

---

## Fixes applied directly

| File | Change |
|---|---|
| `case-alert-sent-to-everyone.md` | "did not find a bug" → "did not find a software defect… a combination of human error and inadequate safeguards", so the FCC's stated conclusion is not half-quoted. |
| `case-alert-sent-to-everyone.md` | "The drill and the live system were not separated" rewritten to the FCC's actual finding: one interface and one log-in for test and live alerts, versus the industry norm of a separate domain or application. |
| `case-alert-sent-to-everyone.md` | "No cancellation template existed… direct cause of the 38 minutes" corrected: HI-EMA did cancel retransmission at 8:12 a.m.; what was missing was a prepared *correction* message and a protocol, which the FCC says *contributed to* the delay. |
| `case-alert-sent-to-everyone.md` | Diagram `<desc>` and the fourth box relabelled to match ("no correction", "contributed to the thirty-eight minutes"). |
| `case-alert-sent-to-everyone.md` | Common mistakes: "Both reviews looked past the individual to the safeguards" → "a *combination* of human error and inadequate safeguards, and only the second half is something you can design". |
| `case-alert-sent-to-everyone.md` | Common mistakes: "The 38 minutes happened because…" → "Part of the 38 minutes was spent because…". |
| `case-alert-sent-to-everyone.md` | Recap bullet 3 rewritten to match the corrected findings. |
| `check-fde-role.json` | Q8 `explain` rewritten to match: no software defect but a combination of human error and inadequate safeguards; "contributed to the thirty-eight minutes" rather than "is why". Answer index unchanged. |
| `a-week-in-the-field.md` | "on site Mondays to Thursdays until mid-March" → "until early April", to match the engagement dates (12 Jan – 3 Apr 2026) fixed in the Field Kit. |
| `engagement-data-model.md` | "an email at 08:31 the next working day" → "the following Monday": the bill is issued Wed 7 Jan 2026 and the contact is dated Mon 12 Jan 2026. |
| `interview-fde-role.md` | Q9: champion "leaves in week five" → "leaves part-way through the engagement", to stop the module telegraphing the week-five plot beat. |

All checks were re-run after the edits: the Python block still produces the lesson's exact output, the quiz JSON is
valid, all eight units still load and render, and `npm test` passes.

## Problems remaining

None blocking.

**Minor, for the writer or a later pass:**

1. The quiz does not test the Field Kit directly. If a ninth question is ever added, the one-pager's rules (a
   problem sentence containing no solution; a target left blank until the baseline exists) are the natural target.
2. Five lessons sit above 1500 words once tables and dialogue are counted. Deliberately not trimmed, for the
   reasons in section 8, but the orchestrator should decide whether to relax the stated band for field modules
   rather than have every later writer rediscover the same tension.
3. `kit-engagement-one-pager.md` risk R2 says "profile real rows in week 3", while the twelve-week plan puts the
   data work in week 4. Both are defensible (R2 is a mitigation that deliberately pulls the work earlier), so it
   was left alone, but module 10's writer should not read week 3 as canonical.

## For the final report

- **Case File source to cite:** FCC Public Safety and Homeland Security Bureau, *Report and Recommendations,
  Hawaii Emergency Management Agency, January 13, 2018 False Alert*, April 2018, with the State of Hawaii
  Department of Defense's own internal investigation (29 Jan 2018) as the second source.
- **Code blocks to re-check on a machine with more packages installed:** none. This module is stdlib-only.
