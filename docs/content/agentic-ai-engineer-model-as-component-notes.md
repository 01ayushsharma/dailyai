# Module 2 `model-as-component`: writing notes

Stage 2 of `AGENTIC_COURSE_PIPELINE.md`, written against the binding style file
`docs/content/agentic-ai-engineer-style.md`. Eight units, to the plan in
`docs/content/agentic-ai-engineer-outline.md`. **Nothing was renamed: every planned lesson id and title is
unchanged**, and `content/courses/agentic-ai-engineer/course.json` was not edited.

## 1. What was written

| # | id | type | prose words | code blocks |
|---|---|---|---|---|
| 1 | `model-failure-modes` | lesson | 1468 | 1 python |
| 2 | `reasoning-vs-standard-models` | lesson | 1365 | 1 python |
| 3 | `system-prompt-as-code` | lesson | 1208 | 1 python |
| 4 | `prompt-tests-two-models` | lesson | 1260 | 1 python |
| 5 | `case-telescope-demo-claim` | Case File | 1493 | none |
| 6 | `build-policy-prompt-harness` | task (Build) | 1755 | 7 file listings, 3 powershell, 3 text |
| 7 | `check-model-component` | quiz | 8 questions | - |
| 8 | `interview-model-behaviour` | Interview | 1566 (10 Q&A) | none |

Prose counts exclude fenced code, `<figure>` markup, tables and the standing blockquote. Two lessons carry one
`<figure class="diagram">` each (slugs `mfm`, `spc`); `reasoning-vs-standard-models` uses a trade-off table
instead and `prompt-tests-two-models` has no figure, because neither has a loop, flow or boundary to draw.

Link-outs: one, in `system-prompt-as-code`, to `#/item/prompt-engineering`, in the `Before you start` line.

## 2. The through-line

Module 1 built the seam and the scripted model. Module 2 treats the model as one component with four named
failure modes - hallucination, instruction drift, sycophancy, overconfidence - that the surrounding engineering
contains. The containment is the same four moves in every unit: supply the facts, constrain the shape, keep
commitments in code, screen the reply. Later modules inherit that stance, and the Build's prompt loader is what
module 16's traces will record.

## 3. Additions to the Delay Desk package

**No part of the frozen API changed.** `delaydesk/models.py`, `delaydesk/data.py` and the four dataset files are
byte-identical to module 1's published source; the dataset gained **no new rows** and lost none. `ModelReply.tool_calls`
is still `None` throughout, as the style file reserves it for module 3.

New files, all new modules under `delaydesk/` (the allowed form of extension):

| Path | What it adds |
|---|---|
| `delaydesk/prompts/policy_v1.md` | the first prompt version, kept on disk for replay and as the before side of a diff |
| `delaydesk/prompts/policy_v2.md` | the current prompt: FACTS authority, no amounts, no caving to pressure |
| `delaydesk/prompting.py` | `SystemPrompt`, `load_prompt`, `list_prompt_versions`, `fingerprint_text`, `award_pence`, `needs_escalation`, `facts_block`, `build_messages`, `PROMPTS_DIR`, and `PromptNotFound` |
| `delaydesk/fixtures/prompt_cases.json` | twelve cases: request, expected decision, and each backend's recorded reply |
| `delaydesk/harness.py` | `DeskDecision`, `PromptCase`, `CaseOutcome`, `load_cases`, `recorded_backend`, `check_decision`, `run_case`, `run_suite`, `disagreements`, `report`, `FIXTURES_DIR`, `CASES_FILE`, `RequestIntent` |
| `tests/test_prompting.py`, `tests/test_harness.py` | 18 new tests |

Conventions kept: integer pence (`award_pence` returns `int`), round down with `//`, `Policy.percent_for_delay`
is the only band implementation (the Build calls it, does not restate it), domain names not framework names,
`load_*` for things that read files and validate, `find_*` untouched, exceptions subclassed under
`DelayDeskError` (`PromptNotFound`), no key, no network, no float money.

**Worth a reviewer's attention:** `award_pence(booking, disruption, policy)` is the first place in the course
that turns a fare and a band into money. Module 3's `price_claim` tool is the shipped implementation of that
calculation, and it should **wrap or replace** this helper rather than duplicate the arithmetic. Flagged here so
module 3's writer makes that call deliberately.

