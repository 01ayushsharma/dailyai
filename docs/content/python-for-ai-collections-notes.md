# Python for AI / collections: module notes

Phase 2 notes for "Lists, dicts, sets and tuples". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md), reference module `setup-first-program`, consistency with `variables-types-strings` and `conditions-loops`.

## What was written

| # | lesson id | type | words (all, excl. diagram) | Python blocks |
|---|---|---|---|---|
| 1 | `list-basics` | lesson | 770 | 4 run |
| 2 | `list-methods` | lesson | 848 | 3 run |
| 3 | `list-copy` | lesson, intermediate | 737 | 3 run |
| 4 | `list-comprehensions` | lesson | 890 | 5 run |
| 5 | `dict-basics` | lesson | 722 | 4 run |
| 6 | `dict-access` | lesson | 798 | 4 run |
| 7 | `dict-nested` | lesson, intermediate | 742 | 3 run |
| 8 | `set-basics` | lesson | 750 | 3 run |
| 9 | `comp-dict-set` | lesson, intermediate | 875 | 4 run |
| 10 | `tuple-basics` | lesson | 779 | 5 run (1 fails on purpose, TypeError checked) |
| 11 | `sort-keys` | lesson, intermediate | 841 | 4 run |
| 12 | `collections-choose` | lesson | 836 | 2 run |
| 13 | `collections-counter` | lesson, optional, intermediate | 742 | 3 run |
| 14 | `coll-quiz` | quiz | 8 questions | - |
| 15 | `coll-interview` | interview | 1000 | - (11 questions) |
| 16 | `coll-task-shelf` | task | 683 | starter run as-is (no output); solution and stretch run separately |

Prose is again a little below the 900-1100 style target but inside 600-1200 counting everything, as in the previous modules.

## Decisions

- **Promises honoured.** Earlier modules said "module 4 teaches lists properly" (str-methods, cond-expressions, cond-match, loop-for, loop-control). `list-basics` covers indexing, slicing, nesting, mutation and `in`, reusing the string-slicing rules from module 2. Tuples were glossed in `loop-enumerate` as pairs; `tuple-basics` and `dict-basics` (`.items()`) tie back to that.
- **Forward references** use "module 5" (functions, imports, lambda, multiple return values) and "module 6" (JSON). `sort-keys` needs `lambda`; it is glossed in one sentence and deferred to module 5. `collections-counter` needs `import`; glossed and deferred to module 5.
- **Order of lessons kept as planned.** `list-copy` (intermediate) comes before `list-comprehensions`, so its aliasing example `[[]] * 3` points forward to the comprehension form in one clause.
- **Set output order.** String hashing is randomised between runs, so no example prints a raw set of strings in an expected-output block; `sorted()` is used, and `set-basics` says so.
- **Task** `coll-task-shelf` uses a dict of dicts, a dict of sets (borrowers), a set comprehension, set difference and sorted output. Replaced scenario designed from the one-line plan; no old task text read. Solution run: genres nobody borrowed are adventure and fantasy; Dune shows 1 copy after Ravi's return; Asha is the only member holding two books. The stretch uses `continue` (module 3) and was run (prints `Sorry, Persuasion is out` before the report).
- **Quiz:** 8 questions, answers at positions 1, 2, 3, 0, 1, 2, 3, 1. Covers aliasing, negative index, `sort()` returning None, `get` default, set uniqueness, set difference, tuple immutability and choosing a collection.
- **Interview:** 11 questions (planned ten).
- Error messages in Common mistakes were reproduced with Python 3.11.9 (IndexError, TypeError for str index, pop from empty list, remove/index ValueError, unhashable type, set not subscriptable, `{} + {}`, dict changed size during iteration, dict_keys not subscriptable, ImportError for `counter`, too many values to unpack, f-string quote clash is a SyntaxError on 3.11).
- Style consistency: no em or en dashes, no "simply/just/obviously" as minimisers, British-leaning spelling.

## Changes from the outline

None. All ids, titles, types, levels and order are as planned.

## Checks run

1. 40 Python blocks (+ the task starter) extracted to `.tmp/check/<lesson-id>-<n>.py` and run with `python -I` (Agg): all outputs match the shown output blocks (only differences were fixed: float noise in a price example, a set print order, a traceback path). One block fails on purpose and produces exactly the shown TypeError. None parse-only.
2. Quiz: 8 questions, 4 options each, answers valid, explanations re-read; 8/8 submitted in the browser.
3. `check-originality.js`: "No matching titles."
4. `npm test`: 156 passed. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on throwaway DB (`.tmp/co-check.db`, port 3203, mock payments): all 16 units open, six headings in lessons (seven in the task), diagrams render, no page errors, the set-operations table renders, quiz 8/8, flashcards "Card 1 of 11", no overflow at 360 px on `dict-basics`, `coll-task-shelf` and `set-basics`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
6. Roadmap links added (additions only): `py-collections` + `list-methods`, `list-copy`, `dict-access`, `dict-nested`, `comp-dict-set`, `sort-keys`, `collections-choose`, `collections-counter`; `py-loops` + `comp-dict-set`. (`list-basics`, `dict-basics`, `tuple-basics`, `set-basics`, `list-comprehensions` were already linked.)

## For the owner to review

- `list-copy`: aliasing and shallow copy for absolute beginners (intermediate; the `[[]] * 3` trap is deliberately included).
- `sort-keys`: uses `lambda` early with a one-sentence gloss and a forward reference to module 5.
- `coll-task-shelf`: the most multi-step task so far (7 steps, three collections).
