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
