# Content guide: writing courses

Courses live in `content/courses/`, one folder per course. Structure:

```
Course -> Modules -> Chapters -> Lessons / Quizzes
```

```
content/courses/
  ai-engineer/                         <- course id (folder name: lowercase letters, digits, dashes)
    course.json                        <- the outline: title, level, modules, chapters, lessons
    quiz.json                          <- optional end-of-course quiz
    python-essentials-for-genai-part-1/    <- one folder per module (the module id)
      variables-and-naming.md          <- a lesson (the lesson id + .md)
      check-your-basics.json           <- a quiz lesson (the lesson id + .json)
```

All 14 courses already have their modules (titles, descriptions, planned lesson counts and free flags). Chapters and lessons are empty, so every module shows "Lessons coming soon" until you fill it in.

## 1. Add chapters and lessons to `course.json`

```json
{
  "order": 1,
  "title": "AI Engineering: From Python to Production",
  "level": "Beginner",
  "tagline": "One line shown on cards and the course page.",
  "tags": ["Python", "RAG"],
  "outcomes": ["Optional: what learners will be able to do"],
  "modules": [
    {
      "id": "python-essentials-for-genai-part-1",
      "title": "Python Essentials for GenAI – Part 1",
      "description": "Shown under the module title.",
      "plannedLessons": 25,
      "free": true,
      "chapters": [
        {
          "title": "Variables and data types",
          "lessons": [
            "Variables & naming",
            "Numbers, strings and booleans",
            { "title": "Check your basics", "type": "quiz" }
          ]
        }
      ]
    }
  ]
}
```

- A lesson is either just its title (a string) or `{ "title", "type": "lesson" | "task" | "quiz", "id"?, "free"? }`. A `task` is a **mini project**: a markdown file like a lesson, shown with a "Mini project" label.
- Ids are optional. When missing they are made from the title: `"Variables & naming"` becomes `variables-naming`. Give an explicit `id` when two units share a title (for example a lesson and its quiz). Lesson ids must be unique within a course, because progress, notes and bookmarks are stored per lesson id. Do not rename a lesson id after learners have started the course.
- `"free": true` on a module makes every lesson in it readable for anyone signed in, without buying. `"free": true` on a single lesson does the same for that lesson.
- `plannedLessons` is only shown while a module has no chapters ("12 lessons planned").
- `order` sets the position on the Courses page.

## 2. Write each lesson as a markdown file

Path: `content/courses/<course-id>/<module-id>/<lesson-id>.md`

- Start directly with the text. The lesson title comes from `course.json`, so do not repeat it as a `#` heading.
- Use `##` and `###` for sections. With three or more, the reader shows a table of contents.
- Code blocks, tables and diagrams (`<figure class="diagram">...</figure>`, see the README) work as in the rest of the site.
- A lesson whose title starts with "Interview Questions" turns `**Q1. Question?**` blocks into practice flashcards.

A lesson listed in `course.json` without a file shows as **Coming soon** and cannot be opened. Add the file and restart the server to publish it.

## 3. Write quizzes as JSON

Quiz lesson: `content/courses/<course-id>/<module-id>/<lesson-id>.json`. End-of-course quiz: `content/courses/<course-id>/quiz.json`.

```json
[
  {
    "q": "Which type is immutable?",
    "options": ["list", "dict", "tuple", "set"],
    "answer": 2,
    "explain": "Tuples cannot be changed after they are created."
  }
]
```

`answer` is the index of the right option, starting from 0. Answers and explanations are only sent to the browser after the learner submits. Submitting a quiz lesson records the attempt and marks the lesson complete.

## Checking your work

The server validates every `course.json` and quiz file at startup and refuses to start with a clear message, for example `courses/ai-engineer: duplicate lesson id "intro".` Run the tests with `npm test`. They also check that all 14 outlines load.

## Access rules

- Anyone can see a course's outline (modules, chapters and lesson titles).
- Free modules (and free lessons) can be read by anyone who is signed in.
- The first readable lesson of a paid course is a public preview, unless it is in a free module (then it needs a sign-in like the rest of that module).
- Buying the course, the Courses bundle or Pro unlocks everything, including lessons added later.

## Tests

Tests do not read `content/courses/`. They use the fixture courses in `test/fixtures/courses/` (selected with the `COURSES_DIR` environment variable), so writing or changing real lessons never breaks them. The fixtures `hb-*` are the earlier handbooks converted to this format, and `fx-course` covers free modules, unwritten lessons and quiz lessons.
