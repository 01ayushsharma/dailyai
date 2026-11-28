# Module 1 `agents-defined`: writing notes

Stage 2 of `AGENTIC_COURSE_PIPELINE.md`. Eleven units written to the plan in
`docs/content/agentic-ai-engineer-outline.md`. Nothing was renamed: every planned lesson id and title is
unchanged. This file records the decisions a later writer or reviewer needs.

## 1. What was written

| # | id | type | prose words | code blocks |
|---|---|---|---|---|
| 1 | `agent-or-workflow` | lesson | 1556 | 1 python |
| 2 | `autonomy-levels` | lesson | 1473 | 1 python |
| 3 | `plain-engineering-under-agents` | lesson | 1333 | 1 python |
| 4 | `model-call-anatomy` | lesson | 1251 | 1 python |
| 5 | `structured-output-schemas` | lesson | 1327 | 1 python |
| 6 | `provider-and-fake-model` | lesson | 1261 | 1 python, 1 powershell |
| 7 | `delay-desk-brief` | lesson | 1388 | 1 python |
| 8 | `case-chatbot-bound-airline` | Case File | 1416 | none |
| 9 | `build-models-package` | task (Build) | ~1260 | 9 file listings, 2 powershell |
| 10 | `check-agents-defined` | quiz | 8 questions | - |
| 11 | `interview-agent-basics` | Interview | 1741 (12 Q&A) | none |

Prose counts exclude fenced code and the `<figure class="diagram">` markup. `agent-or-workflow` is 56 words over
the 1500 target; it carries the course's central definition and the three-way comparison, so it was left long.
Seven lessons carry one `<figure class="diagram">` SVG each, in the existing house style (`d-box`, `d-txt`,
`d-sub`, `d-label`, `d-line`, and the `alt`/`good`/`warn`/`dash` modifiers from `public/styles.css`).

## 2. The Delay Desk names fixed here (the style file must freeze these)

Everything below is used by module 1 and must be reused unchanged by modules 2-19.

**Package layout**

```
delaydesk/__init__.py
delaydesk/models.py
delaydesk/data.py
delaydesk/dataset/{bookings,trains,disruptions,policy}.json
tests/test_models.py, tests/test_data.py
```

Test command: `python -m pytest tests -q`. Each test file puts the project root on `sys.path` at the top so it
also runs as a plain script (`python tests/test_data.py`).

**`delaydesk.models`**

| Name | Kind | Notes |
|---|---|---|
| `ChatMessage(role, content)` | frozen dataclass | roles `system`, `user`, `assistant` |
| `ModelReply(text, model, input_tokens, output_tokens, finish_reason)` | frozen dataclass | token counts are required from day one |
| `ChatModel` | `typing.Protocol` | attribute `name`; method `complete(messages, *, temperature=None, max_tokens=512) -> ModelReply` |
| `ScriptedModel(script, name="scripted", calls=[])` | dataclass | replays `script` in order; records `calls`; `call_count` property |
| `OpenAIModel`, `AnthropicModel`, `GeminiModel` | dataclasses | thin `httpx` adapters |
| `count_tokens_roughly(messages) -> int` | function | four characters per token, for budgets only |
| `parse_structured(text, schema) -> T` | function | strips a markdown fence, `json.loads`, pydantic validate |
| `load_model(name=None) -> ChatModel` | factory | reads `DELAYDESK_MODEL`; default `"scripted"` |
| `DelayDeskError` → `ModelError` → `ScriptExhausted`, `MissingApiKey` | exceptions | one small tree, no string matching |

`temperature` is `float | None` and defaults to `None`, and every adapter sends it only when it is set. This is
deliberate: several current models reject sampling parameters outright, so an interface that always sends one
cannot talk to them. **Modules 2-19 must keep this.**

**`delaydesk.data`**

