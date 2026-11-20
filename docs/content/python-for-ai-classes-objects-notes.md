# Python for AI / classes-objects: module notes

Phase 2 notes for "Classes and objects". Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md).

## What was written

Word counts include code (the limit applied to this run), excluding diagram text (none in this module).

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `oop-why` | lesson | 866 | 3 run |
| 2 | `oop-class` | lesson | 855 | 4 run (1 fails on purpose, AttributeError) |
| 3 | `oop-init` | lesson | 795 | 3 run |
| 4 | `oop-methods` | lesson | 801 | 3 run |
| 5 | `oop-class-level` | lesson, intermediate | 834 | 2 run |
| 6 | `oop-inherit` | lesson, intermediate | 825 | 3 run |
| 7 | `oop-poly` | lesson, intermediate | 771 | 3 run |
| 8 | `oop-abstract` | lesson, intermediate | 908 | 3 run (1 fails on purpose, TypeError) |
| 9 | `oop-compose` | lesson, intermediate | 742 | 2 run |
| 10 | `oop-special` | lesson, intermediate | 871 | 3 run |
| 11 | `oop-dataclass` | lesson, intermediate | 722 | 3 run |
| 12 | `oop-properties` | lesson, intermediate | 836 | 3 run (1 fails on purpose, AttributeError) |
| 13 | `oop-design` | lesson, intermediate, optional | 838 | 4 run |
| 14 | `oop-quiz` | quiz | 8 questions | - |
| 15 | `oop-interview` | interview | 958 | - (12 questions) |
| 16 | `oop-task-car-park` | task | 712 | starter run; full solution and stretch run separately |

Totals: 40 blocks run as files, 1 parse-only (the task's test snippet, which needs the finished classes; it was run with a full solution). Try-it answers were run separately and match.

## Decisions

- **Promise honoured.** `err-raise` (module 6) glossed a class as "a blueprint" and said module 7 teaches classes properly, using `class MenuError(Exception)`. `oop-inherit` returns to exactly that: exceptions are classes, a subclass can carry extra data (`SoldOutError`), and `except MenuError` catches subclasses. The task also uses a custom `ParkFullError`.
- **Sources.** Eight lessons are marked `adapt` in the review sheet. All were written fresh from the one-line plans with our own themes (plants, tea stall, recipes); the old files were not used as text. The task scenario was designed from the outline text only.
- **Back references.** Modules 4 (comprehension), 5 (defaults, mutable default, type hints in the dataclass lesson) and 6 (`ValueError`, `isinstance`, JSON, files) are cited by number and not re-taught. Decorators are glossed in one clause in `oop-class-level` and reused in later lessons.
- **Not taught on purpose.** Multiple inheritance, metaclasses, `__slots__`, `__hash__` details (one sentence in `oop-special`), `__iter__`.
- **Failing blocks** start with `# This code fails on purpose.`; the traceback shows the real file line numbers (the marker comment counts as line 1) with paths shortened.
- **Quiz:** 8 questions, answers at positions 1, 3, 0, 2, 1, 2, 0, 3. Covers instance versus class state, `self`, shared class list, is-a versus has-a, missing `super().__init__`, abstract classes, `__str__`/`__len__`, property setters.
- **Interview:** 12 questions (planned ten).
- Python 3.11.9 error messages were reproduced.

## Changes from the outline

None. Ids, titles, types, levels and order are as planned.

## Checks run

1. 40 Python blocks run, 1 parsed; outputs match (failing blocks compared as tracebacks, after fixing line numbers).
2. Quiz answers valid, explanations re-read; 8/8 submitted in the browser.
3. `check-originality.js`: "No matching titles."
4. `npm test`: 156 passed. `content-status.js` updated `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/oop-check.db`, port 3207, mock payments, 127.0.0.1): all 16 units open with six headings (seven in the task), no page errors, quiz 8/8, flashcards "Card 1 of 12", no horizontal overflow at 360 px on `oop-init`, `oop-task-car-park`, `oop-dataclass`. Server stopped, DB removed; `data/dailyai.db` and `.env` untouched.
6. Roadmap links added (additions only): `apy-oop` + `oop-why`, `oop-class-level`; `apy-dunder` + `oop-properties`. `oop-design` (optional) not linked.

## For the owner to review

- `oop-abstract` and `oop-class-level`: the densest intermediate lessons (decorators glossed in one clause).
- `oop-dataclass`: relies on type hints (module 5) and `field(default_factory=...)`.
- `oop-task-car-park`: starter is a skeleton; check the step wording gives enough guidance for the three method bodies.
