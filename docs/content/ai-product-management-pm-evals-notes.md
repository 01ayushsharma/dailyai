# AI Product Management: module 8 (`pm-evals`) writer notes

Writer notes for "Evals Are the PM's Job". Written unit by unit, committed after each.

## 1. Server

- Render server: PORT 3981, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-evals2\t.db`. PID: recorded in section 7 when started.

## 2. Units and word counts

Recorded in section 7 at the end (prose only, style 3.0 exclusions).

## 3. Decisions

- **The golden set lives in the PM Kit** (`kit-eval-rubric-and-golden-set`), section "The filled example", as two
  tables: the 40 questions with expected answers (G01-G40), then the 40 results rows. Module 17 reuses these rows;
  the Deep Dive and the Check cite them and do not restate different figures.
- **The golden set is for Ask Pocketwise**, because module 17's capstone pack is Ask Pocketwise. Categorisation keeps
  the 500-row eval sheet (Table 5) as its measuring sample; this module does not build a second categorisation set.
- **Per-category precision cannot be computed from Table 5** and lesson 1 says so: the "Wrong" column records where
  a row came from, not which category it was wrongly given. What the sheet supports is computed: precision when a
  rule fires 362/407 = 88.9%, recall 362/500 = 72.4%, F1 724/907 = 79.8%, per-category share right of rows in that
  category, and per-category right-when-it-fires.
- **R-squared and average error** (lesson 2) are taught with plain arithmetic on a stated toy example, explicitly not a
  Pocketwise figure, because the canon has no spend-forecast table. See proposed changes.
