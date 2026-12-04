# pm-trust-risk: independent review notes

## 0. Server PID

- **PID 34808**, port 3989, `HOST=127.0.0.1 SHOW_DEV_OTP=true DB_FILE=.tmp\r-pm-trust-risk\t.db
  ADMIN_EMAILS=ptr-reviewer@local.test` (this process only). Started 2026-12-04 by the pm-trust-risk reviewer.
  Stop with `Stop-Process -Id 34808` alone. Started via `Start-Process`, so this is the node PID itself.

## 1. Blind quiz key (derived before reading `answer` or `explain`)

- My key from stems and options only: **2, 0, 3, 1, 2, 1, 3, 0**. File key: 2, 0, 3, 1, 2, 1, 3, 0. **8/8 agree.**
- Q2 arithmetic by division: 3/12 = 0.25 = 25%, consistent with the "25%" in option 2 and explain.
- Index spread 0x2, 1x2, 2x2, 3x2; longest run of one index is 1. Every explain names why each wrong option is wrong.
- Coverage by unit and Try-it reuse checked in section 3 after reading the lessons.

## 2. Case File: primary sources re-retrieved (10.1)

- Both AP English statements re-fetched 2026-12-04 and read in full (17 Jul 2020; 7 Dec 2021, URLs as in writer notes).
- **Dutch primary documents retrieved** (writer could not): `curl` with a browser user agent returns both PDFs
  (`/uploads/imported/onderzoek_belastingdienst_kinderopvangtoeslag.pdf`, 3.2 MB; `/uploads/imported/boetebesluit_belastingdienst.pdf`,
  693 KB). No pdftotext/python on this machine, so text was extracted with a small throwaway node inflate/Tj script
  in `.tmp\r-pm-trust-risk\` (not committed). Read in Dutch:
  - Report, reference **z2018-22445**, s.2.3.1: the risk-classification model is self-learning, trained on correct and
    incorrect applications, uses "enkele tientallen indicatoren", gives a score 0-1; highest scores selected for
    manual review by staff. Consequences of a high score "kunnen" be a delayed advance and a request for evidence.
  - Fine decision addressed to the Minister of Finance, **dated 25 November 2021** (announced 7 Dec). Dictum: I
    €750,000 (storing dual nationalities in TVS), II €1,000,000 ("één miljoen euro", risk indicator), III €1,000,000
    (organised fraud). **0.75 + 1 + 1 = 2.75 million**, matches the English page. Objection (bezwaarschrift) within six
    weeks, suspends the fine. 1.4 million on 25 May 2018 confirmed (B396). Deletion due from 6 January 2014 confirmed.

### Defects found and fixed in the Case File

1. **Overstated finding / implied accusation (10.2).** "a large, careful organisation that a regulator found had broken
   all three" (bias slice, safety review, rules-by-use): the AP found nothing about safety reviews. Rewritten to what
   the AP found (an unnecessary field as input to an automatic risk designation).
2. **Understated source (10.6 direction).** "The statement then describes two uses": both pages list **three**
   (assessment of applications, organised fraud, risk indicator) and say it is unlawful to use nationality for all
   three. Rewritten; the "not necessary" finding now attributed only to the two uses the page says it of.
3. **"with a decision on a sanction to follow"**: the page says the AP will determine *whether* to impose one. Fixed.
4. **Absence claim incomplete (10.6).** "Neither page attributes the wider affair..." is true, but the December page
   does **name** the Childcare Benefits affair in the chair's comments. Now stated, with the distinction kept. The
   broken sentence "The AP's findings are about one:" fixed.
5. **Absence that the primary record contradicts.** "Neither page describes the risk system's design" was true only of
   the English pages; the Dutch report does. Narrowed to "neither English page" and the report's description added.
   Same for individual consequences: the report's general description (delay, evidence request) added; the
   "out of scope" line is now correctly attributed to the chair's quotation.
6. **Anatomy (style 3.2).** `## Common mistakes` was a good/bad **table**; a Case File has no good/bad table and its
   mistakes are bullets opening with a bold wrong move. Converted to five bullets, same content.
7. Fine breakdown added (three fines summing to €2.75m); deletion wording made exact ("dual nationalities of Dutch
   nationals ... completely deleted"); lesson now names both Dutch instruments by reference and date (10.8).
- Kind of number (10.3): 1.4 million is named as registrations, not victims; €2.75 million named as a fine imposed,
  not final. OK.
- **Rename endorsed:** `case-the-risk-flag-that-used-nationality` / "Case File: the risk flag that used nationality"
  is defensible from both English pages and the report. The current id/title ("credit limit") is a different domain
  and fails `case_file_ids_rule`. File left at the old id because course.json is shared; orchestrator applies.

## 3. Regulatory claims (writer flag a) re-retrieved

| Claim | Where | Primary source retrieved 2026-12-04 | Result |
|---|---|---|---|
| EU AI Act = Regulation (EU) 2024/1689; four tiers; nine prohibitions, 1-8 from Feb 2025, 9th (AI Omnibus) from 2 Dec 2026; high-risk list incl. "credit scoring denying citizens opportunity to obtain a loan"; seven obligations; high-risk from 2 Dec 2027; transparency Aug 2026; minimal = spam filters, video games; GPAI Aug 2025 | L4, Q4 | Commission page digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | All verified verbatim |
| DPDP Act, 2023 | L4 | MeitY-hosted gazette PDF (CG-DL-E-12082023-248045): "Digital Personal Data Protection Act, 2023 (No. 22 of 2023)", 11 Aug 2023 | Verified |
| SEBI (Investment Advisers) Regulations, 2013 | L3, L4 | sebi.gov.in regulations listing ("last amended on November 25, 2025") and the consolidated PDF: an investment adviser "is engaged in the business of providing investment advice" | Name/year verified. **"for a fee" not confirmable from my extraction** -> reworded to "providing investment advice as a business" |
| RBI directions bind lending and payments | L4 | rbi.org.in Master Directions index: Payment Aggregator, PPI, P2P Lending, Priority Sector Lending directions | Verified at the level stated |
| Software that diagnoses/recommends treatment can fall under medical device rules with the national drug regulator | L3 | cdsco.gov.in Medical Device page: Medical Devices Rules, 2017; device definition "including a software ... for diagnosis ... treatment" | Verified |
| MeitY "publishes guidance on AI governance and has issued advisories to platforms" | L4 | PIB release 5 Nov 2025 (PRID 2186639): MeitY unveiled the India AI Governance Guidelines; Secretary: "Our focus remains on using existing legislation wherever possible." Advisory PDFs on meity.gov.in return 403 | Guidance verified; **"advisories to platforms" unverified -> cut**, replaced with the verified Nov 2025 guidelines and the existing-legislation statement (which also supports "works through existing law") |

Further defects fixed (10.2-shaped legal overreach in our own voice):
- L3: "Put your surplus into a fixed deposit ... is the sentence a regulator and a court would read as advice" - a legal
  conclusion the course may not give (style 5.3), and the IA Regulations define advice around securities. Reworded to
  the kind of sentence Shalini's line exists to stop, with the regulator question left to her.
- L4 Try it: "is assessing creditworthiness ... moves the product into the heaviest tier" -> "looks like ... resembles
  ... could move ...; that call is legal's". Expected answer unchanged.
