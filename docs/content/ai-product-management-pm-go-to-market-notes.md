# pm-go-to-market (module 11) - writer notes

Writer: module 11 writer agent, December 2026. No separate reviewer (owner ruling): self-checked.

## Server

- PID: 17980 (port 3984, DB .tmp\w-pm-gtm2\t.db). Stopped with Stop-Process -Id 17980 after the render.

## Units and prose word counts

| # | Unit | Type | Prose words |
|---|---|---|---|
| 1 | what-one-answer-costs | lesson | 1477 |
| 2 | four-ways-to-charge | lesson | 1308 |
| 3 | deep-dive-the-cost-model-in-a-spreadsheet | lesson (Deep Dive, optional) | 1042 |
| 4 | selling-to-a-company-versus-a-person | lesson | 1264 |
| 5 | crowded-market-or-empty-one | lesson | 1342 |
| 6 | case-the-robot-lawyer-and-the-regulator | Case File | 1532 |
| 7 | kit-unit-economics-and-pricing | PM Kit (canonical unit-economics table) | 1033 |
| 8 | check-pm-go-to-market | quiz, 8 questions | key 1,3,0,2,3,0,2,1 |
| 9 | interview-pm-go-to-market | interview, 10 questions | 1466 |

## Canon rows used (no local figures)

All figures come from the module 1 canon lesson (`pocketwise-and-its-numbers.md`): cost sheet (small/large model
prices, categorisation request, Ask Pocketwise request, retries 8%, retrieval and serving ₹0.05, cost per answer
₹0.94, human review ₹22, Plus ₹149), analytics table November column (412,000 MAU, 24,600 Plus, 6.0% conversion,
24.3m transactions), and the reusable derived figures (₹72,900/month, 296,600 answers, ₹2.79 lakh, ₹36.7 lakh).
What-if rates (retry 16%, review 1%/5%, usage 3/6/12 answers) are labelled as scenarios, not measurements.

## Self-check log

- what-one-answer-costs: every sum re-derived by division/multiplication from canon rows (see unit). Over 1400:
  padding test done; every paragraph carries a distinct figure or decision.
- Units 2-9: sums re-derived with node; percentages carry denominators (Plus revenue ₹36,65,400 or the named count).
  Inherited positions kept open (consent conditional, two conditions unmet; Ask Pocketwise 'no road, this quarter').
- Interview first draft 1212 words, below band; extended answers with substance to 1466.
- Render (HTTP, 360px, msedge): all 9 units open, 0 horizontal overflow, 0 page errors; interview CTA shows 10 cards.
  Quiz over HTTP: key 8/8, all-zeros 2/8. Originality: 'No matching titles.' npm test: 157/157 pass.

## Case File: DoNotPay and the FTC

Planned subject (outline: consumer AI service, regulator press release and settlement order) held: no fallback,
no hypothetical. Not in the spent table. Title and id kept: the title puts "robot lawyer" in quotation marks as the
company's own advertised phrase, which the complaint quotes (para 9, Exhs A-E); it does not assert the myth.

Sources (retrieved 4 Dec 2026; PDFs extracted locally with a stream-inflate script, since no pdftotext/python):
- FTC case page, File No. 232-3042: https://www.ftc.gov/legal-library/browse/cases-proceedings/donotpay
- Final complaint: https://www.ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_complaint.pdf (paras 1-3 did not
  extract; paras 4-32 and exhibit captions did. No claim relies on paras 1-3.)
- Final Decision and Order: https://www.ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf
- Press release 25 Sep 2024: https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes
- Press release 11 Feb 2025: https://www.ftc.gov/news-events/news/press-releases/2025/02/ftc-finalizes-order-donotpay-prohibits-deceptive-ai-lawyer-claims-imposes-monetary-relief-requires
- (Lesson 5, not the Case File) SEC press release 2024-36, 18 Mar 2024: https://www.sec.gov/newsroom/press-releases/2024-36
  Note: ftc.gov and sec.gov return 403 to the fetch tool; a browser User-Agent works (10.8).

