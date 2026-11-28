# Module 1 `agents-defined`: writing notes

Stage 2 of `AGENTIC_COURSE_PIPELINE.md`. Eleven units written to the plan in
`docs/content/agentic-ai-engineer-outline.md`. Nothing was renamed: every planned lesson id and title is
unchanged. This file records the decisions a later writer or reviewer needs.

## 1. What was written

| # | id | type | prose words | code blocks |
|---|---|---|---|---|
| 1 | `agent-or-workflow` | lesson | 1498 (1556 as written; trimmed in attempt 2) | 1 python |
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

Prose counts exclude fenced code and the `<figure class="diagram">` markup. `agent-or-workflow` was 56 words over
the 1500 target as written; attempt 2 trimmed it to 1498 without losing the central definition or the three-way
comparison.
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
| `Train` | pydantic model | `train_id, service_date, origin, destination, scheduled_departure, scheduled_arrival, seats_free` (one row per train per service date; the two times are local clock times `HH:MM`) |
| `Disruption` | pydantic model | `disruption_id, train_id, service_date, cause, delay_minutes, cancelled, published_at` |
| `PolicyBand` | pydantic model | `min_delay_minutes, percent_of_fare` |
| `Policy` | pydantic model | `version, bands, cancellation_percent_of_fare, voucher_bonus_percent, auto_approve_limit_pence, rebooking_uplift_limit_pence`; method `percent_for_delay(delay_minutes)` |
| `DeskData` | pydantic model | `bookings, trains, disruptions, policy`; methods `find_booking(ref)`, `find_train(train_id, service_date)`, `find_disruption(train_id, service_date)` |
| `load_desk_data(dataset_dir=None) -> DeskData` | function | reads the four JSON files, validates |
| `DATASET_DIR` | module constant | `delaydesk/dataset` |

Conventions fixed here:

- **Money is an integer number of pence**, in fields ending `_pence`. No floats anywhere.
- **Rounding is always down** (`//`), in both directions.
- **`find_*` returns `None`** when there is no match; it does not raise. Raising belongs to the tools in module 3.
- **A train and a disruption are both found by train *and* service date.** The same train runs every day.
- Lookups uppercase and strip their argument, so `" tp-4417 "` finds `TP-4417`.
- Closed sets are `Literal` type aliases, not `str`: `FareClass`, `TicketType`, `BookingStatus`,
  `DisruptionCause` (see the Fixes section below for the values).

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

---

## Review

Independent review of module 1 (`agents-defined`) at commit `bb8c040`. Every check below was re-done from
scratch; nothing in sections 1-9 above was taken on trust. Verdict: **NEEDS-FIXES** — five problems were fixed
here, four more should be settled before `docs/content/agentic-ai-engineer-style.md` freezes this module.

### R1. Fixed in this review

| # | File | Problem | Fix |
|---|---|---|---|
| 1 | `plain-engineering-under-agents.md`, `model-call-anatomy.md`, `structured-output-schemas.md` | All three link-outs used `](/courses/<id>)`. The app is a hash router (`public/app.js`: `case 'item'`), `/courses/<id>` is not a route at all, and `#/courses/<id>` redirects to the course list. All three links were dead. | Rewritten as `](#/item/python-for-ai)`, `#/item/ai-engineer`, `#/item/prompt-engineering`, matching the form used in `pages.js`. Verified rendering as `<a href="#/item/...">` on the running server. |
| 2 | `build-models-package.md` | `GeminiModel.name` defaulted to `gemini-2.0-flash`, **shut down on 2026-06-01** (Firebase AI Logic model table; the Vertex model-versions table agrees). The adapter could not work as published. | Changed to `gemini-3.8-flash` (stable, released 2026-09-02, no shutdown date). |
| 3 | `build-models-package.md`, `provider-and-fake-model.md` | `OpenAIModel.name` defaulted to `gpt-4o-mini`, **deprecated 2026-10-14, shutdown 2027-01-14**, replacement named by OpenAI as `gpt-6-luna`. | Changed to `gpt-6-luna`, verified on `developers.openai.com/api/docs/models/gpt-6-luna.md` as supporting `v1/chat/completions`. A paragraph was added to step 3 saying default model ids are examples of the shape, date on published timetables, and belong in configuration. |
| 4 | `build-models-package.md` | `load_model`'s docstring said an unknown name "returns a ScriptedModel with an empty script". The code raises `DelayDeskError`. The docstring contradicted the code three lines below it. | Docstring rewritten to describe both paths correctly. |
| 5 | `case-chatbot-bound-airline.md` | Written conservatively because the writer could not reach the decision. Every claim has now been verified (R3), so the verified specifics were added, and the press distortion the lesson was drifting towards was corrected. | Added "February 2024"; added the award (CA$650.88, the fare difference, plus interest and fees); added a paragraph stating that the tribunal awarded **negligence** damages and did **not** enforce the chatbot's promise as a contract. Trimmed elsewhere to stay under 1500 words (now 1496). |

