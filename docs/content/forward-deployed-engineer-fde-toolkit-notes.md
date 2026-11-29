# Module notes: `forward-deployed-engineer` / `fde-toolkit`

Stage 2 (writing), module 2 of 18 own modules: **The Field Engineer's Toolkit**. This module carries the
**foundational Build**, so the `waterline/` shapes fixed here are a contract for the seventeen modules that
follow. House style is inherited from module 1 (`fde-role`) and from
`docs/content/forward-deployed-engineer-fde-role-notes.md`; nothing in those decisions was changed.

## Files written

| Unit | File | Type | Prose words |
|---|---|---|---|
| 1 | `python-sql-http-floor.md` | lesson | 1474 |
| 2 | `service-and-staff-screen.md` | lesson | 1477 |
| 3 | `config-environments-secrets.md` | lesson | 1519 |
| 4 | `containers-and-cloud-floor.md` | lesson (deep dive, `optional: true`) | 1514 |
| 5 | `case-deploy-missed-one-server.md` | lesson (Case File) | 1683 |
| 6 | `build-waterline-skeleton.md` | task (Build) | 1945 + 18 full source files |
| 7 | `check-fde-toolkit.json` | quiz | 8 questions |
| 8 | `interview-fde-toolkit.md` | lesson (Interview) | 12 Q&A blocks, 2030 |

"Prose words" excludes `<figure class="diagram">` blocks, fenced code and output blocks, and markdown tables,
counted by the same method module 1 used (`.tmp/check-toolkit/wc.py`). On that measure:

- Four lessons land 14-19 words over 1500. Module 1 recorded the same overshoot and the orchestrator's band is a
  guideline; trimming further would have cost either the failure-ladder material or a Common mistakes entry.
- **`case-deploy-missed-one-server.md` is 1683, about 180 over.** This is a deliberate deviation. The Case File
  is held to a factual standard that requires naming the source formally, stating the settled nature of the
  proceeding, and quoting the order's findings at enough length that they cannot be mistaken for our paraphrase.
  It was cut twice (from 1887) and the remaining length is almost entirely the findings themselves. For
  comparison, module 1's Case File measures 1605 by this same script.
- The Build is 1945 against a 1200-2000 band.
- The Interview lesson is 12 Q&A blocks, which is the allowed maximum; the brief's length band does not apply to it.

## The `waterline/` contract this module fixes

Later Builds extend this package and **may only use what is here**. Nothing below should be renamed without a
note in this file.

```
waterline-project/
  requirements.txt            fastapi==0.115.*  httpx==0.28.*  uvicorn==0.34.*  pytest==8.3.*
  waterline/
    __init__.py               __version__ = "0.1.0"
    config.py
    models.py
    db.py
    api.py
    data/                     accounts.json meter_readings.json bills.json
                              contacts.json work_orders.json policy_rules.json
    screen/
      __init__.py
      render.py
  tests/
    _support.py  test_config.py  test_models.py  test_db.py  test_api.py
```

### Public API (the names later modules depend on)

**`waterline.config`**

| Name | Shape |
|---|---|
| `ENVIRONMENTS` | `("local", "staging", "prod")` |
| `PROVIDERS` | `("fake", "openai", "anthropic")` |
| `PACKAGE_DIR`, `DEFAULT_SEED_DIR` | `Path`; the seed directory defaults to `waterline/data` |
| `ConfigError(RuntimeError)` | raised once at start-up, message lists **every** problem |
| `Settings` | frozen dataclass: `env, db_file: Path, seed_dir: Path, provider, model, timeout_s: float, proxy_url: str \| None`; property `is_prod`; method `summary() -> str`. **No key field, ever.** |
| `load_settings(environ=None) -> Settings` | reads `WATERLINE_ENV`, `WATERLINE_DB`, `WATERLINE_SEED_DIR`, `WATERLINE_PROVIDER`, `WATERLINE_MODEL`, `WATERLINE_TIMEOUT_S`, and `HTTPS_PROXY`/`https_proxy` |

Two refusals are enforced and tested: `prod` + `provider=fake`, and any `WATERLINE_*KEY*` variable.

**`waterline.models`**

