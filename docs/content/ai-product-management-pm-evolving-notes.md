# pm-evolving (module 14) - writer notes

Writer: Copilot (writer only; no separate reviewer, per owner ruling). Started 4 December 2026.

## Server

- PID: 30888 (port 3987, HOST 127.0.0.1, DB .tmp\w-pm-evolving2\t.db). Started 4 Dec 2026 for the render pass; stopped with Stop-Process -Id 30888 after it (confirmed gone).

## Units

| # | id | type | prose words | status |
|---|---|---|---|---|
| 1 | the-first-ai-feature-in-a-product-that-works | lesson | 1209 | committed |
| 2 | who-drives-it-and-who-it-disrupts | lesson | 1146 | committed |
| 3 | ranking-the-shortlist | lesson | 1087 | committed |
| 4 | the-same-model-in-six-industries | lesson | 992 | committed |
| 5 | case-the-parcel-firm-that-disabled-its-chatbots-ai-element | Case File | 1378 | committed |
| 6 | kit-ai-roadmap | PM Kit | 906 | committed |
| 7 | check-pm-evolving | quiz, 8 questions | n/a | key 2,0,3,1,2,3,0,1 |
| 8 | interview-pm-evolving | interview, 12 blocks | 1561 | committed |

Cards (new artefacts): first-feature blast-radius sheet; change-impact sheet; shortlist ranking sheet; setting-fit
sheet. Quiz coverage: Q1 unit 1; Q2-Q3 unit 2; Q4 unit 3; Q5 unit 4; Q6 Case File; Q7-Q8 PM Kit. Q6 changes the
Case File move (10.4): it asks for the correction of a misnamed number, not "which reading is not supported".

## Checks

- Originality (`--fuzzy`, refs A/B/C per AIPM_COURSE_PIPELINE.md): "No matching titles." Re-run after the proposed
  Case File rename.
- npm test: 157/157 pass.
- Render over HTTP (port 3987, msedge, 360 px): all 8 units open with correct headings, 0 horizontal overflow, 0 page
  errors; interview CTA shows 12 cards. Quiz submitted over HTTP: key 8/8, all-zeros 2/8.
- Banned-word, dash and ritual-phrase grep: clean. No diagrams, no technical box, no code.
- Canon arithmetic re-derived: 610/6,610 = 9.2%; 74,000/412,000 = 18%; 541,000/74,000 = 7.3;
  24,300,000 x 0.0030 = 72,900; 72,900/412,000 = 0.18; 4.5m/24.3m = 18.5%; 45/500 = 9.0%; 362/500 = 72.4%.
- content-status.js not run: it writes CONTENT_PROGRESS.md, a shared file.

## Inherited positions (unchanged by this module)

- Smart categorisation's consent is scoped and conditional, with two conditions unmet (module 4): the notice
  sentence saying corrections improve categorisation, and withdrawal reaching the extract.
- Ask Pocketwise: "no road, this quarter" (module 5). Its open item with Shalini (third party at answer time) is
  due 15 January 2027.

## Case File verification

Subject: DPD (parcel delivery firm), support chatbot, January 2024. Planned subject; it held, so no fallback
candidates were tried. DPD is not in the spent table (grep of `content/` for "DPD" finds only "DPDP" Act hits).
Sourcing time: about 10 minutes.

Sources (near-primary: both reproduce the company statement verbatim and identically; the customer's own X post is
reproduced in the Guardian with its date). No DPD-hosted copy of the statement was retrieved.

- S1: BBC News, "DPD error caused chatbot to swear at customer", Tom Gerken, 19 January 2024.
  Working path: https://www.bbc.co.uk/news/technology-68025677
- S2: The Guardian, "DPD AI chatbot swears, calls itself 'useless' and criticises delivery firm", Jane Clinton,
  Sat 20 January 2024. Working path:
  https://www.theguardian.com/technology/2024/jan/20/dpd-ai-chatbot-swears-calls-itself-useless-and-criticises-firm
- S3: Ashley Beauchamp's X post of 18 January 2024, as embedded in S2 (not retrieved from X directly).

| Claim in the lesson | Source | Status |
|---|---|---|
| DPD used AI in its online chat alongside human operators | S1 ("in addition to human operators"), S2 | confirmed |
| Customer was trying to track a missing parcel, got no useful help, then experimented | S2 | confirmed |
| Screenshots show a poem about how terrible the company was, and swearing | S1, S2 | confirmed |
| "useless Chatbot that can't help you" | S2 | confirmed (Guardian quote) |
| Asked to "exaggerate and be over the top", it called DPD "the worst delivery firm in the world" | S1 | confirmed (BBC quote) |
| Statement text, three sentences | S1, S2, identical | confirmed |
| DPD disabled the part of the chatbot responsible | S1, S2 | confirmed |
| Human operators by telephone and WhatsApp | S1 | confirmed |
| One post viewed 800,000 times in 24 hours (kind: social view count, press-reported) | S1, S2 | confirmed |
| DPD said it was in touch to resolve his issue | S2 | confirmed |
| Post dated 18 January 2024; "replaced their customer service chat with an AI robot thing" | S3 via S2 | confirmed |
| ABSENCE: what the update changed; supplier/technology; number of customers affected; when/whether restored | S1, S2 read in full | confirmed absent in both |
| ABSENCE: neither says DPD's bot used a large language model (BBC's LLM paragraph is generic background) | S1, S2 | confirmed |
| ABSENCE: neither says the whole chatbot or the chat channel was switched off | S1, S2 | confirmed; both say "part" / "AI element" |

10.2: no accusation is made; the cause is given only as the company's own attribution. 10.3: the 800,000 is named
as a view count, not harm. Title test: the outline title "the parcel firm that switched its assistant off"
overstates - the sources say the AI element / part of the chatbot was disabled, not the assistant or chat.

## PROPOSED SHARED-FILE CHANGES

1. **Case File title and id** (ruling `case_file_titles_rule` + `case_file_ids_rule`). Proposed title:
   "Case File: the parcel firm that switched off its chatbot's AI element"; proposed id:
   `case-the-parcel-firm-that-disabled-its-chatbots-ai-element`. The file is written at the old id so the course
   keeps resolving. Every place to change together: `course.json` (pm-evolving > evolving-apply lesson id and
   title); the file name in `content/courses/ai-product-management/pm-evolving/`; the outline row 5 and the
   "**Case File:**" line under pm-evolving in `docs/content/ai-product-management-outline.md`; any
   `content/roadmap-topics.json` link to the old id (none added by this writer); the pipeline state json if it
   lists unit ids; then re-run the originality check.
2. **Spent-table row** (style 10, table): `| 14 | DPD (parcel delivery), support chatbot, January 2024 | BBC News
   19 Jan 2024 and Guardian 20 Jan 2024, both quoting the DPD statement; customer's X post 18 Jan 2024 |`.
3. **No new canon rows.** Every figure used is a canon row or a sum/division of canon rows.
