# Handbook Merge: Executive Summary

## 📊 Quick Metrics

| Metric | Value |
|--------|-------|
| **Effort Required** | 2.5-3 hours |
| **Complexity** | Moderate |
| **Risk Level** | LOW ✓ |
| **User Data Loss** | 0 ✓ |
| **New Topics to Add** | 15 modules |
| **Completion Time Estimate** | 2.5-3 hours |

---

## 🎯 Goal

**Merge three handbooks into ONE:**
- ✓ AI Engineer (Complete, 18 modules, 100+ lessons)
- ⏳ Agentic AI Engineer (Nearly empty, 1% complete, 15 planned modules)
- ⏳ RAG Engineer (Separate, 12 modules - but content exists in AI Engineer)

**Result:** One powerful "AI Engineer: Generative & Agentic Systems" handbook with 6 learning paths

---

## 📈 Before vs. After

### BEFORE MERGE
```
7 Courses:
├── Python for AI (Free)
├── Prompt Engineering (Free)
├── AI Engineer ..................... ✓ COMPLETE (18 modules)
├── Agentic AI Engineer ............. ⏳ INCOMPLETE (1%, barely started)
├── RAG Engineer .................... ✓ COMPLETE (12 modules, separate)
├── Forward Deployed Engineer ....... ⏳ NOT STARTED
└── AI Product Management ........... ⏳ NOT STARTED

Problem: 
- Agentic AI is 99% empty; learners see incomplete course
- RAG content exists in both places (duplication)
- Unclear learning path: should I take AI Eng or Agentic?
```

### AFTER MERGE
```
7 Courses:
├── Python for AI (Free)
├── Prompt Engineering (Free)
├── AI Engineer: Generative & Agentic Systems ... ✓✓✓ MEGA HANDBOOK
│   ├─ PART 1: Foundations (4 modules)
│   ├─ PART 2: Core GenAI Concepts (5 modules)
│   ├─ PART 3: Retrieval-Augmented Generation (3 modules)
│   ├─ PART 4: Agentic AI Systems (10 modules) ← NEW from Agentic AI
│   ├─ PART 5: Deployment & Operations (3 modules)
│   └─ PART 6: Capstone & Projects (2 modules)
│       Total: 32 modules (18 existing + 14 new)
├── Forward Deployed Engineer ....... ⏳ NOT STARTED
└── AI Product Management ........... ⏳ NOT STARTED

Benefit:
✓ Clear learning path: start → finish
✓ Agentic content integrated, not scattered
✓ No duplication (RAG in one place)
✓ Learners see complete, structured handbook
✓ All existing user data preserved (soft delete)
```

---

## 📋 What Gets Changed

### Files to Modify (5 files)
1. `content/courses/ai-engineer/course.json` - **Restructure modules** (45 min)
2. `server/catalog.js` - **Remove archived courses** (10 min)
3. `server/access.js` - **Add redirect logic** (10 min)
4. `docs/CONTENT_GUIDE.md` - **Document new structure** (5 min)
5. `README.md`, `CHANGELOG.md` - **Update docs** (5 min)

### Directories to Archive (Soft Delete)
1. `content/courses/agentic-ai-engineer/` → `content/_archive/courses/agentic-ai-engineer/`
2. `content/courses/rag-engineering/` → `content/_archive/courses/rag-engineering/`

**Nothing deleted; nothing lost.**

---

## 🔄 Data Preservation (Most Important)

### Database: What Happens to User Data?

| Item | Current | After Merge | Status |
|------|---------|------------|--------|
| Orders for agentic-ai-engineer | In DB | Still in DB | ✓ Preserved |
| Orders for rag-engineering | In DB | Still in DB | ✓ Preserved |
| Progress/bookmarks | In DB | Still in DB | ✓ Preserved |
| Access to old course IDs | Broken | Redirected | ✓ Fixed |

### How Redirect Works
```
User bought "agentic-ai-engineer" (order in DB)
                    ↓
User logs in → Dashboard checks hasAccess('agentic-ai-engineer')
                    ↓
System: "agentic-ai-engineer? → Redirect to ai-engineer"
                    ↓
System checks: hasAccess('ai-engineer') ← YES (from redirect)
                    ↓
User sees: AI Engineer handbook with all parts including Part 4 (Agents)
                    ↓
User can learn: Foundations → GenAI → RAG → AGENTS ← NEW! → Deploy
```

