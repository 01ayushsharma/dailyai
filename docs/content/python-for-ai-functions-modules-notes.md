# Python for AI / functions-modules: module notes

Phase 2 notes for "Functions and modules". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md), reference module `setup-first-program`, consistency with the three modules after it.

## What was written

| # | lesson id | type | words (all, excl. diagram) | Python blocks |
|---|---|---|---|---|
| 1 | `func-define` | lesson | 861 | 4 run |
| 2 | `func-return` | lesson | 870 | 5 run |
| 3 | `func-args` | lesson | 923 | 6 run |
| 4 | `func-varargs` | lesson, intermediate | 810 | 5 run |
| 5 | `func-scope` | lesson, intermediate | 1006 | 7 run (2 fail on purpose: NameError, UnboundLocalError) |
| 6 | `func-docs` | lesson | 960 | 5 run |
| 7 | `func-lambda` | lesson, intermediate | 788 | 5 run |
| 8 | `func-recursion` | lesson, optional, intermediate | 867 | 4 run, 1 diagram |
| 9 | `mod-import` | lesson | 967 | 5 run |
| 10 | `mod-stdlib` | lesson | 956 | 6 run |
| 11 | `mod-own` | lesson | 935 | 8 run (written as files in one folder, run in order) |
| 12 | `mod-packages` | lesson, intermediate | 900 | 4 run, 1 parse-only (`shop/messages.py`, relative import) |
| 13 | `func-quiz` | quiz | 8 questions | - |
| 14 | `func-interview` | interview | 1108 | - (12 questions) |
| 15 | `func-task-converter` | task | 535 | starter run (stubs, no output); full solution and stretch run separately |

Several lessons have prose (code excluded) of about 560-800 words, below the 900-1100 style target but inside 600-1200 when code is counted, as in the earlier modules. `func-lambda` (788 with code) and `func-task-converter` (535, as tasks are short) are the lightest.

## Decisions

- **Promises honoured.** Earlier modules forward-referenced module 5 for: `return` and early return (`cond-nested`, `loops-interview`: `func-return`), returning several values as a tuple (`tuple-basics`: `func-return`), `lambda` (`sort-keys`: `func-lambda`, reuses the `key=` sorting examples), `import` and `sys` (`cond-nested`, `ops-floats`, `collections-counter`: `mod-import`, `mod-stdlib`, which also shows `math.isclose` and `Counter`) and type hints (`var-interview`: `func-docs`). `deepcopy` (`list-copy`) is not taught here; no lesson was planned for it.
- **Order and ids as planned.** Lesson `func-lambda` uses `map`/`filter` and shows the comprehension equivalent (module 4 lesson).
- **Reproducibility.** Output shown is machine independent: fixed dates in `datetime` examples, `random.seed` with a note that values depend on seed and Python version, paths printed with `as_posix()`, only the type of `os.getcwd()` printed, `sys.path` shown only as a list.
- **Multi-file examples** (`mod-own`, `mod-packages`) are shown as separate blocks headed with the file name and were checked by writing them into one folder and running them in order.
- **Task** `func-task-converter` follows the outline scenario (temperature, distance, storage). Starter files are two small files; the learner writes the bodies, docstrings and hints, and an assert loop. Replaced scenario designed from the one-line plan; the old task was not read. Stretch adds a `convert(kind, value)` dispatcher using a dictionary of functions.
- **Quiz:** 8 questions, answers at positions 2, 0, 3, 1, 2, 0, 3, 1. Covers return/None, keyword and default arguments, the mutable default trap, `*args`/`**kwargs`, scope, type hints, import side effects and a lambda sort key.
- **Interview:** 12 questions (planned ten).
- Python 3.11.9 error text was reproduced for the two failing scope examples, including the caret lines and "Did you mean" hint.
- Style consistency: no em or en dashes, no "simply/just/obviously", British-leaning spelling.

## Changes from the outline

None. Ids, titles, types, levels and order are as planned.

## Checks run

1. 66 Python blocks run (stdlib only) plus one parsed with `ast.parse` (`shop/messages.py`, uses a relative import and cannot run on its own, but is exercised by running `main.py`). Outputs match the shown output blocks. The traceback blocks match apart from absolute file paths and extra runner frames in the check harness; confirmed by running the file directly. The task starter and a full solution were run separately and match the expected output.
2. Quiz: 8 questions, 4 options each, answers valid, explanations re-read; 8/8 submitted in the browser.
3. `check-originality.js`: "No matching titles."
4. `npm test`: 156 passed. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/fn-check.db`, port 3204, mock payments, 127.0.0.1): all 15 units open, six headings in lessons (seven in the task), the recursion diagram renders, no page errors, quiz 8/8, flashcards "Card 1 of 12", no horizontal overflow at 360 px on `func-define`, `func-task-converter` and `mod-packages`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
6. Roadmap links added (additions only): `py-functions` + `func-scope`, `func-docs`, `func-recursion`; `py-modules` + `mod-own`, `mod-packages`.

## For the owner to review

- `func-scope`: LEGB, `global`, `nonlocal` and a closure counter for beginners (kept short, flagged as rare).
- `mod-packages`: states that `__init__.py` is optional in modern Python but recommended; relative versus absolute imports.
- `func-task-converter`: lighter than the other tasks (535 words); the learner writes three tiny functions and an assert loop.
