# pm-trust-risk: writer notes

## 0. Server PID

- **PID 31864**, port 3985, `HOST=127.0.0.1 SHOW_DEV_OTP=true DB_FILE=.tmp\w-pm-trust-risk\t.db`, started
  2026-12-04 by the pm-trust-risk writer. Stop with `Stop-Process -Id 31864` alone. PIDs 24700, 14812 and other
  agents' PIDs are not ours and are never touched. Node is never killed by name.

## 1. Case File: subject replaced

- **Outline plan:** "a high-profile fairness complaint about an algorithmic credit decision, and what the supervising
  regulator's published report found" (financial regulator investigation report). That is the NY DFS Apple Card report,
  **spent by module 6** (style file 10, spent table). Replaced as expected.
- **Candidate 1 (failed):** Finland's Non-Discrimination and Equality Tribunal, decision 216/2017 (Svea Ekonomi credit
  scoring). The tribunal's English pages returned 404 and no search engine was reachable; no primary text retrieved.
  Rejected without writing a word about it.
- **Candidate 2 (adopted):** the Dutch Data Protection Authority (Autoriteit Persoonsgegevens, "the DPA"), on the Dutch
  Tax Administration's Benefits Office and its processing of childcare benefit applicants' (dual) nationality. Two
  English-language publications of the regulator itself, retrieved 2026-12-04:
  - "Methods used by Dutch Tax Administration unlawful and discriminatory", 17 July 2020,
    `https://www.autoriteitpersoonsgegevens.nl/en/current/methods-used-by-dutch-tax-administration-unlawful-and-discriminatory`
  - "Tax Administration fined for discriminatory and unlawful data processing", 7 December 2021,
    `https://www.autoriteitpersoonsgegevens.nl/en/current/tax-administration-fined-for-discriminatory-and-unlawful-data-processing`
  - Both pages link the underlying Dutch documents (the investigation report "Onderzoek Belastingdienst
    kinderopvangtoeslag", PDF, and the fine decision "Boete Belastingdienst kinderopvangtoeslag", PDF). The PDFs could
    not be extracted here (the site's firewall rejects scripted download; the fetch tool returns raw bytes). **The lesson
    therefore quotes only the two English statements and says so in the text**; it attributes nothing to the Dutch
    report beyond its existence and the date it was submitted. A reviewer who can read Dutch should extract the PDFs.
- Spent-table check: no AIPM module and no other course in `content/` mentions the subject (grep for childcare
  benefit / Belastingdienst / toeslagen / Dutch Tax: zero hits).
- Domain shift: the planned subject was credit; this is a public-benefits risk-classification system. The lesson
  is about a fairness finding on an input to an automated risk flag, which is the module's bias topic exactly.

## 2. Case File claim-by-claim verification

| Claim in unit | Source | Status |
|---|---|---|
| Dual nationality should have been deleted in January 2014 | AP 17 Jul 2020 | Verified on page |
| Some 1.4 million people still registered as dual nationals in May 2018 (registrations, not victims; rule 10.3) | AP 17 Jul 2020 | Verified; kind of number named in text |
| Nationality used to combat organised fraud | AP 17 Jul 2020 | Verified |
| Nationality (Dutch / not Dutch) used "as an indicator in a system that automatically designated certain applications as risky" | AP 17 Jul 2020 | Verified, quoted |
| Data not necessary for either purpose; entitlement depends on lawful residence | AP 17 Jul 2020 | Verified |
| Processing unlawful and discriminatory | AP 17 Jul 2020 (title and text) | Verified |
| Chair Aleid Wolfsen submitted report to State Secretary Alexandra van Huffelen | AP 17 Jul 2020 | Verified |
| Investigation a first step; sanction decision to follow | AP 17 Jul 2020 | Verified |
| ABSENCE: individual consequences out of scope | AP 17 Jul 2020 ("beyond the scope of this investigation") | Verified, stated as an absence |
| EUR 2.75 million fine imposed on the Minister of Finance (responsible party) | AP 7 Dec 2021 | Verified |
| Chair quote "unlawful processing by means of an algorithm led to a violation of the right to equality and non-discrimination" | AP 7 Dec 2021 | Verified, quoted |
| Not used in risk system since Oct 2018; not for organised fraud since Feb 2019; fully deleted summer 2020 | AP 7 Dec 2021 | Verified |
| Tax Administration can lodge an objection (fine not claimed final) | AP 7 Dec 2021 | Verified |
| Fine does not prevent compensation claims | AP 7 Dec 2021 | Verified |
| ABSENCE: neither page attributes the wider childcare benefits affair to the indicator | Both pages read in full | Absence checked against both pages |
| ABSENCE: neither page describes model design / other indicators / weighting | Both pages | Absence checked |
| No accusation beyond the regulator's own findings (10.2) | - | Text attributes every finding to the AP |

## 3. Unverified-by-fetch flags (for reviewer)

- India content in `what-the-rules-ask-of-you.md` and `safety-reviews-in-a-regulated-domain.md` (MeitY advisories, RBI, SEBI Investment Advisers Regulations 2013, DPDP Act 2023, CDSCO) is hedged in text; Indian government sites returned 403/500. A reviewer should confirm names and years against official texts.
- EU AI Act facts are from the Commission page (digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai, read 4 Dec 2026). Quiz Q4 uses the Commission's high-risk credit-scoring and minimal-risk spam-filter examples.
- Dutch PDFs (report, fine decision) not extracted; named only.

## 4. Word counts (prose, excl. tables/fences/blockquotes/headings)

| Unit | Words | Band |
|---|---|---|
| responsible-ai-as-a-work-item | 1338 | 900-1600 |
| checking-for-bias-without-a-data-science-degree | 1552 | 900-1600 |
| safety-reviews-in-a-regulated-domain | 1602 | 900-1600 (+3%) |
| what-the-rules-ask-of-you | 1404 | 900-1600 |
| case-the-credit-limit-a-regulator-examined | ~1160 | up to 1900 |
| kit-risk-register-and-model-card | 795 prose + tables/templates | 800-1500 incl. templates |
| interview-pm-trust-risk | 10 Q blocks | - |

Where I would cut first: lesson 3's second dialogue exchange; lesson 2's "For technical readers" box is the only one in the module and should stay.

## 5. Quiz key (check-pm-trust-risk.json)

Q1 lesson 1 -> 2; Q2 lesson 2 -> 0; Q3 lesson 3 -> 3; Q4 lesson 4 -> 1; Q5 Case File -> 2; Q6 Kit (model card) -> 1; Q7 Kit (register) -> 3; Q8 Kit / open positions -> 0. Indices spread 0x2, 1x2, 2x2, 3x2. No Try it scenario reused.

## 6. Inherited open positions

Kept open: Pocketwise consent scoped and conditional, two conditions unmet (notice sentence; deletion path reaching the training extract) - register rows marked Open (module 4). Ask Pocketwise "no road, this quarter" - register row Open (module 5). Nothing resolved; no proposal made.

## 7. PROPOSED SHARED-FILE CHANGES

1. Case File rename. Title "Case File: the credit limit a regulator examined" -> "Case File: the risk flag that used nationality"; id `case-the-credit-limit-a-regulator-examined` -> `case-the-risk-flag-that-used-nationality`. Places: `content/courses/ai-product-management/course.json` (pm-trust-risk lessons list, id and title); rename the file in `content/courses/ai-product-management/pm-trust-risk/`; `docs/content/ai-product-management-outline.md` (pm-trust-risk Case File line: subject NY DFS Apple Card -> Dutch DPA / Tax Administration childcare benefit nationality); coverage file entry; `roadmap-topics.json` links if any point at the old id; this notes file.
2. Style spent-subject table: add row "Dutch Data Protection Authority (AP) on the Tax Administration's use of nationality in childcare benefit risk classification (statements 17 Jul 2020, 7 Dec 2021) - pm-trust-risk".
3. Pipeline json: pm-trust-risk status pending -> written (awaiting review).
4. Canon: no new rows. Figures used are existing canon (362/45/93 of 500; 72.4%; 300 advice tickets; 437/500 = 87.4%, 27 Groceries-vs-Food; "38 per cent above three-month average"; GR-1..6). Derived, not new: fairness line half of 72.4% = 36.2%; Income 0/20; Transfers 15/42 = 35.7%; Health 19/29 = 65.5% (from lesson 2 slice table) - propose adding the slice counts as canon rows if module 8 does not already define them.

## 8. Server PID update

PID 31864 stopped; restarted as 34360 (stopped), now 29816 (port 3985, ADMIN_EMAILS=ptr-writer@local.test for render).

## 9. Checks

- Render: all 8 units over HTTP at 360px (port 3985, owner access granted to local test admin): no horizontal overflow, no page errors; quiz submitted with key, scored 8/8.
- Originality (--fuzzy, refs A/B/C): 'No matching titles.' Clean.
- npm test: 157 pass, 0 fail.
- Server PID 29816 stopped (earlier 31864, 34360 also stopped). All mine.
