# Independent review: `forward-deployed-engineer` / `fde-toolkit`

Reviewer subagent, module 2 of 18 own modules. The writer's notes
(`forward-deployed-engineer-fde-toolkit-notes.md`) were read as a set of **claims**; every one below was
re-derived from the files or from the primary source. Scratch under `.tmp/review-toolkit/`.

**Verdict: pass**, with the minor items below for the orchestrator. Nothing blocking was found inside this
module. One blocking item exists in the repository, caused by a *different* module (see §9).

---

## 1. Code: run, not read

All **38** fenced blocks extracted independently (`.tmp/review-toolkit/extract.py`), counts matching the writer's:
16 `python`, 8 `text`, 7 `json`, 6 `powershell`, 1 `dockerfile`.

### Lesson Examples - all four run, all four byte-exact

Each was run with `python -I` in an empty working directory and diffed against its `Output:` block.

| Block | Result |
|---|---|
| `python-sql-http-floor` (sqlite3 + `httpx.MockTransport`) | **run**, output identical |
| `service-and-staff-screen` (FastAPI `TestClient`, no port opened) | **run**, output identical |
| `config-environments-secrets` (stdlib only) | **run**, output identical |
| `containers-and-cloud-floor` (stdlib only) | **run**, output identical |

The only diff in all four was the absent trailing newline, which is an artefact of markdown fencing.

### The Build's project - rebuilt from the lesson's own blocks and run

`.tmp/review-toolkit/rebuild.py` writes the **19 files** named by `### <path>` headings (12 Python + 6 JSON +
`requirements.txt`) into a clean tree, with no reference to anything the writer left behind.

- `python -m pytest tests -q` → **35 passed**. Confirmed.
- All four test files run as plain scripts (`python tests/test_x.py`) → all `ok`. The `test_db.py` listing in the
  lesson matches the real run **line for line**, in order.
- `/health` was fetched from the rebuilt service and compared with the lesson's `json` block: **equal, including
  key order**.
- Re-ran all of the above after my own edits: still 35 passed, still byte-equal.

### Parse-only blocks: none, confirmed

Nothing in the module needs an uninstalled package. Installed versions on this machine satisfy every pin:
`fastapi 0.115.7`, `httpx 0.28.1`, `pytest 8.3.5`, and **`uvicorn 0.34.0`** - which closes the one pin the writer
flagged as unverified. `uvicorn==0.34.*` is good. No `pip install` was run. The `dockerfile` block is labelled
"Reference only" in its first line and carries a placeholder digest; correct.

API usage checked against the pinned versions: `httpx.Client(proxy=...)` is the 0.28 spelling (not the removed
`proxies=`); `--factory` is correct for a `create_app` with no module-level `app`; `anthropic-version:
2023-06-01` is a real header. No invented API found. No named model id anywhere - only `"a-model-id"` and
`"some-model-id"` placeholders, so nothing here can age into a wrong claim.

### Network

Static: the only `httpx.Client` calls in the package are inside `OpenAIAdapter.complete` and
`AnthropicAdapter.complete`, neither of which any test enters. Dynamic: the full suite was re-run with
`socket.getaddrinfo` and `socket.create_connection` replaced by a raising stub - **35 passed**. Nothing reaches
the network.

### Keys

No key, real or fake-looking, appears in any unit - prose, code, JSON or output. Grepped for `sk-*`, `AKIA`,
`xoxb-`, `Bearer <literal>` and assignment-shaped `api_key = "..."`: zero hits. `_HttpAdapter.__init__` stores
`name`, `model`, `timeout_s`, `proxy_url` and **no key**; `_key()` reads `os.environ` into a local at call time.
Verified by reading the class, not the docstring.

---

## 2. The `waterline/` public API as a seventeen-module contract

**Assessment: it is a good contract and I would build on it unchanged.** It is better than it needed to be in
three specific ways: `create_app(settings, model)` takes both injectables, so every later module can test without
touching the environment; `build_model` is the single provider decision point; and `TABLES`/`SCHEMA` are data, so
module 11 and 13 can extend without editing a function.

### Six tables vs bible §3 - checked field by field

`accounts`, `meter_readings`, `bills`, `contacts`, `work_orders`, `policy_rules`: **every field present, in the
bible's order, with the bible's types and CHECK constraints. No extra column anywhere.** `amount_gbp` is `REAL`
✓. `value_m3` documented as a cumulative face ✓. Dates `DATE`, moments `TIMESTAMP`, flags `INTEGER` ✓. The three
added `CREATE INDEX` statements add no columns and are fine. `decisions` and `audit_log` appear nowhere.