| Name | Kind | Fields |
|---|---|---|
| `Booking` | pydantic model | `booking_ref, passenger_name, email, train_id, service_date, origin, destination, fare_class, ticket_type, fare_pence, seat, status` |
| `Train` | pydantic model | `train_id, origin, destination, scheduled_departure, scheduled_arrival, seats_free` |
| `Disruption` | pydantic model | `disruption_id, train_id, service_date, cause, delay_minutes, cancelled, published_at` |
| `PolicyBand` | pydantic model | `min_delay_minutes, percent_of_fare` |
| `Policy` | pydantic model | `version, bands, cancellation_percent_of_fare, voucher_bonus_percent, auto_approve_limit_pence, rebooking_uplift_limit_pence`; method `percent_for_delay(delay_minutes)` |
| `DeskData` | pydantic model | `bookings, trains, disruptions, policy`; methods `find_booking(ref)`, `find_train(train_id)`, `find_disruption(train_id, service_date)` |
| `load_desk_data(dataset_dir=None) -> DeskData` | function | reads the four JSON files, validates |
| `DATASET_DIR` | module constant | `delaydesk/dataset` |

Conventions fixed here:

- **Money is an integer number of pence**, in fields ending `_pence`. No floats anywhere.
- **Rounding is always down** (`//`), in both directions.
- **`find_*` returns `None`** when there is no match; it does not raise. Raising belongs to the tools in module 3.
- **A disruption is found by train *and* service date.** The same train runs every day.
- Lookups uppercase and strip their argument, so `" tp-4417 "` finds `TP-4417`.
- `fare_class` is `standard` or `first`; `ticket_type` is `advance`, `off_peak` or `anytime`;
  `status` is `booked`, `travelled`, `cancelled` or `refunded`.

## 3. The fictional data (all invented; labelled as such in the lessons)

Tallypath Rail, its five stations, every train, passenger, fare, disruption and policy rule are invented for this
course. No real operator, scheme or person is described. The data was deliberately designed so that later modules
have the cases they need.

**Stations:** Ashcombe Central, Pellingford, Marrow Hill, Dunnel Bay, Kestrel Quay.

**Trains (5):** `TP1042`, `TP1118` (Ashcombe Central → Dunnel Bay), `TP2207`, `TP2310` (Pellingford → Marrow Hill),
`TP3004` (Kestrel Quay → Ashcombe Central). `TP2207` has `seats_free: 0` and `TP2310` has 22, so module 3's
rebooking tool has a real "full train, use the next one" case.

**Bookings (6):**

| ref | passenger | train | date | class/type | fare | seat | status | why it exists |
|---|---|---|---|---|---|---|---|---|
| `TP-4417` | Rina Odell | TP1042 | 2026-03-11 | standard/advance | 4850p | 24A | travelled | the canonical auto-approved claim (2425p) |
| `TP-4418` | Samuel Breck | TP1042 | 2026-03-11 | first/anytime | 11200p | 2C | travelled | same delay, 5600p, **over the limit → escalate** |
| `TP-4501` | Nadia Harrow | TP2207 | 2026-03-11 | standard/off_peak | 2630p | 14D | booked | cancelled service, 100% |
| `TP-4502` | Tomas Vey | TP2207 | 2026-03-11 | standard/advance | 1980p | none | booked | cancelled service, no seat assigned |
| `TP-4610` | Priya Ansell | TP3004 | 2026-03-12 | standard/anytime | 7400p | 31B | booked | 22-minute delay: **nothing owed** |
| `TP-4288` | Dermot Kyle | TP1118 | 2026-03-11 | standard/advance | 3100p | 9F | travelled | **no disruption at all** |

**Disruptions (3):** `DSR-2026-03-11-01` (TP1042, signal_failure, 74 min), `DSR-2026-03-11-02` (TP2207, flooding,
cancelled), `DSR-2026-03-12-01` (TP3004, staff_shortage, 22 min).

**Policy** `tallypath-delay-repay-v1`: bands 30→25%, 60→50%, 120→100%; cancellation 100%; voucher bonus 10%;
`auto_approve_limit_pence` 5000; `rebooking_uplift_limit_pence` 2000.

Email addresses use `example.com`, which is reserved for documentation.

## 4. Code checks

**All 12 Python blocks in the module were executed, none were skipped.**

