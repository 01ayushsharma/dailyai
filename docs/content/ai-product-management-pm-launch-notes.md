# pm-launch (module 9) - writer notes

Writer only; no separate reviewer (owner ruling). Units are written, saved and committed one at a time.

## Server

- Render server PID: **37988**, port 3982, HOST=127.0.0.1, SHOW_DEV_OTP=true, DB_FILE=.tmp\w-pm-launch2\t.db, ADMIN_EMAILS=pml-writer@local.test (this process only). Stop with Stop-Process -Id 37988 alone. **Stopped** after the render pass (confirmed gone). No other PID touched.

## Units

| # | id | type | prose words | status |
|---|---|---|---|---|
| 1 | four-ways-to-let-users-in | lesson | 1440 (tested for padding; kept) | committed |
| 2 | ab-tests-when-the-treatment-drifts | lesson | 1192 | committed |
| 3 | watching-a-model-in-production | lesson | 1135 | committed |
| 4 | incidents-and-model-updates | lesson | 1135 | committed |
| 5 | case-the-assistant-taken-offline-in-a-day | Case File | 1444 (single source) | committed |
| 6 | kit-launch-and-rollout-plan | PM Kit | 845 + templates | committed |
| 7 | check-pm-launch | quiz | n/a (8 questions) | committed |
| 8 | interview-pm-launch | Interview | 1518 (12 blocks) | committed |

## Canon figures used (all re-derived by division or multiplication from the canon rows)

- MAU Nov 2026 412,000 (analytics). 1 per cent of MAU = 412,000 / 100 = 4,120; 10 per cent = 41,200; 50 per cent = 206,000.
- Transactions seen Nov 24,300,000; uncategorised 4,500,000 (18.5 per cent of 24,300,000).
- Users who corrected at least one category 74,000 of 412,000 MAU = 17.96 per cent ("18 per cent of actives", canon-derived).
- Manual recategorisations 541,000 of 24,300,000 transactions = 2.23 per cent.
- Wrong-category tickets 1,180 of 6,610 tickets = 17.85 per cent.
- Categorisation cost ₹0.0030 per transaction; all 24.3m = ₹72,900 per month; 4.5m uncategorised = ₹13,500.
- Human review ₹22 per flagged item.
- Eval sheet: 362 / 500 right (72.4 per cent), 45 / 500 wrong (9.0 per cent), 93 / 500 nothing (18.6 per cent); 45 / 407 = 11 per cent wrong when a rule fires.
- Ask Pocketwise ₹0.94 per answer.

Inherited open positions, kept open: Pocketwise consent scoped and conditional, two conditions unmet (module 4); Ask Pocketwise "no road, this quarter" (module 5).

## Case File: Microsoft Tay (unit 5)

Planned subject (outline: "a public assistant withdrawn hours after release ... company blog post") is Microsoft's Tay chatbot, March 2016. Not on the spent table; no other course in `content/` mentions Tay (grep `\bTay\b`, 4 Dec 2026). The planned subject did not fail, so no fallback candidate or hypothetical was needed. Sourcing took about ten minutes.

**Primary source (single):** Official Microsoft Blog, "Learning from Tay's introduction", Peter Lee (byline: Corporate Vice President, Microsoft Healthcare), dated 25 March 2016. Working path retrieved 4 Dec 2026: https://blogs.microsoft.com/blog/2016/03/25/learning-tays-introduction/ (rule 10.8: the lesson names the blog, title, author and date so it can be found by citation alone). Read in full.

