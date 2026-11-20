# Content round, phase 1: course outline

> **Fill in before each run:** `COURSE = python-for-ai`
> Run this once per course. The owner reviews the outline before any module is written (phase 2: `CONTENT_MODULE_PROMPT.md`).

## Goal
Write the complete outline of `content/courses/<COURSE>/course.json`: every module's chapters and lesson titles, with
a level and a one-line plan per lesson. **No lesson text in this phase.** Stop after the outline and the review file.

## How to work
Work autonomously; record decisions in `docs/content/<COURSE>-outline-notes.md` and continue. Read first:
`docs/CONTENT_GUIDE.md`, `content/courses/<COURSE>/course.json`, `content/CONTENT_PROGRESS.md`,
`content/roadmaps.json`, `content/roadmap-topics.json`, and the outlines of the other courses in `content/courses/`
(to avoid overlap).

## Safety rules (employer-managed laptop)
Local only: no deploying, pushing or cloud resources. No installs (npm, pip, browsers). No system changes; stop any
server you start. Payments stay in mock mode; add no keys. Never delete `data/dailyai.db` or `.env`. Do not change
prices, other courses' files, or app code (except `scripts/check-originality.js` below). Do not fetch other course
websites. Commit to the local git repository (no remote) when done.

## Originality
- Generic technical terms are fine ("List comprehensions", "Hybrid search").
- Do not reuse other providers' lesson titles, ordering, or project/challenge/quiz names. A competitor's titles are in
  `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json` (handbooks[].courses[].title,
  .sections[].title, .sections[].lessons[].title). Use it **only** as a coverage checklist (important topics we must not
  miss) and as a blocklist. Never copy it into the repo.
- If `scripts/check-originality.js` does not exist, create it (no dependencies): `node scripts/check-originality.js
  <path-to-curriculum.json> [course-id]` normalises titles (lowercase; strip `Quiz:`, `Task:`, `Mini Project:`,
  `Challenge:` prefixes and punctuation) and lists every module, chapter and lesson title in `content/courses` that
  matches exactly, skipping titles of 3 words or fewer. Exit code 1 when anything matches.

## Outline rules
1. Keep the existing module ids and order unless a change clearly helps the learner; record any change.
2. Each module: 2-5 chapters, progressing from basics to advanced. Every module ends with:
   - a quiz lesson (`"type": "quiz"`),
   - an `Interview Questions: <topic>` lesson,
   - one hands-on task (`"type": "task"`) with a scenario **we designed** (new idea, new data, new steps).
3. The course ends with a capstone task. Paid courses with a placement quiz keep it as the first lesson.
4. Every lesson gets an explicit `id` (lowercase, dashes, unique in the course), a `level`, and `optional: true` for deep
   dives. Aim for lessons of 600-1200 words; split bigger topics.
5. Do not teach something another course owns; link to it instead (note the link in the plan). Python basics belong to
   `python-for-ai`, prompting to `prompt-engineering`, RAG depth to `rag-engineering`, agents to `agentic-ai-engineer`.
6. **Existing material.** Lessons already written elsewhere in the repo (for `python-for-ai`: the Python Essentials
   Part 1/2, NumPy and Pandas lessons in `content/courses/ai-engineer/`) may be planned as sources. In the plan, mark
   each lesson `new`, `adapt: <path>` (reuse and improve the text, new title) or `replace: <path>` (the old task or
   challenge is not ours; design a new one). Do not move, edit or delete files in other courses now.
7. Update the course `outcomes` (4-6 bullets) and `plannedLessons` per module to match the outline.

## Output
1. `content/courses/<COURSE>/course.json` with the full outline (chapters and lessons; no lesson files yet).
2. `docs/content/<COURSE>-outline.md`, the review sheet for the owner: per module, a table
   `# | lesson id | title | type | level | optional | one-line plan | source (new/adapt/replace)`, the module's task
   scenario in 2-3 lines, totals per module and course, and an estimated reading time.
3. Coverage check: a list of important topics from the checklist that the outline covers, and any that were left out
   on purpose (with the reason).
4. Run `node scripts/check-originality.js "<path>" <COURSE>` until it reports nothing, `npm test`, and
   `node scripts/content-status.js`. Start the server, open the course page, confirm the outline renders (lessons show
   as coming soon), and stop the server.
5. Update roadmap topic links in `content/roadmap-topics.json` that should point at this course's planned lessons or
   modules (only add links; do not change topics).
6. Commit: `Outline: <COURSE>`. Then stop and report: module/lesson counts and anything the owner must decide.