**Result:** Zero data loss. Users with old course IDs automatically get access to merged course.

---

## 🏗️ New Structure: AI Engineer as a 6-Part Journey

```
┌─────────────────────────────────────────────────────────────────┐
│  AI Engineer: Generative & Agentic Systems (Beginner to Expert)  │
│  "Master GenAI: from Python to autonomous agents in production"  │
└─────────────────────────────────────────────────────────────────┘

PART 1: FOUNDATIONS
├─ Python Basics for GenAI (50 lessons)
├─ NumPy Essentials (15 lessons)
├─ Pandas for Data Work (18 lessons)
└─ GenAI with Python (20 lessons)
   Purpose: Everyone starts here (or takes placement check)

PART 2: CORE GENAI CONCEPTS
├─ Prompt & Context Engineering (20 lessons)
├─ ML & Deep Learning Foundations (25 lessons)
├─ Fine-tuning with LoRA & QLoRA (18 lessons)
├─ Vector Embeddings & Similarity (15 lessons)
└─ Responsible & Secure AI (12 lessons)
   Purpose: Understand the science behind systems

PART 3: RETRIEVAL-AUGMENTED GENERATION
├─ RAG with Plain Python (20 lessons)
├─ Advanced RAG Architectures (18 lessons)
└─ Evaluating GenAI Systems (15 lessons)
   Purpose: Build systems where LLM cites sources

PART 4: AGENTIC AI SYSTEMS ← NEW CONTENT
├─ What Makes Software an Agent? (11 lessons)
├─ Tool Calling from Scratch (12 lessons)
├─ LangGraph Essentials (15 lessons)
├─ LangGraph Advanced Patterns (14 lessons)
├─ Multi-Agent Systems (13 lessons)
├─ Model Context Protocol (MCP) (10 lessons)
├─ Agents with Google ADK (10 lessons)
├─ Memory & Long-Running Workflows (12 lessons)
├─ Evaluating & Securing Agents (11 lessons)
└─ Agentic System Design Case Studies (10 lessons)
   Purpose: Build autonomous systems safely

PART 5: DEPLOYMENT & OPERATIONS
├─ FastAPI Mastery (20 lessons)
├─ LLMOps: Operating AI in Production (18 lessons)
└─ AI-Powered Development with Cursor (10 lessons)
   Purpose: Ship to production, monitor, improve

PART 6: CAPSTONE & PROJECTS
├─ AI Projects: GenAI & RAG (15 lessons)
└─ Capstone: Build an Autonomous Agent (12 lessons)
   Purpose: Real-world integration
```

**Learner Journeys:**
- 🟢 **Beginner Coder** → Full path (Part 1 → 6)
- 🟡 **Experienced Dev** → Placement check → Start at Part 2
- 🔴 **ML Engineer** → Placement check → Start at Part 3
- 🟣 **Agent Enthusiast** → Placement check → Focus Parts 4-5

---

## 📊 Module Count

| Part | Before | After | Added |
|------|--------|-------|-------|
| Part 1: Foundations | 4 | 4 | — |
| Part 2: Core GenAI | 5 | 5 | — |
| Part 3: RAG | 2 | 3 | +1 |
| Part 4: Agents | — | 10 | +10 (NEW) |
| Part 5: Deployment | 3 | 3 | — |
| Part 6: Capstone | 2 | 2 | — |
| **TOTAL** | **18** | **32** | **+14** |

---

## ⏱️ Time Breakdown

| Phase | Time | What |
|-------|------|------|
| 1. Pre-flight | 10 min | Backup, test baseline, check user data |
| 2. Update metadata | 20 min | Rename handbook, update title/tagline/outcomes |
| 3. Restructure modules | 45 min | 6 parts, 32 modules, section headers |
| 4. Archive courses | 15 min | Move dirs, add redirects, update catalog |
| 5. Update references | 20 min | Navigation, roadmaps, documentation |
| 6. Testing | 30 min | Unit tests, E2E tests, manual checks |
| 7. Documentation | 15 min | Merge decisions, changelog, README |
| 8. Final verification | 10 min | Commit, cleanup |
| **TOTAL** | **2.5-3 hours** | Full merge |

