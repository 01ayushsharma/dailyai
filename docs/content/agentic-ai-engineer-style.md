# Agentic AI Engineer: style decisions

Derived from the first finished module (`agents-defined`) after its review and fixes, and binding on modules 2-19.
It sits on top of `docs/CONTENT_GUIDE.md` and section 4 of `AGENTIC_COURSE_PIPELINE.md`; where this file is more
specific, this file wins. Later writers and reviewers: follow this. Flag, do not silently change, anything that
needs to differ - especially anything in **The frozen Delay Desk API** or **The dataset**, which are not yours to
edit without recording the change in the module notes.

Every rule here is meant to be checkable by a reviewer reading the file.

## Audience and tone

- **Who:** a working engineer who can already call a hosted model from Python, read a JSON response, write a
  function with type hints and run `pytest`. Several years of backend experience is a safe assumption.
- **Never re-explain:** Python syntax, virtual environments, dataclasses, exceptions, HTTP basics, prompt wording
  and prompt patterns, embeddings, chunking, vector stores, one-shot RAG. These belong to `python-for-ai`,
  `prompt-engineering` and `ai-engineer`. Link out instead (form below), once, in the `Before you start` line.
- **Do re-explain, every time it first appears in a module:** anything agent-specific - tool, tool registry, the
  loop, autonomy level, step budget, checkpoint, trace, span, trajectory, guardrail, injection. Define in **bold**
  at first use, in one plain sentence, then reuse the same word. No synonyms for a defined term.
- **Person:** second person ("you") in Lessons, Case Files and Builds. First person ("I") only inside Interview
  Questions model answers, which are written as the candidate speaking.
- **Register:** the senior colleague explaining a design decision at a whiteboard. Direct, specific, opinionated
  where the course has an opinion, and honest about trade-offs. Never breathless, never a sales pitch for agents - 
  this course says "default to a workflow" out loud.
- **Spelling:** British (organisation, summarise, behaviour, serialisable, modelled). Straight quotes only. No em
  or en dashes - use a spaced hyphen ` - ` for a parenthetical. No emojis. Oxford comma not required; be consistent
  inside a unit.
- **Numbers:** thousands separators in prose (`4,850p`, `2,425p`), none inside code or pasted program output
  (`4850p`) - the output must be byte-identical to a real run. Money in prose as `£24.25` with two decimals
  (`£50.00`, not `£50`), and as whole pence with a `p` suffix when quoting a field value.
- **Module cross-references:** "(module 14)" or "module 4 builds the real one". Name the number, never the title,
  never a lesson id. Forward references are one clause at most; no promises of detail.

### Banned words and tics

Reviewers should grep for these.

- **Words:** simply, just (as a minimiser), obviously, of course, seamlessly, robust, powerful, leverage, utilise,
  cutting-edge, game-changer, unlock, delve, "it's important to note", "at the end of the day".
- **The superlative closer.** A trailing clause that crowns the point: "- which is the cheapest safety control in
  the whole system", "- which is the only reason you will be able to...". Module 1 has three. **At most one per
  unit.**
- **The demonstrative pivot.** "That is it.", "That is the whole thing.", "That sentence is...", "That multiplier
  is...". Useful once or twice; it becomes a drumbeat across 168 units. **At most two per unit.**
- **The not-X-but-Y reframe** ("it is not an agent, it is an outage waiting for traffic"). **At most one per
  unit**, and only where the contrast is the point.
- **The one-line dramatic paragraph** used as a closer. One per unit, maximum.
- **Rhetorical questions as section openers.** Ask at most one per unit, in `Why this matters`.
- **Repeating a warning you have already given.** Link back: "the fence belongs in code (module 1)".
- Do not repeat the same analogy, the same worked case or the same opening move two modules running.

## Unit shapes

Prose word counts exclude fenced code, `<figure>` markup, tables and the `Before you start` line. Count prose only.

### Lesson (`type: lesson`)

`> **Before you start:** ...` one-sentence blockquote stating the prerequisite, then exactly:

`## Why this matters` → `## The idea` → `## Example` → `## Common mistakes` → `## Try it` → `## Recap`