### R2. Not fixed — settle these before the style file

1. **`Train` cannot represent "the same train runs every day".** *(`build-models-package.md`,
   `delay-desk-brief.md` — should-fix, and the most expensive one.)* Both lessons justify
   `find_disruption(train_id, service_date)` with "the same train runs every day", but `trains.json` gives each
   train a **dated** `scheduled_departure`/`scheduled_arrival` and a single `seats_free`, and
   `find_train(train_id)` takes no date. A date-less record carrying per-date seat availability cannot hold two
   days of the same service. Module 3's rebooking tool — "TP2207 is full on the 11th, use TP2310" — hits this on
   day one. Either give `Train` a `service_date` and make it `find_train(train_id, service_date)`, or split it: a
   `Train` holding route plus `departure_time`/`arrival_time` as clock times, and a per-date `Service` record
   holding `seats_free`. Decide now; eighteen modules inherit it.
2. **Closed sets are typed as `str`.** *(`build-models-package.md`, `delaydesk/data.py` — should-fix.)*
   `Booking.fare_class`, `ticket_type`, `status` and `Disruption.cause` are plain `str` with the allowed values in
   a trailing comment, yet step 4 of the Build claims "a typo in the JSON is a loud validation error at load
   time". A typo in any of those passes silently. `structured-output-schemas`, in this same module, teaches "use
   enumerations for closed sets" — the package should follow its own lesson. Use `Literal["standard", "first"]`
   and so on.
3. **`ScriptedModel` uses its call log as its script cursor.** *(should-fix.)* `complete()` indexes the script
   with `len(self.calls)`, so the log and the position are the same variable. Any later module that clears, trims
   or rebuilds `calls` silently rewinds or exhausts the script. Add an explicit `_index` before modules 4-19
   depend on the current behaviour.
4. **`complete()` and `ModelReply` have no room for tool calls.** *(should-fix.)* Module 3 is "Designing Tools an
   Agent Can Use", so the interface frozen here changes in two modules' time. That is fine, but the Build's advice
   — "a wide interface written on day one is one I cannot change on day ninety" — currently reads as a promise
   that `complete()` is final. Either reserve the field now (`tool_calls: list[ToolCall] | None = None` on
   `ModelReply`) or say plainly in the Build and the style file that module 3 widens it, and why that is the
   right time.
5. **The Case File title is the press framing.** *("The airline that had to honour its chatbot" — should-fix;
   outline-owned, so not changed here.)* The tribunal awarded tort damages for negligent misrepresentation; it did
   not hold the airline to the chatbot's promise as a contract. The lesson body now says so explicitly, which puts
   the title at odds with its own text. Suggested retitle: *"Case File: What your chatbot says, your company
   said"*.
6. **Nits.** `agent-or-workflow` is 1556 words, 56 over the 1500 ceiling — acceptable, but record it as the
   precedent rather than let it drift. The Case File carries five of the template's six sections (no
   `## Example`), which is right for a unit with no code, but eighteen more Case Files follow, so the style file
   should state the Case File variant rather than let each writer guess. The pinned versions
   (`pydantic==2.10.6`, `httpx==0.28.1`, `pytest==8.3.5`) are all real and all install, but are roughly two years
   old; refresh at release.

