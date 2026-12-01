# AI Product Management: outline decisions and notes

Stage 1 of `AIPM_COURSE_PIPELINE.md`. Companion files: `ai-product-management-outline.md` (the review sheet) and
`ai-product-management-coverage.md` (the blocking coverage table against reference A).

---

## 1. What was built

- `content/courses/ai-product-management/course.json` rewritten: 18 modules (0-17), ids and titles exactly as fixed
  by the brief, 2-4 chapters per module, **145 units** (142 required + 3 optional Deep Dives), every unit with an
  explicit unique `id`, `title`, `type` and `level`.
- The four dropped modules (`pm-ml-dl`, `pm-verticals`, `pm-adoption`, `pm-trends`) are gone; their topics are
  absorbed into modules 2, 14 and 15 as the brief directs, and every roadmap link that pointed at them was repointed.

## 2. Decisions taken

**Size.** The brief asks for roughly 120-140 units. The outline lands at **142 required + 3 optional = 145**.
The overshoot is deliberate and small: the `Must cover` columns for modules 1, 2, 8 and 10 each hold seven or eight
distinct ideas, and the brief also says to keep one idea per lesson rather than cram. Rather than merge two
must-cover topics into one lesson, modules 1 (6 Lessons), 2 (7, one optional) and 8 (6, one optional) run long and
the remaining modules run at 4-5. If the orchestrator wants a hard 140, the cheapest cuts are the two
spreadsheet Deep Dives in modules 8 and 11 (their content also lives in those modules' PM Kits).

**Lesson budget per module.** Fixed overhead is 4 units in modules 1-15 (Case File + PM Kit + Check + Interview
Questions), 3 in module 16 (no Case File) and 2 in module 17. Everything else is lesson budget.

**PM Kits.** All thirteen kits named in the brief have exactly one home: opportunity scorecard (3), AI suitability
checklist (1), data readiness audit (4), build/buy/fine-tune matrix (5), AI feature spec (6), eval rubric and golden
set (8), launch and rollout plan (9), experiment design (10), unit economics and pricing sheet (11), risk register
and model card (12), stakeholder and team plan (13), AI roadmap (14), agent go/no-go memo (15). Four modules had no
kit left, so four were added: **model briefing sheet** (2), **AI interaction spec and copy sheet** (7),
**story bank and practice plan** (16) and the **capstone pack** (17, which is the capstone task itself).
Experiment design went to module 10 rather than 9 because module 9 owns the rollout plan and module 10 owns
attribution; A/B-test *mechanics* are still taught in module 9.

**Deep Dives (3, all `optional: true`).** `deep-dive-a-classifier-in-twenty-lines` (module 2, pure Python, no
installs), `deep-dive-precision-and-recall-in-a-spreadsheet` (module 8, formulas only) and
`deep-dive-the-cost-model-in-a-spreadsheet` (module 11, formulas only). Per the brief these are the only units where
code may appear; two of the three are spreadsheet formulas rather than code, which suits a no-coding audience.

**Module 17 keeps an Interview Questions lesson.** The brief exempts modules 16-17 from a Case File only. The
capstone's interview lesson is about walking an interviewer through the pack, so it does not duplicate module 16.

**Boundaries with other courses.** Agent *building* depth stays in `agentic-ai-engineer` (module 15 lesson 1 says
so); retrieval depth stays in `rag-engineering`; prompting stays in `prompt-engineering` (named in the
prerequisites line); Python stays in `python-for-ai`. Module 2 covers RAG and agents only as adaptation routes a PM
must be able to compare.

**Case Files.** Fifteen, one per module 1-15, each a **publicly reported** product event with the source *type*
named in the plan (earnings release, news-agency investigation, tribunal decision, regulator order, peer-reviewed
study, data-protection decision, institutional audit, company blog post). Titles are our own words and do not name
the company, so the writer must name the company and the source in the lesson itself and must not invent detail.
Writers should verify each one against a primary source before writing, and swap in a clearly labelled hypothetical
if a fact cannot be confirmed.

**Numbers.** Every Pocketwise figure - the analytics table, cost sheet, eval sheet, pricing - is fictional and must
be labelled illustrative. No market size, adoption percentage or model price is to be stated as current fact;
lessons show the calculation and tell the learner where to look up today's figure.

**Regulation.** Module 12 covers the EU AI Act risk tiers and India's DPDP Act / current advisories at a high level
only, always with the official source named and a standing line that real decisions go to legal or compliance.
Module 4 carries the consent and retention half of the same material.

## 3. Pocketwise, as fixed by module 1

Module 1's `pocketwise-and-its-numbers` is the single definition of the running product and **every later module
reuses it without redefining it**: a fictional Indian personal-finance app, about a million users, spending tracker
plus bill reminders plus savings goals; the learner is its first AI product manager; the cast is an engineering
lead, a data scientist, a designer, a compliance officer, a head of growth and a CEO. Two features ship across the
course - smart categorisation with spending insights (low risk, high volume) and Ask Pocketwise (a conversational
assistant over the user's own money) - and module 15 evaluates a bill-payment agent and recommends a decision on it.
The shared data is a product analytics table, a support-ticket sample, user research notes, a cost sheet and an eval
sheet, all defined inline in module 1.

The module writer for module 1 must invent and fix the names, table columns and illustrative figures, and record
them in `docs/content/ai-product-management-style.md` after the style check, because modules 3-17 depend on them.

## 4. Roadmap links

`content/roadmap-topics.json`: **53 topics touched, 6 module refs repointed, 62 lesson links added.** Repointed:

| topic | old module ref | new |
|---|---|---|
| `pm-ml-dl` | `ai-product-management/pm-ml-dl` (dropped) | `ai-product-management/pm-model-lifecycle` |
| `pm-verticals` | `ai-product-management/pm-verticals` (dropped) | `ai-product-management/pm-evolving` |
| `pm-adopt` | `ai-product-management/pm-adoption` (dropped) | `ai-product-management/pm-evolving` |
| `pm-trends` | `ai-product-management/pm-trends` (dropped) | `ai-product-management/pm-agents` |
| `pm-data` | `ai-product-management/pm-model-lifecycle` | `ai-product-management/pm-data` (module 4 now owns data) |
| `pm-ux` | `ai-product-management/pm-ai-native` | `ai-product-management/pm-ux` (module 7 now owns AI UX) |

No topic was added, removed or reworded; only `links` changed. `content/roadmaps.json` needed **no change** - its
only `ai-product-management/...` refs are module milestones pointing at `pm-foundations`, `pm-model-lifecycle`,
`pm-metrics-growth`, `pm-ai-native` and `pm-go-to-market`, all of which survive. The topic ids `pm-ml-dl`,
`pm-verticals` and `pm-trends` listed in `roadmaps.json` stages are **topic** ids, not module ids, and are untouched.
The server starts, which is the validator for both files.

One topic, `pm-prototype` ("Prototyping with prompts"), was left without a link: this course has no prototyping
lesson, and the topic belongs to `prompt-engineering`. Flagging rather than forcing a weak link.

## 5. Database

Checked every column of all 22 tables in `data/dailyai.db` for the four dropped module ids
(`pm-ml-dl`, `pm-verticals`, `pm-adoption`, `pm-trends`), including `progress`, `quiz_attempts`, `reading`,
`chapter_state`, `card_state`, `topic_progress`, `entitlements` and `ratings`. **Zero rows matched**, so there was
nothing to map and nothing was deleted. The course had no written lessons, so no learner could have progress in it.
Entitlements are per course, not per module, so buyers are unaffected.

## 6. Checks run

- `node scripts/check-originality.js --fuzzy <ref A> <ref B> <ref C> ai-product-management` - **No matching titles.**
  One title was renamed to get there: "Interview Questions: adding AI to an existing product" scored 0.60 against
  reference A's course title "Evolving Existing Products with AI" and is now
  "Interview Questions: giving a grown-up product its first model".
- `npm test` - **157/157 pass.**
- `node scripts/content-status.js` - rewrote `content/CONTENT_PROGRESS.md`; the course shows 18 modules, 0 written.
- Server started on port 3137 (a port the other two pipelines do not use), the catalogue served all 18 modules and
  145 units with `ready: false` (coming soon) and the placement quiz flagged free and `placement`, the roadmap page
  returned 200, and the server was stopped **by its recorded PID (36152)**. No node process was killed by name.

## 7. For the orchestrator

1. **Size**: 145 units against a target of "roughly 120-140". Accept, or cut the two spreadsheet Deep Dives
   (modules 8 and 11) to reach 143. Decision recorded in section 2.
2. **Case File verification** is a per-module writer responsibility. The reviewer for each module must confirm the
   company, date and source before the module is marked done, and must replace anything unverifiable with a labelled
   hypothetical. The Case File plans deliberately do not name companies so that no unchecked claim is baked into the
   outline.
3. **Module 1 must be written first and must fix the Pocketwise facts** (section 3) into
   `docs/content/ai-product-management-style.md`. Modules 3-17 all depend on those tables and figures.
4. Module 8's golden set (40 rows) and module 17's capstone eval are the same artefact; the module 17 writer must
   reuse module 8's set rather than invent a second one.
5. `pm-prototype` roadmap topic is deliberately left unlinked (section 4).
