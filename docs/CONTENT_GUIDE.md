# Content guide: writing courses

Courses live in `content/courses/`, one folder per course. Structure:

```
Course -> Modules -> Chapters -> Lessons / Mini projects / Quizzes
```

```
content/courses/
  ai-engineer/                         <- course id (folder name: lowercase letters, digits, dashes)
    course.json                        <- the outline: title, level, modules, chapters, lessons
    quiz.json                          <- optional end-of-course quiz
    gen-ai-with-python/                <- one folder per module (the module id)
      gen-first-call.md                <- a lesson or mini project (the lesson id + .md)
      gen-quiz.json                    <- a quiz (the lesson id + .json)
content/roadmaps.json                  <- learning paths (see "Roadmaps")
content/CONTENT_PROGRESS.md            <- generated status of every module (see "Progress file")
```

The catalogue has seven courses: `python-for-ai` and `prompt-engineering` (free), then `ai-engineer`, `agentic-ai-engineer`, `rag-engineering`, `forward-deployed-engineer` and `ai-product-management`. Their order is set in `server/catalog.js` (`COURSE_ORDER`). Older courses live in `content/_archive/courses/` and are not loaded. Modules without chapters show "Lessons coming soon" until you add them.

## 1. The outline: `course.json`

```json
{
  "title": "RAG Engineer",
  "level": "Advanced",
  "tagline": "One line shown on cards and the course page.",
  "tags": ["RAG", "Retrieval"],
  "prerequisites": "Recommended first: the AI Engineer course.",
  "outcomes": ["Optional: what learners will be able to do"],
  "modules": [
    {
      "id": "hybrid-reranking",
      "title": "Hybrid search and re-ranking",
      "description": "Shown under the module title.",
      "plannedLessons": 9,
      "chapters": [
        {
          "title": "Combining keyword and vector search",
          "lessons": [
            "Why one retriever is not enough",
            { "title": "Reciprocal rank fusion", "level": "intermediate" },
            { "title": "Cross-encoder internals", "level": "advanced", "optional": true },
            { "title": "Hands-on: hybrid retriever", "type": "task" },
            { "title": "Check your understanding", "type": "quiz" }
          ]
        }
      ]
    }
  ]
}
```

### Fields

| Field | Where | Meaning |
|---|---|---|
| `free: true` | course | The whole course is free: price 0, no buy button, every lesson readable by any signed-in user, outline public. It can never be added to a cart. |
| `free: true` | module or lesson | Only that module or lesson is free for signed-in learners. |
| `sharedFrom` | module | Reuses another course's module (see below). |
| `type` | lesson | `lesson` (default), `task` (a **mini project**, markdown) or `quiz` (JSON). |
| `level` | lesson | `beginner`, `intermediate` or `advanced`. Shown as a small badge in the outline and the reader. Validated at startup. |
| `optional: true` | lesson | A **deep dive** that is not needed to finish the course. It is badged "Deep dive" and does not count towards progress or the certificate. |
| `placement: true` | quiz lesson | A **level check** (see below). |
| `prerequisites` | course | The "Before you start" line, for example `Recommended first: Python for AI`. |
| `plannedLessons` | module | Shown only while a module has no chapters ("9 lessons planned"). |
| `id` | module, chapter, lesson | Optional. Made from the title when missing. Give one when two units share a title (a lesson and its quiz). |

A lesson is either just its title (a string) or an object. **Lesson ids must be unique within a course** because progress, notes and bookmarks are stored per lesson id: do not rename an id after learners have started. Keep existing ids when a lesson keeps its meaning.

### Shared modules

```json
{ "id": "fde-fastapi", "title": "Building APIs with FastAPI", "sharedFrom": { "course": "ai-engineer", "module": "fastapi-mastery" } }
```

The loader reads the **same chapters and files** from the source course, so fixing a lesson once updates both courses. Lesson ids get the module id as a prefix (`fde-fastapi-<lesson id>`) so they stay unique per course, and progress is tracked per course. The module is labelled "Also in AI Engineer". `title` and `description` can be overridden. Rules checked at startup: the source course and module must exist, a shared module cannot point at another shared module (so no chains or cycles), and a course cannot share from itself. A free source module stays free in the sharing course. **Owning one course never unlocks the other.**

### Placement quizzes (level checks)

```json
{ "id": "placement", "title": "Where should I start?", "type": "quiz", "placement": true }
```

