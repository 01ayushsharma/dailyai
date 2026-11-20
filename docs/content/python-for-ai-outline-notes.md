# Python for AI: outline notes

Decisions made while writing the outline (phase 1). The review sheet is [python-for-ai-outline.md](./python-for-ai-outline.md).

## Structure
- All ten module ids and their order are unchanged. Titles and descriptions are unchanged except where the outline needed no change at all.
- Every module has 2 to 4 teaching chapters and ends with a "Check and apply" chapter: a module quiz, an `Interview Questions: <topic>` lesson and one task. `environments-apis` then has a separate "Capstone" chapter holding the course capstone task, so the course ends with it.
- No placement quiz: it is a free course, and the rule keeps placement quizzes for paid courses.
- Lesson ids are explicit, unique in the course, and named by topic prefix (`var-`, `loop-`, `pd-`, `env-`...). Chapter ids come from the chapter title.
- `plannedLessons` per module now equals the number of listed lessons (it is only shown while a module has no written lessons). Course `outcomes` were rewritten to six bullets.

## Size
- 152 lessons, quizzes and tasks (144 required, 8 optional deep dives), about 19 hours of reading and practice by the estimate (lesson 6 min, quiz 5, interview 8, task 20, capstone 90). That is long for a free starter course. Cheapest cuts if the owner wants it shorter: the eight optional lessons, `cond-expressions`, `str-basics` (merge into `str-methods`), `func-scope`, `mod-packages`, `err-logging`, the Pandas chapter split (merge `pd-sort` into `pd-select`), and `np-stack`.

## Sources and overlap
- Adapted lessons point at the Part 1/2, NumPy and Pandas lessons in `content/courses/ai-engineer/`. New titles everywhere; the Part 1/2 and Pandas texts are the starting point and must be improved, not copied. Several source lessons are merged into one (for example `oop-class-level` takes the class-members and static-method lessons; `pd-strings` takes four text lessons) to keep lessons inside the 600 to 1200 word range.
- Every task is a new scenario; the existing tasks and challenges are marked `replace`. The Pandas "Challenge:" lessons are not carried over.
- `ai-engineer` still contains these Python modules as free modules. Nothing was moved or edited. Once this course is written the owner may want the AI Engineer course to start from its LLM modules (decision for a later round).
- Not taught here, linked instead: prompting (`prompt-engineering`), RAG (`rag-engineering`), agents (`agentic-ai-engineer`), LLM API calls (`ai-engineer`, Gen AI with Python). `environments-apis` ends with a plain web API call as the bridge.

## Task designs worth checking in phase 2
- `setup-task-plant-care` needs a script with three deliberate bugs written carefully so each traceback is instructive.
- `files-task-bookings` needs a small JSON file with deliberate bad records.
- `np-task-step-counts` uses a seeded random generator, so every learner gets the same data.
- `pd-task-cafe-orders` needs two small CSV files (orders and menu) that we generate and provide.
- `env-task-holidays` and the capstone call a public API with no key; phase 2 must pick one, check that it is still free and stable, and design a no-network fallback (a saved sample response).

## Roadmap links
80 links to this course's lessons were added to existing topics in `content/roadmap-topics.json` (Python core, advanced Python, tooling, Git, APIs, NumPy, Pandas and the beginner set-up topics). No topic text, level or order was changed. Linked lessons are planned, so no topic completes through them until they are written.

## Decisions for the owner
1. Is about 19 hours acceptable for a free course, or should the outline be cut (see Size)?
2. Iterators, generators, decorators and async Python are not covered by any course (roadmap topics `apy-iter`, `apy-deco`, `aio-*`). Add an optional intermediate module here, or leave them for a later course?
3. The two public-API tasks: do you have a preferred free API?
4. Should the AI Engineer course drop its Python modules once this course is written?
