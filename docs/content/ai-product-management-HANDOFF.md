# Handoff: finishing the AI Product Management course pipeline

You are the **orchestrator** of a content pipeline that is part-built. This file tells you how to finish it. It was
written by the previous orchestrator at the point of handover; trust the files it names over anything in this one,
because the files are updated as work proceeds and this file is not.

## 1. Where the truth lives

| File | What it is |
|---|---|
| `docs/content/ai-product-management-pipeline.json` | **The state file. The memory of this pipeline.** Module statuses, 31+ accumulated orchestrator rulings in `decisions`, residuals. Read it first, every time. |
| `docs/content/ai-product-management-style.md` | **Binding style file.** The Pocketwise canon verbatim, unit anatomy per type, voice rules, length bands, Case File rules, the spent-subject table, rules 10.1–10.9. Every writer and reviewer reads this. |
| `docs/content/ai-product-management-outline.md` | The approved outline: every module, chapter, unit id, type and one-line plan. **Follow it.** |
| `docs/content/ai-product-management-coverage.md` | The blocking coverage table against the reference course. Already satisfied; do not reopen. |
| `AIPM_COURSE_PIPELINE.md` | The owner's brief: fixed module ids and titles, unit types, the course design. Wins over everything except a later orchestrator ruling. |
| `COURSE_PIPELINE_PROMPT.md` | Generic pipeline mechanics and the safety rules. |
| `content/courses/ai-product-management/course.json` | The course itself. |
| `docs/content/ai-product-management-<module>-notes.md` | Each module's decisions, server PIDs, source paths, claim tables. |

Git history is the other half of the memory. Commit after every stage. **Never trust chat history over the state file.**

## 2. Status at handover

**Done and reviewed: modules 1–6 (55 units).** `pm-foundations`, `pm-model-lifecycle`, `pm-opportunities`,
`pm-data`, `pm-build-buy`, `pm-specs`.

**In review at handover: module 7 `pm-ux` (8 units).** If the state file still says `reviewing`, check
`git log` and `docs/content/ai-product-management-pm-ux-review-notes.md` for how far its reviewer got, finish the
unrun sections, then mark it `done`. Do not rewrite what is already reviewed.

**Remaining to write: 11 modules, 82 units**, in this order:

1. `pm-evals` (10) — **the hardest and most important module in the course.** Precision, recall, confusion
   matrices, golden sets, rubrics, LLM judges, offline vs online, "good enough to ship" — all for readers with no
   maths beyond percentages, all doable in a spreadsheet. Modules 1 and 2 have both promised it in print and
   deliberately left precision and recall uncomputed for it. It also owns the 40-row golden set the capstone reuses.
2. `pm-launch` (8) · 3. `pm-metrics-growth` (9) · 4. `pm-go-to-market` (9) · 5. `pm-trust-risk` (8) ·
   6. `pm-ai-native` (8) · 7. `pm-evolving` (8) · 8. `pm-agents` (8)
9. `pm-interviews` (7) · 10. `pm-capstone` (6) — the capstone assembles module 6's spec, module 8's golden set and
   module 11's economics; it must not invent a second golden set.
11. `pm-placement` (1) — **written last**, because the placement quiz maps learners into modules 1–6.

**Then three closing stages:** whole-course review; the other-files pass (roadmap topics, `roadmaps.json`
validation, database mapping); and the final report `docs/content/ai-product-management-REPORT.md`, which the brief
requires to also carry the coverage checklist, what this course has that the reference lacks, the originality
output, every Case File with its source, and the list of PM Kits.

## 3. How a module is built

**Two agents per module, one at a time, never in parallel.** A writer, then an *independent* reviewer that did not
write it. Max 2 fix attempts; if problems remain, mark the module `needs-owner-review` with the open problems in
`notes` and move on. After each module: update the state file, run `npm test`, commit.

**The review step is not optional and must not be weakened to save tokens.** It has found a real defect in every
single module so far, including: an arithmetic error printed in five places that two later modules would have built
on; a false claim that a regulator's report contradicted itself; four separate overstated absences; a PM Kit that
quietly resolved an open consent question the course depends on keeping open; a threshold that could never bind;
nine wrong page citations. A reviewer that returns PASS without re-deriving is worse than no reviewer.

