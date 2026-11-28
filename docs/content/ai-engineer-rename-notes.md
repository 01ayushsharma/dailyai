# AI Engineer rename: notes

Applied `ai-engineer-rename-map.json` (names and structure only). Lesson ids, lesson text and quiz content are unchanged
apart from the one cross-reference fix listed below.

## Result

| | Before | After |
|---|---|---|
| Modules | 19 | 17 |
| Lessons (ids, files) | 205 | 205, same ids, same course |
| Chapters | 49 | 49 (the merged modules keep 9 + 4 chapters) |

- **Merges**
  - `python-essentials-for-genai-part-1` + `-part-2` -> `python-genai-basics` "Python Basics for GenAI" (module 1, free,
    9 chapters, 75 lessons).
  - `machine-learning` + `deep-learning` -> `ml-dl-foundations` "Machine Learning and Neural Network Foundations"
    (module 11, 4 chapters, 10 lessons).
  - Each lesson keeps its existing object (`id`, `type`, `free`, ...); only `title` changed. Chapters and lesson order
    are exactly as listed in the map.
  - 85 lesson files moved with `git mv`. All 85 are recorded by git as 100% renames, so the contents are byte-identical.
    The four old folders were removed.
- **Titles changed**: 15 module titles, 36 chapter titles, 205 lesson titles. The merges also added 2 module titles and
  13 chapter titles. Roadmaps: 3 titles. Every name in the map was applied exactly; none had to be skipped.
- **Module descriptions**: only the two merged modules had descriptions that named old modules or "Part 1/Part 2", and
  both now use the descriptions from the map. No other module description named an old module.

## Roadmaps (`content/roadmaps.json`, `content/roadmap-topics.json`)

- `moduleRefs`: 5 milestone links were updated in `roadmaps.json`: part-1 x1, part-2 x2, machine-learning x1 and
  deep-learning x1. `roadmap-topics.json` had no links to the old ids. No topic links the same module twice, so no
  duplicate had to be removed.
- In "Beginner to AI Engineer", the milestones of "Python Building Blocks" and "Writing Real Programs" now both link to
  `python-genai-basics`. A stage has only one milestone link, so the "keep one" rule for topics does not apply.
- In "AI Engineer", the "Machine Learning Basics" and "Deep Learning Basics" milestones both link to `ml-dl-foundations`.
  That link opens its first lesson, `ml-pipeline`.
- `titles`: stage "Python Fundamentals" -> "Python Building Blocks" (beginner-to-ai-engineer), topic `emb-choose`
  "Choosing an embedding model" -> "Picking an embedding model", topic `call-first` "Your first API call" -> "Making your
  first model request". Only exact title matches were changed. `vs-model` ("Choosing an embedding model for retrieval")
  is a different title and was left as it is.
- Roadmap stage and group titles that happen to match an old module name, such as "Advanced RAG" and "Responsible AI",
  belong to the roadmaps and are not in the map. They were not changed.

## Cross-reference edits (step 4)

| File | Old phrase | New phrase |
|---|---|---|
| `content/courses/ai-engineer/rag-with-plain-python/rag-keyword-vs-semantic.md` | "in the Advanced RAG module" | "in the Sharper Retrieval Pipelines module" |
| `content/roadmaps.json` (milestone, ai-engineer stage 1) | "Finish the Part 2 mini projects" | "Finish the Python Basics for GenAI mini projects" |
| `content/roadmaps.json` (milestone, beginner-to-ai-engineer "Python Building Blocks") | "Finish the Part 1 mini projects" | "Finish the Python Basics for GenAI mini projects" |

How the search was done:

- Every old module, chapter and lesson title was searched case-insensitively in all course lessons, quizzes,
  cheat sheets, projects and roadmap files (`_archive` was skipped). Each hit was then checked for reference wording
  such as "see", "module", "lesson", "earlier", link text or quotes.
- All other hits are ordinary words, not references. Examples: "Pandas", "NumPy", "dictionaries", "error handling",
  "vector databases", the "RAG module" (`rag.py`) in `bot-project.md`, and python-for-ai's references to its own
  "NumPy module".

## Other references to the old module ids

