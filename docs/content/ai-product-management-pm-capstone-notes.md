# pm-capstone notes

Writer pipeline for module `pm-capstone` (6 units). No separate reviewer (owner ruling); writer self-checked.

Server PID (writer render): 11404 on 127.0.0.1:3991, run from a `git archive HEAD` export in `.tmp\w-pm-capstone\src`, DB `.tmp\w-pm-capstone\t.db`. Stopped with `Stop-Process -Id 11404`.

## Units

| Unit | Type | Prose words | Commit |
|---|---|---|---|
| the-capstone-brief | lesson | 1388 | 2b87311 |
| assembling-the-pack | lesson | 1520 | 42bbd18 |
| presenting-it-and-putting-it-in-a-portfolio | lesson | 1206 | 72b90db |
| capstone-ask-pocketwise-pack | task | 864 prose + templates | cd306a2 |
| check-pm-capstone | quiz | 8 questions | 5ca263a |
| interview-pm-capstone | interview | 1428 (10 blocks) | d5c88e7, b8a9a2e (BOM strip) |

## Reuse (nothing invented)

- Spec: the pm-specs kit is artefact 1 of the pack; its status "specified, not approved to ship" is carried unchanged; review cost (2% audit about ₹1.31 lakh; full gate ₹65.25 lakh) cited to spec kit section 6.
- Golden set: G01-G40 from pm-evals kit, results as scored there (Reviewer A 30 of 40, B 29 of 40, agreement 35 of 40, weighted 675 of 800, advice 6 of 8 with G32 and G33 missed). No second golden set; the capstone re-reads the existing sheet by bar line.
- Economics: pm-go-to-market kit Tables 1-4 (₹0.94 per answer, 296,640 answers, ₹2,78,842; free cap 3 vs 5), every derived figure cited to the kit.
- Also drawn on: pm-launch rollout plan (redrafted conditional, no dates), pm-metrics-growth experiment kit (plan left unsized: no baseline for askers), pm-trust-risk register and model card.

## Decisions taken by the writer

1. Road question (due to Shalini 15 Jan 2027) has no recorded answer anywhere; the pack labels it overdue and leaves it open.
2. March prototype reconciled as the interview kit's "spike for knowledge only" on a synthetic account, against the roadmap's "none built". Interpretation, flagged.
3. Consent stays scoped and conditional, two conditions unmet. Ask Pocketwise stays "no road, this quarter"; the recommendation is "not yet" with three priced options, the learner's decision.
4. Capstone task uses the PM Kit seven headings under a "Capstone." blockquote rather than the CONTENT_GUIDE task shape.
5. Module 2 model briefing sheet excluded from the twelve artefacts (reason stated in the brief).
6. No diagrams, no technical-readers box.

## Quiz key

check-pm-capstone: 2,0,3,1,3,0,1,2 (Q1 brief, Q2 data, Q3 specs, Q4 evals, Q5 launch, Q6 economics, Q7 risk/pack, Q8 presenting).

## Checks

- All 6 units 200 over HTTP (granted); quiz over HTTP: key 8/8, all-zeros 2/8.
- Playwright msedge at 360px: scrollWidth 360 on every unit, no page errors.
- npm test in export: 157 pass, 0 fail.
- Originality (--fuzzy, refs A/B/C): No matching titles.

## PROPOSED SHARED-FILE CHANGES

1. roadmap-topics.json: link capstone topics (launch pack, case-study presentation) to pm-capstone units.
2. CONTENT_PROGRESS.md: regenerate via scripts/content-status.js to show pm-capstone written.
3. Pipeline state json: mark pm-capstone written (no reviewer by owner ruling).
4. Canon / pm-evolving roadmap: add a note that the March prototype was a knowledge-only spike on a synthetic account, so "none built" and the scored prototype are consistent.
5. Canon: record that the road question to Shalini (due 15 Jan 2027) is unanswered/overdue as of the capstone.
6. Outline: "twelve artefacts" holds only with the model briefing sheet excluded; state that in the outline.
7. course.json: interview-pm-capstone currently renders as type "lesson"; check whether it should carry type "interview" like other modules.