### R3. Case File verdict: **VERIFIED, and strengthened**

Every factual claim in `case-chatbot-bound-airline.md` holds. The primary sources
(`decisions.civilresolutionbc.ca`, `canlii.org`) refused automated fetches again, exactly as they did for the
writer, so verification rests on secondary sources that quote the decision verbatim and agree with one another
(The Register, Gizmodo, CTV News, Pinsent Masons / Out-Law, McCarthy Tetrault, Above the Law).

| Claim | Verdict |
|---|---|
| *Moffatt v. Air Canada*, 2024 BCCRT 149, Civil Resolution Tribunal of British Columbia, Tribunal Member Christopher C. Rivers, decided **14 February 2024** | verified |
| The chatbot said he could book at full fare and apply for the bereavement rate within **90 days**; the quoted wording appears in the decision | verified |
| The published "Bereavement travel" page, which the chatbot's answer linked to, said the policy "does not apply to requests for bereavement consideration after travel is completed" | verified |
| Air Canada argued it was not liable for what the chatbot said; **the tribunal** characterised this as, in effect, treating the chatbot as a separate legal entity, and called it "a remarkable submission" (para. 27) | verified — and the lesson's careful phrasing ("a line of argument the tribunal summarised as...") is correct. The widely repeated version, that Air Canada itself pleaded "separate legal entity", is a press gloss; the lesson does not repeat it |
| "It should be obvious to Air Canada that it is responsible for all the information on its website. It makes no difference whether the information comes from a static page or a chatbot." | verified |
| Negligent misrepresentation; **CA$650.88 damages + CA$36.14 interest + CA$125.00 fees = CA$812.02** | verified; the damages figure and its basis were added to the lesson |

Press distortions checked for and **not** present: calling the CRT a court or Rivers a judge; reporting the
CA$812.02 total as a refund; and the "forced to honour the refund policy its chatbot invented" framing — which the
lesson now rebuts in a paragraph of its own, though the unit *title* still echoes it (R2.5).

Source named in the lesson by organisation and type, with the citation, so a learner can find the primary text.
Nothing invented; no amounts, names or quotations beyond the verified ones.

### R4. Code: run vs parse-only

- **All 12 Python blocks were executed.** The seven standalone lesson blocks were extracted to `.tmp/review/` and
  run with `python -I`. **Every printed output shown in every lesson is byte-for-byte the real output of the
  published block.**
- Two "Try it" sections assert numbers; both were independently reproduced. `model-call-anatomy`: swapping in the
  full booking record takes the run from 385 to **574** input tokens, the longer result is about **63** tokens,
  and the difference is **189** = 3 x 63 — exactly as the lesson predicts. `structured-output-schemas`: adding a
  required `requested_action` makes all four replies fail, with replies 1 and 2 reporting
  `field requested_action: Field required` and reply 3 still reporting its `preference` error first, as claimed.
- **The package was rebuilt from the published markdown** (parsing the `###` path headings out of
  `build-models-package.md`) and its suite run: **16 passed in 0.23s**, and both test files also ran as plain
  scripts, printing exactly the seven lines the lesson shows for `test_data.py`. Every file named in "Files this
  Build adds" (9 of 9) is present in full under "The full code" — checked programmatically, none missing. Every
  item on the Self-check list was executed and holds, including `find_disruption("TP1042", "2026-03-12") -> None`
  and `percent_for_delay(74) -> 50`. Re-run after this review's edits: still 16 passed.
- **Parse-only:** the three provider `complete` methods, as before. They `ast.parse` cleanly and were checked
  against each provider's current published documentation.

