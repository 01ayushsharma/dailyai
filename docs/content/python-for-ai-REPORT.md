# python-for-ai: final report

Pipeline run complete. All stages done; the owner review is the next step.

## Summary
| Item | Count |
|---|---|
| Modules | 10 |
| Chapters | 38 |
| Units (files) | 152 (142 lesson/interview/task/capstone `.md` + 10 quizzes) |
| Quizzes | 10 (8 questions each; setup has 7) |
| Interview-question lessons | 10 (10-12 questions each) |
| Tasks | 10 + 1 capstone |
| Total words (SVG text excluded, code included) | about 124,000 |
| Estimated learning time | roughly 35-45 hours including practice |

## Per module
All modules: status `done`, 0 fix attempts needed, no module marked `needs-owner-review`. Every code block was run, except the parse-only cases noted. Reviewers re-ran all code and solved all quizzes blind.

| Module | Units | Code blocks | Reviewer result |
|---|---|---|---|
| setup-first-program | 10 | 14 run (6 fail on purpose); install shell blocks not run | clean |
| variables-types-strings | 13 | 16 run | clean |
| conditions-loops | 13 | 30 run | clean |
| collections | 16 | 40-48 run | fixed task output table spacing |
| functions-modules | 15 | 57-66 run, 1 parse-only | closures flagged optional; task stretch import; quiz typo |
| files-json-errors | 16 | 57 run, 4 parse-only | wording fixes; interview trimmed |
| classes-objects | 16 | 41 run | Try-it wording; frozen/hashable note |
| numpy-essentials | 16 | 51 run | clean |
| pandas-for-data | 23 | 64 run | clean (minor: task starter 38 lines) |
| environments-apis | 14 | 19 run; network blocks run against a local stand-in server; 2 starters parse-only | capstone `np.percentile` hint |

Whole-course review (stage 3): checked first-use order of ~55 terms, all 99 "module N" references, roadmap links, version pins, capstone run; fixed `.to_numpy()` gloss, Python 3.11/3.12 advice for NumPy 1.26 (setup-install-windows, np-why) and two roadmap links. Originality check reports nothing; `npm test` 156/156; server run and sampled lessons at desktop and 360 px were clean; server stopped, throwaway DBs removed.

## Review first
**Modules needing owner review:** none flagged.

**10 lessons most worth a careful read**
1. `environments-apis/capstone-data-brief` (final test, uses everything)
2. `environments-apis/env-secrets` (security advice; python-dotenv checked)
3. `environments-apis/api-limits` (retry, Retry-After, backoff claims)
4. `environments-apis/api-auth`
5. `setup-first-program/setup-install-windows` (new Python install manager commands; untested on a clean Windows machine)
6. `setup-first-program/setup-install-mac-linux` (written from docs only)
7. `numpy-essentials/np-broadcast`
8. `pandas-for-data/pd-groupby`, plus `pd-fill`, `pd-dates`, `pd-merge` (pandas 2.2 deprecations)
9. `functions-modules/func-args` and `func-scope`
10. `files-json-errors/err-try` and `classes-objects/oop-init`

**Versions and APIs to double-check:** Python 3.11 (3.11/3.12 advised for NumPy 1.26); `numpy==1.26.*` (seeded random values and error wording are version-dependent and flagged; default int is int32 on Windows); `pandas==2.2.*` (`"ME"` resample code, no `fillna(method=)`, `observed=True`); `matplotlib==3.10.*`; `requests==2.32.*`; `python-dotenv==1.0.*`; the Windows Python install manager commands; live services named in lessons (JSONPlaceholder, Nager.Date) may change, and shown outputs came from a local stand-in server.

## Decisions taken
- Outline auto-approved. Ids, titles and order unchanged in every module.
- Interview lessons have 11-12 questions where ten were planned (within the 8-12 rule). Pandas quiz has 8 questions (5-8 rule) instead of the planned ten.
- Lessons marked `adapt` were rewritten fresh from the one-line plans, using our own examples (originality).
- The capstone loads from CSV only (outline said "CSV or API"); there is no argparse, settings come from `.env`.
- Style decisions are in `docs/content/python-for-ai-style.md`; per-module notes in `docs/content/python-for-ai-*-notes.md`.

## Left undone / known gaps
- Prose length: the style target was 900-1100 words of prose per lesson; from module 2 on most lessons have 500-800 words of prose (code carries the examples). 32 units are under 600 words total, mostly tasks and small topics. Nothing was padded; the owner can decide whether to expand.
- "just"/"simply" appears in about 24 files (style guide discourages it); not cleaned up.
- The Mac/Linux install lesson says "3.11 or higher" with no 3.12 ceiling; `np-why` covers the NumPy failure case.
- Not tested on clean Windows/Mac/Linux machines; flashcards were not exercised at 360 px in the whole-course pass (they were in each module pass).
