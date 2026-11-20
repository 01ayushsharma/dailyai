# Python for AI: style decisions

Derived from the first finished module (`setup-first-program`), which follows `docs/CONTENT_GUIDE.md` and was judged consistent with the course level (absolute beginner). Later writers and reviewers: follow this; flag, do not silently change, anything that needs to differ.

## Audience and tone
- Absolute beginner, no maths or CS background. Second person ("you"), calm, practical, mildly encouraging. No hype, no jokes at the learner's expense, no "simply" or "just" or "obviously".
- Define every new term in bold at first use, in one plain sentence (**interpreter**, **traceback**, **kernel**). Reuse the same word afterwards; do not introduce a synonym.
- One idea per lesson. Sentences short (aim under 25 words); paragraphs 2-4 sentences; bullets for lists of parallel facts.
- British-leaning spelling as already used (organised, misspelt), straight quotes, no em or en dashes, no emojis.
- Explain "what, where, why" style reasoning out loud when showing code or errors.

## Lesson shape
- Exactly the template: Why this matters, The idea, Example, Common mistakes, Try it, Recap. No `#` title. `###` subsections allowed inside Example or The idea.
- Target 900-1100 words of prose (hard limits 600-1200; code and SVG text do not count towards the limit). Lessons that need more are split.
- Why this matters: a concrete situation or problem in 3-5 sentences, no theory.
- Common mistakes: 4-6 bullets, each starts with a bold symptom or error text, then the cause and the fix in one or two sentences.
- Try it: a small, doable task plus `Expected result:` stating exactly what appears (or what to predict). Keep it to one task.
- Recap: 3-5 bullets, each a complete statement the learner could repeat.

## Examples and themes
- Everyday, small, non-technical themes: tea and recipes, shopping lists, houseplants, delivery reviews, weekly plans. Indian-everyday and neutral names are fine (masala chai, rupees). AI flavour comes later and light (counting words in reviews), never a real API call before module 10.
- Show something that works before showing what breaks. Failing examples are marked (see below).
- Use only features taught so far. If a later feature is unavoidable, say in one clause what it does and where it is taught.

## Code conventions
- Python 3.11 compatible; every block runnable as shown (checked by running it). snake_case names, descriptive (`cups_per_day`, not `c`). Double quotes for strings, 4-space indent, one statement per line.
- Comments explain intent for a beginner, in plain words, lower sentence style, no commented-out code. File scripts start with `# filename.py - what it does`.
- Never a key, real or fake. Pin versions in install steps. `python -m pip`, never bare `pip`. Give macOS/Linux alternatives (`python3`) wherever a command is shown.
- Blocks meant to fail start with `# This code fails on purpose.` and are followed by the real traceback in a `text` block, shortened only in file paths.

## Showing output
- Expected output goes in a separate fenced block tagged `text`, directly after the code; the word "Output:" may introduce it when helpful. A short result may be an end-of-line comment (`# Price: 40 rupees`).
- Terminal commands use `powershell` or `bash` blocks. Interactive `>>>` sessions are described in prose, with the typed lines in a `python` block.
- Say "your numbers and folders will differ" when output is machine-specific.
- Tell the learner what to notice after an example (numbered list of 2-3 points).

## Quizzes
- 7 questions (range 5-8), 4 options, one correct, answer position varied across the quiz. Scenario or "what does this print" questions beat definitions. No trick questions.
- `explain` states why the right answer is right and briefly why each wrong option is wrong, in one paragraph.
- Wrong options must be plausible misconceptions, not silly. Cover the whole module.

## Interview Questions lessons
- Short intro paragraph (who asks, how to use it, flashcards), then 8-12 `**Q1. ...?**` blocks, answers in first person or neutral, 4-7 sentences, speakable in under a minute, basic first, reproducibility or tooling judgement last.
- Answers may mention later modules only in the forward-reference form below.

## Tasks
- Sections in order: Goal, Scenario, Starter code, Steps, Expected output, Self-check (checkbox list), Stretch goal.
- Small everyday scenario written as a short story, starter code under 30 lines, steps numbered and one action each, expected output shown exactly, self-check items observable, one stretch goal with its own expected result.

## Terminology to reuse
interpreter, script, terminal, prompt, PATH, traceback, syntax error, runtime error / exception, string, function, call, comment, kernel, cell, notebook, library / package, `python -m pip`. Say "run" a script, "type" a command, "save" a file.

## Forward references
- Phrase: "module N explains this properly" or "(covered in module N)", naming the module by number and, if helpful, topic. Never promise detail beyond one clause, never use unexplained syntax without a one-line gloss ("`x = 3` stores 3 under the name `x`").
- Back references: "the traceback lesson in module 1". Do not assume a lesson has been read unless it is earlier in the course order.

## Avoid
- Invented statistics, quotes, company claims; copying external text; unverified APIs.
- Jargon before definition, long walls of theory, more than one new concept per example.
- Opinion-heavy tool wars; state one recommended path and mention alternatives in a sentence.
- Repeating the same warning in every lesson; link back instead.
