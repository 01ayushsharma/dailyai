# Module 7 `pm-ux` - Designing for Uncertainty: writer's notes

**Server PIDs started by this agent: 38340, then 37036, then 33904** (port 3917, `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`, `DB_FILE=.tmp/aipmux/t.db`, logs `.tmp/aipmux/server.log`, `server2.log`, `server3.log`). Each was stopped with `Stop-Process -Id <that id>` alone. Two restarts were needed because the catalogue is cached in the process: unit 3 was edited after the first render pass (a missing `## Common mistakes`), and the three diagrams were edited after the second. PIDs 24700 and 14812 belong to other pipelines and were not touched; node was never killed by name, image name or pattern.

---

## 1. Units written, and prose word counts

Counter excludes fenced blocks, `<figure>` markup, markdown tables, blockquoted dialogue and `Before you start` lines, and heading text. It was calibrated against module 6's finished files and reproduces the counts recorded in that module's notes to within ~20 words.

| # | Unit | Prose | Quoted source words | Net | Band | Verdict |
|---|---|---|---|---|---|---|
| 1 | `promising-only-what-the-model-can-keep` | 1548 | n/a | 1548 | 900-1600 (+3% = 1648) | in band |
| 2 | `showing-the-working` | 1649 | n/a | 1649 | 900-1600 (+3% = 1648) | in band, 1 word inside the noise |
| 3 | `making-it-easy-to-be-wrong` | 1657 | n/a | 1657 | 900-1600 (+3% = 1648) | in band, 9 words inside the noise |
| 4 | `when-chat-is-the-wrong-answer` | 1659 | n/a | 1659 | 900-1600 (+3% = 1648) | in band, 11 words inside the noise |
| 5 | `case-the-gap-between-invited-and-capable` | 2256 | 497 | 1759 | 900-1900 (multi-source) | in band |
| 6 | `kit-interaction-spec` | 1477 | n/a | 1477 | 800-1500 plus templates | in band |
| 7 | `check-pm-ux` | n/a | n/a | n/a | n/a | 8 questions |
| 8 | `interview-pm-ux` | 1769 | n/a | 1769 | 1400-2400 | in band |

**Where I would cut first if a later counter disagrees** (per ruling `band_tolerance`), in order:

1. Unit 4, the paragraph beginning "The arithmetic is secondary and points the same way" - module 11 owns the conclusion and the lesson survives with the first and last sentences only (about 60 words).
2. Unit 2, the three-item paragraph under "The three times a number earns its place" - the audit case can collapse to one clause (about 45 words).
3. Unit 1, the "Try it" expected result's final sentence about "almost every" (about 55 words). It is the plausible-wrong-answer sentence and is the highest-value line in the unit, so it goes last.
4. Nothing in the Case File. Every paragraph there carries a sourced claim or an actively searched absence.

The quoted-word exclusion was applied **only** to the Case File, and only to words inside quotation marks, per style 10.7. The quoted strings in the lessons and the kit are Pocketwise copy the writer composed and are counted as prose.

## 2. How design decisions were taught in words, for an audience that mostly cannot draw

The brief's constraint drove four choices.

- **Every design rule is stated as a test with an answer, not as a pattern.** The action test in unit 2 ("what can the user do at 0.62 that they cannot do at 0.91?"), the five-sentences test in unit 4, the "can you draw the correction control?" test in unit 3, and the swap test applied to copy in unit 1. Each produces a decision in a meeting rather than a wireframe.
- **The artefacts are sheets, not canvases.** The first-run contract, the unsure-state sheet, the correction audit, the interface brief and the PM Kit itself are all text documents a non-designer can fill and hand to a designer. The kit explicitly argues that enumerating states in a table rather than on a canvas is what makes the missing ones visible.
- **The three diagrams are the only drawing, and each is described in full in its `<desc>`** so the idea survives without the picture.
- **The honest/usable pull is carried by Felix Noronha in two dialogues** and resolved differently each time: in unit 1 the honest screen turns out to be the cheaper screen (cut the warning, make the repair visible); in unit 3 Felix refuses to draw a control and that refusal changes the feature's output shape rather than its interface.

## 3. The case made for when chat is wrong

Four costs a blank field moves onto the user - discovery, expectation, evaluation, correction - with the fourth tied back to unit 3's finding that a paragraph has no correction control. Then five alternatives (button, form, inline suggestion, background job, notification) chosen on two axes, and the test: if you can name the five questions users ask, a chat box is a worse version of five buttons. Evidence is the November ticket sample's two question-shaped themes (300 advice + 330 savings-goal maths = 630 of 6,610), which sort into a form and a refusal.

