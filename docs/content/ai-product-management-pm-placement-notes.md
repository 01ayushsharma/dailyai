# pm-placement notes

Server PID: 30128 (port 3992, export of HEAD in .tmp\w-pm-placement\src). Stopped with Stop-Process -Id 30128.

## Unit
`pm-placement/pm-placement-check.json` - 14 scenario questions, 4 options each, no maths, no code, every `module` one of modules 1-6, every explain ends "Missed it? Start from module N, <title>."

Key: 1, 0, 2, 3, 0, 2, 1, 3, 0, 2, 1, 3, 0, 2 (index 0 x4, 1 x3, 2 x4, 3 x3; no run longer than one).

| Q | module | tests |
|---|---|---|
| 1 | pm-foundations | rules-versus-guesses (promise a measured rate, not "always") |
| 2 | pm-foundations | what-breaks-in-the-old-playbook (gross margin becomes variable) |
| 3 | pm-foundations | idea-to-retirement (data check skipped) |
| 4 | pm-model-lifecycle | four-ways-a-machine-learns (unsupervised; bill is interpretation) |
| 5 | pm-model-lifecycle | five-ways-to-point-a-model (missing facts -> retrieval, not fine-tuning) |
| 6 | pm-model-lifecycle | the-loop-from-training-to-drift (input-change retrain trigger) |
| 7 | pm-opportunities | the-cases-where-a-rule-wins (short exact rule) |
| 8 | pm-opportunities | scoring-value-feasibility-and-risk (assistive rung, small win first) |
| 9 | pm-data | is-your-data-ready (ask permission first) |
| 10 | pm-data | who-decides-what-is-correct (silent guideline -> decide and re-label) |
| 11 | pm-build-buy | evaluating-a-vendor (version pinning, deprecation notice) |
| 12 | pm-build-buy | what-it-really-costs (three-year TCO) |
| 13 | pm-specs | thresholds-and-what-happens-below-them (error ceiling) |
| 14 | pm-specs | specs-that-survive-a-model-swap (swap test) |

No question reuses a lesson `Try it` scenario or numbers. Each key derived independently and re-checked against the lesson text.

## Verification
- HTTP: GET returns 14 questions with no `answer`/`module` leaked. Full key scores 14/14. One wrong answer in the first question of each module points to that module's first lesson (pm-foundations/ai-ml-deep-learning-plainly ... pm-specs/specs-that-survive-a-model-swap); Q5+Q14 wrong -> pm-model-lifecycle (course order wins).
- Render: 1280px and 360px in Edge, no horizontal overflow, no page errors.
- npm test (export): 157/157 pass. Originality --fuzzy: "No matching titles."

## Observation (engine behaviour, not changed)
All 14 correct sends the learner to the last module, `pm-capstone`, skipping modules 7-16, which the quiz does not test (the outline scopes it to 1-6). The owner may want the module 0 intro or a later course.json/description tweak to say "all correct: start from module 7"; not applied.

## PROPOSED SHARED-FILE CHANGES
None required: course.json already has `pm-placement-check` with `type: quiz`, `placement: true`.
