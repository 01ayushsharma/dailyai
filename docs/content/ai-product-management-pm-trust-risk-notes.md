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