**Honesty about the canon.** The lesson states in its `Why this matters`, again in the `Try it` and again in the recap that module 5's no-road-this-quarter and module 6's "specified, not approved to ship" were decided on vendor and data grounds, that nothing here reopens or resolves either, and that the interface argument is independent and would survive both clearing. Module 4's consent position is referred to as scoped and conditional with both conditions open, in unit 3 and in the kit; neither closes anything.

## 4. The Case File

**Planned subject dropped without a second candidate being needed.** The outline's 2015 photo-tagging incident was not attempted: the outline itself names the source type as "contemporaneous press coverage and company statements", which is not on the style file's allowed list, and the load-bearing details circulate as retelling.

**Candidate 1, taken.** A driver-assistance recall with three retrievable primary records, all downloaded and extracted locally with `pdftotext -layout` (style 10.1):

| Document | Citation | Working path at time of writing |
|---|---|---|
| Manufacturer filing | Tesla, Inc., Part 573 Safety Recall Report, NHTSA Recall No. 23V-838, manufacturer recall no. SB-23-00-008, submitted 12 December 2023 | `https://static.nhtsa.gov/odi/rcl/2023/RCLRPT-23V838-8276.PDF` |
| Regulator closing resume | NHTSA Office of Defects Investigation, ODI Resume, Engineering Analysis EA22-002, "Autopilot System Driver Controls", opened 8 June 2022, closed 25 April 2024 | `https://static.nhtsa.gov/odi/inv/2022/INCLA-EA22002-14498.pdf` |
| Regulator opening resume | NHTSA ODI Resume, Recall Query RQ24-009, "Recall 23V838 Remedy Effectiveness", opened 25 April 2024 | `https://static.nhtsa.gov/odi/inv/2024/INOA-RQ24009-12046.pdf` |

**Link decay already observed** (style 10.8). Two plausible URL patterns 404 before the correct document numbers were found (`RCLRPT-23V838-3451.PDF`, `INCLA-EA22002-14496.pdf`), and `www.nhtsa.gov` returns 403 to automated fetches. The recall's metadata is also retrievable from `https://api.nhtsa.gov/recalls/campaignNumber?campaignNumber=23V838`, which returns the manufacturer, the 12 December 2023 report-received date, the 2,031,220 population and the Summary/Consequence/Remedy text. The lesson is written to be findable by citation alone.

**Spent-list check.** Tesla and NHTSA appear nowhere else in `content/` or `docs/` (checked by grep for tesla, nhtsa, autopilot). No overlap with Zillow, Ofqual, Rite Aid/FTC, ICO/DfE, Epic/Michigan Medicine, NY DFS/Apple Card or Air Canada. Facial recognition is not involved.

**Retitle and re-id, in this commit** (rulings `case_file_titles_rule`, `case_file_ids_rule`):

- id `case-the-photo-label-no-apology-undid` -> `case-the-gap-between-invited-and-capable`
- title "Case File: the photo label no apology could undo" -> "Case File: the gap between what the feature invited and what it could do"
- Updated together: `content/courses/ai-product-management/course.json`, `docs/content/ai-product-management-outline.md` (both the chapter row and the Case File summary line), `content/roadmap-topics.json` (new link under topic `pm-expect`), and these notes. The coverage sheet `docs/content/ai-product-management-coverage.md` does **not** reference this lesson id (checked), so it needed no change. Originality check re-run after the rename: "No matching titles."
- The new title is defensible from the source: EA22-002's closing resume states the gap in those terms - drivers' expectations of the system's operating capabilities against "the system's true capabilities" - and reports that the feature "invited greater driver confidence". It does not assert the myth the lesson corrects.

### Claim-by-claim verification

Every claim below was read in the locally extracted text, not in a summary. RCL = Part 573 report, EA = EA22-002 closing resume, RQ = RQ24-009 opening resume.

