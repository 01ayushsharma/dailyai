# Python for AI / numpy-essentials: module notes

Phase 2 notes for "NumPy essentials". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md).

## What was written

Word counts include code, excluding diagram text.

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `np-why` | lesson | 979 | 5 run |
| 2 | `np-create` | lesson | 869 | 5 run (1 fails on purpose, TypeError) |
| 3 | `np-shape` | lesson | 788 | 4 run |
| 4 | `np-axes` | lesson (1 diagram) | 703 | 3 run |
| 5 | `np-index` | lesson | 837 | 5 run |
| 6 | `np-masks` | lesson | 806 | 5 run |
| 7 | `np-broadcast` | lesson, intermediate | 995 | 4 run (1 fails on purpose, ValueError) |
| 8 | `np-stack` | lesson, intermediate | 820 | 4 run |
| 9 | `np-vectorise` | lesson | 882 | 4 run (1 fails on purpose, TypeError) |
| 10 | `np-views` | lesson, intermediate | 783 | 4 run |
| 11 | `np-matrices` | lesson, intermediate | 993 | 4 run |
| 12 | `np-random` | lesson, intermediate | 864 | 3 run |
| 13 | `np-timing` | lesson, intermediate, optional | 902 | 2 run (timings vary) |
| 14 | `np-quiz` | quiz | 8 questions | - |
| 15 | `np-interview` | interview | 1082 | - (12 questions) |
| 16 | `np-task-step-counts` | task | 760 | starter run; a full solution with the stretch was run separately and matches the expected output |

All Python blocks were run (none parse-only). Outputs that are shown as expected were compared automatically with the real output, except the timing blocks (marked "your numbers will differ").

## Decisions

- **Version pin.** Locally installed NumPy is 1.26.4 (Python 3.11.9), so the lessons pin `python -m pip install "numpy==1.26.*"`, matching the pin already used in `mod-import`. Version notes: default integer is `int32` on Windows with NumPy 1.x (`np-shape`; the lessons name `int64` where totals are large, e.g. the timing demo, task data uses the Generator which gives `int64`); the `math.sqrt` error wording is from 1.26 (`np-vectorise`); seeded Generator values are from 1.26 and are not promised identical across versions (`np-random`, task). Printed `dtype=int64` reprs of `np.where` were avoided because they are platform specific.
- **Forward references.** `setup-what-python` lists "8. NumPy essentials: fast maths on whole arrays of numbers" and `mod-import` uses `python -m pip install "numpy==1.26.*"` and `import numpy as np`; both are honoured. No other earlier lesson promised specific NumPy content (grep for "module 8" found none). The embeddings theme in `np-matrices` points to a later part of the AI path in one clause only.
- **Sources.** Review-sheet `adapt` lessons (`np-create`, `np-shape`, `np-index`, `np-broadcast`, `np-vectorise`, `np-views`, `np-matrices`) were written fresh from the one-line plans with our own themes (tea stall sales, drinks, fitness band); the old `ai-engineer` files were not copied. The task scenario was designed from the outline text.
- **Themes.** Tea-stall sales grids, temperatures, drinks scored on sweet/bitter/hot (made-up numbers, stated as such), a fitness band.
- **Level.** `np-broadcast`, `np-stack`, `np-views`, `np-matrices`, `np-random` and `np-timing` state prerequisites at the top, as intermediate lessons.
- **Failing blocks** start with `# This code fails on purpose.` and the real traceback follows (paths shortened). The shown messages come from NumPy 1.26.
- **Quiz:** 8 questions, answers at positions 2, 0, 3, 1, 2, 1, 0, 3. Covers axes, broadcasting, views, masks, arange, cosine similarity, random integers, vectorisation.
- **Interview:** 12 questions (planned ten).
- **Prose length.** Lessons are 700 to 1000 words including code (limit applied). Prose alone is shorter than the style guide's 900-1100 target in several lessons because the code blocks carry the examples; flagging this for review rather than padding.
- Roadmap: added links to `np-arrays` (np-why), `np-index` (np-masks, np-stack) and `np-vector` (np-views, np-random, np-timing).

## Checks

1. 51 Python blocks run from `.tmp/check/`; matplotlib was not needed. All pass; the task starter intentionally prints only the shape.
2. Quiz answer indexes valid, explanations re-read.
3. `check-originality.js ... python-for-ai` reports "No matching titles."
4. `npm test`: 156 pass, 0 fail. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/np-check.db`, port 3208, mock payments, 127.0.0.1): all 16 units open with six headings (seven in the task), diagram renders in `np-axes`, no page errors, quiz 8/8, flashcards "Card 1 of 12", no horizontal overflow at 360 px on `np-index`, `np-task-step-counts`, `np-matrices`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