- Seven standalone blocks (one per lesson, lessons 1-7) were extracted and run with `python`; every printed
  output in the lessons is the real output of the published block, pasted back.
- Five blocks make up the Build's `delaydesk/` package and tests. These were verified by **rebuilding the package
  from the published markdown** (parsing the `### \`path\`` headings out of `build-models-package.md`, writing the
  files, and running the suite): **16 tests passed in 0.21s**, and each test file also ran as a plain script.
  So the Build lesson reproduces a working package verbatim, not approximately.

**Parse-checked only / "verify on a machine with a provider key":** no whole block, but three *methods* are never
executed because they need a key and the network:

| Location | Method | What needs verifying |
|---|---|---|
| `build-models-package.md`, `delaydesk/models.py` | `OpenAIModel.complete` | `POST {base}/chat/completions`, `Authorization: Bearer`, `max_completion_tokens`, `choices[0].message.content`, `usage.prompt_tokens` / `completion_tokens` |
| same | `AnthropicModel.complete` | `POST {base}/messages`, `x-api-key` + `anthropic-version: 2023-06-01`, system messages hoisted to the top-level `system` field, `content[]` text blocks joined, `usage.input_tokens` / `output_tokens`, default model id `claude-opus-5-5` |
| same | `GeminiModel.complete` | `POST {base}/models/{model}:generateContent`, `x-goog-api-key`, `contents[].parts[].text` with `assistant` mapped to `role: "model"`, `systemInstruction`, `usageMetadata.promptTokenCount` / `candidatesTokenCount` |

These were written against each provider's published HTTP API and parse cleanly with `ast.parse`; their *failure*
path (missing key → `MissingApiKey`) **is** executed by `test_provider_adapter_refuses_to_run_without_a_key`.
No block anywhere in the module is meant to fail. Nothing was installed; `mcp`, `crewai` and `google-adk` do not
appear in this module.

Default model ids are stated so a reader can see the shape, and they will date: `gpt-4o-mini`,
`claude-opus-5-5`, `gemini-2.0-flash`. Flag these for re-checking at release, along with
`max_completion_tokens` on the OpenAI adapter (`max_tokens` is deprecated on that endpoint).

**Markdown hazard worth knowing:** a Python block containing three literal backticks breaks the markdown fence and
any extractor. Two places needed it (a fence-stripping regex and a sample fenced reply), and both are written as
`` r"`{3}(?:json)?\s*(.*?)`{3}" `` and `fence = "`" * 3`, with a comment saying why. Later modules should do the same.

## 5. The Case File

`case-chatbot-bound-airline` — **REAL**, as planned in the outline.

- **Incident:** *Moffatt v. Air Canada*, 2024 BCCRT 149. A passenger relied on incorrect bereavement-fare advice
  from the airline's website chatbot, which conflicted with the airline's own policy page. The tribunal rejected
  the arguments that the chatbot was responsible for its own answers and that the correct information was
  available elsewhere on the site, found negligent misrepresentation, and ordered damages.
- **Source named in the lesson:** the Civil Resolution Tribunal of British Columbia's published decision, with the
  citation, so a learner can read the primary source.

**Verification gap the reviewer must close.** The primary text could not be fetched while writing: both
`canlii.org` and `decisions.civilresolutionbc.ca` returned HTTP 403 to automated requests, and a second lookup
route was blocked by this environment. The lesson was therefore written **conservatively**: it states no monetary
amount, no exact date beyond the year, no passenger name and no verbatim quotation — only facts that are
consistently and prominently documented. Everything it does assert should still be checked against the decision
by someone who can open it; if any of it does not hold, the fix is to cut the claim rather than soften it.

## 6. Changes from the outline

None to ids, titles, types, order or the Build scenario. Three things worth recording:

1. The outline's one-line plan for the Build said "`delaydesk/models.py`, `delaydesk/data.py` and the fictional
   data files". `parse_structured` was put in `models.py` rather than given its own file, because
   `structured-output-schemas` is in this module and the Build would otherwise teach the idea with nowhere to put
   it. No new module path was invented.