No `#` title. `###` subsections allowed inside `The idea` and `Example` only; two or three, never more.

- **900-1500 words.** 1498 is the recorded ceiling precedent (`agent-or-workflow`); do not drift past 1500. Under
  900 means the lesson is thin, not tight - add the worked example, not more theory.
- `Why this matters`: a concrete situation, cost or failure in 3-6 sentences. No definitions, no theory.
- `The idea`: plain words first, then precise (see **How we explain**). Bold-define every new term. At most one
  `<figure class="diagram">`.
- `Example`: one complete runnable block that runs offline against `ScriptedModel` or a local stand-in, its real
  output in a `text` block headed `Output:`, then a short **notice list** - "Two things to notice." / "Notice four
  things." - of 2-4 observations in a single paragraph or short bullets. The notice list is required.
- `Common mistakes`: 4-6 bullets, each opening with a **bold symptom or wrong move**, then cause and fix.
- `Try it`: one task, then `**Expected result:**` giving the exact answer, including what it means if the reader
  got a specific plausible wrong answer. Numbers asserted here must have been reproduced by running them.
- `Recap`: 3-5 bullets, each a complete statement.

### Case File (`type: lesson`, title starts with `Case File:`)

Opens with the standing blockquote, not a `Before you start`:

`> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for people who build agents. The source is named so you can check it yourself.`

Then five sections - **no `## Example`**, because the unit has no code:

`## Why this matters` → `## The idea` (with `### What happened` and `### What this means for agent builders`) →
`## Common mistakes` → `## Try it` → `## Recap`

- **900-1500 words.** No code blocks. No diagram unless it shows the system that failed.
- `### What happened`: facts only, past tense, source named in the first sentence or two.
- `### What this means for agent builders`: 3-5 **bold lead-in** paragraphs, ending with a bullet list of the
  specific engineering responses, each tied to a module number.
- `Try it` applies the incident to the Delay Desk, not to the incident's own company.
- `Recap`: the first bullet restates the incident and the citation; the rest are the engineering lessons.

### Build (`type: task`, title starts with `Build:`)

Opens with: `> **Build.** You extend the \`delaydesk/\` package. Everything runs offline, with no API key and no network. Python 3.11 or newer.`

Then exactly:

`## Goal` → `## Scenario` → `## Files this Build adds` → `## Step by step` → `## Expected output` →
`## Self-check` → `## Stretch goal` → `## The full code` → `## Run the tests`

- **1200-2000 words of prose.** The full source listings do **not** count; neither do the file-tree block or the
  pasted test output. A Build whose prose is under 1200 words is under-explained however long its listings are.
- `Goal`: what exists at the end, in two paragraphs.
- `Scenario`: the Tallypath Rail situation in a short story. An optional `### Why this shape, and not a simpler
  one` answers the two objections a reviewer would raise, each as an italic quoted question.
- `Files this Build adds`: a `text` tree of every path, with a one-line `<-` comment on each new module, plus the
  sentence stating that nothing outside these files is touched and nothing depends on a later module.
- `Step by step`: numbered **bold** steps, one action each, explaining *why* this shape. Shell blocks are
  `powershell` (this is a Windows repo); give the POSIX equivalent only where the two genuinely differ.
- `Expected output`: the real `pytest -q` summary and the plain-script run, pasted from an actual run, with "Your
  timing will differ; the count should not."
- `Self-check`: 6-12 `- [ ]` items, each independently observable by running something.
- `Stretch goal`: one extension with its own `**Expected result:**`.
- `The full code`: `### \`path\`` heading per file, then that file **complete**. Every path in "Files this Build
  adds" must appear here, in full, in the same order. This is checkable programmatically; a reviewer should check it.
- `Run the tests`: the command `python -m pytest tests -q` and one sentence.

### Check (quiz JSON, title starts with `Check:`)

- A JSON array, **8 questions**, 4 options each, one correct, `answer` the 0-based index.
- Every index 0-3 used at least once across the quiz; do not key a run of the same index.
- Scenario questions ("here is a design, what is it / what breaks") beat definition questions. No trick questions,
  no "all of the above", no negations in the stem unless bolded.