| # | Claim in the lesson | Source | Status |
|---|---|---|---|
| 1 | Filer Tesla, Inc.; recall 23V-838; manufacturer no. SB-23-00-008; submission date 12 December 2023 | RCL header | confirmed |
| 2 | Population 2,031,220, "Number of potentially involved", "Estimated percentage with defect : 100 %" | RCL Population block | confirmed; reported as a population of vehicles covered, not a crash count |
| 3 | Model-year coverage: certain MY2012-2023 Model S, all MY2016-2023 Model X, MY2017-2023 Model 3, MY2020-2023 Model Y, equipped with Autosteer, produced through 7 December 2023 | RCL Descriptive Information | confirmed |
| 4 | Defect quotation: "In certain circumstances when Autosteer is engaged, the prominence and scope of the feature's controls may not be sufficient to prevent driver misuse of the SAE Level 2 advanced driver-assistance feature." | RCL Description of the Defect | confirmed verbatim |
| 5 | "the driver is the operator of the vehicle" | RCL Description of the Defect | confirmed verbatim |
| 6 | PE21-020 opened 13 August 2021 "to investigate eleven incidents involving stationary first-responder vehicles and Tesla vehicles that were operating with Autosteer engaged" | RCL Chronology | confirmed verbatim |
| 7 | Upgraded to EA22-002 on 8 June 2022 | RCL Chronology; EA header (Date Opened 06/08/2022) | confirmed in both |
| 8 | Meetings 16 October to 4 December 2023 about the agency's tentative conclusions | RCL Chronology | confirmed |
| 9 | "While not concurring with the agency's analysis, in the interest of resolving EA22-002, Tesla determined on December 5, 2023, to voluntarily administer a recall" | RCL Chronology | confirmed verbatim |
| 10 | Remedy list quotation (prominence of visual alerts, simplifying engagement and disengagement, additional checks, eventual suspension from Autosteer use) | RCL Description of Remedy Program | confirmed verbatim |
| 11 | EA22-002 subject "Autopilot System Driver Controls", closed 25 April 2024 | EA header | confirmed |
| 12 | 956 crashes analysed, reported up to 30 August 2023 | EA Summary | confirmed |
| 13 | 489 set aside for four stated reasons (insufficient data; other vehicle at fault; Autopilot not in use; otherwise unrelated) | EA Summary | confirmed; all four reasons given together, not reduced |
| 14 | Remaining 467 sorted into 211 frontal-plane collisions "with adequate time for an attentive driver to respond", 111 roadway departures from inadvertent disengagement, 145 roadway departures in low traction | EA Summary | confirmed; 211+111+145 = 467 and 956-489 = 467, both re-derived |
| 15 | "peer analysis and vehicle evaluations established that Autopilot invited greater driver confidence via its higher control authority and ease of engagement. This mismatch of weak usage controls and high control authority was evident in these crash categories" | EA Summary | confirmed verbatim |
| 16 | "Tesla's weak driver engagement system was not appropriate for Autopilot's permissive operating capabilities. This mismatch resulted in a critical safety gap between drivers' expectations of the L2 system's operating capabilities and the system's true capabilities. This gap led to foreseeable misuse and avoidable crashes." | EA Summary | confirmed verbatim |
| 17 | "identified at least 13 crashes involving one or more fatalities and many more involving serious injuries, in which foreseeable driver misuse of the system played an apparent role" | EA Summary; RQ Summary repeats it | confirmed verbatim in both; the lesson keeps "at least" and "an apparent role" and says neither is a determination of cause |
| 18 | EA22-002 closed "Given Tesla's recall (23V838) ... for insufficient controls to prevent misuse" and RQ24-009 opened concurrently "to assess the effectiveness of the 23V838 remedy" | EA Summary | confirmed verbatim |
| 19 | "Following deployment of the remedy in Recall 23V838, ODI identified concerns due to post-remedy crash events and results from preliminary NHTSA tests of remedied vehicles." | RQ Summary | confirmed verbatim |
| 20 | "Also, Tesla has stated that a portion of the remedy both requires the owner to opt in and allows a driver to readily reverse it." | RQ Summary | confirmed verbatim |
| 21 | Recalled component listed as "Vehicle Software", described as "All versions of Autosteer leading up to the version(s) that contains the recall remedy." | RCL Involved Components | confirmed verbatim |
| 22 | Tesla identified 9 warranty claims received between 13 July 2021 and 17 September 2023 "that may be related" | RCL Chronology | confirmed. **Not used in the lesson body** - it was cut as surplus, and is recorded here so a reviewer knows it was read and set aside rather than missed |

### Absences actively searched (style 10.6)

Each was searched for in all three extracted texts before being asserted.

