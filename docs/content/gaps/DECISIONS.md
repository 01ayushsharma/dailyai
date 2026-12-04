# Gap round decisions

Decisions the orchestrator took while running `GAP_FILL_PIPELINE.md` (settings: `COURSES = all`, `MODE = audit+fill`,
`FILL = must+should`, `MAX_NEW_UNITS_PER_MODULE = 15`). Newest last. The state file is
`docs/content/gaps/gap-round-pipeline.json`.

## Stage 0 - Baseline (4 Dec 2026)

- **D1. Snapshot.** The working tree held the uncommitted handbook merge, the 48 `prompt-engineering` lesson files written
  on 4 Dec between 09:30 and 09:49, and `test-output.txt`. They were committed unchanged as `9f54f57 Snapshot before gap round`
  (Stage 0.1; nothing discarded). The merge counts as finished: the last repo write was a test run at 10:14, no merge
  server was running, and the server starts with every course validated (Stage 0.3).
- **D2. No Python interpreter.** Python 3.11.9 was removed from this laptop on 3 Dec 2026 at 22:58 (its install folder is
  empty; the `py` launcher entry, the Chocolatey 3.13 shim and the sibling venvs all point at missing files). Installing
  is forbidden, so the round runs without one. The owner was asked and was not available. The protocol:
  every Python block is extracted to `.tmp/check/`, **desk-checked** (syntax read line by line, printed output traced by
  hand, numeric results re-computed in a small Node script where practical) and recorded as `not run` in the module
  notes. Nobody claims a block "ran". Existing code is called broken only on concrete evidence (an API removed according to
  its official docs, a certain syntax error, an output that contradicts a hand trace). New code is kept small and
  deterministic, with output that can be derived by hand. The orchestrator checks for an interpreter before every stage. If
  one appears, a code-run sweep over every `not run` block happens before Stage 4. The report lists every unrun block.
- **D3. Git discipline.** Only the orchestrator runs git commands that change the index or the working tree, and it commits with
  explicit paths. Subagents save every file as soon as it is drafted and append findings as each module finishes,
  so a stalled agent loses nothing (lesson from the AI PM pipeline: three agents stalled at "no progress for 600s").
- **D4. Parallel audit groups.** Stage 1 groups write per-group part files under `.tmp/gaps/audit-parts/`. The
  orchestrator joins them in group order into `<course>-gap-audit.md` and `<course>-gaps.json`. The result is the same as
  sequential appends, without one course's audit waiting on another's. Groups hold at most 6 modules and fewer where the reading
  load is heavy (the 75-unit and 60-unit `ai-engineer` modules are groups of one).
- **D5. Servers.** Every agent that starts the app uses a free port in 3500-3999, `HOST=127.0.0.1` and a throwaway
  `DB_FILE` under `.tmp/gaps/`. It writes the PID to its notes at once and stops that PID alone with `Stop-Process -Id`.
  PIDs 14812 and 24700 (started 30 Nov) belong to other pipelines and are never touched.
- **D6. Test baseline.** `npm test`: 159 of 159 pass, so `failingTests` is empty. The brief's note of 10 failures
  (`test-output.txt`) is out of date. Any failure during the round is therefore ours to fix.
- **D7. AI PM handoff.** `docs/content/ai-product-management-HANDOFF.md` is historical: that pipeline completed at
  `57872fb`. Its rules (canon citations, 10.1-10.9, Case File sourcing, open positions) reach AI PM writers and reviewers
  through `docs/content/ai-product-management-style.md` and the AI PM pipeline state file, which they read.
- **D8. Shared modules.** The catalogue's `sharedFrom` reuses the source module's files and entries, so FDE's four shared
  modules are audited and filled only in `ai-engineer`. New units appear in both courses, so they must suit FDE's
  intermediate learners too.
- **D9. Originality baseline** (`--fuzzy` against A, B and C): `python-for-ai` 1 hit, `prompt-engineering` 3,
  `ai-engineer` 12 (one is the title of an outlined module, which is out of scope for this round), FDE 0, AI PM 0.

## Stage 1 - Audit

- **D10. Audit groups sized by reading load.** 25 groups instead of the 12 that a strict "6 modules per group" split would
  give. `ai-engineer` 9 groups (its 75-unit and 60-unit modules alone), `python-for-ai` 4, `prompt-engineering` 2, FDE 3 and AI PM 7.
  AI PM and FDE lessons run about 1,600-2,900 words each (AI PM is about 270k words in all), so groups of 2-3 modules
  keep each auditor's reading below the size at which earlier agents stalled.
- **D11. AI PM modules that were never reviewed.** An owner ruling on 4 Dec 2026 dropped the independent review for AI PM modules from
  `pm-evals` onward (all but `pm-trust-risk`) and for `pm-placement` and `pm-capstone`. Their gap audit is therefore their
  first independent look, and their auditors apply the AI PM review discipline (blind quiz keys, arithmetic by
  division against the Pocketwise canon, rules 10.2, 10.3 and 10.6, bounded primary-source checks). Reviewed modules get
  only clear-defect checks (`.tmp/gaps/briefs/audit-aipm.md`).