- `explain` is one paragraph that says why the keyed option is right **and** why each wrong option is wrong. Wrong
  options must be plausible misconceptions a real engineer holds.
- Coverage must span the whole module: at least one question per Lesson plus one on the Build.
- A question may test an idea from an earlier module; never one from a later module.
- The reviewer answers all eight independently **before** looking at the key.

### Interview Questions (`type: lesson`, title starts with `Interview Questions:`)

- No blockquote. One short intro paragraph: who asks these, answer before reading, say it out loud, under a
  minute each, they become flashcards.
- Then **8-12** blocks, each `**Q1. Question?**` on its own line followed by the model answer. Numbering is
  continuous and starts at 1; the flashcard generator counts these blocks, so nothing else may use that bold form.
- Answers are **first person**, 4-7 sentences, 90-160 words, speakable in under a minute. No bullets, no code
  blocks, no headings inside an answer.
- Order: definitions first, judgement calls and trade-offs last.
- Every answer must agree with what the module's Lessons actually say, including the hedges. If a Lesson softened
  a claim, the interview answer softens it too.
- **1400-1900 words** total.

### Deep Dive (`optional: true`)

- Same six sections and the same `Before you start` line as a Lesson, plus a second blockquote sentence:
  the unit is optional and what the reader loses by skipping it.
- **900-1400 words.** May assume more: no analogy required, a denser `The idea`, and it may cite a paper or a
  specification by name. It must not introduce anything a later required unit depends on.

## How we explain

- **Plain words, then precise.** Every Lesson's `The idea` opens with the mechanism in words a non-specialist
  could follow, then restates it exactly. Module 1 does this as "Here is the test, in plain words: who decides
  what happens next?" followed by three formal definitions. Never the precise version first.
- **An everyday analogy where the concept is abstract** - a mechanism, a spectrum, a boundary or a contract.
  Module 1's are the recipe and the cook sent to a market, the new colleague's first year, the form rather than the
  letter. Introduce it with "The everyday version:" or "Think of it as", keep it to 2-4 sentences, use it once and
  drop it. **Do not force one** onto a unit that is already concrete: an HTTP call, a project brief or a setup
  lesson needs the plain-words opening, not a metaphor. A strained analogy is worse than none, and a reviewer
  should cut it.
- **Worked example before the general rule.** Show the Delay Desk case with real numbers, then state the rule it
  illustrates. Not the reverse.
- **One idea per lesson.** If a lesson needs two definitions plus two mechanisms, it is two lessons; raise it
  rather than cram.
- **Every claim is checkable.** Numbers in prose come from a run; API behaviour comes from current official
  documentation. No invented statistics, benchmarks, testimonials or claims about named companies.
- **Trade-off tables** rather than advocacy: a two-column table with "Who / Cost / Testing / Worst case /
  Debugging" style rows, and a stated default.

### Diagrams

One per Lesson at most, only for a loop, a flow, a boundary or an architecture. Never for a list. Copy these
conventions exactly:

```html
<figure class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-labelledby="xxx-t xxx-d">
<title id="xxx-t">One sentence naming what the diagram shows</title><desc id="xxx-d">Two to four sentences describing it in full, so the diagram is usable without seeing it.</desc>
<defs><marker id="ah-xxx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">A SHORT ALL-CAPS LABEL</text>
<rect class="d-box" x="190" y="34" width="130" height="34" rx="8"/><text class="d-txt" x="255" y="56">box text</text>
<path class="d-line" d="M320 51H368" marker-end="url(#ah-xxx)"/>
<text class="d-sub" x="455" y="235">a closing note</text>
</svg>
</figure>
```

- `viewBox` width is always **760**; height 200-260. Everything must fit inside it; the SVG scales to ~286 px on a
  360 px screen, so no text under 11 px and no more than about six boxes per row.
- `xxx` is a short slug unique to the lesson (`aow`, `al`, `mca`, `pfm`, `sos`, `pe`, `ddb`). Both the
  `aria-labelledby` ids and the marker id use it, so two diagrams on one page never collide.