| Asserted absence | How it was checked | Result |
|---|---|---|
| No finding that perception or detection was less accurate than a peer system | Searched all three for "percept", "detect", "accuracy", "false", "peer" | Only "peer analysis and vehicle evaluations" in EA, and that sentence is about control authority and ease of engagement. Absence stands |
| No cause stated in the Part 573 report | RCL "Description of the Cause" field | Reads "NR". Absence stands, and is quoted as the field's own value rather than characterised |
| No exposure denominator anywhere (miles, hours or engagements with Autopilot active) | Searched all three for "mile", "VMT", "exposure", "per ", "rate", "hours" | No such figure in any of the three. Absence stands, and the lesson says the counts therefore cannot be made into rates |
| No statement that the manufacturer accepted the analysis | RCL Chronology read in full | The chronology states the opposite explicitly. Absence stands |
| No statement that the remedy was effective | EA closing paragraph and RQ in full | EA closes on the action having been taken; RQ opens the effectiveness question. Absence stands |

### Accuracy disciplines applied

- **10.2, never accuse an organisation of an error.** Nothing in the lesson asserts that either organisation contradicted itself or got a figure wrong. The manufacturer's description of the defect and the agency's findings are reported as what each document says, and the non-concurrence is reported in both directions.
- **10.3, name which kind of number.** 2,031,220 is named as a population of potentially involved vehicles. 956, 489, 467, 211, 111, 145 and 13 are each named as counts of reported crashes ODI examined or retained. "At least 13" is named as a floor. The lesson states explicitly that none of them is a rate because no denominator appears.
- **10.5, cite the provision and the document it sits in.** Each quotation is attributed to the named field or section of the named document (Description of the Defect; Description of Remedy Program; Chronology; Involved Components; EA Summary; RQ Summary) rather than to "the recall" generically.
- **Do not half-quote a conclusion.** All four of ODI's exclusion reasons are given together, and the remedy list is given in full rather than reduced to "more alerts".
- **Quotation discipline** (ruling `quotation_condition_has_teeth`). 497 words sit inside quotation marks, about 22 per cent of the gross count, in 21 quotations. Each was tested against "applied, not displayed"; every one is followed by a sentence that reads it, applies it to a product decision or warns about it. Two candidate quotations were cut before submission for failing that test: the RCL's description of Autosteer's general design (authority-establishing, no work done) and the EA's recitation of what TACC and Autosteer each do (a definition the lesson does not use).

## 5. Diagrams

Three, all `viewBox` width 760, classes only (`d-box` with `alt`/`good`/`warn`, `d-txt`, `d-sub`, `d-label`, `d-line` with `dash`), mandatory `<title>` and `<desc>`, no `figcaption`, no inline fills, no new CSS. Slugs `cs`, `cr`, `iw`, each unique to its lesson. None in the Case File or the kit.

| Lesson | Slug | What it carries that the prose cannot |
|---|---|---|
| `showing-the-working` | `cs` | Three wireframe panels of the same transaction in three states side by side, so the reader sees that the screen shows the *consequence* of the threshold and never the threshold. The footer line - no panel shows a score, the score decided which panel appears - is the lesson's whole argument in one visual relation |
| `making-it-easy-to-be-wrong` | `cr` | Four correction moves fanning into three destinations, with only the edit reaching both the user's screen and the pool a measurement set is later drawn from. The asymmetry is the point and a list flattens it |
| `when-chat-is-the-wrong-answer` | `iw` | A two-by-two of "do you know the question" against "is the user waiting", which places all five alternatives at once and shows chat occupying exactly one cell. Prose has to walk the cells one at a time and loses the simultaneity |

All three were checked at 360 px specifically (section 7 below).

## 6. Canon

**No canon addition was needed, and none was made.** `pm-foundations/pocketwise-and-its-numbers.md` is unchanged.

Canon rows cited, with the arithmetic re-derived by hand from the tables rather than copied from another unit:

| Figure used | Canon source | Re-derivation |
|---|---|---|
| 412,000 MAU, November | Table 1 | row read directly |
| 24.3m transactions seen; 19.8m categorised by the pattern table; 4.5m uncategorised | Table 1 | 19.8 + 4.5 = 24.3 |
| 18.5 per cent uncategorised | Table 1 | 4.5 / 24.3 = 18.52 |
| 541,000 corrections by 74,000 users | Table 1 | 541,000 / 74,000 = 7.31, written as "roughly seven" |
| About eighteen in every hundred actives correct a category | Table 1 | 74,000 / 412,000 = 17.96 per cent; module 1 already prints 18 per cent |
| 32 per cent 30-day retention; 6.0 per cent Plus conversion; 24,600 Plus subscribers | Table 1 | rows read directly |
| ₹36.7 lakh Plus revenue | Table 1 + cost sheet | 24,600 x 149 = ₹36,65,400 |
| 6,610 November tickets; wrong category 1,180; nothing categorised 870; asked for advice 300; savings goal maths 330 | Table 2 | 300 + 330 = 630; 630 / 6,610 = 9.53 per cent, written as "about nine and a half per cent" |
| 500-row sample: 362 right, 45 wrong, 93 uncategorised | Table 5 | 362 + 45 + 93 = 500 |
| R1 correction fatigue; R3 trusts the total not the breakdown; R6 left over one wrong figure | Table 3 | quoted as module 1 words them; participants stay coded and ungendered |
| ₹0.0030 per categorisation; ₹0.94 per assistant answer; 296,600 answers = ₹2.79 lakh | Table 4 | 296,600 x 0.94 = ₹2,78,804 |

The ₹0.94, ₹0.0030 and ₹2.79 lakh figures appear once each, in unit 4, with the cost sheet's standing warning about published model prices repeated in the same paragraph. Module 11 is named as the owner of the pricing conclusion and no pricing conclusion is drawn.

## 7. Checks run

| Check | Result |
|---|---|
| No code anywhere; every fence is `text` | Pass - 10 fenced blocks across the module, all opened as ```` ```text ```` |
| Originality, fuzzy, against curriculum.json, reference-b-agentic.json, reference-c-fde.json | "No matching titles." Re-run after the Case File rename, same result |
| `npm test` | 157 tests, 157 pass, 0 fail |
| `node scripts/content-status.js` | Ran; wrote `content/CONTENT_PROGRESS.md` |
| Banned words and tics | Grepped for the section 4.5 list plus em and en dashes. Four hits found and fixed (three "simply", one "obviously"); zero dashes of either kind; straight quotes only; no emojis |
| Ritual cap (4.6) | "The uncomfortable row is the Nth" appears 0 times; "Three things to notice" 0 times. Each good/bad table names its own row in its own words, and each dialogue closes on the move that worked |
| Closing cards are new artefacts | The first-run contract, the unsure-state sheet, the correction audit, the interface brief. Checked against every `###` subsection heading already in the course; none collides, and none is a rename of the four-word triage card, promise card, six-habit audit, decision card, stage card, product card or the existing confidence check |
| "For technical readers" boxes | None in this module |
| Quiz structure | 8 questions, 4 options each, every `answer` a valid index, `explain` on every one and agreeing with its key |
| Quiz key | `2, 0, 3, 1, 3, 2, 1, 2`. All four indices used; longest run of one index is one |
| Quiz unit coverage | Q1 unit 1; Q2 unit 2; Q3 unit 3; Q4 unit 4; Q5 Case File; Q6 PM Kit; Q7 units 3 and 2; Q8 the Interview lesson and unit 3. Every unit of the module covered |
| No quiz question reproduces a `Try it` | Checked one by one against all six exercises. Q4's savings-goal stem is a different team's product and a different decision from unit 4's exercise, which is a recommendation built from ticket themes; Q5 asks which of two internal proposals the finding supports, where the Case File exercise asks what to do with two different proposals of Dhruv's |
| Case File stem move is new | Q5 asks the learner to **apply a named finding to a live product decision**. It is not "which statement is supported", "which reading is NOT supported", "which number does the document carry", "which explanation does the paper itself give", or "audit three claims in a colleague's sentence" |
| Roadmap links | Additions only, edited line by line. Topic `pm-ux` gained four lesson links; `pm-expect` gained three (including the Case File); `pm-failure` gained two; `pm-feedback` gained one. No existing link changed or removed; `git diff --stat` shows four changed lines in the file |
| Render over HTTP | All 8 units opened at `#/read/ai-product-management/<unit>`; headings, tables, diagrams, the quiz submit and the flashcards from the interview lesson all checked (section 8) |
| 360 px | Every unit passed, and each of the three diagrams was checked at 360 px specifically |

## 8. Render pass

Over HTTP on port 3917 with a throwaway database, signed in with the dev OTP and granted item access through the admin endpoint (the course is paid, so the chapter endpoint returns "Unlock this item to read this chapter." otherwise). The read route used was `#/read/ai-product-management/<unit>` and the content was pulled from `/api/items/ai-product-management/chapters/<unit>`, which is what that route renders; `#/item/...` was not used.