Reviewers must **re-retrieve primary sources themselves** (10.1: a writer's verification table is not evidence),
**re-derive quiz keys blind** before looking at the answer, **re-do arithmetic by division, not by reading**, and
**render every unit over HTTP and at 360 px** — the render pass has caught defects the markup never showed.

### Stall resilience — three agents have stalled at "no progress for 600s"
Brief every agent to: save each unit to disk as it is drafted; append findings to its notes file **as each section
completes**, not at the end; and **commit incrementally**. When a stall happens, do not restart from scratch —
check `git status`, commit whatever survived, and relaunch telling the new agent exactly what is already done.
Also check for an orphaned server (see below) and stop it.

### Server discipline — non-negotiable
Two other pipelines share this repo; at handover their node processes were PIDs **24700** and **14812** (started
30 Nov). Every agent starts its server on a free non-default port with `HOST=127.0.0.1` and a throwaway `DB_FILE`,
**writes the PID into its notes file the moment it starts**, and stops that PID alone with `Stop-Process -Id <pid>`.
**Never kill node by name, image name or pattern** — an agent in the FDE pipeline did that and killed four servers
across pipelines.

## 4. Rules that cost real work to learn

Read `decisions` in the state file for all of them. The ones most likely to bite:

- **Canon.** Module 1's `pocketwise-and-its-numbers.md` holds the five Pocketwise tables and is cited by every
  module. Cite a row; never invent a local figure. If a module needs a figure the canon lacks, **add it to the canon
  lesson**, keep that lesson in band, and record it in the state file. `362/407 = 88.9%`, never 89.0. Every
  percentage carries its denominator.
- **Case File sourcing.** Expect to replace the outline's planned subject — **every module so far has had to**,
  because the outline named events as they circulate rather than as they are documented. Bounded search: at most
  **two** candidates after the plan fails, then write a clearly labelled hypothetical and say so. Only primary or
  near-primary retrievable records. Check the spent table in the style file first.
- **Rename the Case File title *and* lesson id** to what the confirmed source supports, in the same commit,
  updating `course.json`, the outline sheet, the coverage sheet, `roadmap-topics.json` and the notes together, then
  re-run the originality check. Ids freeze after the whole-course review.
- **An absence is a claim** (10.6) and needs the same proof as a presence. Four defects of this shape have shipped
  into review. Before writing that a source is silent on something, search it for that thing.
- **Never accuse a real organisation of an error** (10.2) without primary-source proof *and* a second reading of
  whether the numbers simply sit on different bases.
- **Name which kind of number you quote** (10.3). A raw share is not a probability; a swing is not a breach; a count
  of records is not a count of people. This is the single most repeated defect in the course.
- **Quoted source text is excluded from the prose count — quoted words only** (10.7), and **only where every
  quotation is applied rather than displayed**. Test it quotation by quotation; two were cut in module 6.
- **Length bands carry +3 per cent tolerance.** Do not trim inside it; do not raise it as a defect.
- **Inherited open positions must stay open.** Module 4 left Pocketwise's consent *scoped and conditional* with two
  conditions unmet; module 5's matrix returned *no road, this quarter* for Ask Pocketwise. Modules 6 and 7 honoured
  both. Nothing may quietly resolve them except a module that does so explicitly and records it.
- **Originality.** `node scripts/check-originality.js --fuzzy "<ref A>" "<ref B>" "<ref C>" ai-product-management`
  must report nothing. Paths are in the brief. Never copy a reference file into the repo.

## 5. Token economy (the owner asked for this)

- Writers and reviewers read **the style file plus the one most recently finished module** — not all earlier
  modules. The style file carries the canon so this is safe.
- Bounded Case File search, as above.
- `pm-interviews`, `pm-capstone` and `pm-placement` have no Case File and no primary sources: run **writer and
  reviewer on a cheaper model** there. Every module with a Case File keeps the stronger model for both roles.
- The orchestrator does not duplicate the reviewer: check only blocking gates (originality, `npm test`, state
  integrity) and rule on escalations.

## 6. Safety (employer laptop)

Local only: no pushing, no installs, no cloud resources, no system changes. Never delete `data/dailyai.db` or
`.env`. Do not change app code or prices. Do not fetch other course websites; official documentation and primary
sources are fine, but everything is written in our own words. Leave the other pipelines' files alone
(`rag-engineering*`, `forward-deployed-engineer*`, `docs/content/rag-engineering-code/`).

## 7. Start here

1. Read the state file and `git log --oneline -15`.
2. Finish module 7 if it is still `reviewing`.
3. Then, for each remaining module in the order in section 2: writer agent, reviewer agent, update state, commit.
4. Then the three closing stages.
