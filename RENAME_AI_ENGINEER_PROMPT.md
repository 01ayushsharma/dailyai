# Rename AI Engineer titles (names and structure only - no content changes)

> Start with: *"Do RENAME_AI_ENGINEER_PROMPT.md."*

## Goal
Apply the owner-approved names in `docs/content/ai-engineer-rename-map.json` to the `ai-engineer` course and the
roadmaps: new module, chapter and lesson titles, and two module merges. **Lesson text and quiz content are not
rewritten.** Work autonomously, record decisions in `docs/content/ai-engineer-rename-notes.md`, and stop when done.

## Safety rules (employer-managed laptop)
Local only: no deploying, pushing or cloud resources. No installs. No system changes; stop any server you start.
Payments stay in mock mode; add no keys. Run `npm run backup` first and never delete `data/dailyai.db` or `.env`.
Do not change prices or app behaviour. Commit to the local git repository (no remote) when done.

## Rules
- Use the names in the map **exactly**. Do not invent other names. If a name truly cannot be applied, keep the old one,
  and record why.
- **Never change lesson ids.** Progress, notes, bookmarks, quiz attempts and certificates are stored per lesson id.
- Do not edit lesson markdown or quiz JSON, except the narrow cross-reference fix in step 4.

## Steps
1. **Backup and baseline.** `npm run backup`; run `npm test` and note the result.
2. **`content/courses/ai-engineer/course.json`.**
   - For each entry in `merges`: create the new module (`id`, `title`, `description`, `free` if given) at the position
     of the first source module, with exactly the chapters and lesson order listed. Keep each lesson's existing object
     (`id`, `type`, `free`, `level`, `optional`, ...) and only change its `title`. Remove the source modules.
     Move the lesson files with `git mv` from `content/courses/ai-engineer/<old-module>/` to
     `content/courses/ai-engineer/<new-module>/`, then remove the empty old folders.
   - `modules`: new module titles (ids stay the same).
   - `chapters`: new chapter titles, matched by module id and the current chapter title.
   - `lessons`: new lesson titles by lesson id (every lesson has one).
   - Update module descriptions that still name an old module or say "Part 1/Part 2"; leave the rest as they are.
3. **Other references to the merged module ids** (`python-essentials-for-genai-part-1/-part-2`, `machine-learning`,
   `deep-learning`):
   - `content/roadmaps.json` and `content/roadmap-topics.json`: apply `roadmaps.moduleRefs`; if a topic then links the
     same module twice, keep one. Apply `roadmaps.titles` (stage, group or topic titles with exactly that text).
   - `sharedFrom` in other courses (Forward Deployed Engineer): check they still resolve.
   - Server/front-end code, tests that use real content, docs, the search index and the sitemap: search the repo for the
     old ids and update them.
   - Database: find rows that reference the old module ids (for example `waitlist` topics `module:ai-engineer/<old-id>`)
     and point them at the new id, without deleting anything. Record the counts.
   - Old URLs or anchors that contain an old module id must redirect to the new module.
4. **Cross-references in lesson text.** Search the `ai-engineer` lesson files (and other courses) for mentions of **old
   module or lesson titles used as references** (for example "see Python Essentials Part 2", a link text with an old
   lesson title). Replace only that phrase with the new title. Change nothing else, and list every edit (file, old
   phrase, new phrase) in the notes.
5. **Checks.**
   - `node scripts/check-originality.js "C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json" ai-engineer`
     reports nothing for this course.
   - Every lesson id from before still exists, with its file, in the same course (compare against a list saved in
     step 1); lesson count stays 205; the `git mv` kept file contents byte-identical.
   - `npm test` passes; `node scripts/content-status.js` updates `content/CONTENT_PROGRESS.md`.
   - Start the server and check: the AI Engineer course page shows 17 modules with the new names; a lesson in each merged
     module opens; the Forward Deployed Engineer shared modules still show; `#/roadmaps/ai-engineer` and
     `#/roadmaps/beginner-to-ai-engineer` render with working links; an old module URL redirects. Stop the server.
6. **Finish.** Commit `Rename ai-engineer titles and merge modules`. Report: modules before/after (19 -> 17), number of
   titles changed, database rows updated, cross-reference edits, and anything that could not be applied.
