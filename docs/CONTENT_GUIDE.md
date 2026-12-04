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
content/roadmap-topics.json            <- the roadmap topic library (see "Roadmaps")
content/roadmaps.json                  <- roadmaps built from library topics (see "Roadmaps")
content/dsa/                           <- DSA problems, companies, roles and company tags (see "DSA data")
content/CONTENT_PROGRESS.md            <- generated status of every module (see "Progress file")
```

The catalogue has six courses: `python-for-ai` and `prompt-engineering` (free), then `ai-engineer` (which also holds the former Agentic AI Engineer and RAG Engineer material, grouped into six parts), `ai-ml-engineer` (empty course shell), `forward-deployed-engineer` and `ai-product-management`. Their order is set in `server/catalog.js` (`COURSE_ORDER`). Older courses, including `agentic-ai-engineer` and `rag-engineering`, live in `content/_archive/courses/` and are not loaded. Modules without chapters show "Lessons coming soon" until you add them.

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
      "part": "Part 3 - RAG & Retrieval",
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
| `part` | module | Optional heading for a run of modules, for example `"Part 4 - Agents"`. The outline shows it above the first module of each part, so keep a part's modules next to each other. Must be a non-empty string; a shared module never takes the source course's part. |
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

A roadmap is `Roadmap -> Stage (numbered) -> Topic group -> Topic`. Topics live once in a **library**, `content/roadmap-topics.json`, and roadmaps only list topic ids, so a tick or a finished lesson counts in every roadmap that has the topic. Both files are validated at startup (unknown topic ids or link targets, duplicate ids, empty stages or groups, bad levels, a topic listed twice in one roadmap, and the old `steps` format all stop the server with a message naming the file and the problem). Override the paths with `ROADMAP_TOPICS_FILE` and `ROADMAPS_FILE`.

```json
{ "topics": [ { "id": "py-vars", "title": "Variables, data types and strings", "summary": "One line.", "level": "beginner",
    "optional": false, "estMinutes": 45,
    "links": [ { "type": "lesson", "ref": "ai-engineer/py-variables" }, { "type": "cheatsheet", "ref": "cs-python-ai" } ] } ] }
```

`level` is `beginner`, `intermediate` or `advanced`; `optional: true` marks good-to-know topics. `links` is an ordered list of our own material and may be empty (the topic then shows "Material coming soon" with a Notify me button). Link types: `lesson` (`course/lesson`), `module` (`course/module`), `course`, `cheatsheet`, `project`, `dsa-topic` (a DSA topic name such as `Arrays & Hashing`) and `dsa-question` (a problem id). A planned lesson or module that has no file yet is a valid target and shows as coming soon.

```json
{ "roadmaps": [ { "id": "ai-engineer", "aliases": ["developer-to-ai-engineer"], "title": "AI Engineer", "role": "ai-engineer",
    "audience": "Who it is for", "description": "...", "estWeeks": 29,
    "stages": [ { "title": "Programming Foundations", "goal": "One line.",
        "milestone": { "title": "A hands-on task", "link": { "type": "module", "ref": "ai-engineer/pandas" } },
        "groups": [ { "title": "Python core", "summary": "Optional.", "topics": ["py-run", "py-vars"] } ] } ] } ] }
```

`role` is a DSA role id (see below) or `null`; a group whose topics link to DSA shows a link to that role's practice list. `aliases` are old ids that redirect to this roadmap. `milestone` (optional) is the hands-on task at the end of a stage; its `link` is optional too.

**Progress.** A topic is done when the learner ticks it, or when every required lesson it links to is complete. A `lesson` link needs that lesson; a `module` link needs all the written, non-optional lessons of the module; other link types never complete a topic, and planned or optional lessons are ignored (a tick is then the only way). Ticks are stored in `topic_progress` and included in the account data export and deletion. "Follow this roadmap" stores the choice on the user and the home page recommends its first unfinished topic.

The topic library and roadmaps in `content/` are structure only (titles, one-line summaries, levels, minute estimates); no lesson text. To add a topic, add it to the library and list its id in a group.

## 3b. DSA data

`content/dsa/` holds the problems and what is known about them. Any `*.json` file there is a **problem file** (a JSON array, read in file-name order) except `companies.json`, `roles.json` and names starting with `_`. An entry with a new id defines a problem (`id`, `title`, `topic`, `difficulty`, `tier`, `statement`, and optionally `hints`, `pattern`, `time`, `space`, `pitch`, `edge`, `solutions`, `lc`); an entry whose id already exists in an earlier file only adds `pitch`, `edge`, `solutions`, `companies`, `roles` and `patterns`. Everything is validated at startup. `core.json` and `python.json` are the original 159 problems; `DSA_DIR` points the app at another folder.

- **Optional fields**: `roles` (role ids), `patterns` (slugs such as `sliding-window`, used by the pattern view) and `companies` (`{ company, year, source, role }`).
- **Roles**: `roles.json` lists role ids, names, a note and the DSA topics that matter most for each role. A problem matches a role if it lists the role or its topic is in the role's topics. This is editorial guidance and the defaults can be edited freely.
- **Companies** come only from the owner. List them in `companies.json` (`id`, `name`, optional `letter` and `color`; entries with `"example": true` are ignored), put one row per tag in `content/dsa/company-tags.csv` with the header `question_id,company,year,role,source` (`source` is required; rows whose source starts with `EXAMPLE` are skipped), then run `npm run import:companies`. The importer validates every row (unknown question or company, missing source, bad year or role, duplicates), writes `content/dsa/tags.json` only when everything is valid, and records the result in `_import-report.json` (shown in the admin "DSA data" tab). Until there is data, the company filter, chips and company pages are hidden.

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
- Anyone who bought an archived course keeps access to the course that replaced it (`ARCHIVED_COURSES` in `server/catalog.js`, and `ARCHIVED_COURSE_IDS` for whole courses merged into another), and old links to archived courses redirect there. `/read/<old course>/<lesson>` opens the same lesson in the new course when it moved under the same id.

## Tests

Tests do not read `content/courses/`. They use the fixture courses in `test/fixtures/courses/` (selected with `COURSES_DIR`), `test/fixtures/roadmap-topics.json` and `roadmaps.json` (`ROADMAP_TOPICS_FILE`, `ROADMAPS_FILE`), and the shipped `content/dsa` (the e2e servers use a copy with two fake companies). `test/fixtures/dsa-baseline.json` pins the 159 original DSA problems. Writing or changing real content never breaks the tests, except a deliberate edit of those 159 problems, which needs the baseline regenerated. The fixtures `hb-*` are the earlier handbooks converted to this format; `fx-course` covers free modules, unwritten lessons, quiz lessons and module parts; `fx-free` a free course with levels and a deep dive; `fx-shared` a shared module; `fx-placement` a placement quiz; and `ai-engineer` a target for archived-course redirects.
