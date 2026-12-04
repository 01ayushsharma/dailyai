# AI PM Interviews (`pm-interviews`) - writer notes

Module 16. No Case File (outline, brief section 2). No separate reviewer (owner ruling): writer self-checks.

## Server

PID: 25768 (STOPPED with Stop-Process -Id 25768 after render) (port 3990, served from a clean git worktree of HEAD at .tmp\w-pm-interviews\wt because the shared working tree has an uncommitted duplicate module id in ai-engineer/course.json that stops the server; first attempt PID 24128 exited on that error by itself)

## Units and word counts (prose only, style 3)

| Unit | Type | Words | Band |
|---|---|---|---|
| the-shape-of-an-ai-pm-loop | lesson | 1,307 | 900-1600 |
| answering-a-product-sense-question-about-ai | lesson | 1,396 | 900-1600 |
| the-ai-judgement-round | lesson | 1,006 | 900-1600 |
| metrics-and-execution-rounds | lesson | 1,120 | 900-1600 |
| kit-interview-prep-pack | task (PM Kit) | 843 + templates | 800-1500 |
| check-pm-interviews | quiz | 8 questions | 6-8 |
| interview-pm-full-loop | Interview Questions | 1,467 (12 blocks) | 1400-2400 |

## Decisions

- Outline ids, titles and types followed exactly; no departures. No Case File (outline). No technical-readers box.
- Cards (new, not spent): the round-reading card, the product-sense talk track, the ship-bar checklist, the two-number rule.
- New bold-defined terms: interview loop, round signal, talk track, ship bar, success/guardrail/diagnostic metric (guardrail is module 10's; used, not redefined in substance), story bank, answer skeleton, four-week practice plan.
- Canon rows cited: eval sheet totals and Transfers/Income rows; Nov analytics (24.3m, 4.5m, 541,000, 74,000 of 412,000, 6,610 tickets); ticket themes wrong category 1,180, savings goal 330; cost sheet Rs0.94 and Rs22. Derived: 541,000/24,300,000 = 2.2%; 74,000/412,000 = 18%; 362/500 = 72.4%; 362/407 = 88.9%.
- Inherited positions kept open: consent scoped to categorisation and conditional, two conditions unmet (notice sentence; withdrawal reaching the extract) - kit story 4, quiz Q7, interview Q11. Ask Pocketwise "no road, this quarter" with Shalini's open item due 15 Jan 2027 - kit story 3, quiz Q8, interview Q9/Q10.
- pm-agents referred to by outline content only (go/no-go memo, two hard stops): kit story 7.
- The worked product-sense answer uses an imaginary bank (no figures) and the try-it a food delivery app; all questions are original.

## Quiz key

`1, 3, 0, 2, 1, 0, 3, 2`. Coverage: Q1 loop lesson; Q2 product sense; Q3 AI judgement; Q4-Q5 metrics/execution; Q6 PM Kit; Q7-Q8 interview lesson (behavioural, strategy). No Try-it scenario reused.

## Checks

- Render over HTTP at 360 px, all 7 units: no horizontal overflow, no lock, correct h1, no page errors. Quiz over HTTP: key 8/8, all-zeros 2/8. Flashcard CTA: 12 interview questions.
- Server ran from a temporary clean git worktree of HEAD because the shared working tree has an uncommitted `ai-engineer/course.json` with a duplicate module id ("mastering-cursor") from another pipeline; that also makes `npm test` fail 10 tests in the shared tree. In the clean HEAD worktree `npm test` passed 157/157.
- INCIDENT: `git worktree remove --force` followed the node_modules junction and emptied the shared `node_modules`. Restored immediately with `npm ci` from the unchanged package-lock.json (69 packages, package files untouched); playwright present again.
- Originality (refs A, B, C): "No matching titles."
- Banned words, dashes, ritual phrases: none. `**Qn.` form only in the interview lesson.

## PROPOSED SHARED-FILE CHANGES

- `content/roadmap-topics.json`: add `lesson`/`module` links for interview-preparation topics to `pm-interviews` (the-shape-of-an-ai-pm-loop, kit-interview-prep-pack), add-only.
- `content/CONTENT_PROGRESS.md`: regenerate with `node scripts/content-status.js` once the shared tree's ai-engineer duplicate id is fixed.
- Style file 5.5 needs no change; style 3.1 spent-card list could add the four cards above.
- Pipeline state: record module 16 written, quiz key above, no Case File.
