# Module 7 `pm-ux` - independent review notes

Reviewer did not write this module. Working order follows the review brief's eight sections; each section is
appended here as it finishes, and fixes are committed incrementally.

**Server PID started by this reviewer:** (recorded in section 8 the moment the server starts.)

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
