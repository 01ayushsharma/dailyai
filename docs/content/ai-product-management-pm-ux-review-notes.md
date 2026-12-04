# Module 7 `pm-ux` - independent review notes

Reviewer did not write this module. Working order follows the review brief's eight sections; each section is
appended here as it finishes, and fixes are committed incrementally.

**Server PID started by this reviewer: 20400** - port 3929, `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`,
`DB_FILE=.tmp/aipmuxrev/rev.db`, logs `.tmp/aipmuxrev/srv.log`. Stopped with `Stop-Process -Id 20400` alone.
PIDs 24700 and 14812 belong to other pipelines and were not touched; node was never killed by name or pattern.

---

## Section 1. The Case File - `case-the-gap-between-invited-and-capable`

### Sources re-retrieved independently (style 10.1)

`www.nhtsa.gov` 403s automated fetches, but `static.nhtsa.gov` serves the documents. All three were downloaded
fresh by this reviewer and extracted locally with `pdftotext -layout`; the Part 573 PDF re-downloaded
byte-identical (md5 `aaa2297a38f29a440ae5f6e3979f59e0`) to the copy the writer had left behind, and the two ODI
resumes matched on md5 as well, so the writer's extraction was not relied on.

| Document | Working path | Note |
|---|---|---|
| Part 573 Safety Recall Report 23V-838 (SB-23-00-008, 12 Dec 2023) | `https://static.nhtsa.gov/odi/rcl/2023/RCLRPT-23V838-8276.PDF` | 200, uppercase `.PDF` |
| ODI closing resume EA22-002 (closed 25 Apr 2024) | `https://static.nhtsa.gov/odi/inv/2022/INCLA-EA22002-14498.pdf` | **lowercase `.pdf` only**; the uppercase form 404s |
| ODI opening resume RQ24-009 (opened 25 Apr 2024) | `https://static.nhtsa.gov/odi/inv/2024/INOA-RQ24009-12046.pdf` | **lowercase `.pdf` only**; the uppercase form 404s |

Style 10.8 flag for the final report: the two resume paths are case-sensitive on the host. The writer's notes
record them correctly in lower case; a reader copying them in upper case gets a 404. The lesson itself does not
depend on a URL and is findable by citation alone, which is the rule's requirement.

### The 22 claims, re-derived

All 22 rows of the writer's claim table were re-checked against the reviewer's own extraction, not against the
writer's table (10.1). **All 22 confirmed**, with three readings tightened (below). Specifically re-derived by
hand: **956 - 489 = 467** and **211 + 111 + 145 = 467**. Both hold, and both appear in the EA22-002 summary in
exactly those terms ("In approximately half (489) of those crashes ... Of the remaining 467 crashes").