| Adapter | Verdict |
|---|---|
| `OpenAIModel` | Wire shape **correct**: `POST /v1/chat/completions`, `Authorization: Bearer`, `max_completion_tokens` (the writer is right that `max_tokens` is deprecated on this endpoint), `choices[0].message.content`, `usage.prompt_tokens`/`completion_tokens`, `finish_reason`. The default model id was **wrong** (deprecated with a shutdown date) — fixed. Note for module 3: on `gpt-6-luna`, Chat Completions supports function calling only with `reasoning_effort: "none"`, and sampling parameters are rejected unless reasoning is off. |
| `AnthropicModel` | **Correct throughout**: `POST /v1/messages`, `x-api-key` plus `anthropic-version: 2023-06-01`, system messages hoisted to the top-level `system` field, `max_tokens` required, `content[]` text blocks joined, `usage.input_tokens`/`output_tokens`, `stop_reason`. The default model id `claude-opus-5-5` is **current and correct** — left unchanged. Two notes: `temperature` is removed (400) on that model, which *vindicates* the `float \| None = None` design but means a reader who sets it gets an error; and thinking is always on there and counts toward `max_tokens`, so the `512` default will truncate in practice. |
| `GeminiModel` | Wire shape **correct**, verified against the live `v1beta` discovery document: endpoint path, `x-goog-api-key`, `contents[].parts[].text` with `assistant` mapped to `role: "model"`, a bare `systemInstruction: {"parts": [...]}` (role is optional on `Content`), `generationConfig.maxOutputTokens`, `usageMetadata.promptTokenCount`/`candidatesTokenCount`, `finishReason`. The default model id was **retired** — fixed. Note: `generationConfig.temperature` is documented as "silently ignored on Gemini 3.6 Flash and newer models", which is a second argument for the optional-temperature design and worth citing in `model-call-anatomy`. |

Currency note for the final report: neither adapter uses a deprecated *interface*, but both now sit on the older
of two surfaces — OpenAI recommends `/v1/responses` for new projects, and Google's Interactions API (GA June 2026)
supersedes `generateContent`, both with the original described as fully supported. Fine for teaching HTTP shapes;
record it for re-checking at release. Nothing was installed; `mcp`, `crewai` and `google-adk` do not appear in
this module.

### R5. Quiz