### The two independent gates

`db.refund_needs_human(rule, amount_gbp)` checks `requires_human` **first and alone**, and only then the
`max_refund_gbp` ceiling in pence. `test_the_two_policy_gates_are_independent` pins all four cases:

```
dispute, £10   -> True   (flag alone; POL-REF-02 has requires_human = 1)
leak,    £40   -> False  (neither gate)
leak,    £260  -> True   (ceiling alone; POL-LEAK-01 has requires_human = 0)
leak,    £250  -> False  (exactly at the ceiling)
```

Exactly-at-the-ceiling returning `False` is the right call for a `max_refund_gbp` ("above the ceiling needs a
human"), and seeding `POL-LEAK-01` with `requires_human = 0` is what makes the second gate testable at all. This
is the single best decision in the Build. Interview Q4 restates it correctly and explicitly refuses the
"refunds over £75 need approval" misreading.

### Money

`pence()` is the only converter; `test_money_is_compared_in_pence_never_with_equals` pins `0.1 + 0.2`. Grepped
the whole module for `amount_gbp ==` and `== ... amount_gbp`: **zero hits**.

### Names later writers might trip over - my read

- `refund_needs_human` and `pence` living in `db.py` is the right pragmatic call for week two, and the docstring
  names `waterline/policy.py` and "the same signature". **Module 11's writer must move, not reinvent.** Already
  in the writer's notes; repeated here because it is the one thing most likely to be re-implemented.
- `ChatModel` is `@runtime_checkable` with a **data member** (`name`). `isinstance` works; `issubclass` against a
  protocol with a non-method member raises `TypeError`. Later writers should use `isinstance`. Minor, noted only.
- `build_model(settings, ...)` has no annotation on `settings` (house style wants one everywhere). Minor.
- `init_db` seeds only when **all six** tables are empty. A later module that adds its table to `TABLES` changes
  that condition. Worth a line in module 11's notes.
- `_insert` takes its column list from `rows[0]`, so a seed file with heterogeneous keys would silently truncate.
  Fine for six hand-written files; worth knowing before module 10 generates seeds.

### `/api/model/selftest`

Described in the Build as "a wiring check, not a feature", and the docstring repeats it. Good - module 9 will not
mistake it for the drafting endpoint.

---

## 3. Case File: every factual claim against the primary source

**Source obtained independently.** I did not use `.tmp/check-toolkit/sec-order.txt`. The PDF was fetched from
`https://www.sec.gov/litigation/admin/2013/34-70694.pdf`, extracted locally with `pdftotext -layout` to
`.tmp/review-toolkit/sec/order.txt` (850 lines), and read in full. The caption confirms Release No. 70694 /
October 16, 2013 / File No. 3-15570.

| Claim in the lesson | Verdict | Where in the order |
|---|---|---|
| 1 August 2012, Knight Capital Americas LLC, SMARS order router | **confirmed** | ¶1, ¶11 |
| 212 small retail orders received from its customers | **confirmed** | ¶1, ¶17 |
| millions of child orders | **confirmed** | ¶1, ¶17 |
| over 4 million executions in 154 stocks, more than 397 million shares | **confirmed** | ¶1 |
| approximately 45 minutes | **confirmed** | ¶1 ("45-minute period"), ¶17 ("approximately 45 minutes") |
| ~$3.5bn net long in 80 stocks, ~$3.15bn net short in 74 stocks | **confirmed** | ¶1, ¶17 |
| lost over $460 million | **confirmed** | ¶1, ¶10 |
| settled; Offer of Settlement; consented without admitting or denying | **confirmed** | §II |
| censured; $12,000,000 civil money penalty | **confirmed** | §IV.B, §IV.C |
| RLP scheduled to commence 1 August 2012 | **confirmed** | ¶12 |
| Power Peg discontinued "many years earlier"; remained present and callable | **confirmed** (the order's own words) | ¶13 |
| the new code repurposed a flag formerly used to activate Power Peg | **confirmed** | ¶13 |
| in 2005 the cumulative quantity function was moved earlier in the sequence, and Power Peg was not retested | **confirmed** | ¶14 |
| "seven years earlier" (2005 → 2012) | **confirmed** by arithmetic from ¶14 | ¶14 |
| deployment staged beginning 27 July 2012, on a limited number of servers on successive days | **confirmed** | ¶15 |
| **the block quotation** | **confirmed verbatim, word for word** | ¶15 |
| no second technician review of this deployment | **confirmed** | ¶15 and ¶26 ("Knight did not require a second technician to review code deployment in SMARS") |
| no one realised Power Peg had not been removed from the eighth server, nor the new code added | **confirmed** | ¶15 |
| Knight had no written procedures requiring such a review | **confirmed** | ¶15, ¶26 |
| the seven correct servers processed orders correctly; the eighth triggered Power Peg | **confirmed** | ¶16 |
| 97 BNET reject e-mails, from approximately 8:01 a.m. ET, before the 9:30 a.m. open, "Power Peg disabled" | **confirmed** | ¶19 |
| not designed as system alerts; personnel generally did not review them; not acted on before the open, not used to diagnose after | **confirmed** | ¶19 |
| no control comparing orders leaving SMARS with those entering; no procedure to halt SMARS in response to its own aberrant activity | **confirmed** | ¶21 |
| PMON post-execution; relied entirely on human monitoring; no automated exposure alerts; did not display limits; delayed in high-volume events | **confirmed** | ¶25 |
| no supervisory procedures for incident response; system kept sending while staff searched | **confirmed** | ¶27 |
| **Knight uninstalled the new code from the seven correct servers, which made it worse** | **confirmed** | ¶27, almost verbatim |
| Rule 15c3-5(b) technology-governance finding | **confirmed verbatim** | ¶9.D |

**Nothing was cut.** One claim was **softened / completed** by me, under the style file's "do not half-quote a
conclusion" rule: the lesson said the Commission found Knight violated Rule 15c3-5 "including that..." and then
gave only the technology-governance limb. The order finds **six** violations (¶9.A-F) and, separately, Regulation
SHO Rules 200(g) and 203(b). I replaced that sentence with one that states all six, names the five this module
does not teach, then takes the sixth (including its second limb on incident response, which the lesson's own
"The response made it worse" paragraph already relies on). The Recap's "imposed a $12,000,000 penalty under the
market access rule" became "imposed a $12,000,000 civil money penalty", since the penalty is not attributable to
that one rule alone.

No individual is named, matching the order, which does not name the technician. No figure in the lesson is
absent from the order. **This is the most accurate Case File I have checked on this course.**

**Length.** Before my edits: ~1664 prose words against a 900-1500 band. My accuracy fix added the six-count
finding, and I trimmed back ~55 words of genuine flourish ("A few lines of logic, worth nothing unless they are
run", a redundant clause in the dormant-code paragraph, two sentence joins in `Why this matters`). It now sits at
~1735. **My judgement: this is not padding.** Every paragraph is either a sourced finding or a named engagement
lesson, and the overage is the price of the accuracy rules, which the style file makes non-negotiable and the
length band explicitly subordinate to. Module 1's Case File is at 1605 by the same method. If the orchestrator
wants the band held, the honest cut is one of the five bold engagement-lesson paragraphs, not the findings.

---

## 4. Quiz: all eight re-derived before reading the key

I answered each from the lesson text, then compared.

| # | My answer | Stored | Agree | Note |
|---|---|---|---|---|
| 1 | 2 | 2 | yes | The stem's body literally says "host not in allow list", so the network reading is forced. Option 1 is the real misconception. Clean. |
| 2 | 0 | 0 | yes | Profiling over the diagram. Option 1 (write access) is the named anti-pattern. Clean. |
| 3 | 3 | 3 | yes | "Escape every value at render" - matches `render._cell`, which escapes every cell. Option 1 is the near-miss the lesson argues against by name. Clean. |
| 4 | 1 | 1 | yes | Option 0 overstates ("always faster"), option 3 is inverted. Clean. |
| 5 | 3 | 3 | yes | Matches `load_settings` collecting all problems. Option 1 is defensible general engineering; the `explain` names why this module rules otherwise. Acceptable, flagged below. |
| 6 | 0 | 0 | yes | Rotate. Option 2 is the plausible near-miss; the `explain` gives the discriminator. Clean. |
| 7 | 2 | 2 | yes | Option 1 ("temporary stub") is the common wrong model and is contradicted in the Build. Clean. |
| 8 | 1 | 1 | yes | **Checked against the order itself, not the lesson.** Option 0 is false: the *new* RLP code had no defect; the defective code was the superseded Power Peg. Option 3 ("no staging environment") is not a finding - the deployment *was* staged. Clean. |

Every `explain` was read against the option it points at; all eight agree, and each explains why the wrong
options are wrong. No trick questions. No "all of the above". No negation in a stem. No question depends on a
later module. **Answer positions `[2,0,3,1,3,0,2,1]`**: each index used exactly twice, no two adjacent repeats -
a good spread, and better than module 1's first draft. Per the orchestrator's ruling, no Field Kit coverage is
required before module 8, so the Build + Case File coverage here is correct. The deliberate choice not to test
the `optional` deep dive is right and I endorse it.

Only nit: **Q5** is the one question with a second defensible answer in the abstract. The stem asks "What should
happen?" and option 1 (fail fast on the first problem) is a position a real engineer holds. The `explain`
resolves it by cost-on-site rather than by taste, which I think is enough. Left as is.

---

## 5. Level and accuracy

Correct pitch throughout. Lesson 1 opens by stating it does **not** teach Python, SQL or HTTP and then delivers
on that: the SQL content is profiling an inherited schema, and the HTTP content is proxy/allow-list/407-vs-403
semantics. Nothing teaches from zero.

`containers-and-cloud-floor` is the unit I pushed hardest on and it holds up. It is organised as four questions
a client's architect asks, with the answer that works for each - supply chain, network exposure, blast radius,
update and rollback - plus a "what you do not need to become" section that explicitly refuses Helm, cluster
design and service meshes. That is a deep dive, not a container tutorial. The compliance wording is right: it
says to describe options and **check with the client's legal team**, which matches the brief's rule.

The credential-email sequence in lesson 3 is the other standout: five numbered steps and a complete email to
Noor that a real engineer could send unchanged, and which does not pre-empt the week-six review.

---

## 6. Template, bands, devices

**Headings.** Four lessons: the six standard headings, in order, no `#` title, two-to-four `###` inside `The
idea`/`Example` ✓. Case File: five sections, no `## Example` ✓. Build: the nine Build headings in order ✓ (I
renamed `## Files this Build adds` to the style file's `## Files this Build adds or changes`, since this is the
Build that sets the precedent for seventeen more). Interview: no `Before you start`, two intro paragraphs
including the evidence note ✓.

**Shape details.** Every lesson `Recap` is 5 bullets, Case File 4 (band 3-5) ✓. `Common mistakes` 5-7 bullets ✓.
Every lesson has exactly one `**Expected result:**` ✓. One `<figure class="diagram">` maximum, `viewBox` width
760, classes only, `<title>` + `<desc>` present and descriptive, no `figcaption` ✓. `## The full code` lists
every path from the file tree, in the same order - checked programmatically; all 19 present.

**Bands** (prose only, excluding code, figures, tables, the standing blockquote):

| Unit | Words | Band | |
|---|---|---|---|
| `python-sql-http-floor` | ~1461 | 900-1500 | ok |
| `service-and-staff-screen` | ~1462 | 900-1500 | ok |
| `config-environments-secrets` | ~1500 | 900-1500 | ok, at the line |
| `containers-and-cloud-floor` | ~1539 | 900-1500 | ~39 over, same overshoot module 1 recorded |
| `case-deploy-missed-one-server` | ~1735 | 900-1500 | over; see §3 |
| `build-waterline-skeleton` | ~1923 | 1200-2000 | ok |
| `interview-fde-toolkit` | ~2052 | 1400-2400 | ok |

**Devices.** Within caps. At most one not-X-but-Y per unit (one found, in the deep dive). No section-opening
rhetorical questions. No em or en dashes and no smart quotes anywhere - checked by codepoint. Banned-word sweep
found one hit (`simply`), now removed.

**Maxim cap - the one device question I would raise.** The Case File's `What this means` section is five bold
lead-in paragraphs, and as written four of them are coined aphorisms ("A release is a count, not an action",
"Never give a flag a second meaning", "Dormant code on a production machine is live code", "Messages nobody is
paid to read are not warnings"), against a cap of two new maxims per module. The Case File format *requires*
bold lead-ins, so the shape is not optional - but their register is. I flattened the first to "Count the
instances; do not assume them", which also removed its not-X-but-Y. The remaining three are good and I left
them, but the orchestrator should know the module is at or just over the maxim cap, and module 3's writer should
coin none.

---

## 7. Plot discipline - verified by searching

Week one to two only. Searched rather than trusted:

- `source='smart'`: the string `smart` appears **twice in the whole module**, both times inside the bible's own
  `CHECK (source IN ('customer','smart','visit','estimate'))`. No seeded reading uses it; nothing says what sets
  `source`. The week-four problem is intact.
- `decisions` / `audit_log` as tables: **absent**. The word "decisions" appears three times, all ordinary English
  ("hosting decisions", "decisions do not live in the screen").
- Gaurav Lindqvist: one mention, wanting to see something next week. **No resignation, no hint of one.**
- Tomasz Brennan: **does not appear.** No scope dispute.
- Noor Abubakar: four mentions, all future tense about week six ("a question you will answer in the security
  review"), which is set-up the plot table explicitly permits.
- Eleni Marchetti: one mention, as the owner of the £75 limit, consistent with module 1.
- Dev Okonjo, Maja Thornbury: consistent with their one-liners.

One soft note: the deep dive opens with "Somewhere around week six at Kestrel Water you will be in a room with
an architect you have not met" - a scene-setting paragraph rather than the "one clause at most" the style file
allows for a forward reference, and it introduces an unnamed Kestrel architect who is not in the cast. It names
no plot beat and invents no named person, so I left it, but it is the single place this module leans furthest
forward. Minor.

---

## 8. Consistency with module 1, the bible and the cast

Pronouns correct everywhere: Noor **they**, Dev **they**. No module re-introduces the cast with a pronoun gloss,
which is right - that belongs to module 1's table only.

All of module 1's canonical identifiers are reused unchanged. The new rows are internally consistent: the three
bills whose periods have two seeded readings have `consumption_m3` equal to the difference of those readings
(86.5, 23.5, 18.5), and the two earlier-period bills have no second reading to derive from, which is correct and
not a defect. (The writer's notes say "every seeded bill" derives this way; that is a small overstatement in the
notes, not in the content.)

Every date falls inside **12 Jan - 3 Apr 2026** and the contact timestamps are Monday 12 January, correct
weekday. Postcodes are `WX` only. Fictional hosts use `.invalid` (RFC 2606), so nothing can resolve.

**Ifeoma Vasquez** (they/them, Head of IT Operations and Change) is not mentioned, and nothing in the module
contradicts them - no one else is given that role, and change management is referred to without an owner.

Vocabulary: "the engagement", never "the project" (for Ostrava's work). "Ostrava" on second reference. "Waterline
Assist". Checked.

---

## 9. Originality, renders, `npm test`

**Originality.** `node scripts/check-originality.js --fuzzy <ref A> <ref B> <ref C> forward-deployed-engineer` →
**"No matching titles."** Blocklisted names (Larkfield, Harbourline, Joan, Viktor, Rafael): zero hits. The SEC
Knight Capital order is not the incident either reference pairs with an engineering-floor module.

**Renders.** Server started on spare port **5191** with `DB_FILE` pointed at
`.tmp/review-toolkit/srv/review.db`. `data/dailyai.db` was never opened and its mtime is unchanged (20 Nov).
The course item lists all eight units with `ready: true`, the right `type` for each, and `optional: true` only
on `containers-and-cloud-floor` - matching `course.json`. All eight render: six prose units with their expected
`<h2>` counts, 29 `<pre>` blocks in the Build, four diagrams surviving as live `<svg>` (no escaped markup, `<pre>`
tags balanced), the quiz exposing 8 questions of 4 options with an `explain` on each, and the Interview lesson
producing **12 flashcards** through the practice generator (course total 24, i.e. module 1's 12 plus these).
Narrow-viewport check: zero unbreakable tokens of 46+ characters outside `<pre>`/`<svg>` in any unit, so nothing
forces horizontal page scroll at 360 px; code scrolls inside its own `<pre>` as elsewhere on the site.
**The server was stopped and port 5191 confirmed free.**

**`npm test` → 156 pass, 1 fail.** The failure is **not this module** and I did not touch it:

```
not ok 37 - content/courses holds the seven catalogue courses, in order, with valid outlines
   error: 'shared lessons are readable in the FDE course'   (test/courses.test.js:39)
```

The assertion is `fde.chapters.every((u) => u.module.startsWith('fde-'))`. It now fails because
`content/courses/forward-deployed-engineer/finding-the-problem/` has a written lesson
(`field-notes-model-and-retrieval`), and module 8's fixed id in the brief is `finding-the-problem`, which does
not carry the `fde-` prefix. **This is a blocking repo-level issue for the orchestrator**: the brief's module
table fixes thirteen non-`fde-` module ids (modules 8-20), so this assertion will fail for all of them. The test
needs updating to match the brief - which is outside this review's write isolation. The same failure is present
before and after my edits; `fde-toolkit` contributes nothing to it.

---

## 10. What I changed directly

All inside `content/courses/forward-deployed-engineer/fde-toolkit/`. The Build was rebuilt and re-run after every
code edit: **still 35 passed, all four files still run as plain scripts, `/health` still byte-equal.**

1. **`config.py`: the key refusal did not do what the lesson says it does.** The loop read
   `for name in ("WATERLINE_API_KEY", "OPENAI_API_KEY", "ANTHROPIC_API_KEY"): if name in src and
   name.startswith("WATERLINE_")`. The second condition makes the two provider names dead entries, and the whole
   thing only ever matched the literal `WATERLINE_API_KEY` - while the Build's prose claims "anything called
   `WATERLINE_*KEY*` is rejected". `WATERLINE_OPENAI_KEY` was accepted silently. Replaced with a scan of every
   variable for a `WATERLINE_` prefix plus `KEY`, `SECRET`, `TOKEN` or `PASSWORD`. Verified: all four of
   `WATERLINE_OPENAI_KEY`, `WATERLINE_DB_PASSWORD`, `WATERLINE_API_KEY`, `WATERLINE_SECRET` are now rejected, and
   `OPENAI_API_KEY` in the environment is still correctly left alone. The prose was widened to match the code.
   This matters because sixteen later modules inherit this refusal as a security claim.
2. **`api.py`: the HTML error handler interpolated `exc.detail` unescaped** - in a module whose lesson 2 teaches
   "escape every value at the point of rendering" and whose quiz keys a question on it. Today's details are
   literals, so it is not a live hole, but it is a hole waiting for the first later module that raises an
   `HTTPException` carrying a contact id or a customer string. Added `from html import escape` and wrapped it.
3. **Case File**: the Rule 15c3-5 finding now states all six violations before taking the technology-governance
   limb, and the Recap no longer attributes the $12m penalty to that one rule (see §3).
4. **Case File**: trimmed ~55 words of flourish and flattened one coined maxim (see §3, §6).
5. **Build**: `## Files this Build adds` → `## Files this Build adds or changes`, the style file's heading.
6. **`service-and-staff-screen.md`**: removed the banned word `simply`.
7. **`python-sql-http-floor.md`**: added the missing `Before you start` link-out,
   `[Python for AI](#/item/python-for-ai)`, for the three things the lesson refuses to re-teach.
8. **Lessons 2 and 4**: shared modules were named by title; the style file says name the number. Now "module 5,
   which is shared" and "module 6, which is shared".

## 11. Remaining problems

**Blocking (repo, not this module)**

- `test/courses.test.js:39` fails because module 8's id has no `fde-` prefix. See §9. Orchestrator to fix; it is
  outside this review's write isolation and will block every remaining FDE module.

**Minor (this module)**

- The Case File is ~235 words over its band. My judgement is that this is source attribution, not padding (§3).
  Orchestrator's call whether to cut one engagement-lesson paragraph.
- The module sits at or just over the two-new-maxims cap (§6). Module 3's writer should coin none.
- `containers-and-cloud-floor` opens with a week-six scene-setting paragraph rather than a one-clause forward
  reference, and introduces an unnamed Kestrel architect (§7).
- `build_model(settings, ...)` lacks a type annotation on `settings`, against the house rule of hints everywhere.
- Quiz Q5 has a second defensible answer in the abstract; the `explain` resolves it (§4).
- The writer's notes say every seeded bill's `consumption_m3` is a difference of two seeded readings. Three of
  five are; the other two are earlier periods with no second reading. The **notes** overstate it, not the
  content. Worth correcting in the notes so module 10's writer is not surprised.
- `init_db` seeds only when all six tables are empty, and `_insert` derives columns from `rows[0]`. Both are fine
  now and both are worth a line in module 10's and 11's notes (§2).
