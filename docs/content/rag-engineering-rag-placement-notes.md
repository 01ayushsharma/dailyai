# rag-engineering / rag-placement: writer notes

- Wrote `content/courses/rag-engineering/rag-placement/rag-placement-check.json`: the placement quiz
  (`placement: true` in course.json, unchanged). No other module files; outline and course.json not changed.
- **12 questions**, as planned in the outline (the generic 5-8 quiz limit does not apply to the placement check; the
  outline row asks for 12). Every question carries a `module` id; answer positions are spread 3/3/3/3 over indices 0-3.
- Mapping (questions are in course order, so the "first module with a wrong answer" rule reads naturally):
  - Prerequisites (basic RAG loop; why chunk before embedding) -> `retrieval-fundamentals`. Their explanations send the
    learner to the AI Engineer modules RAG from Scratch / Embeddings and Vector Search first, then to module 1.
  - Module 1: failure taxonomy (stale version), recall@5 and reciprocal rank worked by hand.
  - Module 2: BM25 saturation, IDF, length normalisation. Module 3: table rows losing headers in fixed chunks.
  - Module 4: benchmark rank vs own test set, no mixing vectors from two models. Module 5: post-filtering empties results.
  - Module 6: RRF vs adding raw scores. Module 7: decomposition of a two-part question.
  - Module 8: citation verification in code; resolving an outdated vs current fee (not abstaining).
- Every explanation says why the right option is right, why the tempting wrong ones are wrong, and ends with
  "Missed it? Start from module N, <title>".
- All Meridale details (bulky-waste fee, £35/£40, doc-17, shed rule) are invented and illustrative; the corpus written
  in module 1 does not have to match these numbers.
- No code blocks, no case files, no factual claims about real organisations.

## Checks
- Answer indices valid and explanations agree (scripted check + re-read); `loadCourses` accepts the file (12 questions,
  placement validated).
- Originality (`--fuzzy`, references A, B, C): "No matching titles."
- `npm test`: 157 pass, 0 fail. `node scripts/content-status.js` updated `content/CONTENT_PROGRESS.md`.
- Server not started (optional step; avoided touching the shared dev database). Startup validation is the same
  `loadCourses` call, which passed.

## Open issues
- Platform behaviour: a learner who answers all 12 correctly is pointed at the **last** module (`rag-capstone`), which
  skips modules 9-13. Worth a later app-side tweak (e.g. "first module after the highest tagged module") or a note in
  the module description; not changed here (app code is out of scope).
- Roadmap links: none added; a placement quiz covers no roadmap topic.