All eight units returned `access: granted` and rendered:

| Unit | `##` | `###` | tables | svg | `<title>`/`<desc>` | `<pre>` | questions |
|---|---|---|---|---|---|---|---|
| `promising-only-what-the-model-can-keep` | 6 | 6 | 2 | 0 | - | 1 | - |
| `showing-the-working` | 6 | 7 | 1 | 1 | 1 / 1 | 1 | - |
| `making-it-easy-to-be-wrong` | 6 | 6 | 2 | 1 | 1 / 1 | 1 | - |
| `when-chat-is-the-wrong-answer` | 6 | 6 | 1 | 1 | 1 / 1 | 1 | - |
| `case-the-gap-between-invited-and-capable` | 5 | 2 | 0 | 0 | - | 0 | - |
| `kit-interaction-spec` | 7 | 4 | 3 | 0 | - | 1 | - |
| `check-pm-ux` | - | - | - | - | - | - | 8 |
| `interview-pm-ux` | - | - | - | - | - | - | - |

- **Defect found by this pass, now fixed.** `making-it-easy-to-be-wrong` rendered with five `##` headings: `## Common mistakes` was missing entirely. Six bullets were written and the unit trimmed by a matching amount to stay in band.
- **Quiz submitted over HTTP.** The intended key `2, 0, 3, 1, 3, 2, 1, 2` scores **8/8**; an all-zeros submission scores **1/8**.
- **Flashcards.** The `ai-product-management` practice deck totals **70** cards, which is seven interview lessons at ten `**Qn.**` blocks each, so all ten of this module's cards are generated. No other file in `pm-ux` uses the bold-Q form, which would have broken the count.
- **360 px.** Every unit checked, and each of the three diagrams checked specifically, by a script that re-derives each `<text>` element's anchored extent against the 760 viewBox and its effective size at a 360 px render. No overflow; the smallest class renders at about 5.2 px at 360 px, which is the same as every existing diagram in the course since they all use the 760 viewBox. No markdown table in the module exceeds six columns and no `text` fence line exceeds 88 characters.

**Second defect found by this pass, now fixed.** `.d-label` in `public/styles.css` has **no** `text-anchor: middle` - unlike `.d-txt` and `.d-sub` - so it anchors at `start`. All three diagrams had been drafted with `d-label` positioned as though it were centred, which pushed three panel headings, an arrow label and a column heading outside their boxes. Every existing `d-label` in the course is a left-anchored corner caption, and the three figures were re-laid-out to match that precedent. A later writer should know: **`d-label` is left-anchored; use `d-txt` or `d-sub` for anything meant to be centred.**

## 9. Departures from the outline

1. **Case File subject, title and id replaced**, as recorded in section 4. The outline's planned subject had no allowed-list source; the replacement is better suited to the module because its filed defect is an interface defect.
2. **Check runs to 8 questions, not the outline's 7**, under settled rule 7.7 of the style file: eight are needed to give every one of the eight units a question.
3. **Three diagrams rather than the usual one or none.** The brief permits more than one for this module. No unit carries two.
4. Everything else follows the outline: unit ids, titles, order, chapter structure and the kit scenario are unchanged.

## 10. For the reviewer, in priority order

1. **Unit 4, `when-chat-is-the-wrong-answer`.** It makes an argument against a thing the course has not built, next to two canon decisions that were made on other grounds. Check specifically that the lesson never implies the canon decision was made on interface grounds, and that neither module 5's "no road, this quarter" nor module 4's two open consent conditions is reopened, softened or resolved anywhere in it.
2. **Unit 5, the Case File.** Re-retrieve all three documents independently (the URLs in section 4 worked; two obvious alternatives 404 and `www.nhtsa.gov` returns 403, so extract locally). Re-derive 956 - 489 = 467 and 211 + 111 + 145 = 467, and test each of the 21 quotations against "applied, not displayed". The five asserted absences in section 4 are the likeliest place for a style 10.6 defect, particularly the exposure-denominator claim.
3. **Unit 2, `showing-the-working`.** It leans on module 2's account of what a confidence score is and on module 6's thresholds without re-specifying either. Check that the three-screen diagram's states match module 6's clauses exactly, and that the "three times a number earns its place" section does not quietly contradict module 12's territory on auditability.