Verbatim spot-checks that passed: the defect sentence; "the driver is the operator of the vehicle"; the PE21-020
opening sentence (it is in the **RCL chronology**, not only in a PE resume, so the lesson's "the sequence they
record" is accurate for the three named documents); the 16 Oct - 4 Dec 2023 meetings; the 5 Dec determination and
12 Dec filing ("a week later" is exactly right); population 2,031,220 with "Estimated percentage with defect :
100 %"; the "invited greater driver confidence" sentence; the "critical safety gap" paragraph; "at least 13
crashes"; the remedy quotations; "Description of the Cause : NR"; "Vehicle Software"; the non-concurrence
sentence; and "Given Tesla's recall (23V838) ... for insufficient controls to prevent misuse".

### The five asserted absences, re-searched (10.6)

| Asserted absence | Reviewer's finding |
|---|---|
| No perception/detection accuracy finding | **Stands.** The only peer sentence is about control authority and ease of engagement. EA's description of Autosteer detecting lane markings is a design description, not a finding. |
| **No exposure denominator anywhere** (the load-bearing one) | **Stands, and it is the claim the teaching rests on.** Searched all three extractions for mile, VMT, exposure, hour, rate, per-, odometer, fleet-miles: none of the three documents carries any denominator for the crash counts. The only non-count figures in the file are "Estimated percentage with defect : 100 %" (a share of the *recall population*, not of exposure) and "approximately half (489)". Neither is an exposure base, so no count in the lesson can be converted to a rate. **Defect found and fixed:** the lesson over-reached in saying "Every number in these documents is a count" - the 100 per cent figure it had itself quoted two paragraphs earlier is a percentage. Narrowed to "Every crash figure in these documents is a count", which is what the teaching needs and is true. |
| No stated cause | **Stands.** RCL "Description of the Cause : NR", quoted as the field's own value. |
| No agreement recorded | **Overstated - fixed.** The writer checked only the RCL chronology. Both resumes state that ODI's analysis "aligns with Tesla's conclusion in its Defect Information Report" (EA p.2-3; RQ p.2). That is a recorded convergence, and asserting a flat silence is exactly the 10.6 failure mode. The paragraph is retitled "They do not record agreement **with the agency's analysis**" and now carries the alignment sentence alongside the non-concurrence, with the distinction named: what the filing concluded versus whether the agency's reasoning was accepted. |
| No statement the remedy worked | **Stands.** EA closes on the action taken ("Given Tesla's recall ..."), not on a measured outcome; RQ opens the effectiveness question. |

### Quotations tested as applied, not displayed (ruling `quotation_condition_has_teeth`, style 10.7)

The file carries 33 quoted strings, of which **25 are source quotations** (the writer's notes say 21; the
difference is three recap repeats and the short field-name quotations, which the writer appears not to have
counted). Quoted source words: 497 gross across the body, unchanged in substance by this review.

Every source quotation was tested. **None was cut.** The one marginal case is the PE21-020 opening sentence,
which is scene-setting rather than applied; it was kept because the Case File's `What happened` section is
required to be facts with the source named, and replacing it with a paraphrase would move the same words into
the prose count without improving the lesson. **Quotations cut by this reviewer: 0** (module 6 cut two).

### Three further defects found and fixed

1. **Half-quoted conclusion (style 3.2).** The RQ24-009 opening resume gives **three** reasons; the lesson quoted
   two and then asserted in its bold lead-in that the opt-in reason "is why the file is still open". The third
   reason - that Tesla "has also deployed non-remedy updates to address issues that appear related to ODI's
   concerns under EA22002" - was missing. Lead-in changed to "one of three stated reasons" and the third reason
   added with its quotation. The Recap bullet already said "one of the stated reasons", so the lead-in had been
   contradicting the recap.
2. **The remedy list was presented as closed when the source marks it open.** The RCL says "Depending on vehicle
   hardware, the additional controls will include, **among others**, increasing the prominence ...". The lesson
   said the report "names them" and then "Every item on that list". Both qualifiers are now carried, and the
   sentence under the quotation says "an open list, not a closed one".
3. The exposure-denominator over-reach, above.

### The other checks this section required

- **Retitle defensible from EA22-002** (ruling `case_file_titles_rule`): yes. "the gap between what the feature
  invited and what it could do" sits directly on "invited greater driver confidence" and "a critical safety gap
  between drivers' expectations of the L2 system's operating capabilities and the system's true capabilities".
  It does not assert the myth the lesson corrects, which the dropped outline title did. Id renamed in the same
  commit per `case_file_ids_rule`; verified below in section 7.
- **Non-concurrence represented fairly** (10.2): yes, and now more completely - both the non-concurrence and the
  alignment statement appear, and the lesson draws no inference about motive from either.
- **Neither document said to show the remedy worked**: confirmed; the lesson says the opposite, correctly.
- **No organisation accused beyond the findings** (10.2): confirmed. Every characterisation is a quotation or a
  restatement of a quoted finding. The lesson does not say either body erred, contradicted itself or concealed
  anything.
- **Each count's kind of number named** (10.3): confirmed. 2,031,220 is named as a population of potentially
  involved vehicles and explicitly "not a count of vehicles that crashed"; 956/489/467/211/111/145 are named as
  counts of reported crashes retained for analysis, "not rates"; "at least 13" is named as a floor on an
  identified set and "an apparent role" as the resume's own hedge.

### Prose count (reviewer's counter)

Case File gross 2277, quoted 497, **net 1780** against the 900-1900 multi-source band. In band. The four fixes
above add roughly 90 net words and it remains in band.

**Section 1 verdict: four defects (one medium 10.6 breach, one medium half-quote, two small), all fixed. No
claim unconfirmed. No quotation cut.**

---

## Section 2. `when-chat-is-the-wrong-answer` - does it keep the canon decisions honest?

**Verdict: yes.** The lesson argues against a feature the course has twice declined to build, on interface
grounds, and it never borrows the authority of the two existing decisions.

- `Why this matters` names both and names them as **not** design decisions: "Pocketwise has two decisions on the
  record about Ask Pocketwise and neither was about design: module 5's build-or-buy work found no road this
  quarter, and module 6's specification ended 'specified, not approved to ship'. If both cleared tomorrow the
  interface question would still be unanswered." That is the right construction - the interface case has to be
  able to survive both clearing, and the lesson says so.
- The dialogue repeats it in the learner's own mouth ("The data work is open and the build-or-buy matrix found
  no road this quarter") and Dhruv answers "I am not asking you to break either of those", so the exchange turns
  on the interface argument alone.
- `Try it` closes with "None of this changes the two decisions already on the record, which is the point."
- **Nothing softens, resolves or re-opens any of the three.** Module 6's wording was checked against the source:
  `pm-specs/kit-ai-feature-spec.md` line 92 reads "Status: specified, not approved to ship. Two conditions from
  the data work are open ... and the build/buy matrix found no road". Module 7's restatement is faithful.
- **Module 4's two consent conditions are still named as open**, in two places:
  `kit-interaction-spec.md` ("two consent conditions from the data work are open") and
  `making-it-easy-to-be-wrong.md` ("the consent position from module 4 remains scoped and conditional").
  Ruling `consent_item_conditional` is respected; nothing in this module closes either condition.

**One inaccuracy in the writer's notes, not in the lesson.** Notes section 3 says the honesty statement appears
"in its `Why this matters`, again in the `Try it` and again in the recap". It is not in the recap. The lesson is
fine; the notes overstate. Recorded rather than fixed, since the recap does not need it.

**Ticket arithmetic re-derived against the canon ticket sample.** Canon table 2: "asked for advice 300" and
"savings goal maths 330". 300 + 330 = **630**. 630 / 6,610 = **9.5309 per cent**, and the lesson says "about nine
and a half per cent of the month" with 6,610 given in the same sentence. Correct, and the denominator travels
with it. The `Try it` repeats both components (330 and 300 "out of 6,610 in November"). Correct.

Also checked and correct in this unit: "Plus conversion is 6.0 per cent of actives" and "the other 94 per cent"
(canon November 6.0 per cent); the cost-sheet figures; 296,600 answers and the ₹2.79 lakh and ₹36.7 lakh
comparison; the module 11 ownership clause and the price-staleness warning are both present (style 5.2).

---

## Section 3. The three diagrams, RENDERED

Rendered, not read, in Chromium via Playwright against the **live stylesheet** from the running server
(`http://127.0.0.1:3929/styles.css`), at viewport **360 px** and **1100 px**, measuring every `<text>` with
`getBBox()` against its enclosing `<rect>` and against the `viewBox`. Script `.tmp/aipmuxrev/diag.js`;
screenshots `diagrams-360.png` and `diagrams-1100.png` in the reviewer's scratchpad.

| Diagram | Slug | 360 px | 1100 px |
|---|---|---|---|
| `making-it-easy-to-be-wrong` (correction moves) | `cr` | no text escaping a box, nothing outside the viewBox, no text-text overlap | same |
| `showing-the-working` (three screen states) | `cs` | one sub-pixel artefact, below; otherwise clean | clean |
| `when-chat-is-the-wrong-answer` (two by two) | `iw` | clean | clean |

**The one flagged item, investigated and dismissed.** At 360 px the bounding box of the right panel's headline
(`d-txt`, baseline y=58) ends at y=63.2 while "in November" (`d-sub`, baseline y=76) begins at y=63.1 - a
**0.1 user-unit** overlap in the rupee glyph's descender region, reproducible at 360 and absent at 1100, caused
by font hinting at the scaled size rather than by the geometry. 0.1 of a 232-unit viewBox is about 0.04 device
pixels at 360 px. Not a visible collision and not a defect; recorded so the next reviewer does not re-raise it.

**Style 10.9 specifically.** Every `d-label` in this module is a left-anchored corner caption, which is what the
class is for: the panel headings at x=28/278/528 sit inside boxes that start at x=16/266/516, and the axis
captions at x=10 end well before the grid at x=100. The two axis values in `iw` (`NO` at x=232, `YES` at x=512)
are left-anchored inside wide columns and read as centred; nothing centred is carried by `d-label`. The rule
that this module's draft produced has been applied.

**Mechanics.** All three: `viewBox` width **760** (heights 244 / 232 / 236, inside 200-260); `<title>` and
`<desc>` present and wired to `aria-labelledby`; **classes only** - the module uses exactly
`d-box`/`alt`/`good`/`warn`, `d-txt`, `d-sub`, `d-label`, `d-line`/`dash` and nothing else; **zero** inline
`fill`, `stroke` or `style` attributes; **zero** `figcaption`; no CSS added anywhere. Slugs `cs`, `cr`, `iw` are
**unique course-wide** (checked against all 15 slugs in `ai-product-management`: au cr cs dj dm fb fw iw lc lp nn
pf rg rt sb).

**Each carries an idea the prose does not.**

- `cs` - the footer relation "no panel shows a score, the score decided which panel appears" appears nowhere in
  the prose, and the side-by-side form is what makes it visible.
- `cr` - four correction moves fanning into three destinations, with only the edit reaching both the user's
  screen and the pool module 8 draws from. The asymmetry is a shape; prose can only list it.
- `iw` - all five alternatives placed at once on two axes, with chat occupying exactly one cell and that cell
  marked the dearest. The prose gives the axes in the recap but never places the five simultaneously, and
  "the only cell it fits" is the diagram's claim, not the prose's.

---

## Section 4. Section completeness

Every unit's full section set was listed and checked against style 3.1, 3.2 and 3.3.

- **Four lessons**: each carries all six, in order - `Why this matters`, `The idea`, `Example`,
  `Common mistakes`, `Try it`, `Recap`, with no `#` title. The missing `## Common mistakes` the writer's notes
  record (unit 3, caught in its own render pass) **is present now**, at `making-it-easy-to-be-wrong.md` line 130.
- **Case File**: the five-section shape, `## Example` correctly absent, with `### What happened` and
  `### What the primary documents do not say` inside `The idea`. No good/bad table, no dialogue, no card, as 3.2
  requires.
- **PM Kit**: all seven headings present, in order, with the fixed wording -
  `Goal` / `Why this kit, not something heavier` / `How to use it` /
  `The filled example: Pocketwise, December 2026` / `The blank you copy` / `Self-check` / `Stretch goal`.
- **Interview Questions**: no headings, as 3.5 requires.
- `###` subsections inside `The idea` run 4, 5, 4, 4 across the four lessons, plus the mandated good/bad `###`,
  plus one card subsection under `Try it` in each. Within 3.1's "two to five" on the reading that the mandated
  good/bad heading is not one of the content subsections, which is the only reading that lets the rule and the
  mandate coexist. Noted, not raised as a defect.

---

## Section 5. Canon fidelity

Re-derived by hand from the canon tables, not copied from another unit:

| Re-derivation | Result | Module's use |
|---|---|---|
| 541,000 corrections by 74,000 users | 7.31 each | "roughly seven transactions" each - correct |
| 74,000 of 412,000 MAU | 17.96 per cent | "about eighteen in every hundred monthly actives" - correct |
| 24,600 x 149 | 36,65,400, i.e. ₹36.65 lakh | "₹36.7 lakh", the canon-sanctioned derived figure - correct |
| 630 of 6,610 | 9.5309 per cent | "about nine and a half per cent" - correct |
| 362 + 45 + 93 | 500 | eval sheet cited as "the 500-row November sample", 93 blanks - correct |
| 296,600 x 0.94 | 2,78,804, i.e. ₹2.79 lakh | "about ₹2.79 lakh" - correct |
| 870 of 6,610 | 13.2 per cent | "more than one in eight" - correct |

Every percentage in the module carries its denominator in the same sentence (style 2.8), checked by extracting
each figure with 110 characters of context. Every Pocketwise-bearing unit carries the fiction label in its
`Before you start` line or standing blockquote, and both lessons that lean hardest on figures carry the
illustrative bullet in the recap.

**`pocketwise-and-its-numbers.md` is genuinely untouched.** `git diff d991265 HEAD` over `pm-foundations/`
returns empty, and the canon lesson's last touch was commit `279c449` (module 5). No canon addition was needed
or made, as the writer's notes claim.

---

## Section 6. Quiz

**Blind key derived before opening the file: `2, 0, 3, 1, 3, 2, 1, 2`. The file's key is identical.** Every
`answer` index is valid, every question has exactly four options, and every `explain` agrees with its key and
says why each wrong option is wrong. Indices spread: 0 once, 1 twice, 2 three times, 3 twice - all four used, no
run. Not module 1's key (`2,1,3,0,2,1,2,1`).

**Unit coverage, all eight units:** Q1 `promising-only` (empty state), Q2 `showing-the-working`, Q3 and Q7
`making-it-easy-to-be-wrong`, Q4 `when-chat-is-the-wrong-answer`, Q5 the Case File, Q6 the PM Kit, Q8 the
Interview Questions lesson. Nothing uncovered.

**Defect found and fixed - Q5 reproduced the Case File's `Try it`** (style 3.4, open question 9). The Case File
exercise is Dhruv's two proposals: make the suggestion instant, and add a setting that lowers the confidence
line. Q5's stem read "Option A makes the suggestion appear faster ... Option B keeps the speed and lowers the
confidence line" - the same two proposals, in the same order, on the same surface. The rule permits testing the
same idea from a different situation and forbids reusing the scenario. **Rewritten** onto the monthly spending
summary and the canon's 520 duplicate-transaction tickets: Option A loads the summary on open (ease, with no
change to what it decides); Option B lets the summary hide rows it believes are duplicates, behind a setting
(authority, plus a protection shipped as a setting). The keyed answer, the four options and the teaching are
unchanged; the explain was rewritten to match. Deliberately kept off bill payment, which module 15 owns and
which carries two hard stops.

