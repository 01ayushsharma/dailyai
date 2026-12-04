# AI Product Management - whole-course consistency check (light)

Run 2026-12-04 under owner ruling `owner_skip_review`: mechanical checks only, no per-module deep review.
No server was started for this stage.

## 1. course.json vs files
- 18 modules, 145 lessons in course.json. Every listed lesson resolves to `<module>/<id>.md` or `.json`.
- No orphan files: every file in every module folder is listed in course.json.

## 2. Case Files (15)
- All 15 Case File ids in course.json appear in the outline sheet.
- Titles match the outline for 14 of 15. **Defect fixed:** pm-evals `case-the-alert-that-looked-good-until-measured`
  was retitled by its writer to "Case File: the scores that looked better before anyone else measured them"
  (course.json and the file's H1) but the outline table still carried the old "hospital alert" title. Outline row
  updated to the current title; id unchanged. The coverage sheet does not carry that title.
- Note for owner: that id still says "alert" while the source (Wynants et al., BMJ 2020) is a review of COVID
  prediction models. Ids freeze after this review per `case_file_ids_rule`; left as is (not learner-visible prose).

## 3. Canon figures (spot check)
- 84 occurrences across 40 files of the canon anchors (362/407, 88.9 per cent, Rs 72,900, Rs 2.79 lakh,
  Rs 36.7 lakh, 437 of 500). No "89.0" rounding found anywhere. No conflicting variant spotted in the sampled hits.

## 4. Open positions
- Searched for language resolving consent (granted/resolved/settled/unconditional) or putting Ask Pocketwise on
  the road: no matches. "scoped and conditional" / "no road" appear 70 times across 42 files, consistent with both
  positions staying open (capstone carries them as open questions).

## Result
One mechanical defect (outline title drift) fixed. Nothing else changed.

# Stage 2 - other-files pass

- **roadmap-topics.json (add only):** 30 lesson links added across 18 pm-/ev- topics for units the module notes
  proposed (pm-evals rubric/metric/deep-dive/Case File; pm-metrics-growth adoption, causality, OKRs, measurement
  stack, Case File; pricing kit and cost deep dive; enterprise vs consumer selling; four Case Files to regulation,
  risk, transparency and incident topics; team/stakeholder kit; shortlist ranking; agent go/no-go memo and next-wave
  lesson; interview prep pack and both capstone lessons to pm-portfolio). No link removed or re-pointed. No AIPM
  interview-specific topic exists, so int-loop (AI engineer loop) was not linked. pm-prototype stays unlinked (outline
  decision). roadmaps.json unchanged.
- **Validation:** npm test on a `git archive HEAD` export with the new roadmap-topics.json overlaid: 157 tests,
  157 pass, 0 fail (includes the roadmap/course reference tests).
- **Database mapping:** read-only byte scan of data/dailyai.db: zero `ai-product-management/...` references and none
  of the pre-rename Case File id fragments. Nothing to map; db not modified.
- **CONTENT_PROGRESS.md:** regenerated with scripts/content-status.js in the HEAD export (the shared tree has another
  pipeline's uncommitted deletions that would corrupt the counts). Diff is AIPM-only: 145 written, all 18 modules
  written; totals 58 written modules / 595 written units.
- No server started.