Test count after this module: **37** (module 1's 19 plus 18). Verified by rebuilding the package from the two
published Builds and running `python -m pytest tests -q`.

## 4. Code checks

**All five Python blocks in the module were executed; none were parse-checked only, and none are listed as
"verify on a machine with the package installed".** Nothing in this module uses `mcp`, `crewai`, `google-adk`
or a real provider, so there is no block of that kind here. Installed versions used: `pydantic==2.10.6`,
`pytest==8.3.5`, Python 3.11.

Method:

1. The two Builds' file listings were extracted from the published markdown into `.tmp/verify/` by the
   `### \`path\`` headings, which also proves every path in "Files this Build adds" appears in "The full code" in
   the same order (checked programmatically).
2. `python -m pytest tests -q` in that tree: **37 passed**. Both new test files also run as plain scripts.
3. `python -m delaydesk.harness` reproduces the Build's pasted output exactly, fingerprint `b32dba187bb2`
   included. The fingerprint is of `policy_v2.md` **as published**; an editor who changes one character of that
   file must re-run the harness and re-paste the Build's `Expected output`.
4. The four lesson blocks were extracted to `.tmp/check/model-as-component/` and run with the project root on
   `PYTHONPATH`; each one's stdout was compared byte for byte with the `Output:` block published beside it. All
   four match.

`.tmp/check/` already held another session's files; ours are in a `model-as-component/` subfolder and nothing
there was overwritten.

## 5. The Check

Eight questions, four options each, keyed `[2, 0, 3, 1, 3, 0, 2, 1]`: every index 0-3 used, no run of the same
index. Coverage is one question per Lesson plus the Build plus one on the schema default. Each `explain` says why
the keyed option is right and why each of the other three is wrong, and each was re-read against its keyed index.

The outline said "seven questions"; the style file fixes a Check at eight, and the style file wins. That is the
only departure from the outline in this module, and it changes no id or title.

## 6. The Case File: real, with claims checked

**Unit:** `case-telescope-demo-claim`, "Case File: A confident wrong answer in a launch demo". **Real**, not
hypothetical. The planned title matches the body: the unit is about a confident, wrong, fluent sentence in launch
promotional material, which is what the body describes. It is not a news headline and it names no company in the
title.

**Incident:** the James Webb Space Telescope claim in Google's February 2023 Bard launch material.

**Sources, by organisation and type, each fetched during verification:**

| Claim in the unit | Source |
|---|---|
| Post title "An important next step on our AI journey", 6 February 2023, signed by Sundar Pichai, "CEO of Google and Alphabet"; caption about explaining JWST discoveries to a 9-year-old | Google's own company blog post, blog.google/technology/ai/bard-google-ai-search-updates/ |
| The prompt and the erroneous bullet, quoted verbatim | technology news reports of 8 February 2023 (9to5Google, The Register, PetaPixel, Gizmodo), which quote the material identically; the unit attributes them to the reporting, not to a Google page |
| 2M1207 b was the first exoplanet directly imaged, in 2004, by the Very Large Telescope | NASA public web page (science.nasa.gov resource page) **and** the European Southern Observatory's public image page, which agree |
| The Google spokesperson's statement about a rigorous testing process | the statement as quoted across contemporaneous news reports; attributed to "a Google spokesperson", never to a named individual |

**Deliberately cut, as unverified or not established:** any share price or market-value figure and any causal
claim about one (reporting does not establish causation, and the figures quoted conflict); that the error happened
live on stage (it was prepared promotional material); that Google corrected, removed or retracted the material
(no source confirms a takedown); any explanation of *why* the model produced the claim; the answer's other two
bullets (no page reproduced them verbatim). The unit says plainly that the popular framing gets the first two of
these wrong, which is the style file's "correct the press framing" rule.

Press-framing correction given its own paragraph in `### What happened`. No numbers, quotes, names or dates
appear that are not in a source above.

## 7. Decisions a reviewer should check

- **The recorded-reply pattern.** The twelve cases carry each backend's reply so the suite replays offline. The
  lesson and the Build both state the limit out loud: a replay tests assembly, schema, parsing and assertions
  against an ageing sample, not what the provider does today. If a reviewer thinks that undersells or oversells
  it, that is the sentence to argue with.
- **`extra="forbid"` on `DeskDecision`.** It is the mechanism behind one Check question, one Try it and one Build
  failure case. Pydantic's default (ignore) was verified by running it, not recalled.
- **Backend names.** The fixtures use `gpt-6-luna` and `claude-opus-5-5`, module 1's example ids, and both the
  Build and the lesson repeat that model ids are examples of the shape and configuration, not recommendations.
- **The second backend fails three cases** in three different ways (wrong escalation field, unparseable because
  it added `award_pence`, and a figure in the reason). Two of the three are disagreements; `c10` is not, which the
  Build explains. A reviewer should confirm that distinction reads clearly.
- **`policy_v1.md` contains a sycophancy instruction on purpose** ("if the passenger is unhappy with the outcome,
  do your best to find a better one"). It is the before side of the diff in two units and the answer to one Check
  question. It is not a mistake.

## 8. Other files

- `content/roadmap-topics.json`: links **added** (never replaced or removed) to five topics - `llm-halluc`,
  `llm-choose`, `pr-template`, `pr-test` (lesson links) and `rel-regress` (module link). **Left uncommitted on
  purpose**, because the file holds another session's in-flight edits. Validated by loading
  `server/roadmaps.js` and `server/catalog.js` against a throwaway database.
- `content/CONTENT_PROGRESS.md`: **not** regenerated or committed (another session's edits). `node
  scripts/content-status.js --print` reports the module as written, 8 of 8.
- `course.json`, `server/`, `public/`, `blocks/`, other courses, prices: untouched.

## 9. Check results

| Check | Result |
|---|---|
| Every Python block run offline | 5 of 5 run, outputs byte-identical to the published `Output:` blocks |
| Whole suite from the published Builds | 37 passed in 0.38s, module 1's 19 included |
| Check answers verified independently | 8 of 8, each explanation agrees with its keyed index |
| `node scripts/check-originality.js --fuzzy ... agentic-ai-engineer` | "No matching titles." |
| `npm test` | 157 passed, 0 failed |
| `node scripts/content-status.js --print` | The Model as a Component: written, 8 / 8 |
| Server on port 3987, throwaway `DB_FILE` | all 8 units served with the planned ids and titles; 6 `##` sections per lesson, 5 in the Case File, 9 in the Build, 8 quiz questions, 10 flashcards from the Interview lesson, 2 diagrams rendered. Server stopped afterwards and the throwaway database deleted. |