---

## ✅ Success Checklist

After completing the merge, verify:

- [ ] AI Engineer shows as "AI Engineer: Generative & Agentic Systems"
- [ ] Course has 32 modules across 6 parts
- [ ] Part 4 has 10 agentic modules listed
- [ ] Old URL (`/item/agentic-ai-engineer`) redirects without 404
- [ ] Database: User orders for archived courses still grant access
- [ ] All tests pass: `npm test` ✓, `npm run test:e2e` ✓
- [ ] Navigation updated (no dead links to removed courses)
- [ ] Roadmaps updated (no broken course references)
- [ ] Documentation complete (README, CHANGELOG, CONTENT_GUIDE)
- [ ] Git commit made with full summary
- [ ] No server running at end

---

## 📚 Two Companion Documents

This summary references two detailed guides:

1. **[HANDBOOK_MERGE_ASSESSMENT.md](./HANDBOOK_MERGE_ASSESSMENT.md)** (20 KB)
   - Full effort analysis
   - Current state details
   - Detailed module breakdown
   - Database impact analysis
   - Long version of the prompt below

2. **[HANDBOOK_MERGE_PROMPT.md](./HANDBOOK_MERGE_PROMPT.md)** (25 KB)
   - Step-by-step execution guide
   - Code snippets ready to copy-paste
   - File-by-file changes
   - Rollback instructions
   - Troubleshooting section

---

## 🚀 Next Steps

### Option 1: Execute Now
1. Read [HANDBOOK_MERGE_PROMPT.md](./HANDBOOK_MERGE_PROMPT.md)
2. Follow Step 1-8 in order
3. Verify success criteria
4. Done! (2.5-3 hours)

### Option 2: Review First
1. Read [HANDBOOK_MERGE_ASSESSMENT.md](./HANDBOOK_MERGE_ASSESSMENT.md) for full details
2. Approve the structure and naming
3. Schedule execution window
4. Execute when ready

### Option 3: Customize
- Want different handbook name? → Update in Step 2 of prompt
- Want different module grouping? → Adjust Part 1-6 structure
- Want to keep rag-engineering separate? → Skip archiving that course

---

## 💡 Key Points

✓ **Low Risk:** Soft delete means nothing is permanently lost  
✓ **Zero Data Loss:** All user orders, progress, bookmarks preserved  
✓ **Clear Path:** 6-part structure gives learners a clear journey  
✓ **Flexible:** Placement checks let experienced learners skip parts  
✓ **Scalable:** New agentic modules can be added incrementally  
✓ **Testable:** Existing test suite validates everything  

---

## ❓ FAQ

**Q: Will existing AI Engineer students lose access?**  
A: No. All existing orders preserved. They see the same content plus new Part 4 (Agents).

**Q: What about users who bought agentic-ai-engineer?**  
A: They get access to the full merged AI Engineer, including all 6 parts.

**Q: Can I undo this if something goes wrong?**  
A: Yes. `git reset --hard HEAD~1` rolls back instantly with no data loss.

**Q: When do we write the actual lessons for Part 4?**  
A: This merge just sets up the structure. Lesson writing happens in separate content rounds (1-2 hours per module).

**Q: Will old URLs break?**  
A: No. Redirect mapping ensures `/item/agentic-ai-engineer` → `/item/ai-engineer` works seamlessly.

**Q: Do we have to soft-delete rag-engineering?**  
A: Optional. If you want to keep it as a separate "Deep Dive" course, you can. But since the content is in AI Engineer already, archiving removes duplication.

---

## 📞 Support

If you encounter issues:
1. Check "IF YOU GET STUCK" section in [HANDBOOK_MERGE_PROMPT.md](./HANDBOOK_MERGE_PROMPT.md)
2. Review error message against troubleshooting section
3. Run `npm test` to identify the problem
4. Use rollback if needed: `git reset --hard HEAD~1`

**Everything is designed to be reversible. Take your time and verify at each step.**

---

Generated: 2024-12-04  
Handbook Merge Task v1.0