- Classes only, never inline fills: `d-box` (+ `alt` cyan / `good` green / `warn` amber), `d-txt` (centred, 13px),
  `d-sub` (muted, 11px), `d-label` (muted caps), `d-line` (+ `dash` for a feedback or return edge). They are
  defined in `public/styles.css` and have a print/light-mode override - do not add new classes or hard-coded
  colours, which would break light mode.
- `<title>` and `<desc>` are mandatory, and `role="img"` with `aria-labelledby` naming both ids.
- Only `text-anchor:start` is an acceptable inline style, for left-aligned row labels.
- No `figcaption` in this course; the prose around the figure does that job.

### Link-outs to other courses

- The app is a **hash router**. The only correct form is `](#/item/<course-id>)`. `](/courses/<id>)` is not a route
  and `#/courses/<id>` redirects to the course list - both are dead links, and all three link-outs in module 1 were
  originally wrong this way.
- Valid targets: `#/item/python-for-ai`, `#/item/prompt-engineering`, `#/item/ai-engineer`.
- A link-out lives in the `Before you start` blockquote, written as prose: "the [Python for AI](#/item/python-for-ai)
  course covers it, and the files, JSON and errors module is the one to read." At most one per unit. Never link out
  from mid-lesson to excuse skipping an explanation we owe the reader.

## Case File rules

- **Real, publicly documented incidents only.** A court or tribunal decision, a regulator's finding, an official
  investigation report, or an organisation's own published postmortem.
- **Name the source by organisation and type**, with the citation, in `### What happened`: "the Civil Resolution
  Tribunal of British Columbia ... *Moffatt v. Air Canada* (cited as 2024 BCCRT 149)". Not "reports said".
- **Invent nothing.** No numbers, amounts, quotations, names, job titles or dates that are not in the source. Use
  the year alone if the date is not certain.
- **If a claim cannot be verified, cut it. Do not soften it.** A hedged unverified claim is still an unverified
  claim, and "reportedly" is not a source.
