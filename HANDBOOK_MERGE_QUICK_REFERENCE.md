# Handbook Merge Quick Reference Card

## 🎯 ONE-LINE GOAL
**Merge Agentic AI Engineer (nearly empty) into AI Engineer (complete) → ONE mega handbook with 6 parts (32 modules)**

---

## 📊 KEY NUMBERS

| Metric | Before | After | Added |
|--------|--------|-------|-------|
| Handbooks | 3 separate | 1 merged | — |
| AI Engineer modules | 18 | 32 | +14 |
| Agentic AI completion | 1% ⚠️ | Integrated 100% ✓ | +15 topics |
| User data loss | — | 0 ✓ | — |
| Effort required | — | 2.5-3 hrs | — |
| Risk level | — | LOW ✓ | — |

---

## 📋 WHAT CHANGES

### New Structure (AI Engineer)
```
PART 1: Foundations (4 modules)
PART 2: Core GenAI (5 modules)
PART 3: RAG (3 modules)
PART 4: Agents (10 modules) ← NEW
PART 5: Deploy (3 modules)
PART 6: Capstone (2 modules)
```

### Soft Archived (Nothing Deleted)
- `agentic-ai-engineer/` → `_archive/` (Part 4 integrated)
- `rag-engineering/` → `_archive/` (Part 3 integrated)

### Files to Modify
1. `content/courses/ai-engineer/course.json` (45 min)
2. `server/catalog.js` (10 min)
3. `server/access.js` (10 min)
4. `docs/CONTENT_GUIDE.md` (5 min)
5. `README.md`, `CHANGELOG.md` (5 min)

---

## ⏱️ TIME BREAKDOWN

```
Step 1: Pre-flight .............. 10 min
Step 2: Metadata ................ 20 min
Step 3: Restructure modules ..... 45 min  ← LONGEST
Step 4: Archive courses ......... 15 min
Step 5: Update references ....... 20 min
Step 6: Testing ................. 30 min
Step 7: Documentation ........... 15 min
Step 8: Final commit ............ 10 min
─────────────────────────────────────────
TOTAL ........................ 165 min (2h 45m)
```

---

## 15 NEW TOPICS (from Agentic AI Engineer)

**Part 4: Agentic AI Systems**

| # | Topic | Lessons | Status |
|----|-------|---------|--------|
| 1 | What Makes Software an Agent? | 11 | Partial → Complete |
| 2 | Tool Calling from Scratch | 12 | 🆕 New |
| 3 | LangGraph Essentials | 15 | 🆕 New |
| 4 | LangGraph Advanced Patterns | 14 | 🆕 New |
| 5 | Multi-Agent Systems | 13 | 🆕 New |
| 6 | Model Context Protocol (MCP) | 10 | 🆕 New |
| 7 | Agents with Google ADK | 10 | 🆕 New |
| 8 | Memory & Long-Running Workflows | 12 | 🆕 New |
| 9 | Evaluating & Securing Agents | 11 | 🆕 New |
| 10 | Agentic System Design | 10 | 🆕 New |
| 11 | (Additional planning) | 10+ | 🆕 Optional |
| **TOTAL** | | **~140** | **14 modules** |

---

## ✅ SUCCESS CHECKLIST

Before → After → Verify:

- [ ] AI Engineer title updated to "...Generative & Agentic..."
- [ ] 32 modules total (18 + 14)
- [ ] Part 4 has 10+ modules
- [ ] Old URL redirects: `/item/agentic-ai-engineer` → `/item/ai-engineer`
- [ ] Database: User orders preserved
- [ ] npm test passes
- [ ] npm run test:e2e passes
- [ ] Navigation works (no dead links)
- [ ] Git commit made
- [ ] Documentation updated

---

## 🚀 EXECUTION STEPS (8 STEPS)

**1. Pre-flight (10 min)**
```bash
npm run backup
npm test
# Record baseline
```

**2. Update Metadata (20 min)**
Edit `content/courses/ai-engineer/course.json`:
- Title: "AI Engineer: Generative & Agentic Systems"
- Tagline: "Master GenAI + agents + deployment"
- Update outcomes to include agentic systems

**3. Restructure Modules (45 min)**
Reorganize 32 modules into 6 parts:
- Part 1: Foundations (keep as is)
- Part 2: Core GenAI (keep as is)
- Part 3: RAG (add evaluation lesson)
- Part 4: Agents (ADD 14 new modules)
- Part 5: Deploy (keep as is)
- Part 6: Capstone (keep as is)

**4. Archive Courses (15 min)**
```bash
mv content/courses/agentic-ai-engineer content/_archive/courses/
mv content/courses/rag-engineering content/_archive/courses/
```
Add redirects in `server/catalog.js` and `server/access.js`

**5. Update References (20 min)**
- Update roadmaps.json (replace course IDs)
- Update CONTENT_GUIDE.md (new structure)
- Update catalog texts

**6. Testing (30 min)**
```bash
npm test         # Must pass
npm run test:e2e # Must pass
# Manual checks: redirect works, nav works
```

**7. Documentation (15 min)**
- Create HANDBOOK_MERGE_DECISIONS.md
- Update README.md, CHANGELOG.md