**The Case File stem's move is genuinely new** (style 10.4). Modules 1 and 2 both asked "which statement is
supported by <organisation>'s own <documents>", which is the cap. Q5 asks something different: which of two live
product options the source supports **and which it warns against**, with the wrong options being three plausible
misreadings of the finding rather than three unsupported statements.

**No other question reuses a `Try it`.** Q3 (a redesign demoting the category control) is not unit 3's exercise
(an interrupting dismiss control); Q4 (another team's savings-goal assistant) is not unit 4's exercise (a
one-page interface recommendation for Ask Pocketwise).

---

## Section 7. Boundaries and must-cover

**Must-cover row** (`AIPM_COURSE_PIPELINE.md` line 67) - no gap:

| Must cover | Where |
|---|---|
| setting expectations | `promising-only-what-the-model-can-keep`, whole unit |
| showing confidence and sources | `showing-the-working`, whole unit |
| correction and undo | `making-it-easy-to-be-wrong`, whole unit |
| feedback capture | `making-it-easy-to-be-wrong` (the thumbs-down section) and the kit's `### Feedback capture, and what it is not` |
| onboarding | `promising-only`, `### Onboarding teaches the shape of the feature, not the feature` |
| when chat is wrong | `when-chat-is-the-wrong-answer`, whole unit |

**Boundaries, each checked:**

- **Module 6 (spec, thresholds)** - not re-specified. The confidence line is treated throughout as a given that
  module 6's review sets; `showing-the-working` explicitly pushes the source requirement back into module 6's
  review rather than deciding it here, and `promising-only` writes copy *from* the spec.
- **Module 8 (evaluation, golden sets)** - `making-it-easy-to-be-wrong` says "Module 8 owns what a
  representative sample has to look like" and its diagram labels the destination "THE POOL FOR MODULE 8". No
  sampling method, no golden set.
- **Module 9 (rollout, A/B)** - nothing. Dhruv's "accept rate weekly, broken down by whether the row was blank
  before" is one instrument named inside a dialogue, not an experiment design, and no A/B test appears.
- **Module 10 (adoption, trust metrics)** - the same line is the only touch; it is an outcome the PM offers in
  place of a shape, not a metrics framework.
- **Module 12 (auditability)** - **the writer's own flag, judged here. Not encroaching.** The passage is
  `showing-the-working`'s "three times a number earns its place", third item: "audit trails and regulated
  decisions sometimes need the score stored and shown on request, **and module 12 owns that conversation**.
  What matters here is that 'recorded' and 'put on the main screen' are different requirements with different
  owners." That is a one-clause forward reference that names the home and spends nothing (style 5.4): no method,
  no register, no model card, no regulatory detail. What it decides is which screen the number goes on, which is
  module 7's own subject. The good/bad row and the `Common mistakes` bullet that follow make the same interface
  decision, not an auditability one. **Keep as written.**
- **Module 11 (cost)** - `when-chat` names the cost-sheet figures, says "Module 11 owns the pricing conclusion",
  and carries the price-staleness warning. Within 5.2 and `cost_arithmetic_ownership`.
- **Cross-module reference form** (5.4) - every reference is "module N", never a title, id or link. Checked.
- **Case File id and title consistent** across `course.json`, `roadmap-topics.json` (topic `pm-expect`) and the
  file itself; no stale `case-the-photo-label-no-apology-undid` anywhere in the repo.

---

# Final review pass (resumed reviewer, 3 Dec 2026)

Server started for this pass: **PID 2300**, PORT=3971, HOST=127.0.0.1, DB_FILE=.tmp\pmux-final\db.sqlite.


## Final 1. Rendered-diagram pass (desktop and 360 px)

Re-rendered in Edge (Playwright, `channel: msedge`) against the live stylesheet of the PID 2300 server, at 360 px
and 1100 px, measuring every `<text>` bbox against its enclosing `<rect>` and the viewBox (`.tmp\pmux-final\diag.js`).
`cr` and `iw` clean at both widths; `cs` clean at 1100 and shows only the 0.1-unit descender overlap at 360 that
Section 3 already dismissed. **Rule 10.9:** all eleven `d-label` uses are start-anchored corner/column captions
(x = 172, 28/278/528, 100, 232/512, 10) and every one measures inside its box or column; no `text-anchor`, `fill`
or `style` attribute anywhere in the module. No defect.

## Final 2. Section completeness (style 3.1-3.5), counted by script

Four lessons: `Before you start` present, six headings in order, Common mistakes 6 bullets each, Recap 5 bullets,
good/bad tables 6 rows, `Expected result` present, card lines all under 88 chars, no technical-readers box. Case
File and Kit carry their standing blockquotes and fixed headings; Interview has 10 `Qn` blocks, no headings.

**Defect found and fixed - `when-chat-is-the-wrong-answer` dialogue ran 13 turns** (3.1 caps at twelve). Dhruv's
one-line prompt "What is the surface?" was cut and the two adjacent `You` turns merged; the pushback and the
outcome are unchanged. Now 12 turns.

**Defect found and fixed - wrong turn reference.** The paragraph after that dialogue said "His third line is the
one that turned the exchange" while quoting "we are being careful is not a release note", which is Dhruv's
**second** line. Corrected to "second".

## Final 3. Canon re-derivation (every figure, by script extraction, redone by division)

Every numeral in the seven non-Case-File units was extracted with context (`.tmp\pmux-final\nums.js`) and checked:
19.8m of 24.3m and 4.5m = 18.52% of 24.3m (invariant 2); 870 / 6,610 = 13.16%, "more than one in eight" (12.5%);
300 + 330 = 630, 630 / 6,610 = 9.53%; 74,000 users, 541,000 corrections; 1,180, 520, 300, 93-of-500 match tables 2
and 5; 24,600 / 412,000 = 5.97% shown as the canon's 6.0% "of actives", other 94%; 30-day retention 32%;
₹0.94 vs ₹0.0030; 412,000 x 12% x 6 = 296,640 ≈ 296,600, x ₹0.94 = ₹2.79 lakh; 24,600 x 149 = ₹36.65 lakh → ₹36.7
lakh. The 85 / 15 per cent coverage figures match module 6's T3 ("at least 85 per cent of rows offered").
Remaining figures (0.62/0.91/0.87 scores, ₹540, ₹1,200, ₹8,400, ₹18,000-24,000, 40 per cent, 5 per cent, 9,000)
are explicitly hypothetical screen copy or interview premises, not canon claims, and each states its base. Every
canon percentage carries its denominator in the same sentence. **No defect.**

## Final server PID

- **PID 24364**, port 3972, `HOST=127.0.0.1 SHOW_DEV_OTP=true DB_FILE=.tmp\r-pm-ux-final\t.db ADMIN_EMAILS=pmux-final@local.test` (this process only). Stop with `Stop-Process -Id 24364` alone.

## Final 4. Blind quiz key

Derived from stems/options before reading `answer`: **2,0,3,1,3,2,1,2**. File key: 2,0,3,1,3,2,1,2 - **8/8 match**. HTTP submit on PID 24364 (msedge, 360px): key scored **8/8**, all-zeros scored 1/8 (Q2 only, distractor spread fine). **No defect.**

## Final 5. Boundaries, must-cover, open positions

Against the outline's pm-ux section: all 8 lesson ids/titles/types present; five alternatives (button, form, inline suggestion, background job, notification) in when-chat-is-the-wrong-answer; under-a-minute onboarding in promising-only-what-the-model-can-keep; wording/ranges/citations/declining visibly in showing-the-working; edit/undo/reject, thumbs-down limits in making-it-easy-to-be-wrong; Case File on a recall of over two million vehicles filed as insufficient controls; kit covers every state incl. outage plus "The blank you copy"; interview has 10 Q blocks (CTA shows 10); check runs 8 questions (documented deviation, style rule 7.7). Open positions intact: consent stays "scoped and conditional" with "two consent conditions from the data work" open (kit l.30, making-it-easy-to-be-wrong l.197); Ask Pocketwise "no road this quarter" and "specified, not approved to ship" (when-chat l.7, l.91; kit l.30). Nothing resolves either. **No defect.**

## Final 6. Originality, tests, render

- Originality (`--fuzzy` against references A/B/C): "No matching titles."
- `npm test`: 157 tests, 157 pass, 0 fail.
- HTTP render on the test DB, 360px, msedge: all 8 units load unlocked, 0 horizontal overflow, 0 page errors; interview CTA shows 10 flashcards.
- Server PID 24364 stopped with Stop-Process -Id.

**Verdict: PASS.** Module 7 pm-ux review complete.