- **Code**: `server/catalog.js` has a new `MOVED_MODULES` map (old module id -> new id per course), which is also sent
  in `/api/catalog` as `movedModules`.
  - `/item/ai-engineer/<old-id>` returns a 301 redirect to `/item/ai-engineer/<new-id>` (`server/app.js`).
  - In the browser, `#/item/ai-engineer/<old-id>` is replaced with the new id (`public/app.js`).
  - The course page now opens and scrolls to the module named in `#/item/<course>/<module>` (`public/pages.js`).
  - Before this change, no URL or anchor contained a module id. Roadmap module links go to the first lesson, and all
    lesson URLs use lesson ids, which did not change.
- **Database**: `server/db.js` runs an idempotent `UPDATE OR IGNORE` at startup. It points `waitlist` topics
  `module:ai-engineer/<old-id>` at the new module id and deletes nothing. Any other table that could hold a module id
  had none.
  - Local `data/dailyai.db`: 0 rows referenced the old ids, so 0 rows were updated. All tables and columns were scanned.
  - Progress, notes, bookmarks, quiz attempts and certificates are stored per lesson id, so they need no change.
- **Forward Deployed Engineer** `sharedFrom` points to `gen-ai-with-python`, `rag-with-plain-python`, `fastapi-mastery`
  and `llmops`. None of these was merged, and all four still load with 5 lessons each.
- **Tests**: `test/courses.test.js` checked the old free-module titles and now checks
  `['Python Basics for GenAI', 'RAG from Scratch']`. `test/redirects.test.js` has a new test for the module redirect.
- **Docs**: `docs/content/python-for-ai-outline.md` had 49 "adapt:" source paths pointing into the old folders. They
  now point to `python-genai-basics/` and every path exists. `CHANGELOG.md` and older pipeline notes describe past
  states, so they were left as they are.
- **Search index and sitemap**: both are built from the catalogue at runtime, so neither has a stored copy of the old
  ids. The sitemap lists items only.

## Checks

- `npm run backup` was run first. Baseline `npm test`: 156/156 passed. After the change: 157/157, including the new
  redirect test.
- `check-originality.js ... ai-engineer`: "No matching titles."
- All 205 lesson ids from the saved list exist, each with its file, in `ai-engineer`. The only lesson file whose bytes
  changed is `rag-keyword-vs-semantic.md` (the edit above), and it was not moved.
- `node scripts/content-status.js` regenerated `content/CONTENT_PROGRESS.md`.
- The server was started locally twice, both times stopped afterwards:
  - First on the real database, for read-only checks.
  - Then on a throwaway database in `%TEMP%`, which was deleted afterwards. This allowed signing in with the dev OTP and
    making one mock purchase without touching `data/dailyai.db`.
  - Results:
    - The course page shows 17 modules with the new names.
    - Lessons and quizzes open in both merged modules (`py-lambda`, `file-json-working`, `ml-unsupervised`,
      `dl-backprop`, `dl-quiz`).
    - The FDE shared modules still show.
    - `#/roadmaps/ai-engineer` and `#/roadmaps/beginner-to-ai-engineer` render with working milestone and topic links.
    - `/item/ai-engineer/machine-learning`, `/deep-learning` and `/python-essentials-for-genai-part-1` redirect with a
      301, and `#/item/ai-engineer/deep-learning` opens "Machine Learning and Neural Network Foundations".

## Concurrent work in the same repository

During this task another process ran the agentic-ai-engineer pipeline and committed to the same branch three times
(`754f14c`, `288ba19`, `7a09af2`). Because the git index is shared:

- `754f14c` "Pipeline agentic-ai-engineer: start" includes the 85 `git mv` renames of this rename.
- `288ba19` "Outline: agentic-ai-engineer" includes this rename's edits to `roadmaps.json`, `roadmap-topics.json` and
  `CONTENT_PROGRESS.md`.
- `7a09af2` "Pipeline agentic-ai-engineer: outline done" also picked up a briefly staged `CONTENT_PROGRESS.md` whose
  totals line was wrong.

The rest of the rename, including the corrected `CONTENT_PROGRESS.md`, is in "Rename ai-engineer titles and merge
modules". Those other commits were not rewritten, because the other process was still working on the branch. Between
those commits and this one, the tree briefly had the moved files without the new `course.json`. The final tree is
consistent and all tests pass.