**8. Final Commit (10 min)**
```bash
git add -A
git commit -m "Merge Agentic AI Engineer into AI Engineer

- Restructured into 6 parts (32 modules)
- Integrated 15 agentic topics into Part 4
- Soft-archived agentic-ai-engineer, rag-engineering
- Preserved all user orders via redirects
- All tests pass ✓"
```

---

## 🔄 DATA PRESERVATION

**How User Data is Preserved:**

```
User bought "agentic-ai-engineer"
            ↓
Order stored: { user_id: 123, course_id: 'agentic-ai-engineer' }
            ↓
After merge: Redirect mapping exists
            ↓
System: "agentic-ai-engineer? → redirect to ai-engineer"
            ↓
User gets access to: AI Engineer (all 6 parts including Part 4)
            ↓
Result: ✓ Zero data loss, seamless upgrade
```

---

## ⚠️ WHAT NOT TO DO

❌ Delete anything permanently  
❌ Rename course ID (keeps as `ai-engineer` for backward compatibility)  
❌ Change existing lesson content (structure only)  
❌ Run without backup (do `npm run backup` first)  
❌ Forget to test (run `npm test` after each step)  
❌ Commit without verification (check all success criteria)

---

## ✓ WHAT TO DO

✅ Read [HANDBOOK_MERGE_PROMPT.md](./HANDBOOK_MERGE_PROMPT.md) for full steps  
✅ Back up before starting: `npm run backup`  
✅ Follow steps 1-8 in order  
✅ Test after each major step  
✅ Verify all 10 success criteria  
✅ Commit with detailed message  
✅ Record decisions in HANDBOOK_MERGE_DECISIONS.md

---

## 📚 DOCUMENTATION CHAIN

1. **This file** (Quick reference) ← You are here
2. **HANDBOOK_MERGE_SUMMARY.md** (1-page executive summary)
3. **HANDBOOK_MERGE_ASSESSMENT.md** (Full analysis + metrics)
4. **HANDBOOK_MERGE_PROMPT.md** (Step-by-step execution guide)
5. **HANDBOOK_MERGE_VISUAL.txt** (Before/after structure)
6. **HANDBOOK_MERGE_DECISIONS.md** (Created during execution)

---

## 🎯 NAMING OPTIONS

### Option A: RECOMMENDED
**Title:** "AI Engineer: Generative & Agentic Systems"  
**Tagline:** "Master GenAI: from Python and RAG to building autonomous agents"

### Option B: Shorter
**Title:** "AI Engineer (GenAI & Agents)"  
**Tagline:** "Complete path: Python → GenAI → RAG → Agents → Production"

### Option C: Emphasis Progression
**Title:** "Full-Stack AI Engineer"  
**Tagline:** "Build complete AI systems: from code to production agents"

**Recommendation:** Use Option A (most descriptive for search/discovery)

---

## 🆘 TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Tests fail | Check JSON syntax in course.json (missing commas) |
| Old URL shows 404 | Verify COURSE_REDIRECTS in catalog.js |
| Modules missing | Check course.json modules array isn't truncated |
| Redirect not working | Verify both catalog.js AND access.js have redirects |
| Navigation broken | Check content references in roadmaps.json |
| Database issues | Make sure backup was run before changes |

**Quick rollback:** `git reset --hard HEAD~1` (goes back to before merge)

---

## 💡 KEY INSIGHTS

✓ **Why Merge?**
- Agentic is currently 99% empty (shows incomplete to users)
- RAG content already in AI Engineer (duplication)
- One clear learning path > 3 separate handbooks
- Structural change only (no lesson rewrite needed)

✓ **Why Soft Delete?**
- Zero data loss (old orders/progress preserved)
- Easy rollback if needed (git reset)
- Reversible at any time
- Redirects handle migration seamlessly

✓ **Why 6 Parts?**
- Psychological progression (clear journey)
- Placement checks let learners skip parts
- Each part is self-contained but sequential
- Easier to explain: "Start Part 1 or take quiz"

✓ **Why Now?**
- AI Engineer is complete (stable base)
- Agentic is barely started (time to integrate)
- RAG content exists (no duplication)
- Merge is low-risk structural task

---

## 📞 HELP & SUPPORT

**Where to get help:**
1. See "TROUBLESHOOTING" section above
2. Check HANDBOOK_MERGE_PROMPT.md "IF YOU GET STUCK"
3. Review git diff to see what changed: `git diff HEAD~1`
4. Rollback and try again: `git reset --hard HEAD~1`

**Everything is designed to be reversible.**

---

## ✨ SUCCESS LOOKS LIKE

After completing the merge:
- ✓ Homepage shows "AI Engineer: Generative & Agentic Systems"
- ✓ Course lists 32 modules across 6 visible parts
- ✓ Part 4 (Agents) has 10+ modules
- ✓ Part 1 → Part 6 creates clear learning path
- ✓ Old course IDs still work (redirects)
- ✓ User orders/progress unchanged
- ✓ All tests pass
- ✓ Navigation updated
- ✓ Documentation complete

**Estimated time: 2.5-3 hours** | **Complexity: Moderate** | **Risk: LOW ✓**

---

**Ready to execute?** → Open [HANDBOOK_MERGE_PROMPT.md](./HANDBOOK_MERGE_PROMPT.md) and follow steps 1-8.

Generated: 2024-12-04 | v1.0
