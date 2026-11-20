# Python for AI / variables-types-strings: module notes

Phase 2 notes for the module "Variables, types and strings". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style followed: [python-for-ai-style.md](./python-for-ai-style.md), with `setup-first-program` as the reference module.

## What was written

| # | lesson id | type | words (all) | Python blocks |
|---|---|---|---|---|
| 1 | `var-names-values` | lesson | 931 | 1 run |
| 2 | `var-types` | lesson | 879 | 1 run |
| 3 | `var-convert` | lesson | 872 | 2 run (1 fails on purpose, checked) |
| 4 | `str-basics` | lesson | 824 | 1 run |
| 5 | `str-fstrings` | lesson | 790 | 2 run |
| 6 | `str-methods` | lesson | 849 | 2 run |
| 7 | `str-slicing` | lesson | 842 | 2 run (1 fails on purpose, checked) |
| 8 | `ops-operators` | lesson | 875 | 1 run |
| 9 | `ops-input` | lesson | 797 | 2 run (stdin supplied) |
| 10 | `ops-floats` | lesson, optional, intermediate | 719 | 1 run |
| 11 | `var-quiz` | quiz | 8 questions | - |
| 12 | `var-interview` | interview | 1082 | - (11 questions) |
| 13 | `var-task-token-cost` | task | 633 | 1 run (starter) plus solution run separately |

Counts include code and SVG text. Prose only (code and diagrams removed) is 630-800 words per lesson, so these lessons sit below the 900-1100 prose target in the style note but inside the 600-1200 hard limit. They were kept short on purpose: one idea per lesson and many small checked examples.

## Decisions

- **No re-teaching of module 1.** Quotes with apostrophes, `print` with commas, comments, `NameError`, the text-plus-number `TypeError` and the traceback reading method are referenced back, not repeated. `str-basics` starts from "you met strings in module 1".
- **Variables formalised.** `setup-notebooks` and the plant task used `name = value` with a promise that module 2 explains it; `var-names-values` is that explanation.
- **Forward references.** `list` is glossed in `str-methods` (module 4 teaches it); `import math` and `from decimal import Decimal` in `ops-floats` carry a one-clause gloss pointing to module 5; `if` and `try` are pointed to modules 3 and 6 in `ops-input`; type hints (module 5) and dictionary keys (module 4) appear only in interview answers.
- **`ops-floats` is the optional intermediate lesson.** Its prerequisites sit in the first lines of "Why this matters" so the template headings stay in order.
- **Failing blocks:** two (`var-convert`, `str-slicing`) start with `# This code fails on purpose.` and show the real Python 3.11.9 traceback, with only the file name shortened. The wrong-input traceback in `ops-input` is shown as a text block from a real piped run.
- **Error messages quoted in "Common mistakes"** were each reproduced with Python 3.11.9 (`cannot assign to literal here`, `invalid decimal literal`, the `join` TypeError, the `AttributeError`, `ZeroDivisionError`, the 3.11 nested-quote f-string error, and the others).
- **Task:** token estimate is `characters // 4`, stated as a rule of thumb for English; prices are labelled imaginary. The solution (`len`, `split`, `//`, f-string table, stretch) was run and its output is the expected output in the task (313 characters, 52 words, 78 tokens; stretch 390,000 tokens and 780.00 rupees).
- **Quiz:** 8 questions, answers at positions 1, 3, 2, 0, 2, 3, 0, 1. Floats and Decimal are not quizzed because that lesson is optional.
- **Interview:** 11 questions, basic to practical. Mentions of later modules use the "module N" form.

## Changes from the outline

None. All thirteen ids, titles, types, levels and order are as planned. The interview lesson has 11 questions (planned "ten").

## Checks run

1. 16 Python blocks in the lessons extracted to `.tmp/check/<lesson-id>-<n>.py` and run with Python 3.11.9 (`-I`, `MPLBACKEND=Agg`): 14 run cleanly with the output shown and 2 fail on purpose with exactly the error shown. The two `ops-input` blocks read from piped stdin. The "Try it" solutions of all lessons and the task solution were also run and match the stated results. No block needed `ast.parse` only. Shell blocks: none.
2. Quiz: 8 questions, 4 options each, every `answer` index valid, explanations re-read against the answers; 8/8 when submitted in the browser.
3. `node scripts/check-originality.js ... python-for-ai`: "No matching titles."
4. `npm test`: 156 passed. `node scripts/content-status.js`: the module is now "written, 13/13".
5. Server run on a throwaway database (`.tmp/vts-check.db`, port 3201), not `data/dailyai.db`. All 13 units open with six headings (lessons), code blocks, the two diagrams and no page errors. The quiz submits and shows 8/8. The practice mode from `var-interview` shows "Card 1 of 11" and reveals the answer. At 360 px `str-fstrings`, `str-slicing` and the task have no horizontal overflow. Server stopped and the port confirmed closed.
6. Roadmap links added (additions only): `py-vars` + `var-convert`, `str-basics`, `str-methods`, `str-slicing`, `ops-floats`; `py-flow` + `ops-input`. The server starts with the changed file.

## For the owner to review

- `str-fstrings`: the receipt example relies on column widths; check the alignment reads well.
- `var-task-token-cost`: the four-characters-per-token rule is a rough planning figure, not a measured one; the wording should stay hedged.
- `ops-floats`: the `round(2.675, 2)` result of `2.67` and the `Decimal(0.1)` expansion were checked by running, but the explanation is deliberately short.
