# pm-ai-native: writer notes

Module 13, "Leading AI Teams and Stakeholders". Writer only; no separate reviewer (owner ruling), so the writer
self-checks. Units follow the outline ids and types unchanged.

## Server

(PID recorded here when the render server is started.)

## Word counts (prose only, style 3.0 exclusions)

| Unit | Type | Prose words | Band |
|---|---|---|---|
| who-you-need-and-when | lesson | 1350 | 900-1600 |

## Canon used

- Table 1 / 2.1: one data scientist (Tara), two support analysts, ~4,000 patterns.
- Table 5: 500-row eval sheet labelled by the two analysts.
- Inherited open positions kept open: training consent scoped and conditional, two conditions unmet (module 4);
  Ask Pocketwise "no road, this quarter".

## Case File: Google Duplex launch posts, 8 May 2018

Planned subject (outline: "a famous assistant demo ... led the company to commit publicly to disclosure") was
taken as Google Duplex at I/O 2018. Spent table checked: Google is not listed (Microsoft/Tay, module 9, is a
different company and event). Sourcing time-boxed; general web search was unusable (bot walls / spam results), so
only the two Google-hosted primary documents are used.

Sources (retrieved 4 Dec 2026, full text saved locally and searched):

- A. Google Research blog, "Google Duplex: An AI System for Accomplishing Real-World Tasks Over the Phone",
  Yaniv Leviathan (Principal Engineer) and Yossi Matias (Vice President, Engineering), 8 May 2018.
  Working path: https://research.google/blog/google-duplex-an-ai-system-for-accomplishing-real-world-tasks-over-the-phone/
  (originally ai.googleblog.com/2018/05/duplex-ai-system-for-natural-conversation.html, as linked from B - moved host).
- B. Google company blog (The Keyword), "The future of the Google Assistant: Helping you get things done to give you
  time back", Scott Huffman (VP, Engineering, Google Assistant), 8 May 2018.
  Working path: https://blog.google/products-and-platforms/products/assistant/io18/ (old /products/assistant/io18/ redirects).

| # | Claim in lesson | Source | Status |
|---|---|---|---|
| 1 | Both published 8 May 2018, day of announcement at I/O | A "Today we announce", B "Today at I/O", both dated May 8 2018 | Confirmed |
| 2 | Authors and titles as named | A, B bylines | Confirmed |
| 3 | Quote "a new technology for conducting natural conversations to carry out 'real world' tasks over the phone" | A para 2 | Confirmed |
| 4 | Recordings of salon and restaurant calls; "conversations between a fully automatic computer system and real businesses" | A | Confirmed |
| 5 | "this summer" ... "start testing" restaurant reservations, salon appointments, holiday hours | B (also A) | Confirmed |
| 6 | Disfluencies quote and "in user studies ..." quote | A, Sounding Natural | Confirmed |
| 7 | "less than 100ms" latency in some situations; adds latency to feel natural | A | Confirmed (kind: engineering latency in named situations, not an accuracy figure) |
| 8 | Transparency paragraph quoted in full (3 sentences) | A | Confirmed verbatim |
| 9 | "Even though the calls will sound very natural, the Assistant will be clear about the intent of the call..." | B | Confirmed verbatim |
| 10 | Closed domains / "cannot carry out general conversations" / human operator fallback / "majority of its tasks fully autonomously" | A, System Operation | Confirmed; "majority" has no denominator in source |
| 11 | "60 percent of small businesses who rely on customer bookings don't have an online booking system" from Google's own research, method not stated | B | Confirmed; kind named as company's own research figure |
| 12 | ABSENCE: neither doc contains "disclose"/"identify"; no promise to say the caller is automated | Full-text search of A and B: disclos 0/0, identif 0/0 | Confirmed (10.6) |
| 13 | ABSENCE: "Turing" in neither | search 0/0 | Confirmed |
| 14 | ABSENCE: no public reaction or later commitment recorded | same-day documents; read in full | Confirmed |

Not used: press coverage of criticism and Google's later statements on disclosure (not retrievable from a primary
host within the time-box). The lesson says so explicitly rather than asserting them. No organisation is accused of
error (10.2); the reading is about what launch materials specify versus postpone.

**Title.** The outline title "the demo that promised more than the product" is not supported by the sources (they
do not show the product falling short of the demo). Proposed title: **"Case File: the launch posts that left
disclosure for later"** (A: "We'll be experimenting with the right approach over the coming months"). The id is
left as the outline id in this commit because course.json is a shared file; see proposed changes.

## PROPOSED SHARED-FILE CHANGES

(Filled in as units are written.)