Every question in its JSON file carries a `module` (one of this course's module ids):

```json
[{ "q": "What does a retriever return?", "options": ["...", "..."], "answer": 0, "explain": "...", "module": "retrieval-fundamentals" }]
```

After submitting, the learner sees **"Start from: <module title>"** (the first module, in course order, with a wrong answer) and a link to its first written lesson. If everything is right they are pointed at the last module. A placement quiz is free to take for anyone signed in, is never required for completion, and **never marks any other lesson complete**.

## 2. Lesson template

Markdown, **600 to 1200 words**, no `#` title (the title comes from `course.json`), with these `##` sections in this order:

1. `## Why this matters` - the problem this solves, in a few sentences.
2. `## The idea` - the plain explanation, with one diagram where it helps (`<figure class="diagram">...</figure>`, see the README).
3. `## Example` - complete, runnable code.
4. `## Common mistakes`
5. `## Try it` - a short exercise with the expected result.
6. `## Recap` - 3 to 5 bullets.

Other unit types:

- **Quiz** (`.json`): 5 to 8 questions, one correct answer each, an explanation for every question, no trick questions. `answer` is the 0-based index of the right option.
- **Interview Questions lesson**: title starts with "Interview Questions" and holds 8 to 12 blocks written as `**Q1. Question?**` followed by the model answer. The practice flashcards are generated from them.
- **Task / mini project** (`type: task`): goal, starter code, step-by-step instructions, expected output and a self-check list.
- **Capstone**: a task at the end of a course that uses several modules.

Quality rules: pin library versions in setup steps (`pip install "langchain==0.3.*"`), read keys from environment variables (never write a real or fake-looking key), and use only APIs you are sure exist - teach the concept with plain Python when unsure. Beginner lessons define every new term; advanced lessons state their prerequisites at the top. Do not invent statistics, quotes, company claims or testimonials, and never copy text from another source.

A lesson listed in `course.json` without a file shows as **Coming soon** and cannot be opened. Add the file and restart the server to publish it.

## 3. Roadmaps

`content/roadmaps.json` (or the file named by `ROADMAPS_FILE`) lists learning paths, shown at `#/roadmaps`. It is validated at startup against the catalogue, so a typo in an id stops the server with a clear message.

```json
{ "roadmaps": [ { "id": "agentic-ai-path", "title": "Agentic AI path", "audience": "Developers", "description": "...",
    "steps": [
      { "type": "course", "ref": "ai-engineer", "note": "One line about why this step." },
      { "type": "module", "ref": "ai-engineer/llmops", "note": "..." },
      { "type": "cheatsheet", "ref": "cs-agents", "note": "..." },
      { "type": "project", "ref": "pj-support-agent", "note": "..." },
      { "type": "dsa", "ref": "dsa", "note": "..." } ] } ] }
```

A step can point at a `course`, a `module` (`course/module`), a `cheatsheet`, a `project` or `dsa`. A step whose lessons are not written yet stays in the path and shows "Coming soon". Signed-in learners see progress per step.

## 4. Progress file

```
node scripts/content-status.js          # rewrites content/CONTENT_PROGRESS.md
node scripts/content-status.js --print  # print instead of writing
```

Every course and module is listed as **written** (every lesson in its outline has a file) or **outlined**, with the number of written lessons. Re-run it after each content round.

## 5. Checking your work

The server validates every `course.json`, quiz file and `roadmaps.json` at startup and refuses to start with a message that names the file and the problem, for example `courses/ai-engineer: duplicate lesson id "intro".` Run `npm test` and `npm run test:e2e`.

## Access rules

- Anyone can see a course's outline (modules, chapters and lesson titles).
- Free courses, free modules and free lessons can be read by anyone who is signed in.
- The first readable lesson of a paid course is a public preview, unless it is in a free module (then it needs a sign-in).
- Buying a course, the Courses bundle (all paid courses) or Pro unlocks everything, including lessons added later.
- Anyone who bought an archived course keeps access to the course that replaced it (`ARCHIVED_COURSES` in `server/catalog.js`), and old links to archived courses redirect there.

## Tests

Tests do not read `content/courses/`. They use the fixture courses in `test/fixtures/courses/` (selected with `COURSES_DIR`) and `test/fixtures/roadmaps.json` (`ROADMAPS_FILE`), so writing or changing real lessons never breaks them. The fixtures `hb-*` are the earlier handbooks converted to this format; `fx-course` covers free modules, unwritten lessons and quiz lessons; `fx-free` a free course with levels and a deep dive; `fx-shared` a shared module; `fx-placement` a placement quiz; and `agentic-ai-engineer` a target for archived-course redirects.