All eight answers were worked out independently **before** looking at the `answer` key, then compared:
`1, 2, 2, 3, 0, 2, 0, 2` — all eight agree. Each explanation states why the keyed option is right *and* why the
others are wrong, and none of the eight is a trick or ambiguous. Coverage spans the whole module (agent vs
workflow, the fence in code, token growth across a run, errors as values, the tool registry, the policy arithmetic
and the escalation limit, the scripted model's exhaustion rule, unparseable replies). Q4 and Q5 look like module 3
material but are both taught in `plain-engineering-under-agents`, so they are in scope.

**The keyed submission the writer could not finish now passes.** The dev OTP endpoint did not rate-limit this
time: signed in, granted `item:agentic-ai-engineer`, posted the keyed answers and got **8 / 8**; a deliberately
wrong set returned **0 / 8**, so the grading is real and not a default pass.

### R6. Delay Desk API names: good, with two changes needed

Judged as an API reviewer would. **Keep as they are:** `ChatMessage`, `ModelReply`, `ChatModel`, `ScriptedModel`,
`load_model`, `Booking`/`Train`/`Disruption`/`PolicyBand`/`Policy`/`DeskData`, the `DelayDeskError` ->
`ModelError` -> `ScriptExhausted`/`MissingApiKey` tree, `find_*` returning `None` rather than raising (with
raising deferred to module 3's tools — a good split), the integer-pence `_pence` convention, round-down in both
directions, uppercasing and stripping lookup arguments, and `temperature: float | None = None` sent only when
set. That last one is the best call in the module and is independently vindicated by two providers (R4). The
names are domain names rather than framework names, which is what makes them survivable.

**Change before freezing:** the `Train` record (R2.1) and the `str`-typed closed sets (R2.2). **Watch:** the
`ScriptedModel` cursor (R2.3) and the tool-call-shaped hole in `complete()` (R2.4).

All data is clearly labelled fictional — in the `data.py` module docstring, in `delay-desk-brief`'s opening
paragraph, and in the dataset's own prose. Emails use `example.com`, reserved for documentation. No real operator,
scheme or person is described, and no key, real or fake-looking, appears anywhere in the module.

**The recorded conflict is handled correctly, but only in these notes.** `delay-desk-brief.md`'s `policy.py`
block is headed `# policy.py - Tallypath Rail's fictional Delay Repay rules`, and its "Common mistakes" says to
keep data in the JSON files rather than scattering literals through lessons; section 6.3 above records that
module 3 must use `Policy.percent_for_delay` from `delaydesk.data` rather than re-implement it. That is the right
resolution. **The style file must carry it**, and the lesson would be better with one sentence saying outright
that the block is a teaching sketch and the shipped implementation is `Policy.percent_for_delay`.

### R7. Level, scope and overlap

Correct for an advanced course. No Python is retaught, no prompt wording, no RAG; all three are explicit
link-outs — now working — to courses that exist (`python-for-ai`, `ai-engineer`, `prompt-engineering`). Every
lesson states its prerequisite in a leading blockquote. Terms are defined at first use: tool, token, context
window, schema, structured output, environment variable, serialisable, structured logs, negligent
misrepresentation. Every lesson opens in plain words with an everyday analogy (the recipe and the cook sent to a
market; the new colleague's first year; the form rather than the letter) and reaches the precise version after
it, and every one puts a worked example before the general rule. Seven `<figure class="diagram">` SVGs, all in
the house `d-box`/`d-txt`/`d-sub`/`d-label`/`d-line` style with `<title>` and `<desc>`, all rendering as live
SVG. Tone is advanced-but-explained throughout, not beginner. No invented statistics, quotes, testimonials or
company claims anywhere. Internally consistent: the 4,850p / 74-minute / 50% / 2,425p worked case and the
11,200p escalation case agree across `delay-desk-brief`, the Build, the quiz and the interview lesson.

### R8. Originality

`node scripts/check-originality.js --fuzzy <ref A> <ref B> agentic-ai-engineer` -> **No matching titles.**
Read as well as checked: the eleven titles are in our own voice — "where the line actually falls", "and where to
stop climbing", "The ordinary engineering underneath", "Answers your code can trust" — not word-swaps of a
reference title. Nothing was copied from either reference.

### R9. Build, status and render

- `npm test` -> **157 passed, 0 failed.** No in-flight failure from the `ai-engineer` or
  `forward-deployed-engineer` sessions was visible in this run.
- `node scripts/content-status.js --print` -> *What Makes Software an Agent* | **written | 11 | 11**. Run with
  `--print` on purpose: `content/CONTENT_PROGRESS.md` holds another session's uncommitted edits and was not
  rewritten or committed.
- Render check: the server was started on spare port **4791** against a throwaway `DB_FILE` under the scratchpad
  (`data/dailyai.db` was never opened — its mtime is unchanged), and **stopped afterwards**. All eleven units
  fetch and render: six `<h2>` per lesson, one inline `<svg>` each (not escaped), sixteen `<pre>` blocks in the
  Build, the Case File's five sections, the quiz as eight questions with the answers *not* sent to the client,
  and **12 flashcards** generated from the interview lesson. The three link-outs render as working
  `<a href="#/item/...">`.

### R10. Verdict

**NEEDS-FIXES.** The module is strong — the prose, the diagrams, the quiz and the runnable code are all of a
standard the remaining eighteen modules can be held to, and the Case File survived a full challenge and came out
better. But the first module freezes a data model for the whole course, and two decisions in it are wrong in ways
module 3 will hit immediately: the `Train` record cannot express the "same train, different day" rule the module
itself teaches, and the closed-set fields are typed as `str` against the Build's own claim about validation.
Settle R2.1 and R2.2, decide R2.3 and R2.4, then write the style file.

---

## Fixes (attempt 2)

The six items the reviewer left in R2, applied at the decisions recorded in the fix brief. Nothing else in the
module was rewritten and none of the reviewer's five R1 fixes was undone. **Where this section and sections 1-10
disagree, this section is correct**; the style file is written from the API surface at the end of it.

### F1. `Train` is one train on one day (R2.1)

Decided: make the dated reading explicit rather than add a second entity. `Train` now carries `service_date`
alongside the route, the clock times and `seats_free`, and the lookup is `find_train(train_id, service_date)` -
the same rule `Disruption` already used, so the dataset has one keying convention instead of two.

- `build-models-package.md`: `Train` gains `service_date`; `scheduled_departure` / `scheduled_arrival` become
  local clock times (`"07:15"`) now that the day is its own field; `DeskData.find_train` takes the date and
  matches on both; step 4's prose explains why; `trains.json` is rewritten as one row per train per service date
  and gains a **sixth row**, `TP1042` on `2026-03-12` with `seats_free: 48`, so the "same train, different day"
  rule is visible in the data rather than only asserted in prose.
- Module 3's rebooking case still works, on one date: `TP2207` on `2026-03-11` has `seats_free: 0`, `TP2310` on
  `2026-03-11` has `22`.
- `delay-desk-brief.md`: the Trains field list, one plain sentence saying a `Train` row is one train on one day
  and that seat counts and lookups are therefore per date, plus the matching "Common mistakes" and "Recap" lines.
- Tests: `test_every_file_loads_and_validates` now expects 6 trains; `test_bookings_point_at_trains_that_exist`
  passes the booking's own `service_date`; new `test_train_lookup_needs_the_train_and_the_date`.

### F2. Closed sets are `Literal`, and the Build's validation claim is now true (R2.2)

`delaydesk/data.py` gains four exported type aliases and uses them:

```python
FareClass = Literal["standard", "first"]
TicketType = Literal["advance", "off_peak", "anytime"]
BookingStatus = Literal["booked", "travelled", "cancelled", "refunded"]
DisruptionCause = Literal["signal_failure", "flooding", "staff_shortage"]
```

`Booking.fare_class`, `Booking.ticket_type`, `Booking.status` and `Disruption.cause` are these types, not `str`
with a comment. Adding a cause (or a status) in a later module means adding it to the alias - which is the point.

Step 4's claim that "a typo in the JSON is a loud validation error at load time" was **verified, not asserted**:
a `fare_class` of `"standrad"` was written into `bookings.json` of the rebuilt package and `load_desk_data()`
was called. The lesson now shows that run's real output (`literal_error`, naming `bookings.0.fare_class` and the
allowed values) and says in one sentence what the old `str` typing did instead, which was nothing. New test
`test_a_typo_in_a_closed_set_fails_validation`.

### F3. `ScriptedModel` has its own cursor (R2.3)

`_index: int = field(default=0, init=False, repr=False)` replaces `len(self.calls)` as the script position, in
both the Build's `delaydesk/models.py` and the teaching sketch in `provider-and-fake-model.md`, each with a
comment saying why. `call_count` now returns `_index`, so it reports replies handed out whatever `calls` holds -
the honest reading, and it keeps every existing assertion passing. `calls` is now purely a log to inspect.
New test `test_clearing_the_call_log_does_not_move_the_script` clears the log mid-script and asserts the next
reply is still the second one and `call_count` is 2.

### F4. `ModelReply.tool_calls` reserved, and the interface promise softened (R2.4)

(a) `ModelReply` gains `tool_calls: list[dict] | None = None`, last field, with a two-line comment: filled in
from module 3, when the model is allowed to ask for a tool; plain dicts for now, a proper type in module 3.
Nothing in module 1 writes it. (b) The Build's step 2 no longer says a wide interface is one "you cannot change
later"; it now says narrow is not frozen - you widen once, deliberately, when a real need arrives, and module 3
is that moment. A fourth design bullet records the reserved field. The same promise in
`interview-agent-basics.md` ("a wide interface written on day one is one I cannot change on day ninety") was
rewritten to the honest version.

### F5. Case File retitled (R2.5) - authorised outline change

`case-chatbot-bound-airline`: **"Case File: The airline that had to honour its chatbot"** ->
**"Case File: What your chatbot says, your company said"**. The old title was the press framing and contradicted
the body, which now says the tribunal awarded negligence damages and did not enforce the chatbot's promise as a
contract. Changed in `content/courses/agentic-ai-engineer/course.json` and
`docs/content/agentic-ai-engineer-outline.md`. **The lesson id is unchanged.** The outline's one-line description
for the row was left as the outline had it; only the title was in scope. Originality after the change:
**No matching titles.**

### F6. The two nits (R2.6)

- `agent-or-workflow.md` is now **1498** prose words (was 1556). Trimmed in seven places - repetition in "Why
  this matters", one of four examples of varying work shape, the "not whether..." list, the two-things-to-notice
  paragraph, and three sentence merges. The three definitions, the diagram, the three-way worked request, the
  trade-off table and the five recap bullets are untouched.
- `delay-desk-brief.md` now says, in the sentence introducing the block: **this block is a teaching sketch, not a
  file in the package; the shipped implementation is `Policy.percent_for_delay` in `delaydesk.data`, loaded from
  `policy.json`, and that is the one every later module must call.**
- Left alone as instructed: the Case File's missing `## Example` (correct for a code-free unit; the style file
  records the Case File variant), and the pinned package versions.

### The frozen Delay Desk API surface after these fixes

Modules 2-19 must use exactly this. Package layout, test command and the `sys.path` line in each test file are
unchanged from section 2.

**`delaydesk.models`**

| Name | Kind | Signature / fields |
|---|---|---|
| `ChatMessage` | frozen dataclass | `role: str` (`"system"`, `"user"`, `"assistant"`), `content: str` |
| `ModelReply` | frozen dataclass | `text: str`, `model: str`, `input_tokens: int = 0`, `output_tokens: int = 0`, `finish_reason: str = "stop"`, `tool_calls: list[dict] \| None = None` (reserved; module 3 types it) |
| `ChatModel` | `typing.Protocol` | attribute `name: str`; `complete(messages, *, temperature: float \| None = None, max_tokens: int = 512) -> ModelReply` |
| `ScriptedModel` | dataclass | `script: list[str]`, `name: str = "scripted"`, `calls: list[list[ChatMessage]] = []`, private `_index` (`init=False`); `complete(...)`, property `call_count -> int` (returns `_index`) |
| `OpenAIModel`, `AnthropicModel`, `GeminiModel` | dataclasses | `name`, `base_url`, `timeout_seconds: float = 30.0`; same `complete` signature; key from `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `GOOGLE_API_KEY` |
| `count_tokens_roughly(messages) -> int` | function | four characters per token, budgets only |
| `parse_structured(text, schema: type[T]) -> T` | function | strips one markdown fence, `json.loads`, `model_validate`; raises `ModelError` |
| `load_model(name: str \| None = None) -> ChatModel` | factory | reads `DELAYDESK_MODEL`; default `"scripted"`; unknown name raises `DelayDeskError` |
| `DelayDeskError` -> `ModelError` -> `ScriptExhausted`, `MissingApiKey` | exceptions | catch by type, never by message text |

**`delaydesk.data`**

| Name | Kind | Fields / signature |
|---|---|---|
| `FareClass` | `Literal` alias | `"standard"`, `"first"` |
| `TicketType` | `Literal` alias | `"advance"`, `"off_peak"`, `"anytime"` |
| `BookingStatus` | `Literal` alias | `"booked"`, `"travelled"`, `"cancelled"`, `"refunded"` |
| `DisruptionCause` | `Literal` alias | `"signal_failure"`, `"flooding"`, `"staff_shortage"` |
| `Booking` | pydantic model | `booking_ref, passenger_name, email, train_id, service_date, origin, destination, fare_class: FareClass, ticket_type: TicketType, fare_pence: int, seat: str \| None = None, status: BookingStatus = "booked"` |
| `Train` | pydantic model | `train_id, service_date, origin, destination, scheduled_departure, scheduled_arrival, seats_free: int = 0` - **one row per train per service date**; the two times are local clock times `HH:MM` |
| `Disruption` | pydantic model | `disruption_id, train_id, service_date, cause: DisruptionCause, delay_minutes: int = 0, cancelled: bool = False, published_at` |
| `PolicyBand` | pydantic model | `min_delay_minutes: int`, `percent_of_fare: int` |
| `Policy` | pydantic model | `version, bands, cancellation_percent_of_fare, voucher_bonus_percent, auto_approve_limit_pence, rebooking_uplift_limit_pence`; `percent_for_delay(delay_minutes: int) -> int` |
| `DeskData` | pydantic model | `bookings, trains, disruptions, policy`; `find_booking(booking_ref)`, `find_train(train_id, service_date)`, `find_disruption(train_id, service_date)` |
| `load_desk_data(dataset_dir: Path \| None = None) -> DeskData` | function | reads the four JSON files and validates |
| `DATASET_DIR` | module constant | `delaydesk/dataset` |

Conventions, unchanged except where noted:

- Money is an integer number of pence, in fields ending `_pence`. No floats anywhere.
- Rounding is always down (`//`), in both directions.
- `find_*` returns `None` when there is no match; it never raises. Raising belongs to module 3's tools.
- **Trains and disruptions are both keyed by train *and* service date.** (Changed in F1.)
- Lookups `.strip().upper()` their train or booking argument; the date is passed as written, `YYYY-MM-DD`.
- Closed sets are `Literal` aliases, never `str`. (Changed in F2.)
- `temperature` is `float | None`, defaults to `None`, and adapters send it only when it is set.
- `ScriptedModel.calls` is a log for inspection, never the script position. (Changed in F3.)
- `Policy.percent_for_delay` is the one shipped implementation of the bands; no lesson's sketch replaces it.

**Dataset after F1:** 6 bookings, **6 trains** (`TP1042` on both the 11th and the 12th, `TP1118`, `TP2207`,
`TP2310` on the 11th, `TP3004` on the 12th), 3 disruptions, 1 policy.

### Checks re-run after these fixes

- **Package rebuilt from the published markdown** of `build-models-package.md` (parsing the `###` path
  headings): 9 of 9 files listed in "Files this Build adds" are published in full, none missing, none extra.
  `python -m pytest tests -q` -> **19 passed in 0.28s** (was 16; three tests added). Both test files also run as
  plain scripts and print exactly the lines the lesson now shows.
- **All 12 Python blocks re-extracted to `.tmp/fix/` and re-run.** The seven standalone lesson blocks were run
  with `python -I` and their output compared byte-for-byte against the published `Output:` blocks:
  **all seven match**, including `provider-and-fake-model` after the `_index` change. The five Build blocks are
  the package and its tests, covered above. The three provider `complete` methods remain parse-only
  (`ast.parse`); their model ids were not touched.
- **Quiz:** re-read against the changes. No question or explanation depends on the `Train` record, `find_train`,
  the closed-set typing, `call_count` or `calls`. Q7's explanation ("the error message names both counts") is
  still literally true of the new message. Answers unchanged: `1, 2, 2, 3, 0, 2, 0, 2`.
- `node scripts/check-originality.js --fuzzy <ref A> <ref B> agentic-ai-engineer` -> **No matching titles**, with
  the new Case File title in place.
- `npm test` -> **157 passed, 0 failed.**
- `node scripts/content-status.js --print` -> *What Makes Software an Agent* | **written | 11 | 11**. Run with
  `--print`: `content/CONTENT_PROGRESS.md` holds another session's uncommitted edits and was not touched.
- No server was started for this pass (no markup, routing or styling changed; the edits are prose, code and JSON
  inside already-rendering units). Nothing was installed.
