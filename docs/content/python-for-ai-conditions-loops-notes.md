# Python for AI / conditions-loops: module notes

Phase 2 notes for "Conditions and loops". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md), reference module `setup-first-program`, consistency with `variables-types-strings`.

## What was written

| # | lesson id | type | words (all) | prose only | Python blocks |
|---|---|---|---|---|---|
| 1 | `cond-if` | lesson | 1056 | 733 | 3 run |
| 2 | `cond-nested` | lesson | 982 | 786 | 4 run (1 stops on purpose via sys.exit, exit code 1, output checked) |
| 3 | `cond-expressions` | lesson | 824 | 666 | 5 run |
| 4 | `cond-match` | lesson, optional, intermediate | 980 | 718 | 2 run |
| 5 | `loop-for` | lesson | 1011 | 743 | 3 run |
| 6 | `loop-while` | lesson | 981 | 735 | 2 run |
| 7 | `loop-control` | lesson | 946 | 617 | 3 run |
| 8 | `loop-enumerate` | lesson | 834 | 545 | 3 run |
| 9 | `loop-nested` | lesson, intermediate | 926 | 600 | 3 run |
| 10 | `loop-trace` | lesson | 1054 | 754 | 4 run |
| 11 | `loops-quiz` | quiz | 8 questions | - | - |
| 12 | `loops-interview` | interview | 954 | - | - (11 questions) |
| 13 | `loops-task-savings` | task | 673 | 502 | starter is comments only; solution run separately |

Prose is below the 900-1100 style target (as in the previous module) but inside the 600-1200 limit counting everything. Kept short to hold one idea per lesson.

## Decisions

- **Lists before module 4.** Loops need something to loop over, so lists are glossed in one clause ("a row of values in square brackets, module 4 teaches lists") at first use in `cond-expressions`, `cond-match` and `loop-for`. `enumerate` unpacking is explained as splitting a pair; no tuple teaching.
- **Early exits without functions.** `return` is not taught until module 5, so `cond-nested` teaches guard clauses as a flat if/elif chain with problem cases first, plus `sys.exit("message")` (one-line `import sys` gloss, module 5 reference). `return` is only mentioned as a forward reference.
- **`cond-match`** is optional and intermediate, assumes the first lessons of the module, and states Python 3.10+ needed. The `case ["order", *rest] if rest` example was run and its output checked.
- **Task** avoids lists and `append`: the progress table recomputes the savings week by week in a `for` loop. Uses `%` (module 2), `min`, string repetition. Solution run: 12 weeks, 2100 rupees; stretch (halfway point) is week 6.
- **Quiz:** 8 questions, answers at positions 1, 3, 0, 2, 1, 3, 0, 2. Covers if-order, `in`, nested counts, continue, loop-else, zip, infinite loop and off-by-one.
- **Interview:** 11 questions (planned ten).
- No failing-on-purpose blocks in lessons; the `cond-nested` early-exit block stops by design and shows its message.
- Error messages in Common mistakes were each reproduced with Python 3.11.9 (expected ':', indentation errors, `=` in a condition, missing else in a conditional expression, `NameError` for `sys`, range with a float, `break` outside loop, wildcard-unreachable, zip strict ValueError).
- The `cond-match` mistake about Python 3.9 is worded generally ("a SyntaxError on the `match` line") because only 3.11 is installed.

## Changes from the outline

None. All ids, titles, types, levels and order are as planned.

## Checks run

1. 30 Python blocks extracted to `.tmp/check/<lesson-id>-<n>.py` and run (`-I`, Agg): all match the stated output (one fix: spacing in a bill total). Task starter has no executable code; the solution matches the expected output exactly. None parse-only.
2. Quiz: 8 questions, answers valid, explanations re-read; 8/8 submitted in the browser.
3. `check-originality.js`: "No matching titles."
4. `npm test`: 156 passed. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on throwaway DB (`.tmp/cl-check.db`, port 3202): all 13 units open, six headings in lessons, diagrams render, no page errors, quiz 8/8, flashcards "Card 1 of 11", no overflow at 360 px on `loop-enumerate`, `loops-task-savings` and `loop-control`. Server stopped, DB removed.
6. Roadmap links added (additions only): `py-flow` + `cond-nested`, `cond-expressions`, `cond-match`; `py-loops` + `loop-control`, `loop-enumerate`, `loop-nested`. (`cond-if`, `loop-for`, `loop-while` and `z-debug` + `loop-trace` already linked.)

## For the owner to review

- `cond-nested`: the `sys.exit` early-exit example (a new idea for beginners, deliberately light).
- `cond-match`: optional, the densest lesson.
- `loops-task-savings`: the bar formula `saved_so_far * bar_width // goal` and the `min` guard.