2. The outline estimated the Build at 30 minutes; the reader derives **89 minutes** from its length, because the
   lesson ends with the full source of nine files as the brief requires. That is a derived number, not an
   editorial one, and it is left as is.
3. `delay-desk-brief` adds the policy as a runnable `policy.py` sketch (bands, voucher bonus, escalation limit) so
   the two worked cases are checkable. Module 3's `tools.py` should use `Policy.percent_for_delay` from
   `delaydesk.data` rather than re-implement it; the sketch is teaching material, not a package file.

## 7. Other checks

- `node scripts/check-originality.js --fuzzy <ref A> <ref B> agentic-ai-engineer` → **No matching titles.**
- `npm test` → **157 passed, 0 failed.** The `ai-engineer` failure recorded at the outline stage is gone; the
  other session appears to have fixed it.
- `node scripts/content-status.js` → the module shows **written, 11 / 11**.
- Server started on spare ports 4387 and 4388 (the second against a **throwaway database** under the scratchpad,
  `DB_FILE=...`, so `data/dailyai.db` was never written to) and **both were stopped**. All eleven units render:
  six `<h2>` per lesson, code blocks as `<pre>`, one inline SVG diagram each (not escaped), the Build's sixteen
  code blocks, the quiz as 8 question groups of 4 radio options with a "Submit answers" button, and **12
  flashcards** generated from the interview lesson ("Card 1 of 12" on the practice page). No page errors on any
  unit.
- **360 px check, with a real browser:** `document.scrollWidth == clientWidth == 360`, so no horizontal page
  overflow; `<pre>` blocks are 320 px wide with `overflow-x: auto` (they scroll internally, as intended); the
  diagram SVG scales to 286 px and stays legible. Screenshots were taken and inspected.
- **One check is partial and should be repeated.** The quiz was submitted successfully in the browser (options
  selected, "Submit answers" clicked, per-question explanations rendered, no JavaScript errors), but a run that
  submits the *keyed* answers and reads back `8/8` could not be completed: the dev OTP endpoint rate-limited
  repeated sign-ins and would not issue another code. The `answer` indices were validated separately in JSON, and
  grading is server-side and covered by `npm test`.

## 8. Quiz

Eight questions, four options each, answers at indices `1, 2, 2, 3, 0, 2, 0, 2` (every position used). Each was
re-read against its explanation; every explanation states why the right answer is right and why the wrong ones are
wrong. Coverage: agent vs workflow (Q1), the fence in code (Q2), token growth across a run (Q3), errors as values
(Q4), the tool registry as a control (Q5), the policy arithmetic and the escalation limit (Q6), the scripted
model's exhaustion rule (Q7), handling an unparseable reply (Q8).

## 9. Roadmap links added

Only additions; nothing was changed or removed in `content/roadmap-topics.json`.

| topic | added |
|---|---|
| `ag-what` | `agent-or-workflow`, `plain-engineering-under-agents` |
| `ag-when` | `agent-or-workflow`, `autonomy-levels` |
| `so-schema` | `structured-output-schemas` (first link on this topic) |
| `test-mock` | `provider-and-fake-model` (first link) |
| `call-sdk` | `provider-and-fake-model` (first link) |
| `cost-tokens` | `model-call-anatomy` (first link) |
| `llm-context` | `model-call-anatomy` |
| `ob-logs` | `plain-engineering-under-agents` (first link) |
| `api-auth` | `provider-and-fake-model` |

## 10. For the reviewer

Challenge these first:

1. **`case-chatbot-bound-airline`** — every factual claim, against the tribunal's published decision. See the
   verification gap in section 5. It is the only unit in the module whose correctness could not be checked here.
2. **`build-models-package`** — the three provider adapters, against current provider documentation (section 4).
   The rest of the Build is proven by rebuilding and running it; the adapters are not.
3. **`delay-desk-brief`** — the names, field list, policy numbers and conventions, because the style file is about
   to freeze them for eighteen more modules. A mistake here is expensive to undo.