- **Correct the press framing.** Headlines compress rulings wrongly; say plainly what the finding actually was,
  and give the distinction its own paragraph if the popular version differs (module 1: negligence damages, not
  enforcement of the chatbot's promise as a contract). The unit **title** must match the body, not the headline.
- **Fall back to a hypothetical** when you cannot verify enough to write the unit. Label it in the opening
  blockquote - `> **Case File: a hypothetical.** No real incident is described; this scenario is constructed to
  show a failure mode.` - keep the same five sections, and record the fallback in the module notes.
- **Prefer incidents the references do not pair with the same topic**, and record each Case File and its source in
  the module notes for the final report.
- **Standing instruction to reviewers:** challenge every factual claim in a Case File against the primary source.
  Where the primary source refuses automated fetches, verification rests on independent secondary sources that
  quote it and agree with one another; say so in the review, list them, and name each claim you could not confirm.
  A Case File is never signed off on the writer's word.

## Code conventions

- **Python 3.11**, type hints on every function and field, small functions, `snake_case`, double-quoted strings,
  4-space indent. Every file block starts `# path/name.py - what it does`.
- **Every example runs offline**, against `ScriptedModel` or a small local stand-in. Never a network call in a
  block we tell the reader to run.
- **Never a key, real or fake-looking**, anywhere - not in code, output, prose or JSON. Keys come from
  `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY` at call time, and a missing key raises `MissingApiKey`.
- **Tests are plain `assert` functions** in `tests/test_*.py`, runnable both as `python -m pytest tests -q` and as
  `python tests/test_x.py`. Each test file puts the project root on `sys.path` at the top for the second path. Test
  names are sentences: `test_train_lookup_needs_the_train_and_the_date`.
- **Expected output is pasted from a real run**, byte for byte, in a `text` block. If you edited the code, re-run
  it and re-paste. Never hand-write what you think it prints.
- **Pin versions** in every install line.
- **Installed and usable:** `pydantic==2.10.6`, `httpx==0.28.1`, `fastapi==0.115.7`, `langchain==0.3.24`,
  `langgraph==1.0.1`, `pytest==8.3.5`, numpy, pandas, plus the standard library. Code using only these must be
  **executed**, and its real output pasted.
- **NOT installed and never to be installed:** `mcp`, `crewai`, `google-adk` (modules 9 and 11). Also any code that
  calls a real provider. These blocks are **parse-checked with `ast.parse`**, their API usage **verified against
  the official documentation** for the pinned version, and listed in the module notes and the final report as
  **"verify on a machine with the package installed"**. State in the lesson which version the code was written for.
- **Model ids date fast.** Any default model id is an example of the shape, not a recommendation; say so, and
  re-check it against the provider's published deprecation timetable at review. Module 1's are `gpt-6-luna`,
  `claude-opus-5-5`, `gemini-3.8-flash`.
- **Markdown hazard:** a Python block containing three literal backticks breaks the fence and every extractor.
  Write `` r"`{3}(?:json)?\s*(.*?)`{3}" `` and `fence = "`" * 3`, with a comment saying why.
- **Shell blocks are `powershell`.** Output blocks are `text`. Python is `python`, JSON is `json`.

## The frozen Delay Desk API

Reproduced from the end of `docs/content/agentic-ai-engineer-agents-defined-notes.md` ("Fixes (attempt 2)"), which
supersedes the earlier sections of that file. **Modules 2-19 use exactly this.** Package layout:

```text
delaydesk/__init__.py
delaydesk/models.py
delaydesk/data.py
delaydesk/dataset/{bookings,trains,disruptions,policy}.json
tests/test_models.py, tests/test_data.py
```

Test command: `python -m pytest tests -q`.

### `delaydesk.models`

| Name | Kind | Signature / fields |
|---|---|---|
| `ChatMessage` | frozen dataclass | `role: str` (`"system"`, `"user"`, `"assistant"`), `content: str` |
| `ModelReply` | frozen dataclass | `text: str`, `model: str`, `input_tokens: int = 0`, `output_tokens: int = 0`, `finish_reason: str = "stop"`, `tool_calls: list[dict] \| None = None` |
| `ChatModel` | `typing.Protocol` | attribute `name: str`; `complete(messages, *, temperature: float \| None = None, max_tokens: int = 512) -> ModelReply` |
| `ScriptedModel` | dataclass | `script: list[str]`, `name: str = "scripted"`, `calls: list[list[ChatMessage]] = []`, private `_index` (`init=False`, `repr=False`); `complete(...)`, property `call_count -> int` returning `_index` |
| `OpenAIModel`, `AnthropicModel`, `GeminiModel` | dataclasses | `name`, `base_url`, `timeout_seconds: float = 30.0`; the same `complete` signature; key read from the environment at call time |
| `count_tokens_roughly(messages) -> int` | function | four characters per token, budgets only, never for money |
| `parse_structured(text, schema: type[T]) -> T` | function | strips one markdown fence, `json.loads`, `model_validate`; raises `ModelError` |
| `load_model(name: str \| None = None) -> ChatModel` | factory | reads `DELAYDESK_MODEL`; default `"scripted"`; an unknown name raises `DelayDeskError` |
| `DelayDeskError` → `ModelError` → `ScriptExhausted`, `MissingApiKey` | exceptions | catch by type, **never** by message text |

### `delaydesk.data`

| Name | Kind | Fields / signature |
|---|---|---|
| `FareClass` | `Literal` alias | `"standard"`, `"first"` |
| `TicketType` | `Literal` alias | `"advance"`, `"off_peak"`, `"anytime"` |
| `BookingStatus` | `Literal` alias | `"booked"`, `"travelled"`, `"cancelled"`, `"refunded"` |
| `DisruptionCause` | `Literal` alias | `"signal_failure"`, `"flooding"`, `"staff_shortage"` |
| `Booking` | pydantic model | `booking_ref, passenger_name, email, train_id, service_date, origin, destination, fare_class: FareClass, ticket_type: TicketType, fare_pence: int, seat: str \| None = None, status: BookingStatus = "booked"` |
| `Train` | pydantic model | `train_id, service_date, origin, destination, scheduled_departure, scheduled_arrival, seats_free: int = 0` |
| `Disruption` | pydantic model | `disruption_id, train_id, service_date, cause: DisruptionCause, delay_minutes: int = 0, cancelled: bool = False, published_at` |
| `PolicyBand` | pydantic model | `min_delay_minutes: int`, `percent_of_fare: int` |
| `Policy` | pydantic model | `version, bands, cancellation_percent_of_fare, voucher_bonus_percent, auto_approve_limit_pence, rebooking_uplift_limit_pence`; `percent_for_delay(delay_minutes: int) -> int` |
| `DeskData` | pydantic model | `bookings, trains, disruptions, policy`; `find_booking(booking_ref)`, `find_train(train_id, service_date)`, `find_disruption(train_id, service_date)` |
| `load_desk_data(dataset_dir: Path \| None = None) -> DeskData` | function | reads the four JSON files and validates |
| `DATASET_DIR` | module constant | `delaydesk/dataset` |

### Conventions that must not change

- **Money is an integer number of pence**, in fields ending `_pence`. No floats anywhere in the package, ever.
- **Rounding is always down** (`//`), in **both** directions - the passenger never gets a penny the policy does not
  allow, and the books balance.
- **`find_*` returns `None`** when there is no match. It never raises. Raising belongs to module 3's tools.
- **Trains and disruptions are both keyed by train *and* `service_date`.** One `Train` row is one train on one day,
  so seat counts and lookups are per date.
- Lookups `.strip().upper()` their train or booking argument; the date is passed as written, `YYYY-MM-DD`.
- **Closed sets are `Literal` aliases, never `str`.** This is what makes "a typo in the JSON is a loud validation
  error at load time" true. Adding a value means extending the alias - deliberately, in a diff a reviewer sees.
- **`temperature` is `float | None`, defaults to `None`, and adapters send it only when it is set.** Several
  current models reject sampling parameters outright; an interface that always sends one cannot talk to them.
- **`ScriptedModel.calls` is a log for inspection, never the script position.** The cursor is `_index`. Clearing,
  trimming or rebuilding `calls` must not move the script.
- **`Policy.percent_for_delay` is the one shipped implementation of the bands.** No lesson's sketch replaces it, no
  module re-implements the band arithmetic. `delay-desk-brief`'s `policy.py` is explicitly a teaching sketch.
- **Exceptions are caught by type**, never by matching message text.
- **No key, no network, no float money, no mutable default that is really shared state.**

### What later modules MAY extend, and how

| Allowed | How |
|---|---|
| `ModelReply.tool_calls` | Module 3 gives it a proper type (`list[ToolCall] \| None`). It stays `None` through module 2. Reserved on purpose. |
| `ChatModel.complete` | Module 3 widens it **once**, for tool calling, keeping `temperature`/`max_tokens` keyword-only and `None`-defaulted. Say in the lesson that this is the deliberate widening module 1 promised. |
| `DisruptionCause` and the other `Literal` aliases | A module that needs a new cause or status **extends the alias and the dataset together**, in the same Build, and records it in its notes. Never passes a bare `str` past the alias. |
| New modules under `delaydesk/` | `tools.py` (3), `runner.py` (4), `state.py` (7), and so on - new files, not new fields on module 1's records. |
| New dataset rows | Added, never edited. Existing rows are depended on by later modules (below). |
| New exception types | Subclass the existing tree under `DelayDeskError`; never introduce a second root. |

**Must not change:** field names, field types, the `_pence` suffix, round-down, the `find_*`-returns-`None`
contract, the two-key lookups, `ScriptedModel`'s cursor/log split, the `temperature` default, the exception tree's
root, the package paths, or the test command. Anything here that genuinely must change goes back to the
orchestrator with the reason, and this file is updated in the same commit.

## The dataset

All of it is invented. Tallypath Rail, its five stations, every train, passenger, fare, disruption and policy rule
are fictional, and every unit that introduces data says so. No real operator, scheme or person is described.
Email addresses use `example.com`, which is reserved for documentation.

- **Stations:** Ashcombe Central, Pellingford, Marrow Hill, Dunnel Bay, Kestrel Quay.
- **Trains (6 rows, one per train per service date):** `TP1042` on 2026-03-11 and on 2026-03-12 (`seats_free: 48`),
  `TP1118`, `TP2207` (`seats_free: 0`), `TP2310` (`seats_free: 22`) on 2026-03-11, `TP3004` on 2026-03-12.
- **Disruptions (3):** `DSR-2026-03-11-01` (TP1042, `signal_failure`, 74 min), `DSR-2026-03-11-02` (TP2207,
  `flooding`, cancelled), `DSR-2026-03-12-01` (TP3004, `staff_shortage`, 22 min).
- **Policy `tallypath-delay-repay-v1`:** bands 30→25%, 60→50%, 120→100%; cancellation 100%; voucher bonus 10%;
  `auto_approve_limit_pence` 5000; `rebooking_uplift_limit_pence` 2000.

**The six bookings, and what each one is for.** These cases were designed for later modules; do not change their
numbers, and re-use them rather than inventing a new scenario.

| ref | passenger | train / date | fare | the case it exists for |
|---|---|---|---|---|
| `TP-4417` | Rina Odell | TP1042, 2026-03-11 | 4,850p | the canonical **auto-approved** claim: 74 min → 50% → 2,425p, under the 5,000p limit |
| `TP-4418` | Samuel Breck | TP1042, 2026-03-11 | 11,200p | the **escalation** pair: same delay, 5,600p, over the limit |
| `TP-4501` | Nadia Harrow | TP2207, 2026-03-11 | 2,630p | the **cancelled service**, 100% of fare, seat 14D |
| `TP-4502` | Tomas Vey | TP2207, 2026-03-11 | 1,980p | cancelled service with **no seat assigned** |
| `TP-4610` | Priya Ansell | TP3004, 2026-03-12 | 7,400p | the **under-threshold** case: 22 min, nothing owed, and the passenger still needs an answer |
| `TP-4288` | Dermot Kyle | TP1118, 2026-03-11 | 3,100p | **no disruption at all**: `find_disruption` returns `None` |

Also depended on: `TP2207` full on the 11th next to `TP2310` with 22 seats free (module 3's rebooking tool), and
`TP1042` on two dates with different `seats_free` (the "same train, different day" rule). Worked figures that must
stay consistent everywhere: 4,850p / 74 min / 50% / 2,425p / voucher 2,667p, and 11,200p → 5,600p → escalate.

## Naming and consistency rules for new code

- **Domain names, not framework names.** `price_claim`, `rebook_seat`, `escalate` - never `LLMChainHandler` or
  `AgentExecutorWrapper`. Names must survive the framework being swapped in module 10 or 11.
- Classes `CapWords`, functions and fields `snake_case`, constants `UPPER_SNAKE`, private `_leading_underscore`.
- Prefix conventions already in use, to be continued: `find_*` for a lookup returning `None`, `load_*` for
  something that reads files and validates, `count_*_roughly` for an estimate, `*_pence` for money, `*_minutes`
  for durations, `*_limit_pence` for a cap, `_id` for a key, `*_date` for a `YYYY-MM-DD` string.
- Tool functions are verbs; record classes are singular nouns (`Booking`, not `Bookings`).
- One concept, one name, course-wide. If module 7 calls it a checkpoint, module 16 does not call it a snapshot.
- New modules go in `delaydesk/<thing>.py`, new tests in `tests/test_<thing>.py`, matching names.
- Every Build re-runs the **whole** suite and reports the cumulative count; a later Build must never break an
  earlier one's tests. If it would, that is a design change to escalate, not a test to delete.
- A fictional name added later follows the existing register: invented British-sounding places and plain personal
  names, nothing resembling a real operator or company.

## Avoid

- Invented statistics, benchmarks, quotes, testimonials or claims about named companies.
- Unverified APIs. If you are not sure a method exists, teach the concept in plain Python and say so.
- Reteaching Python, prompt wording or basic RAG. Link out once; do not apologise for assuming them.
- Framework advocacy. State the default, name the alternative in a sentence, and let module 11's comparison table
  carry the argument.
- A wall of theory before anything runs, more than one new concept per example, or a diagram that restates a list.
- Repeating module 1's analogies, worked case wording or Case File framing. Reuse the *data*, not the *prose*.