| Claim in the lesson | Source and location | Status |
|---|---|---|
| FTC File No. 232-3042, In the Matter of DoNotPay, Inc. | PDF file names; D&O text "232-3042" | Confirmed |
| Announced Sep 2024 within Operation AI Comply, with proposed consent order | 25 Sep 2024 release; case page timeline | Confirmed |
| Five comments; Commission voted 5-0 on 16 Jan 2025 to approve final order | 11 Feb 2025 release | Confirmed |
| Advertised as "the world's first robot lawyer" | Complaint para 9, Exhs A-E; both releases | Confirmed |
| $36 every two months; $49.99/month Small Business plan, "at times relevant" | Complaint paras 5-6 | Confirmed |
| Exhibits are website, app store and social captures, mostly 2023 | Complaint para 8, exhibit captions (all 2023) | Confirmed |
| Consumer features incl. rebates, discounts | Complaint para 7 | Confirmed |
| Two counts: Count I false or unsubstantiated performance; Count II false claims (website check, features) | Complaint paras 28-31 | Confirmed |
| Quoted "false or misleading or were not substantiated at the time..." | Complaint para 29 | Confirmed |
| Did not test; employees have not tested quality and accuracy of most features; has not employed or retained attorneys to test | Complaint para 20 | Confirmed (note: Sep 2024 release words it more broadly, "did not hire or retain any attorneys"; lesson uses the complaint's narrower wording) |
| Built on NLP model, chatbot software, API with OpenAI's ChatGPT; none trained on comprehensive current corpus of law | Complaint para 20 | Confirmed |
| Assault flow asked for "short phrase", same unrelated reply, half-page letter | Complaint para 19 | Confirmed |
| Subscribers complained; documents "not fit for use" | Complaint para 21 | Confirmed |
| Website diagnostic "based solely on the consumer's email address" did not do so | Complaint paras 22-23 | Confirmed |
| Features advertised but unavailable | Complaint para 24 | Confirmed |
| California Bar investigation Nov 2021; CEO promise Jan 2022; cease-and-desist Jun 2023; phrase still shown later | Complaint paras 25-27; Exhs C-E captured Aug and Nov 2023 | Confirmed (presented as allegations) |
| Settled neither admitting nor denying, except as the D&O states | D&O preamble; Attachment A notice text | Confirmed |
| Provision I bars human-lawyer and performance claims absent "competent and reliable evidence", defined | D&O Provision I | Confirmed |
| Professional Services definition names "accounting, bookkeeping, or payroll services" | D&O Definition B | Confirmed |
| $193,000 monetary relief (Provision III); may be used for consumer redress (Provision IV.D) | D&O III, IV.D | Confirmed |
| Notices to new subscribers 1 Jan 2021-31 Dec 2023, Attachment A form | D&O VI.A-B | Confirmed |
| Order runs 20 years | D&O XI | Confirmed |
| ABSENCE: no provision prohibits offering AI legal tools | D&O provisions I-XI listed (claims, money, info, notices, acknowledgments, reports, records, monitoring, term) | Confirmed by reading every heading and provision I-II |
| ABSENCE/KIND (10.3): $193,000 is "Monetary Relief", not a civil penalty for the conduct | D&O III heading; "civil penalty" appears only for non-payment (IV.F) | Confirmed; lesson avoids saying "not a penalty", says how the order files it |
| ABSENCE: complaint does not blame the model; names ChatGPT as one technology | Complaint para 20, counts I-II | Confirmed |
| SEC (lesson 5): 18 Mar 2024 settled charges vs Delphia (USA) Inc. and Global Predictions Inc.; $225,000 and $175,000, $400,000 total; without admitting or denying; Global Predictions "first regulated AI financial advisor"; warning to public issuers | SEC release 2024-36 | Confirmed |

Time spent sourcing: about 25 minutes.

## PROPOSED SHARED-FILE CHANGES


1. **Spent-subject table (style guide):** add row - module 11 pm-go-to-market, Case File
   `case-the-robot-lawyer-and-the-regulator`: DoNotPay, Inc. / US FTC, File No. 232-3042 (complaint; Decision and
   Order; releases 25 Sep 2024 and 11 Feb 2025). Also mark as used in a lesson (not a Case File): SEC release 2024-36
   (Delphia (USA) Inc. and Global Predictions Inc., 18 Mar 2024), lesson `crowded-market-or-empty-one`.
2. **Case File id/title:** no change. The outline id and title were kept.
3. **Canon (optional, for capstone reuse):** these are derived rows. Each is labelled a scenario where it is one.
   - Ask Pocketwise unrounded cost per answer ₹0.9356 (0.60 + 0.22 = 0.82; x 1.08 = 0.8856; + 0.05).
   - Free askers 46,488 = 49,440 askers - 2,952 Plus askers (Plus askers = 12% of 24,600).
   - Usage scenarios 3 / 12 answers per asker per month around the canon's 6: ₹1,39,421 / ₹5,57,683 a month
     (= 49,440 x n x ₹0.9356, rounded); 3.8% / 15.2% of Plus revenue ₹36,65,400.
   - Free cap 3 ceiling ₹1,31,096 (= 46,488 x 3 x ₹0.94); about 880 new Plus subscribers (₹1,31,096 / ₹149).
   - Break-even about 158 answers per Plus seat (₹149 / ₹0.94).
   The kit `kit-unit-economics-and-pricing` (Tables 1-4) is the module's reference for the capstone; if this is not
   added to canon, the capstone should cite the kit.
4. **course.json / outline / coverage / roadmap-topics.json:** no change needed from this module (ids and types
   follow the outline). Optional roadmap links: pricing / unit economics topics -> `what-one-answer-costs` and
   `kit-unit-economics-and-pricing`; AI-washing / marketing claims -> `crowded-market-or-empty-one`.
