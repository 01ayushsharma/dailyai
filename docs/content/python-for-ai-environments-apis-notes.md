# Python for AI / environments-apis: module notes

Phase 2 notes for "Environments, packages and calling APIs" (final module, includes the capstone). Outline: [python-for-ai-outline.md](./python-for-ai-outline.md). Style: [python-for-ai-style.md](./python-for-ai-style.md).

## What was written

Word counts include code and the one diagram.

| # | lesson id | type | words | Python blocks |
|---|---|---|---|---|
| 1 | `env-why` | lesson (1 diagram) | 1014 | 2 run |
| 2 | `env-venv` | lesson | 891 | 1 run (also run inside a throwaway venv created offline under `.tmp`) |
| 3 | `env-pip` | lesson | 988 | 1 run |
| 4 | `env-secrets` | lesson | 929 | 3 run (1 fails on purpose, KeyError; 1 run with a test `dotenv` shim) |
| 5 | `env-git` | lesson, optional | 1037 | none (shell blocks; every command and output was run in a throwaway repo under `.tmp`) |
| 6 | `api-http` | lesson | 1098 | 2 run (plain Python, no network) |
| 7 | `api-requests` | lesson | 880 | 3 run against a local stand-in server |
| 8 | `api-json` | lesson, intermediate | 940 | 2 run (1 against the local server) |
| 9 | `api-auth` | lesson, intermediate | 985 | 3 run (2 against the local server, 1 offline) |
| 10 | `api-limits` | lesson, intermediate | 990 | 2 run (1 against the local server in a "429 twice" mode) |
| 11 | `env-quiz` | quiz | 8 questions, answers at positions 1,2,0,3,3,2,0,1 | - |
| 12 | `env-interview` | interview | 1180 | - (12 questions) |
| 13 | `env-task-holidays` | task | 869 | starter parse-checked; a full solution and the stretch were run |
| 14 | `capstone-data-brief` | capstone task | 966 | starter parse-checked; a full solution and the stretch were run |

Python blocks: 19 run (18 clean, 1 intended `KeyError`), 2 task/capstone starters parse-only (`ast.parse`; they are TODO skeletons). No `pip install` was run, no external network was used.

## Decisions

- **No network, no installs.** `requests`, pandas, numpy and matplotlib were already installed (2.32.3, 2.2.3, 1.26.4, 3.10.5). `python-dotenv` is not installed, so the `.env` lesson block and the capstone solution were run with a 10-line test shim `dotenv.py` (kept in `.tmp`, never in the repo). The real package API used (`load_dotenv()`) is the documented one.
- **Local stand-in server.** Lessons show real, free, keyless services (JSONPlaceholder, Nager.Date) and one reserved placeholder host (`api.example.com`) for the keyed example. For checking, the host text was replaced with `http://127.0.0.1:<port>` and a stdlib `http.server` imitation (stopped afterwards) answered with the documented response shapes. The unreachable-port example in `api-json` (`http://127.0.0.1:1`) was run as written. Shown outputs for these blocks come from the stand-in; the lessons say the live sample data may differ. Only fields I am confident about are used: JSONPlaceholder `/todos/1`, `/todos?userId=1&_limit=5`, `/users/1` (name, address.city, company.name) and POST `/posts` returning id 101; Nager.Date `PublicHolidays/{year}/{country}` with `date` and `name`.
- **Task data is fixed.** The holiday task pins `TODAY = date(2025, 6, 1)` and ships a small sample cache file so output is exact and the task works offline. The sample entries are well-known US federal holiday dates for 2025, labelled sample data.
- **Capstone scope.** The outline mentions loading "from a CSV or API"; the capstone loads from a CSV (path from `.env`) so it is deterministic and stays inside what earlier modules taught. An API source is not required. There is no `argparse` or `sys.argv` (never taught); "command-line tool" means run from the terminal with settings in `.env`. Logging uses the `err-logging` pattern, cleaning and plotting reuse the pandas module, NumPy is used for mean, median, percentile and the slow count.
- **Forward references honoured.** `setup-install-mac-linux` ("inside a virtual environment, covered in module 10"), `setup-notebooks` ("module 10 covers installing packages"), `mod-packages` ("requirements.txt, a later module explains that file"), `setup-what-python` (web API) and `setup-install-windows` (pip in later modules). `env-venv` explains plain `python` working inside an environment indirectly (activation puts it first on PATH); `env-pip` covers `requirements.txt`.
- **Module numbering used in cross-references.** modules 1 setup, 4 collections, 5 functions-modules, 6 files-json-errors (as in existing lessons).
- **Outline changes.** None. The interview lesson has 12 questions (plan said about ten; allowed range 8-12). The quiz has 8 questions as planned.
- **Version-sensitive points.** `requests.exceptions.JSONDecodeError` exists since requests 2.27. `python -m venv` and pip behave the same on 3.11. The default Git branch name differs by system (`master` shown, noted in the lesson). Windows prints `reports\brief.txt`; noted in the capstone.

## Checks

1. All Python blocks extracted and run as above; shown outputs were compared with real output (the venv lesson's sample output is illustrative paths and was verified in a throwaway venv). Task solution output matches the expected text exactly, including the weekday stretch; the cache path, second-run cache hit and offline message were all exercised. Capstone solution output, log, `SLOW_MINUTES=40` change (3 to 4 slow) and stretch line all match.
2. Quiz: all `answer` indexes valid; explanations re-read.
3. `check-originality.js ... python-for-ai` reports "No matching titles."
4. `npm test`: 156 pass, 0 fail. `content-status.js` rewrote `content/CONTENT_PROGRESS.md`.
5. Server on a throwaway DB (`.tmp/env-check.db`, port 3209, 127.0.0.1, mock payments): all 14 units opened with six headings (seven for the task and capstone), no page errors, quiz 8/8, flashcards "Card 1 of 12" with answer shown, no horizontal page overflow at 360 px on `env-venv`, `api-limits`, `env-task-holidays`, `capstone-data-brief` and `api-auth` (an inline long URL in the task caused overflow at first and was moved into a code block). Server stopped, throwaway DB removed; `data/dailyai.db` and `.env` untouched.
6. `content/roadmap-topics.json`: added the `python-for-ai/env-why` lesson link to topic `apy-env` (links for the other lessons already existed).

## Open issues for the reviewer

- Live API services can change their sample data or addresses; the lessons point to documentation as the authority.
- `python-dotenv` usage was only verified against a shim, not the real package.
- Review most carefully: `api-limits` (retry logic and Retry-After claims), `env-secrets` (security advice), `capstone-data-brief` (longest task, relies on all earlier modules).
