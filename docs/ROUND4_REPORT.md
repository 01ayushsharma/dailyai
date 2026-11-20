# Round 4 report

Structure only: no lessons, quizzes, cheat sheets, project guides or DSA problem text were written or changed. Local only; payments stay in mock mode; no keys, installs or deployments.

## What changed
- **One course catalogue**: `#/courses` lists all seven courses with one shared card and price block; the free/paid tabs, menu entries and footer links are gone and the old URLs redirect. Courses with nothing written show "Coming soon" and Notify me (waitlist table, admin counts and CSV, data export and deletion; nothing is emailed).
- **Roadmaps**: a topic library plus six roadmaps (stage > group > topic) with ticks, automatic completion from finished lessons, counts, Continue, Follow this roadmap, topic pages and old-id redirects.
- **DSA**: problems moved to `content/dsa/*.json` with a loader and validation; companies, roles and patterns; CSV importer; company and role filters kept in the address; role, company and pattern views; admin "DSA data" tab.
- **Review fixes**: placeholder contacts hidden and reported; WhatsApp button repositioned and hidden where it covers content; sideways scrolling fixed at 320, 360 and 390 px; global search by type; richer course pages; coming-soon states; keyboard and focus checks for the new controls.
- Version 1.4.0, with README, CONTENT_GUIDE, ARCHITECTURE and CHANGELOG updated.

## Roadmaps and topics
Library: 491 topics (32 optional, 343 with no material yet).

| Roadmap | Stages | Groups | Topics |
|---|---|---|---|
| AI Engineer | 14 | 62 | 336 |
| Beginner to AI Engineer | 9 | 25 | 157 |
| Agentic AI Engineer | 11 | 20 | 98 |
| RAG Engineer | 10 | 14 | 64 |
| Forward Deployed Engineer | 12 | 27 | 137 |
| AI Product Manager | 8 | 8 | 55 |

## DSA data status
- Problems: 159 (140 in `core.json`, 19 more in `python.json`), all unchanged (checked against a baseline of every field).
- Roles: 6, with editorial topic lists.
- Companies with data: **0**. `companies.json` and `company-tags.csv` ship with example rows only; the company filter, chips and company pages stay hidden until you import real data.
- Patterns: supported, none tagged yet (the pattern view is hidden).

## Test results
- `npm test`: 156 tests, passed three runs in a row.
- `npm run test:e2e` (installed Edge): 72 passed.
- Browser check against the real content (throwaway database): 117 page views at 360 px, 390 px and desktop, no console errors, failed requests or horizontal overflow.

## Decisions
See [DECISIONS_ROUND4.md](./DECISIONS_ROUND4.md). The main ones: a separate `waitlist` table; "Coming soon" cards offer Notify me instead of Buy; a module link completes a topic when all its written lessons are done; roadmap role can be `null` (AI Product Manager); company, role and pattern data are public like titles while links, hints and solutions stay locked.

## Open questions for the owner
1. Replace the placeholder `ADMIN_EMAILS` and contact values in `.env` before sharing the site (the app hides the contact links until then).
2. Provide real company tags: add companies to `content/dsa/companies.json`, rows to `company-tags.csv`, then run `npm run import:companies`.
3. Review the role topic lists in `content/dsa/roles.json` and the roadmap contents (topic order, optional flags, minute estimates, 70% of topics have no material yet).
4. Should paid courses that are still "Coming soon" be purchasable? The card now offers Notify me only, but the course page still has Buy.
5. Do you want `patterns` filled in for the existing DSA problems?
6. Course lesson ids shown in roadmaps follow the AI Engineer course; if you rename lessons, update the topic links (the server refuses to start on a broken link).