| Name | Shape |
|---|---|
| `Message(role, content)` | frozen dataclass, validates `role in {"system","user","assistant"}`, `.as_dict()` |
| `ChatModel` | `@runtime_checkable Protocol`: attribute `name: str`, method `complete(messages: Sequence[Message]) -> str` |
| `ScriptedModel(replies, name="scripted")` | replays in order, records `calls: list[list[Message]]`, property `spent`, raises `ScriptExhausted` |
| `ScriptExhausted`, `MissingCredential` | both `RuntimeError` |
| `OpenAIAdapter`, `AnthropicAdapter` | `(model, *, timeout_s=20.0, proxy_url=None)`; refuse construction without `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`; key read in a local inside `_key()`, never stored on `self` |
| `build_model(settings, *, script=None) -> ChatModel` | the one place a provider is chosen |

**`waterline.db`**

`TABLES` (the six, in load order), `SCHEMA`, `connect(db_file)`, `create_schema(conn)`, `table_counts(conn)`,
`load_seeds(conn, seed_dir)`, `init_db(settings)`, `open_contacts(conn, limit=50)`, `get_contact(conn, id)`,
`get_account(conn, id)`, `bills_for(conn, account_id, limit=4)`, `readings_for(conn, meter_id, limit=4)`,
`rule_for_topic(conn, topic)`, `pence(amount_gbp) -> int`, `refund_needs_human(rule, amount_gbp) -> bool`.

**`waterline.screen.render`**: `CSS`, `page(title, body_html, env)`, `contact_list(rows)`,
`contact_detail(contact, account, bills, readings)`, private `_cell(value)` which escapes everything.

**`waterline.api`**: `SELFTEST_PROMPT`, `create_app(settings=None, model=None) -> FastAPI`. **There is no
module-level `app`** - uvicorn is run with `--factory`. Routes: `GET /health`, `GET /api/contacts`,
`GET /api/accounts/{account_id}`, `GET /api/model/selftest`, `GET /static/staff.css`, `GET /`,
`GET /contacts/{contact_id}`.

**`tests/_support`**: `temp_settings(**overrides)` (throwaway database under `tempfile.mkdtemp`) and
`run_as_script(namespace)`. No pytest fixtures anywhere, so every test file also runs as a plain script. Each
test file starts with a two-line `sys.path` bootstrap, which is why plain-script runs work from any directory.

### Decisions later modules must respect

1. **One connection per request.** `create_app` seeds once and closes; routes use a `session()` context manager.
   A SQLite connection belongs to the thread that opened it - sharing one across FastAPI's threadpool fails.
2. **`refund_needs_human` lives in `db.py` for now** and is documented in its docstring as moving to
   `waterline/policy.py` in module 11 **with the same signature**. Module 11's writer should move it, not
   reinvent it.
3. **Two independent gates**, as module 1 fixed them. `POL-REF-02` has `requires_human = 1`; `POL-LEAK-01` has
   `requires_human = 0` with a `max_refund_gbp` of 250.00, which is what makes the second gate testable on its
   own. `test_the_two_policy_gates_are_independent` pins all four cases including exactly-at-the-ceiling.
4. **Money is compared in pence**, never with `==`. `db.pence()` is the only converter.
5. **`/api/model/selftest` is a wiring check, not a feature.** It is explicitly described that way in the lesson
   so module 9 does not treat it as the drafting endpoint.
6. **No key, no network, no `.env`.** The only credential path in the package is `os.environ` inside
   `_HttpAdapter._key()`, and no test exercises it.

### Fixed identifiers added here (beyond module 1's)

Module 1's canonical values are reused unchanged (`KW-100417`, `PRM-88213`, `MTR-4471902`, readings 9001/9002,
`BIL-2025-00881`, `BIL-2026-00214`, `CNT-20260112-0831`, `WO-10233`, `POL-REF-02`). New fictional rows:

| Thing | Value |
|---|---|
| Account | `KW-100982` / `PRM-90114` / "R. Oyinlola" / 3 Cawdor Gardens / `WX7 5HN` / `MTR-4471955` / **`vulnerable_flag` 1** / opened 2015-08-19 |
| Account | `KW-101330` / `PRM-91077` / "T. Kaminska" / 41 Brackenhoe Way / `WX8 1PR` / `MTR-4472310` / opened 2022-11-30 |
| Readings | 9003 1180.0 `visit`/`ok`; 9004 1203.5 `customer`/`ok`; 9005 77.5 `estimate`/**`suspect`**; 9006 96.0 `visit`/`ok` |
| Bills | `BIL-2025-00904` (21.0 m3, £70.45, paid), `BIL-2026-00237` (23.5 m3, £78.90, issued), `BIL-2026-00251` (18.5 m3, £63.75, issued) |
| Contacts | `CNT-20260112-0906` (webform, leak on a path, priority-services account), `CNT-20260112-0948` (email, contains `<` and `&` for the escaping test) |
| Work order | `WO-10241` (`leak`, priority 2, crew `crew-north-2`) |
| Policy rules | `POL-LEAK-01` (`leak_allowance`, 250.00, `requires_human` 0), `POL-SAFE-01` (`safety`, 0.00, `requires_human` 1) |
| Fictional hosts | `billing.kestrel.invalid`, `proxy.kestrel.invalid:8080` - `.invalid` is reserved by RFC 2606, so neither can resolve |
| Consumption arithmetic | every seeded bill's `consumption_m3` equals the difference of that meter's two seeded readings |

`POL-SAFE-01` exists because the bible fixes "anything of kind `safety` is reviewed by a person"; it is seeded
but not yet used by code, which is correct for week two.

## Case File: source and verification

**Used the real incident**, not a hypothetical. Every figure in the lesson was read out of the primary source.

- **Incident:** the failure of Knight Capital Americas LLC's SMARS order router on **1 August 2012**.
- **Source, named in the lesson:** the **U.S. Securities and Exchange Commission's** Order Instituting
  Administrative and Cease-and-Desist Proceedings against **Knight Capital Americas LLC**, Securities Exchange
  Act Release No. **70694**, **16 October 2013** (File No. 3-15570). It is a **settled** proceeding: Knight
  submitted an Offer of Settlement and consented without admitting or denying the findings.
- **Verification method:** the PDF was fetched from `sec.gov`, extracted to text locally and read in full. The
  text is at `.tmp/check-toolkit/sec-order.txt` if a reviewer wants to re-check without re-fetching.
- **Figures used, all from the order:** 212 parent orders; millions of child orders; over 4 million executions
  in 154 stocks for more than 397 million shares; approximately 45 minutes; approximately $3.5bn net long in 80
  stocks and $3.15bn net short in 74 stocks; loss over $460 million; censure and a **$12,000,000** civil money
  penalty; deployment staged from **27 July 2012**; 97 BNET reject e-mails from approximately 8:01 a.m. ET
  before the 9:30 a.m. open; Power Peg discontinued "many years earlier", the cumulative quantity function moved
  in **2005** without retesting.
- **Findings characterised, not quoted, except one sentence.** The single block quotation is the order's own
  sentence about the technician and the eighth server. Everything else is in our words at the level the order
  supports. No individual is named (the order does not name the technician, and nor do we).
- **Claims a reviewer should check hardest:** the three-sentence sequence after the block quote (no second
  technician review / nobody realised / no written procedure requiring such a review) and the incident-response
  paragraph (uninstalling the new code from the seven correct servers). Both are close paraphrases of paragraphs
  15, 26 and 27 of the order.
- **Overlap check:** `node scripts/check-originality.js --fuzzy` reports no matching titles, and neither
  reference course pairs this incident with an engineering-floor module.
- **Rule cited:** Exchange Act Rule 15c3-5, the market access rule. The lesson states the technology-governance
  finding (15c3-5(b)) and does not enumerate the other sub-findings, which are about capital thresholds,
  books and records, reviews and the CEO certification and are not what the module teaches.

## Code checks

Every fenced block was extracted to `.tmp/check-toolkit/blocks/` (38 blocks across the six markdown files) by
`.tmp/check-toolkit/extract_blocks.py`.

### Python blocks: **all run, none parse-only**

| Block | Where | How it was checked |
|---|---|---|
| `python-sql-http-floor` Example | lesson 1 | **Run** with `python -I`. Uses `sqlite3` and `httpx.MockTransport`, so it is offline. Output matches the lesson's `Output:` block **exactly**. |
| `service-and-staff-screen` Example | lesson 2 | **Run** with `python -I`. `fastapi` + `TestClient`; no port opened, no server started. Output matches exactly. |
| `config-environments-secrets` Example | lesson 3 | **Run** with `python -I`. Standard library only. Output matches exactly. |
| `containers-and-cloud-floor` Example | lesson 4 | **Run** with `python -I`. Standard library only. Output matches exactly. |
| The Build's 12 Python files + 6 JSON seed files | lesson 6 | **Rebuilt as a project from the lesson's own blocks** (`.tmp/check-toolkit/rebuild_from_lesson.py`) and run: `python -m pytest tests -q` → **35 passed**, and each of the four test files run as a plain script → all `ok`. |

`.tmp/check-toolkit/verify_outputs.py` does the four output diffs and additionally asserts that the `/health`
JSON printed in the Build is byte-equal to what the rebuilt service returns. It reports `ALL OK`.

**Parse-only blocks: none.** No block in this module needs an uninstalled package, a key or the network. The
`OpenAIAdapter` and `AnthropicAdapter` bodies are imported and compiled on every test run but are never
executed - `test_adapters_refuse_to_exist_without_their_key` proves construction fails without the environment
variable, with the variable temporarily removed so the test is correct even on a machine that has one set.

**No block is meant to raise an error**, so there is nothing to verify as "produces exactly that error". Two
blocks *print* caught exceptions (the `ConfigError` listings and `MissingCredential` in lesson 3); both are
expected output and both match.

### Non-Python blocks

- 7 `json` blocks (6 seed files + the `/health` payload): all parse with `json.loads`; the six seed files are
  the ones the rebuilt project actually loads.
- 1 `dockerfile` block in `containers-and-cloud-floor`: **reference only and labelled as such in its first
  line**. It is not built, and its `FROM` line carries a placeholder digest rather than a real one, deliberately
  - the lesson's point is that the digest comes from the client's approved source.
- 7 `powershell` blocks: setup and run commands. `pip install` was **not** run (no installs, per the safety
  rules); the four pinned packages were already present at `fastapi 0.115.7`, `httpx 0.28.1`, `pytest 8.3.5`.
  **`uvicorn==0.34.*` is the one pin not verified against an installed copy** - worth a reviewer's glance.
- 5 `text` blocks: the project tree, `requirements.txt`, and three expected-output blocks. The pytest summary
  (`35 passed in 1.86s`) and the `test_db.py` `ok` listing were both captured from a real run; the `ok` listing
  matches line for line.

### Provider endpoints

The two adapters post to `https://api.openai.com/v1/chat/completions` and `https://api.anthropic.com/v1/messages`
with `anthropic-version: 2023-06-01`. Neither is ever called. The lesson adds a sentence telling the reader to
treat both the endpoint paths and any model id as configuration to check against the provider's own
documentation. No model id is used anywhere except the literal placeholders `"a-model-id"` and
`"some-model-id"`, so nothing in this module can age into a wrong claim about a named model.

## Quiz verification (`check-fde-toolkit.json`)

Eight questions, four options each, one correct answer each, an `explain` for every one. Every `answer` index
was re-derived from the lesson text and then compared with the stored value.

| # | Topic (source unit) | `answer` | Note |
|---|---|---|---|
| 1 | Network 403 vs API 403 (lesson 1) | 2 | Distractors are the three plausible misreadings; the `explain` names the layer. |
| 2 | Profile before you trust the diagram (lesson 1) | 0 | Option 1 (ask for write access) is the explicit anti-pattern in the lesson. |
| 3 | Escape every value at render time (lesson 2) | 3 | Option 1 ("only untrusted field") is the near-miss the lesson argues against by name. |
| 4 | Why plain server-rendered HTML (lesson 2) | 1 | Option 3 is factually inverted (handover is an argument *for* plain HTML), so it is not a trap. |
| 5 | Validate at start-up, report everything (lesson 3) | 3 | Option 1 (first problem only) is defensible engineering but not what the lesson sets; the `explain` says why. |
| 6 | A committed secret is rotated (lesson 3) | 0 | The only question where a reviewer might argue option 2 is "also true"; the `explain` states that history is not the only copy, which is the discriminator. |
| 7 | Why a protocol and a fake before any real call (Build) | 2 | Option 1 (temporary stub) is the common wrong model and is contradicted in the Build's "Why this shape". |
| 8 | What the SEC order found (Case File) | 1 | Options 0 and 3 are the two things the order specifically did **not** find. |

**Answer positions:** `[2, 0, 3, 1, 3, 0, 2, 1]` - each index used exactly twice.

**Coverage:** lesson 1 (Q1-Q2), lesson 2 (Q3-Q4), lesson 3 (Q5-Q6), the Build (Q7), the Case File (Q8).
**No question depends on `containers-and-cloud-floor`**, deliberately: it is a deep dive marked `optional`, and
a required Check should not test material a learner is told they may skip. Q8's release-counting idea is carried
by the Case File, which is not optional.

Verified in the browser: all eight were answered from the stored indexes and the page reported **"You scored
8/8"** with the explanations rendered.

## Plot discipline

This module is **week one to two**. Checked against section 5 of the bible:

- The week-four data problem is **not revealed**. `source='smart'` appears only as one of the four allowed values
  in the `CHECK` constraint; no seeded reading uses it, and no lesson says anything about what sets `source`.
  Lesson 1's profiling example deliberately profiles `source`, which sets up module 10 without spoiling it.
- `decisions` and `audit_log` are **not mentioned anywhere**.
- Gaurav Lindqvist's week-five resignation is **not revealed**. He appears once, in the Build's Scenario, wanting
  to see something next week.
- The week-eight scope dispute is **not mentioned**. Tomasz Brennan does not appear in this module.
- Noor Abubakar appears twice (an email in lesson 3 about placing a read-only export credential, and a closing
  line in the Build) and the **week-six security review is referred to in the future tense only**, which is
  set-up rather than reveal.
- Eleni Marchetti is named once, as the owner of the £75 limit, consistent with module 1.
- Maja Thornbury appears in the Build's Scenario (she gave you the schema) and in quiz Q2.
- The staff screen is explicitly **read-only in this release**, which is the honest week-two position and is the
  set-up for module 11's review queue.

## Deviations from the outline

| Deviation | Why |
|---|---|
| The quiz has **8** questions, not the "seven" in the outline's one-line plan | The content guide and the brief allow 6-8; eight was needed to cover two points each from lessons 1-3 plus the Build and the Case File. Module 1 made the same call. |
| The Interview lesson has **12** Q&A blocks, not "ten" | The brief allows 8-12, and the one-line plan's "basic to senior" range needs the last two (what you would refuse to deploy; what the security lead is told). |
| `case-deploy-missed-one-server.md` is ~180 words over the band | Recorded above under word counts. The overshoot is the source attribution and the order's findings. |
| The Build adds `requirements.txt`, `tests/_support.py` and `waterline/screen/__init__.py`, which section 4 of the bible does not list | The bible lists `screen/` as a directory and `tests/` as a folder; these are the files needed to make those real. No new *module* was added. |
| `refund_needs_human` and `pence` live in `db.py` rather than waiting for module 11's `policy.py` | The Build needs the two-gate rule to be demonstrable and tested in week two. Both are documented as moving to `policy.py` with the same signature. Flagged for module 11's writer. |

No unit was added, removed, renamed or reordered. All eight ids, titles, types, levels and the `optional: true`
on `containers-and-cloud-floor` match `course.json` exactly.

## Roadmap links to add

The orchestrator applies these to `content/roadmap-topics.json`; this module wrote nothing outside its own
folder and `scripts/content-status.js` was **not** run, per the isolation rules.

```
fde-process   -> {type: "lesson", ref: "forward-deployed-engineer/python-sql-http-floor"}
fde-etl       -> {type: "lesson", ref: "forward-deployed-engineer/python-sql-http-floor"}
fde-legacy    -> {type: "lesson", ref: "forward-deployed-engineer/python-sql-http-floor"}
fde-network   -> {type: "lesson", ref: "forward-deployed-engineer/python-sql-http-floor"}
fde-pilot     -> {type: "lesson", ref: "forward-deployed-engineer/service-and-staff-screen"}
fde-gateway   -> {type: "lesson", ref: "forward-deployed-engineer/service-and-staff-screen"}
fde-hosting   -> {type: "lesson", ref: "forward-deployed-engineer/containers-and-cloud-floor"}
fde-vendor    -> {type: "lesson", ref: "forward-deployed-engineer/config-environments-secrets"}
sec-leak      -> {type: "lesson", ref: "forward-deployed-engineer/config-environments-secrets"}
fde-docs      -> {type: "lesson", ref: "forward-deployed-engineer/build-waterline-skeleton"}
work-decisions-> {type: "lesson", ref: "forward-deployed-engineer/case-deploy-missed-one-server"}
fdi-case      -> {type: "lesson", ref: "forward-deployed-engineer/interview-fde-toolkit"}
```

Notes for the orchestrator:

- `fde-gateway` and `fde-hosting` were left unlinked by the outline stage as having "no honest home". These two
  links are modest and honest - the service lesson is the only place an API boundary is taught in our own
  material, and the deep dive is the only place hosting choices are. **Drop them if the orchestrator prefers to
  keep those topics unlinked**; nothing else depends on them.
- `fde-network` and `fde-etl` are covered in depth by modules 12 and 10. List these links **after** whatever
  those modules add.
- `fde-process` already gains a link from module 1 (`a-week-in-the-field`); add this one after it.
- Do **not** link `fde-observe` or `fde-audit` here - health endpoints are touched on but modules 13 and the
  shared LLMOps module own them.

## Checks run

1. **Code.** 38 fenced blocks extracted. Five Python surfaces exercised: the four lesson Examples run with
   `python -I` with outputs matching the lessons byte for byte, and the Build's 18 files rebuilt from the
   lesson's own blocks into `.tmp/check-toolkit/rebuilt/` and run - **35 passed** under `pytest`, and all four
   test files pass as plain scripts. `/health` output in the lesson verified equal to the running service's.
   No installs. No parse-only blocks.
2. **Quiz.** Every `answer` index re-derived from the lessons and compared with the stored value; every
   `explain` read against its option. All eight agree.
3. **Originality.** `node scripts/check-originality.js --fuzzy <ref A> <ref B> <ref C> forward-deployed-engineer`
   → **No matching titles.**
4. **`npm test`** → **157 pass, 0 fail.** No test file was touched.
5. **Server smoke test.** Started on spare port **5188** with `DB_FILE=.tmp/check-toolkit/srv/smoke.db`
   (`data/dailyai.db` untouched, mtime unchanged). Signed in with the dev OTP, unlocked the course with the mock
   payment endpoint, and opened all eight units: every one renders (diagrams present in lessons 1, 2, 4 and the
   Case File; 29 `<pre>` blocks in the Build). The quiz was answered from the stored indexes and reported
   **"You scored 8/8"** with explanations. The Interview lesson shows **"This chapter has 12 interview
   questions"** and practice mode flips question and answer correctly. At 360 px, `python-sql-http-floor` and
   `build-waterline-skeleton` both show **0 px of horizontal page overflow**; code blocks scroll inside their
   own `<pre>`, as elsewhere on the site. **No page errors and no console errors** on any unit. The server was
   stopped and port 5188 confirmed free.
6. `node scripts/content-status.js` was **not** run, per the isolation rules for this pipeline run.

Scratch (not for commit): `.tmp/check-toolkit/` holds the extracted blocks, the rebuilt project, the verification
scripts, the extracted SEC order text and the smoke-test screenshots. No `waterline/` directory was created in
the repository, matching how `agentic-ai-engineer` handles `delaydesk/`.

## The three units a reviewer should check hardest

1. **`build-waterline-skeleton.md`** - it is the contract for seventeen modules. Check the six-table schema field
   by field against section 3 of the bible; check that `refund_needs_human` really implements two independent
   gates and that the exactly-at-the-ceiling case is the right call; check that nothing in the package or its
   tests can reach the network; and check that the public API above is one a later writer can build on without
   wanting to rename something.
2. **`case-deploy-missed-one-server.md`** - the only unit making claims about the real world. Every figure, the
   release number and date, the settled status, the penalty, and especially the three sentences about the second
   technician review and the incident response. The extracted order text is in `.tmp/check-toolkit/sec-order.txt`.
3. **`config-environments-secrets.md`** - it sets rules the remaining sixteen modules inherit silently (no key in
   any object, secrets read at call time, three environments, what to do with an emailed credential). Check that
   the email to Noor Abubakar is something a real engineer could send unchanged, and that nothing in the lesson
   pre-empts the week-six security review.
