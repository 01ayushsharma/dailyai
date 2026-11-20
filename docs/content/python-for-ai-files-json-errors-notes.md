# Python for AI / files-json-errors: module notes

Phase 2 notes for "Files, JSON and errors". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md), reference module `setup-first-program`, consistency with the later modules.

## What was written

Word counts include code, excluding diagram text (there are no diagrams in this module).

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `file-read` | lesson | 958 | 4 run |
| 2 | `file-with` | lesson | 893 | 3 run, 1 fails on purpose (UnicodeDecodeError, run separately) |
| 3 | `file-write` | lesson | 850 | 4 run |
| 4 | `file-paths` | lesson | 903 | 3 run |
| 5 | `csv-read` | lesson | 801 | 3 run |
| 6 | `csv-write` | lesson | 794 | 3 run, 1 Try-it snippet run separately |
| 7 | `json-basics` | lesson | 1063 | 4 run, 1 fails on purpose (JSONDecodeError, run separately) |
| 8 | `json-nested` | lesson, intermediate | 930 | 5 run |
| 9 | `err-try` | lesson | 952 | 5 run, 1 fails on purpose (ValueError, run separately) |
| 10 | `err-common` | lesson | 1017 | 3 run |
| 11 | `err-raise` | lesson, intermediate | 1025 | 4 run (1 ends in the traceback shown) |
| 12 | `err-validate` | lesson, intermediate | 1180 | 4 run |
| 13 | `err-logging` | lesson, intermediate | 1059 | 4 run |
| 14 | `files-quiz` | quiz | 8 questions | - |
| 15 | `files-interview` | interview | 1217 | - (12 questions) |
| 16 | `files-task-bookings` | task | 675 | starter run (stub); full solution and stretch run separately |

Totals: 57 code blocks run as files, 4 parse-only or run by hand as snippets (Try-it fragments and the fail-on-purpose blocks with no file header, run by hand and last line compared). All Try-it answers were run and match the expected result.

## Decisions

- **Promises honoured.** Earlier modules pointed to module 6 for: `json` (`mod-stdlib`, `setup-read-errors`: `json-basics` covers single quotes and trailing commas as the usual JSONDecodeError causes), handling `ValueError` from `int()` and the guard around conversions (`ops-input`, `var-interview`: `err-try`, `err-validate`), `pathlib` (`mod-stdlib`: `file-paths`, which does not repeat the `/`, `name`, `suffix` basics), and "reading and writing the files themselves is the next module" (`file-read` to `file-write`). `sys.exit` and `deepcopy` were not planned here and are not taught.
- **Sources.** The review sheet marks nine lessons as `adapt`. Each lesson was written fresh from the one-line plan with our own examples (tea stall, studio, cafe) rather than starting from the old files, so nothing is copied; the originality check reports nothing. The task scenario was designed from the outline text only, as `replace` requires.
- **Test data.** Text, CSV and JSON data files are shown in the lesson as blocks introduced by "File `name`:", then saved by the learner. Scripts that create files remove them at the end (`Path.unlink`, `rmdir`, `logging.shutdown()` before deleting a log on Windows); the three early write examples leave `sales.txt` and `more_sales.txt`, and the lesson tells the learner to delete them. All writes use relative scratch names in the working folder; the checks ran in `.tmp/check/`.
- **Forward references used.** `try`/`except` appears once before its lesson, in `json-basics` (shopping store example), with a one-clause gloss. `lambda` in `err-common` has a module 5 gloss. Classes in `err-raise` are glossed as "a blueprint for a new kind of object; module 7 teaches them" and only the one-line exception pattern is used. `isinstance` is introduced in `err-validate` with a one-line gloss. `Path.unlink()` is used in `file-write` with a gloss, before `file-paths` explains it.
- **Reproducibility.** Output uses fixed data, no timestamps in log formats, no absolute paths (the failing blocks show the real traceback with paths shortened, as in module 1), `sorted(glob(...))`, and byte counts are not printed because Windows changes newlines in text mode.
- **Windows details covered.** `newline=""` for csv, `encoding="utf-8"` everywhere, an open log file blocks deletion.
- **Quiz:** 8 questions, answers at positions 1, 3, 0, 2, 1, 3, 2, 1. Covers write mode, `with` and errors, CSV strings, JSON type mapping, nested `.get`, try/else/finally flow, `return` versus `raise`, and the logging default level. `pathlib`, validation and encodings are not asked; the interview lesson covers them.
- **Interview:** 12 questions (planned ten), a little over the 1200-word guideline at 1217.
- Python 3.11.9 traceback text was reproduced, including the extra `ascii.py` frame for the encoding error.
- Style: no em or en dashes, no "just/simply/obviously", British-leaning spelling.

## Changes from the outline

None. Ids, titles, types, levels and order are as planned. The task asks the learner to use the `logging` module, as the task scenario in the outline says; `err-logging` teaches it first.

## Checks run

1. 57 Python blocks run, all outputs match the shown output blocks; Try-it solutions and the task solution (with stretch) run and match. Fail-on-purpose blocks produce the exact last line shown.
2. Quiz: 8 questions, 4 options each, answers valid, explanations re-read; 8/8 submitted in the browser.
3. `check-originality.js`: "No matching titles."
4. `npm test`: 156 passed. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/fj-check.db`, port 3206, mock payments, 127.0.0.1): all 16 units open, six headings in lessons (seven in the task), no page errors or raw markdown, quiz 8/8, flashcards "Card 1 of 12" and answer shown, no horizontal overflow at 360 px on `file-read`, `err-validate` and `files-task-bookings`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
6. Roadmap links added (additions only): `py-files` + `file-paths`, `csv-write`, `json-nested`; `py-errors` + `err-try`, `err-common`, `err-raise`, `err-validate`, `err-logging`; `api-json` + `json-basics`, `json-nested`.

## For the owner to review

- `err-raise`: introduces custom exceptions with a one-line class before module 7; check the gloss is enough.
- `err-validate`: the longest lesson (1180 words) with `isinstance` and several returns; consider whether to split.
- `files-task-bookings`: the validation rules (name, clock time, duplicate id) and the exact log lines expected in the terminal.