| # | Claim in the lesson | Source text | Status |
|---|---|---|---|
| 1 | Post on the Official Microsoft Blog, title, date 25 March 2016, by Peter Lee, CVP Microsoft Healthcare | Page header and byline | Confirmed |
| 2 | "on Wednesday we launched a chatbot called Tay" | Para 1, verbatim | Confirmed |
| 3 | That Wednesday was 23 March 2016 | Derived: 25 March 2016 was a Friday; lesson says it is worked out, not printed | Derived, labelled |
| 4 | Apology for "the unintended offensive and hurtful tweets from Tay"; Tay "now offline"; return "only when we are confident we can better anticipate malicious intent that conflicts with our principles and values" | Para 1, verbatim | Confirmed |
| 5 | Tay "created for 18- to 24- year-olds in the U.S. for entertainment purposes"; first attempt to test XiaoIce-like experience "in a radically different cultural environment" | Para 3 | Confirmed |
| 6 | XiaoIce "is being used by some 40 million people"; kind of number: company's own usage description, undefined basis | Para 3 | Confirmed; kind named (10.3) |
| 7 | "planned and implemented a lot of filtering", "conducted extensive user studies with diverse user groups", "stress-tested Tay under a variety of conditions" | Para 4 | Confirmed |
| 8 | "Once we got comfortable ... invite a broader group of people to engage with her" | Para 4 | Confirmed |
| 9 | Twitter "the logical place for us to engage with a massive group of users" | Para 5 | Confirmed |
| 10 | "in the first 24 hours of coming online, a coordinated attack by a subset of people exploited a vulnerability in Tay ... critical oversight for this specific attack" | Para 5 | Confirmed |
| 11 | Tay "tweeted wildly inappropriate and reprehensible words and images" | Para 5 | Confirmed |
| 12 | "full responsibility for not seeing this possibility ahead of time"; "hard at work addressing the specific vulnerability" | Para 5 | Confirmed |
| 13 | "through increased interaction" expected "to learn more and for the AI to get better and better"; "AI systems feed off of both positive and negative interactions with people" | Paras 4 and 6 | Confirmed |
| 14 | ABSENCE: the post does not describe the vulnerability or name any feature as the cause | Whole post searched for "repeat", "feature", "learn", "vulnerab": only "a vulnerability", "this specific attack", "the specific vulnerability" | Confirmed absence (10.6) |
| 15 | ABSENCE: no time online / hour taken offline; "first 24 hours" is the attack window | Searched for "hour", "offline", "took": only "first 24 hours" (attack) and "Tay is now offline" | Confirmed absence |
| 16 | ABSENCE: no count of tweets, attackers or users (other than XiaoIce's 40 million) | Whole post | Confirmed absence |
| 17 | ABSENCE: no description of the filtering, study sizes, or any staged/limited rollout on Twitter; the lesson does not say one did not exist | Whole post | Confirmed absence, worded as the post's silence, not as a fact about Microsoft (10.2) |

No accusation of Microsoft beyond the company's own words ("critical oversight", "full responsibility"). Outline framing "launching wide with no staged rollout" is **not** asserted: the post is silent on staging, and the lesson says so.

## PROPOSED SHARED-FILE CHANGES

1. **Case File title (course.json, outline, and any coverage/roadmap entries carrying the title).** The outline title "Case File: the assistant taken offline within a day of launch" asserts a time-to-shutdown the source does not give (it gives only the 24-hour attack window and that Tay was offline by 25 March). Proposed title: **"Case File: the chatbot attacked in its first day online"**. Places: `content/courses/ai-product-management/course.json` (pm-launch > launch-apply > lesson title); `docs/content/ai-product-management-outline.md` line 371 (unit 5 title); `docs/content/ai-product-management-coverage.md` if it lists the title. **Id rename proposed, optional:** `case-the-assistant-taken-offline-in-a-day` -> `case-the-chatbot-attacked-on-day-one` (ruling `case_file_ids_rule`); if adopted, also rename the file `content/courses/ai-product-management/pm-launch/case-the-assistant-taken-offline-in-a-day.md`, the outline row, course.json id, and any `content/roadmap-topics.json` link to it (none added by this writer). The writer kept the existing id so the course renders until the orchestrator rules.
2. **Spent table (style file section 10, "Companies and bodies spent by this course"):** add row `| 9 | Microsoft, Tay chatbot (March 2016) | Official Microsoft Blog post, 25 Mar 2016 |`.
3. **New canon rows:** none. Every figure used is a canon row or a division/multiplication of one (see "Canon figures used").

## Quiz

Key `1, 3, 0, 2, 3, 0, 1, 2`. Coverage: Q1 four-ways (shadow); Q2 kit + four-ways (gate not date); Q3 and Q4 ab-tests; Q5 watching (count vs share, consistency); Q6 and Q7 incidents (contain first; prompt edits pass the gate); Q8 Case File (asks which reading the source does NOT support, per 10.4). Interview unit is not separately questioned; its content is covered by Q1-Q7. No question reuses a Try it scenario or its numbers.

## Decisions and departures

- The one "For technical readers" box for the module is in unit 1 (shadow call must be off the request path).
- Latency and fallback-rate baselines: the canon has none, so the lessons leave them as engineering's number from shadow week rather than inventing one (proposed canon row not needed for the module to stand).
- Ask Pocketwise kept at "no road, this quarter"; training on corrections kept blocked by module 4's open consent conditions (units 1, 5, 6).
- Module 8's golden set referred to by name only; no figure quoted from pm-evals.
- Cards (new, not spent): release-shape sheet, experiment readout sheet, the Monday six, the model-change gate.

## Checks (4 Dec 2026)

- Originality: `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` -> "No matching titles."
- `npm test`: 157 pass, 0 fail.
- Render over HTTP, port 3982, Playwright msedge at 360 px: all 8 units 200/granted, no horizontal overflow, no page errors.
- Quiz over HTTP (`POST /api/items/ai-product-management/chapters/check-pm-launch/quiz`): key scores 8/8; all-zeros scores 2/8.
- Banned-word and dash grep over the module: clean.