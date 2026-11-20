# Content pipeline: build one whole course

> **Fill in before the run:** `COURSE = python-for-ai`
> Start with: *"Run COURSE_PIPELINE_PROMPT.md with COURSE = python-for-ai."*
> Resume after an interruption with: *"Continue the course pipeline for python-for-ai."*

## Goal
Produce the complete course `<COURSE>`: outline, then every module (lessons, quizzes, interview questions, tasks), then
a whole-course review, without stopping for the owner. The owner reviews everything at the end, using the final report.

## How the pipeline works
You are the **orchestrator**. Keep your own context small: do not write lessons yourself. Hand each unit of work to a
**fresh subagent** (a separate agent/task with its own context) with the instructions below, wait for it, check its
result against the state file, and move on. If subagents are not available, do one stage at a time and re-read the
state file before each stage instead of relying on memory.

State file: `docs/content/<COURSE>-pipeline.json`, created at the start and updated after every stage:
```json
{ "course": "<COURSE>", "stage": "modules", "outline": "done",
  "modules": [ { "id": "setup-first-program", "status": "pending|writing|reviewing|done|needs-owner-review",
                 "attempts": 0, "lessons": 0, "notes": "" } ],
  "final_review": "pending", "started": "<ISO time>", "updated": "<ISO time>" }
```
On start or resume, read the state file and continue from the first stage that is not `done`. Never redo a stage marked
`done`. Commit to the local git repository after every stage (`Pipeline <COURSE>: <stage>`).

## Safety rules (employer-managed laptop) - apply to the orchestrator and every subagent
Local only: no deploying, pushing or cloud resources. No installs (npm, pip, browsers, CLIs). No system changes; stop
any server you start. Payments stay in mock mode; add no keys. Never delete `data/dailyai.db` or `.env`. Do not change
app code or prices. Do not fetch other course websites; official documentation may be consulted, but everything is
written in our own words.

## Stages

### Stage 1 - Outline (one subagent)
Give the subagent `CONTENT_OUTLINE_PROMPT.md` with `COURSE = <COURSE>`, with one change: **the outline is auto-approved**
(do not stop for the owner; the review sheet is still written for the final review). When it finishes, verify that
`course.json` has chapters and lesson ids for every module and that the originality check passes. Fill the `modules`
list in the state file from `course.json`.

### Stage 2 - Modules (two subagents per module, in course order)
For each module whose status is not `done`:
1. **Writer subagent**: `CONTENT_MODULE_PROMPT.md` with `COURSE` and `MODULE`, with two changes: do not stop for the
   owner, and return a short result (files written, checks passed/failed, open issues). For the second module onwards,
   tell it to read the **first finished module** as the style reference.
2. **Reviewer subagent** (fresh context, did not write the module): review the module against the quality bar in
   `CONTENT_MODULE_PROMPT.md`. It must re-run the code checks itself, verify every quiz answer independently, check
   level and accuracy, check for overlap with earlier modules, and either fix small problems directly or return a list
   of specific problems.
3. If the reviewer returns problems, send them to a new writer subagent to fix (attempt 2). If problems remain after
   **2 fix attempts**, mark the module `needs-owner-review` with the open problems in `notes`, and continue with the next
   module. Never loop forever and never skip the checks.
4. After the module: `npm test`, `node scripts/content-status.js`, update the state file, commit.

After the **first module**, run one extra **style check** subagent: does the module follow the template, match the
course level, and read well? Record the agreed style decisions in `docs/content/<COURSE>-style.md`; every later
writer and reviewer must read that file.

### Stage 3 - Whole-course review (one subagent)
With all modules done, a fresh subagent reviews the course as a whole:
- No duplicated explanations or contradictions between modules; terms introduced before they are used.
- Difficulty rises smoothly; lesson lengths and quiz difficulty are consistent.
- Each task and the capstone uses only what has been taught by then.
- Internal links work; roadmap topic links point at the right lessons (`content/roadmap-topics.json`, add links only).
- `node scripts/check-originality.js "C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json" <COURSE>`
  reports nothing; `npm test` passes; the server starts, the course page and a sample of lessons render (desktop and
  360 px); the server is stopped.
It fixes small issues directly and lists anything bigger.

### Stage 4 - Final report
Write `docs/content/<COURSE>-REPORT.md` for the owner:
- Summary: modules, chapters, lessons, quizzes, tasks, total words, estimated learning hours.
- Per module: status, lesson count, code blocks run vs parse-checked only, reviewer findings and fixes.
- **Review first**: modules marked `needs-owner-review`, the 10 lessons most worth a careful read (hardest topics,
  facts most likely to change, adapted lessons), and any library versions or APIs that should be double-checked.
- Decisions taken, and anything left undone.
Set the state file to `"stage": "complete"`, commit `Pipeline <COURSE>: complete`, stop the server if running, and stop.

## If the session ends early
The state file and commits are the memory. A new session reads the state file and continues; it must not trust earlier
chat history. A module left in `writing` or `reviewing` is restarted from its writer step (its files may be overwritten).
