# Python for AI / setup-first-program: module notes

Phase 2 notes for the module "Setup and first program". The outline is [python-for-ai-outline.md](./python-for-ai-outline.md) and the phase 1 decisions are in [python-for-ai-outline-notes.md](./python-for-ai-outline-notes.md). This is the first written module of the course, so it sets the style for the rest.

## What was written

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `setup-what-python` | lesson | 1094 | 1 run |
| 2 | `setup-install-windows` | lesson | 1025 | 1 run |
| 3 | `setup-install-mac-linux` | lesson | 1011 | 1 run |
| 4 | `setup-editor` | lesson | 1014 | 1 run |
| 5 | `setup-first-script` | lesson | 1048 | 2 run |
| 6 | `setup-notebooks` | lesson | 1099 | 1 run |
| 7 | `setup-read-errors` | lesson | 1010 | 6 run (5 fail on purpose, checked) |
| 8 | `setup-quiz` | quiz | 7 questions | - |
| 9 | `setup-interview` | interview | 1160 | - (10 questions) |
| 10 | `setup-task-plant-care` | task | 999 | 1 run (fails on purpose, checked) |

Word counts include code but not the SVG diagrams. Shell blocks (`powershell`, `bash`) are install and run commands; they are not Python and were not executed.

## Decisions

- **Windows install rewritten around the Python install manager.** The official docs (docs.python.org, "Using Python on Windows") now recommend the install manager (`python`, `py`, `pymanager` commands; `py install default`, `py list`) and mark the classic full installer as deprecated since 3.14. The source lesson taught the old installer's PATH checkbox; that is kept only as a fallback note.
- **Virtual environments removed from the install lessons.** The adapted sources (`env-install-windows`, `env-install-mac-linux`) taught venvs and `Set-ExecutionPolicy`. Module 10 (`environments-apis`) owns venvs, so these lessons only point there. This also keeps beginners away from changing a security setting in their first hour.
- **`python -m pip --version` instead of `pip --version`** in all verify steps, so pip always belongs to the Python being checked. The interview lesson explains why.
- **macOS and Linux:** added the command line developer tools prompt, `Install Certificates.command`, the "externally-managed-environment" pip error (pointing to module 10) and the "never remove the system Python" rule. Specific distribution versions are not named, to avoid claims that age.
- **Variables appear before module 2.** The notebooks lesson and the plant-care task need `name = value` lines. Each use has a one-line explanation and a pointer to module 2, and nothing else from later modules is required.
- **Blocks that fail on purpose** start with the comment `# This code fails on purpose.` The traceback shown under each was produced by running the block on Python 3.11.9. Only the folder path in `File "..."` lines is shortened. Line numbers include the marker comment.
- **Plant-care task:** 24 lines plus the marker comment. The three bugs surface one per run, in the order the steps describe: `SyntaxError: unterminated string literal` (no output), then `NameError ... Did you mean: 'pothos_days'?` (partial output), then the `TypeError` text-plus-number. The fixed output, the six-plant extension and all three stretch-goal predictions were checked by running them.
- **Quiz:** answers are spread across positions (1, 2, 0, 3, 1, 2, 0). Each `explain` says why the right option is right and why each wrong option is wrong. Question text has no line breaks because the quiz UI shows `q` as plain text.
- **Diagrams:** two, in the existing `figure.diagram` style: where Python appears in an AI project (`setup-what-python`), and how to read a traceback from the bottom (`setup-read-errors`).

## Changes from the outline

None. All ten ids, titles, types, levels and order are as planned.

## Checks run

1. 14 Python blocks extracted to `.tmp/check/<lesson-id>-<n>.py` and run with Python 3.11.9 (MPLBACKEND=Agg). 8 run cleanly with the output shown and 6 fail on purpose with exactly the error shown (last line compared automatically, caret lines and line numbers compared by eye). No blocks needed `ast.parse` only.
2. Quiz: 7 questions, every `answer` index valid, explanations re-read against the answers; 7/7 when submitted in the browser.
3. `node scripts/check-originality.js ... python-for-ai`: "No matching titles."
4. `npm test`: 156 passed. `node scripts/content-status.js`: the module is now "written, 10/10".
5. Server run on a throwaway database in `.tmp` (not `data/dailyai.db`). All ten units opened. Headings, code blocks, tables, both diagrams and the task checklist render. The quiz submits. The practice deck shows 10 cards from `setup-interview`. At 360 px there is no horizontal overflow and code blocks scroll. Server stopped.
6. Roadmap links added (additions only): `py-run` + `setup-notebooks`, `tool-terminal` + `setup-first-script`, `z-terminal` + `setup-first-script`, `z-errors` + `setup-task-plant-care`. The server starts with the changed file.

## For the owner to review

- `setup-install-windows`: the install manager is new and its commands and prompts may still change. Please follow the steps once on a clean Windows machine.
- `setup-install-mac-linux`: written from documentation, not tested on a Mac or a Linux desktop.
- `setup-task-plant-care`: the task relies on the bugs appearing one at a time. Check that the difficulty and the hints feel right for someone in their first hour of Python.
