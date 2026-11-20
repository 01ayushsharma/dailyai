# Content round, phase 2: write one module

> **Fill in before each run:** `COURSE = python-for-ai` · `MODULE = setup-first-program`
> One module per run. Only start after the owner has approved the course outline (phase 1).

## Goal
Write every lesson, quiz, interview-questions lesson and task of **one module**, exactly as planned in
`content/courses/<COURSE>/course.json` and `docs/content/<COURSE>-outline.md`. Then check, report and stop.

## How to work
Work autonomously; record decisions in `docs/content/<COURSE>-<MODULE>-notes.md`. Read first:
`docs/CONTENT_GUIDE.md` (lesson template and file formats), the course outline and review sheet, and — for the second
module onwards — one finished module of the same course so the style stays consistent.

## Safety rules (employer-managed laptop)
Local only: no deploying, pushing or cloud resources. No installs (npm, pip, browsers). No system changes; stop any
server you start. Payments stay in mock mode; add no keys. Never delete `data/dailyai.db` or `.env`. Do not change app
code, prices, or files outside this module, except the progress, notes and roadmap-link files named below. Do not fetch
other course websites; official documentation may be consulted for accuracy, but write everything in your own words.
Commit to the local git repository (no remote) when done.

## Scope rules
- Write only this module's files: `content/courses/<COURSE>/<MODULE>/<lesson-id>.md` and `.json` for quizzes.
- Do not change the outline. If a planned lesson really does not work, keep its id, adjust minimally, and record why.
- Lessons marked `adapt: <path>` in the review sheet: start from that file, keep what is correct and original, rewrite
  the rest to the template and our title. Lessons marked `replace: <path>`: do not read the old task's scenario; design
  our own from the one-line plan. Never edit the source files.

## Quality bar
- **Template** (from `docs/CONTENT_GUIDE.md`): `## Why this matters` -> `## The idea` -> `## Example` ->
  `## Common mistakes` -> `## Try it` (with the expected result) -> `## Recap` (3-5 bullets). 600-1200 words, no `#` title.
- **Level**: beginner lessons define every new term and use small, everyday examples; advanced lessons state
  prerequisites at the top. One idea per lesson.
- **Code**: complete and runnable as shown, with expected output in a comment or block. Python 3.11. Pin versions in
  install steps (`pip install "pandas==2.2.*"`). Read keys from environment variables; never include a key, real or fake-looking.
- **Accuracy**: only APIs you are sure exist; when unsure, check the official docs or teach the idea without the API.
  No invented statistics, quotes, company claims or testimonials.
- **Quiz** (`.json`): 5-8 questions, one correct answer each, an explanation for every option chosen, no trick
  questions, covering the whole module.
- **Interview Questions** lesson: 8-12 `**Q1. Question?**` blocks with model answers of 3-8 sentences, from basic to
  senior level.
- **Task**: goal, scenario, starter code or data (inline, small), step-by-step instructions, expected output, a
  self-check list, and one stretch goal.
- Diagrams only where they help, in the existing `<figure class="diagram">` style.

## Checks (all must pass)
1. Extract every Python code block to `.tmp/check/<lesson-id>-<n>.py` and run it with `python` (stdlib, numpy, pandas
   and matplotlib are installed; use a non-interactive matplotlib backend). Blocks that need network, keys or packages
   that are not installed: parse them with `ast.parse` instead and list them in the notes. Blocks meant to show an error
   must be marked as such and produce exactly that error.
2. Every quiz `answer` index is valid and its explanation agrees with it; re-read each question once more.
3. `node scripts/check-originality.js "C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json" <COURSE>`
   reports nothing.
4. `npm test` passes; `node scripts/content-status.js` updates `content/CONTENT_PROGRESS.md`.
5. Start the server, open every lesson of the module (headings, code, diagrams, quiz submit, flashcards from the
   interview lesson), check one lesson at 360 px, stop the server.
6. Add `lesson`/`module` links in `content/roadmap-topics.json` for topics this module now covers (only add links).

## Report and stop
Commit `Content: <COURSE>/<MODULE>`. Reply with: lessons written, word count per lesson, code blocks run vs parsed only,
anything changed from the outline, and the 3 lessons the owner should review most carefully. Then stop.
