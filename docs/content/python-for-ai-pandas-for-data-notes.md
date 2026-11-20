# Python for AI / pandas-for-data: module notes

Phase 2 notes for "Pandas for data work". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md).

## What was written

Word counts include code (no diagrams in this module).

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `pd-intro` | lesson | 845 | 3 run |
| 2 | `pd-load` | lesson | 824 | 3 run (writes and reads small CSV files in the working folder) |
| 3 | `pd-build` | lesson | 765 | 4 run (1 fails on purpose, ValueError) |
| 4 | `pd-inspect` | lesson | 728 | 3 run |
| 5 | `pd-summaries` | lesson | 649 | 3 run |
| 6 | `pd-select` | lesson | 808 | 4 run (1 fails on purpose, KeyError) |
| 7 | `pd-filter` | lesson | 851 | 4 run (1 fails on purpose, ValueError) |
| 8 | `pd-query` | lesson, intermediate | 767 | 3 run (1 fails on purpose, UndefinedVariableError) |
| 9 | `pd-sort` | lesson | 723 | 3 run |
| 10 | `pd-missing` | lesson | 876 | 3 run |
| 11 | `pd-fill` | lesson | 846 | 3 run |
| 12 | `pd-fix-types` | lesson | 840 | 4 run (1 fails on purpose, IntCastingNaNError) |
| 13 | `pd-strings` | lesson, intermediate | 753 | 3 run |
| 14 | `pd-dates` | lesson, intermediate | 768 | 3 run |
| 15 | `pd-groupby` | lesson, intermediate | 845 | 3 run |
| 16 | `pd-pivot` | lesson, intermediate | 764 | 3 run |
| 17 | `pd-new-columns` | lesson, intermediate | 853 | 3 run |
| 18 | `pd-bins` | lesson, intermediate, optional | 677 | 2 run |
| 19 | `pd-merge` | lesson, intermediate | 963 | 4 run |
| 20 | `pd-plot` | lesson | 857 | 2 run (writes PNG files, removed after the check) |
| 21 | `pd-quiz` | quiz | 8 questions | - |
| 22 | `pd-interview` | interview | 1176 | - (12 questions) |
| 23 | `pd-task-cafe-orders` | task | 716 | starter run; a full solution (including the stretch) was run separately and matches the expected output exactly |

64 Python blocks run in total (including the task starter); none were parse-only. Shown outputs were filled in from the real run and re-compared automatically. The `pd-load` Excel option is described in prose only (no `read_excel` code block), so the optional `openpyxl` package is not needed to run any block.

## Decisions

- **Versions.** Local Python 3.11.9, pandas 2.2.3, numpy 1.26.4, matplotlib 3.10.5. Lessons pin `pandas==2.2.*`, `numpy==1.26.*` (as in `mod-import` and the NumPy module) and `matplotlib==3.10.*`, `openpyxl==3.1.*` (prose).
- **Version-sensitive behaviour, flagged in the lessons.** `fillna(method=...)` is deprecated since 2.1 (use `ffill()`/`bfill()`; `pd-fill`); resample month code is `"ME"` in 2.2, `"M"` warns (`pd-dates`); grouping by a categorical needs `observed=True` or a FutureWarning appears (`pd-bins`, verified); `str.replace` is plain text by default since 2.0 (`pd-strings`); chained assignment is discouraged and fails under pandas 3.0 copy-on-write (`pd-select`, `pd-new-columns`); `inplace=True` avoided throughout. Platform note: `astype(int)` gives `int32` on Windows, so lessons use `"int64"` where the dtype is printed. Printed `info()` memory figure (`pd-inspect`) can differ by machine.
- **Defaults that surprised the first draft.** Pandas treats the text `n/a` as missing by default when reading CSV, so the inspection example uses `tbc` as the stray non-number. The `pd-load` lesson uses `n/a` deliberately with `na_values` on a column where it is meaningful.
- **Forward references.** Earlier lessons promised only generic things: `setup-what-python` lists "9. Pandas for data work: tables of data, the everyday tool for AI data prep", `mod-import` shows `import pandas as pd`, `csv-read` and `np-why` mention Pandas as "later". All honoured. No NumPy, CSV or JSON basics are re-taught; `pd-load` and `pd-plot` refer back to the files, modules and NumPy masks lessons in one clause. Module 10 is not referred to.
- **Sources.** Review-sheet `adapt` lessons were written fresh from the one-line plans with our own themes (tea stall, plant shop, cafe, deliveries); the old `ai-engineer` pandas files were not copied. The task scenario was designed from the outline text; `pd-sort`, `pd-fix-types` (new) likewise.
- **Themes.** Tea and cafe orders, a plant-shop stock list, delivery reviews, sensor readings. All data is made up and inline (`io.StringIO` stands in for files). No network.
- **Level.** `pd-query`, `pd-strings`, `pd-dates`, `pd-groupby`, `pd-pivot`, `pd-new-columns`, `pd-bins`, `pd-merge` state prerequisites at the top (outline levels intermediate).
- **Failing blocks** start with `# This code fails on purpose.`; their tracebacks keep the frames in the learner's script and the final error line, with the lines inside Pandas replaced by one marked `... (lines inside Pandas left out)` line, and the lesson says so.
- **Quiz:** 8 questions, answers at positions 2, 0, 3, 1, 2, 0, 3, 1 (outline planned ten; capped by the 5-8 rule). Covers loc/iloc, masks, NaN-skipping means, `np.where`, groupby, left merge, dates with a format, `to_numeric(errors="coerce")`. Plotting is covered in the interview and task rather than the quiz.
- **Interview:** 12 questions (planned ten), 1176 words.
- **Prose length.** Lessons are 650 to 960 words including code; prose alone is below the style guide's 900-1100 target in most lessons because the code blocks carry the examples. Flagged for review rather than padded. The interview lesson is within the 1200 limit.
- **Task starter** is about 38 lines because both CSV files are inline text (the style guide asks for under 30); splitting it would mean a second file for the learner to create.
- Roadmap: `content/roadmap-topics.json` already linked 16 of this module's lessons (added earlier with the outline). Added links for `pd-summaries` (to `pd-load`), `pd-sort` (to `pd-select`), `pd-fix-types` (to `pd-missing`) and `pd-new-columns` (to `pd-group`).

## Checks

1. All Python blocks extracted to `.tmp/check/<lesson-id>-<n>.py` and run with MPLBACKEND=Agg in a scratch folder: no errors, no warnings, shown outputs equal the real stdout, the five on-purpose failures end with the exact shown error line. Image and CSV files written by `pd-load` and `pd-plot` were removed with the scratch folder.
2. Quiz answers valid (all within 0-3), explanations re-read; the claims in each explanation were evaluated in Python.
3. `check-originality.js ... python-for-ai` reports "No matching titles."
4. `npm test`: 156 pass, 0 fail. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/pd-check.db`, port 3209, mock payments, 127.0.0.1): all 23 units open with six headings (seven in the task), no page errors, quiz 8/8, flashcards "Card 1 of 12" with the model answer shown, no horizontal overflow at 360 px on `pd-select`, `pd-task-cafe-orders`, `pd-merge`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
