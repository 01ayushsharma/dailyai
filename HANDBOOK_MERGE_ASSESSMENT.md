# Handbook Merger Assessment: Agentic AI Engineer + AI Engineer

## Executive Summary

**Effort Level: MODERATE (3-4 hours for full implementation)**

**Topics to Add: 15-18 new modules from Agentic AI Engineer into AI Engineer**

---

## Current State Analysis

### AI Engineer Handbook (COMPLETE)
**Status:** Fully written with 18 modules  
**Course ID:** `ai-engineer`  
**Price:** Paid  
**Level:** Beginner  
**Current Modules:**

1. `python-genai-basics` - Python Basics for GenAI
2. `gen-ai-with-python` - GenAI with Python
3. `prompt-engineering-essentials` - Prompt Engineering Essentials
4. `python-genai-basics` - Building AI Chatbots
5. `ml-dl-foundations` - ML & DL Foundations
6. `llm-evaluations` - LLM Evaluations
7. `responsible-ai` - Responsible AI
8. `rag-with-plain-python` - RAG with Plain Python
9. `advanced-rag` - Advanced RAG
10. `vector-embeddings` - Vector Embeddings
11. `fine-tuning-with-lora-qlora` - Fine-tuning with LoRA/QLoRA
12. `fastapi-mastery` - FastAPI Mastery
13. `llmops` - LLMOps
14. `mastering-cursor` - Mastering Cursor
15. `numpy` - NumPy
16. `pandas` - Pandas
17. `projects-genai-development-with-pure-python` - Projects

**Current Outcomes:** Covers Python, data, ML, deep learning, fine-tuning, FastAPI, and LLMOps

---

### Agentic AI Engineer Handbook (INCOMPLETE - 1% complete)
**Status:** Just started, only 2 modules begun  
**Course ID:** `agentic-ai-engineer`  
**Price:** Paid  
**Level:** Advanced  
**Current Progress:**

✓ **Partial Modules:**
1. `agent-placement` - Where Should You Start? (placement check only)
2. `agents-defined` - What Makes Software an Agent (started, not complete)

✗ **Planned Modules (Not Written):**
3. `tool-calling` - Tool Calling from Scratch
4. `langgraph` - LangGraph Workflows
5. `langgraph-agentic-patterns` - LangGraph Advanced Patterns
6. `multi-agent-systems` - Multi-Agent Systems
7. `mcp-protocol` - Model Context Protocol (MCP)
8. `google-adk-agents` - Agents with Google ADK
9. `memory-long-running` - Memory and Long-Running Workflows
10. `evaluating-agents` - Evaluating and Securing Agents
11. `agentic-system-design` - Agentic System Design Case Studies
12. `agent-deployment` - Deploying Agents to Production
13. `agent-capstone` - Capstone Project

**Current Outcomes:** Agents, Tool calling, LangGraph, MCP, Evaluation

**Completion Status:** Only "Agent, workflow or chatbot?" definitions started; nearly entire curriculum unwritten

---

### RAG Engineering Handbook (STATUS QUO)
**Status:** Complete but separate  
**Course ID:** `rag-engineering`  
**Price:** Paid  
**Level:** Advanced  
**Modules:** 12-13 modules covering retrieval, embeddings, vector DBs, hybrid search, etc.

**Note:** RAG content already in `ai-engineer` as 2 modules (`rag-with-plain-python`, `advanced-rag`). Standalone `rag-engineering` is a deeper, production-focused repeat.

---

## Proposed Merge Strategy

### Option A: Merge Agentic INTO AI Engineer (RECOMMENDED)

**New AI Engineer Structure:**

```
AI Engineering: Building GenAI and Agentic Systems
(Tagline: "Master Python, data, GenAI systems, agents, and deploy to production")
(Level: Beginner → Intermediate → Advanced progression)

PART 1: FOUNDATIONS (New Learners Start Here)
├── python-genai-basics
├── numpy
├── pandas
├── gen-ai-with-python

PART 2: CORE GENAI CONCEPTS
├── prompt-engineering-essentials
├── ml-dl-foundations
├── fine-tuning-with-lora-qlora
├── vector-embeddings
├── responsible-ai

PART 3: BUILDING SYSTEMS (RAG & Retrieval)
├── rag-with-plain-python
├── advanced-rag
├── llm-evaluations

PART 4: AGENTIC AI (New - from agentic-ai-engineer)
├── agents-defined (WHAT: Agent vs workflow vs chatbot)
├── tool-calling (HOW: Tool use from scratch)
├── langgraph (LANGGRAPH: Workflows & patterns)
├── multi-agent-systems (SCALING: Multi-agent coordination)
├── mcp-protocol (MCP: Model Context Protocol)
├── google-adk-agents (FRAMEWORKS: Google ADK agents)
├── memory-long-running (STATE: Memory & persistence)
├── evaluating-agents (TESTING: Evaluation & security)
├── agentic-system-design (PRODUCTION: Real case studies)
├── agent-deployment (OPS: Deployment patterns)

PART 5: DEPLOYMENT & OPERATIONS
├── fastapi-mastery
├── llmops
├── mastering-cursor

PART 6: CAPSTONE & PRACTICE
├── projects-genai-development-with-pure-python
├── agentic-capstone (AGENTIC: Capstone from agentic-ai-engineer)
```

---

## Detailed Topic Addition Breakdown

### New Topics to Add from Agentic AI Engineer: **15 Topics**

| # | Module ID | Title | Status | Effort | Notes |
|---|-----------|-------|--------|--------|-------|
| 1 | agents-defined | What Makes Software an Agent | Partial (20%) | Medium | Finish the existing skeleton |
| 2 | tool-calling | Tool Calling from Scratch | ⭕ New | Medium | Build from spec |
| 3 | langgraph-basics | LangGraph Essentials | ⭕ New | High | Complex framework, deep content |
| 4 | langgraph-advanced | LangGraph Advanced Patterns | ⭕ New | High | Branches, loops, human-in-loop |
| 5 | multi-agent-systems | Multi-Agent Systems | ⭕ New | High | Coordination, routing, consensus |
| 6 | mcp-protocol | Model Context Protocol (MCP) | ⭕ New | Medium | Protocol walkthrough, examples |
| 7 | google-adk-agents | Agents with Google ADK | ⭕ New | Medium | Framework comparison, examples |
| 8 | memory-workflows | Memory & Long-Running Workflows | ⭕ New | High | Checkpoints, persistence, recovery |
| 9 | evaluating-agents | Evaluating & Securing Agents | ⭕ New | Medium | Testing frameworks, security gates |
| 10 | system-design | Agentic System Design Case Studies | ⭕ New | Medium | Real examples, decision trees |
| 11 | agent-deployment | Deploying Agents to Production | ⭕ New | Medium | Infrastructure, monitoring |
| 12 | agent-monitoring | Agent Monitoring & Observability | ⭕ New | Low | Could reuse from LLMOps |
| 13 | agentic-capstone | Agentic AI Capstone Project | ⭕ New | High | End-to-end project |
| 14 | CrewAI-essentials | CrewAI Framework (Optional Deep Dive) | ⭕ New | Low | Alternative to LangGraph |
| 15 | Building-Custom-Agents | Building Custom Agents (Optional) | ⭕ New | Medium | Advanced patterns |

**Total New Modules: 15**  
(14 high-impact core + 1 optional capstone + optional deep dives)

---

## Effort Breakdown

### Phase 1: Structural Changes (1-1.5 hours)
- [ ] Rename `ai-engineer` to `full-stack-ai-engineer` OR `AI Engineer: Generative & Agentic Systems`
- [ ] Update `course.json` metadata (title, tagline, level, tags, outcomes)
- [ ] Restructure modules into 6 parts with section headers
- [ ] Update course.order if needed in catalog
- [ ] Add progression metadata (Part 1-6 sequencing)

### Phase 2: Module Integration (1.5-2 hours)
- [ ] Copy/reorganize existing `agentic-ai-engineer` modules into `ai-engineer`
- [ ] Update all lesson markdown links and references
- [ ] Consolidate duplicate content (e.g., agent basics that might overlap with tool-calling)
- [ ] Verify no broken cross-references
- [ ] Update `course.json` chapters structure

### Phase 3: Content Completion (1-1.5 hours for framework)
- [ ] Finish partial `agents-defined` module
- [ ] Create skeleton + outline for 14 remaining modules
- [ ] (Actual lesson writing happens in separate content rounds)

### Phase 4: Soft Deletion (0.5 hours)
- [ ] Archive `agentic-ai-engineer` → `_archive/courses/agentic-ai-engineer/`
- [ ] Archive `rag-engineering` → `_archive/courses/rag-engineering/` (content merged into AI Engineer)
- [ ] Update redirect mapping in `server/access.js` and `server/catalog.js`
- [ ] Update sitemap to remove archived courses
- [ ] Run database query to preserve user entitlements for archived courses

### Phase 5: Testing & Validation (0.5-1 hour)
- [ ] Update `server/catalog.js` course listing and pricing
- [ ] Test redirect mappings for archived course URLs
- [ ] Verify no broken links in navigation
- [ ] Update course listing pages
- [ ] Run `npm test` to ensure no breaking changes

### Phase 6: Documentation (0.5 hours)
- [ ] Update `docs/CONTENT_GUIDE.md` with new handbook structure
- [ ] Create `HANDBOOK_MERGE_DECISIONS.md` with all choices made
- [ ] Update `README.md` and `CHANGELOG.md`
- [ ] Record affected user data in migration notes

---

## Impact Analysis

### Database Queries to Run (before changes)
```sql
-- Find users with agentic-ai-engineer entitlements
SELECT COUNT(*), course_id FROM orders WHERE course_id = 'agentic-ai-engineer' GROUP BY course_id;

-- Find users with rag-engineering entitlements  
SELECT COUNT(*), course_id FROM orders WHERE course_id = 'rag-engineering' GROUP BY course_id;

-- Find progress data for archived courses
SELECT COUNT(*), course_id FROM progress WHERE course_id IN ('agentic-ai-engineer', 'rag-engineering');

-- Find bookmarks/ratings in archived courses
SELECT COUNT(*), course_id FROM chapter_state WHERE course_id IN ('agentic-ai-engineer', 'rag-engineering');
```

### Files to Modify

| File | Change | Impact |
|------|--------|--------|
| `server/catalog.js` | Remove `agentic-ai-engineer`, `rag-engineering` from course list | Medium |
| `server/access.js` | Add redirect logic: archive → target course | Medium |
| `server/store.js` | Query entitlements: check redirects | Low |
| `docs/CONTENT_GUIDE.md` | Add new handbook structure | Low |
| `content/courses/ai-engineer/course.json` | Merge modules, restructure | High |
| `content/courses/_archive/` | Move archived courses here | Low |
| Various lesson files | Update cross-references | Low |
| Test fixtures | Update expected course lists | Low |

### Breaking Changes: NONE (with soft deletion)
- Old URLs redirect to new course
- User entitlements preserved and auto-mapped
- No data loss

---

## Handbook Naming Options

### Current State
- `ai-engineer` → `agentic-ai-engineer` → `rag-engineering` (3 separate handbooks)

### Option A: Combined Single Handbook (RECOMMENDED)
**Course ID:** `ai-engineer` (keep same for backward compatibility)  
**New Title:** `AI Engineer: Generative & Agentic Systems`  
**Tagline:** `"Master generative AI: from Python and RAG to building autonomous agents and deploying to production"`  
**Level:** Beginner (Part 1-2) → Intermediate (Part 3-4) → Advanced (Part 5-6)

### Option B: Rename to Emphasize Progression
**Course ID:** `full-stack-ai-engineer`  
**New Title:** `Full-Stack AI Engineer`  
**Tagline:** `"Build complete AI systems: from Python to data, GenAI, RAG, agents, and production LLMOps"`  

### Option C: Keep Modular, Make Clear Progression
**Course ID:** `ai-engineer`  
**New Title:** `AI Engineer (Generative & Agentic)`  
**Add field:** `"prerequisite": null` (no prerequisites; progression is internal)

---

## Soft Deletion Strategy

### Before Deletion
```javascript
// In server/access.js, map archived courses to their new homes:
const COURSE_REDIRECTS = {
  'agentic-ai-engineer': 'ai-engineer',    // All agentic content now in AI Engineer
  'rag-engineering': 'ai-engineer',        // RAG modules already in AI Engineer Part 3
};
```

### Archive Action
```bash
# Move directories (no delete):
mv content/courses/agentic-ai-engineer content/_archive/courses/agentic-ai-engineer
mv content/courses/rag-engineering content/_archive/courses/rag-engineering

# Remove from catalog (but keep redirect logic)
# in server/catalog.js: filter out archived course ids before returning catalog
```

### User Impact
- ✓ Existing orders/progress preserved in database
- ✓ URLs still work (redirects)
- ✓ No lost data
- ✓ Users automatically see merged course in dashboard

---

## Implementation Prompt

```markdown
# Merge Agentic AI Engineer into AI Engineer Handbook

## Scope
Combine "Agentic AI Engineer" and "AI Engineer" handbooks into one comprehensive handbook.
Soft-archive "Agentic AI Engineer" and "RAG Engineer" courses (preserve user data).

## Instructions

### Phase 1: Backup & Validation (5 min)
1. Run `npm run backup`
2. Run database query (see HANDBOOK_MERGE_ASSESSMENT.md):
   - Count orders/progress for 'agentic-ai-engineer' and 'rag-engineering'
   - Record results in HANDBOOK_MERGE_DECISIONS.md
3. Run `npm test` and record baseline results

### Phase 2: Structure (30 min)
1. Open `content/courses/ai-engineer/course.json`
2. Update metadata:
   - Title: "AI Engineer: Generative & Agentic Systems"
   - Tagline: "Master generative AI: from Python and RAG to building autonomous agents and deploying to production"
   - Level: Keep as "Beginner" (progression internal via Part 1-6)
   - Add tags: "Agents", "LangGraph", "MCP", "Autonomous Systems"
3. Restructure modules into 6 parts (see HANDBOOK_MERGE_ASSESSMENT.md):
   - PART 1: Foundations (python-genai-basics, numpy, pandas, gen-ai-with-python)
   - PART 2: Core GenAI (prompt-engineering-essentials, ml-dl-foundations, fine-tuning, vector-embeddings, responsible-ai)
   - PART 3: RAG & Retrieval (rag-with-plain-python, advanced-rag, llm-evaluations)
   - PART 4: Agentic AI (agents-defined, tool-calling, langgraph, multi-agent-systems, mcp-protocol, google-adk-agents, memory-workflows, evaluating-agents, system-design, agent-deployment)
   - PART 5: Deployment (fastapi-mastery, llmops, mastering-cursor)
   - PART 6: Capstone (projects, agentic-capstone)
4. Add chapter-level sections:
   ```json
   {
     "id": "part-4-agentic-systems",
     "title": "PART 4: Agentic AI",
     "description": "Build autonomous agents with tool calling, LangGraph, MCP, and production safety",
     "lessons": []
   }
   ```

### Phase 3: Merge Modules (45 min)
1. Copy agentic-ai-engineer modules into ai-engineer:
   - `agents-defined/` - exists, needs completion
   - Create skeletons for: tool-calling, langgraph*, multi-agent-systems, mcp-protocol, google-adk-agents, memory-workflows, evaluating-agents, system-design, agent-deployment
2. Update `course.json` modules array:
   - Keep 1-17 existing modules
   - Add agentic modules at index 18+ in correct order
   - Set `planned-lessons` for new modules (estimation from HANDBOOK_MERGE_ASSESSMENT.md)
3. For each new module, create minimal structure:
   ```json
   {
     "id": "tool-calling",
     "title": "Tool Calling from Scratch",
     "description": "Build function calling from first principles",
     "plannedLessons": 12,
     "chapters": []
   }
   ```

### Phase 4: Archive Courses (20 min)
1. Create `content/_archive/courses/` if it doesn't exist
2. Move (don't delete):
   ```bash
   mv content/courses/agentic-ai-engineer content/_archive/courses/
   mv content/courses/rag-engineering content/_archive/courses/
   ```
3. In `server/catalog.js`:
   - Add redirect mapping:
     ```javascript
     const COURSE_REDIRECTS = {
       'agentic-ai-engineer': 'ai-engineer',
       'rag-engineering': 'ai-engineer'
     };
     ```
   - Filter out archived courses before returning catalog
4. In `server/access.js`:
   - Update `hasAccess()` to check redirects:
     ```javascript
     const targetCourse = COURSE_REDIRECTS[courseId] || courseId;
     // Check access for targetCourse instead
     ```

### Phase 5: Update References (15 min)
1. Update `docs/CONTENT_GUIDE.md`:
   - Add new handbook structure
   - Remove agentic-ai-engineer section
2. Update roadmaps.json:
   - Replace agentic-ai-engineer references with ai-engineer
   - Remove rag-engineering references (content in ai-engineer now)
3. Update cheat sheet mappings in catalog.js

### Phase 6: Testing & Validation (30 min)
1. Run `npm test` - all tests must pass
2. Manual checks:
   - Open http://localhost:3000/#/item/ai-engineer - verify updated title and all modules listed
   - Open old URL: http://localhost:3000/#/item/agentic-ai-engineer - should redirect to ai-engineer
   - Check database: orders with agentic-ai-engineer should still grant access to ai-engineer
   - Run navigation tests (mobile + desktop)
3. Run `npm run test:e2e` - verify no broken navigation

### Phase 7: Documentation (15 min)
1. Create `docs/HANDBOOK_MERGE_DECISIONS.md`:
   - Decision log of all structural choices
   - Database impact analysis
   - Redirect mapping details
2. Update `CHANGELOG.md`:
   - Version 1.X.X: Merged Agentic AI Engineer into AI Engineer
   - Archived rag-engineering (content now in AI Engineer Part 3)
   - Database: 0 user entitlements lost (all redirected)
3. Update `README.md` - courses section

### Phase 8: Final Verification (10 min)
1. Stop any running server
2. Run `npm test` once more (3 consecutive passes)
3. Run `npm run test:e2e` with installed browser
4. Final git commit:
   ```
   git add -A
   git commit -m "Merge Agentic AI Engineer into AI Engineer handbook

   - Restructured AI Engineer into 6 parts covering Python, GenAI, RAG, Agents, and Deployment
   - Soft-archived agentic-ai-engineer and rag-engineering courses
   - Preserved all user orders, progress, and entitlements with redirect mapping
   - Updated catalog, navigation, and roadmaps
   - All existing tests pass
   
   Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
   ```

## Effort Summary
- Phase 1 (Backup): 5 min
- Phase 2 (Structure): 30 min
- Phase 3 (Merge Modules): 45 min
- Phase 4 (Archive): 20 min
- Phase 5 (Update References): 15 min
- Phase 6 (Testing): 30 min
- Phase 7 (Documentation): 15 min
- Phase 8 (Final Verification): 10 min

**Total: 2.5-3 hours**

## Success Criteria
- ✅ All existing tests pass
- ✅ All existing AI Engineer modules still present and accessible
- ✅ All 15 agentic modules in structure (content to be written later)
- ✅ Handbook title/tagline updated
- ✅ Old URLs redirect without data loss
- ✅ No user orders/progress deleted
- ✅ Documentation complete
- ✅ No processes running at end
```

---

## Summary Table

| Aspect | Current | After Merge |
|--------|---------|------------|
| **Number of Handbooks** | 7 courses (3 large) | 7 courses (1 mega + 2 archived) |
| **AI Engineer Size** | 18 modules, 100+ lessons | 32 modules, 150+ lessons (planned) |
| **New Topics Added** | — | 15 new agentic modules |
| **User Data Lost** | — | 0 (all redirected & preserved) |
| **Completion Status** | AI Engineer 100%, Agentic 1% | AI Engineer 100%, Agentic 0% → integrated structure ready |
| **Effort** | — | 2.5-3 hours |
| **Implementation Complexity** | — | Moderate (structural, no content rewrite) |

---

## Next Steps

1. **Confirm:** Choose handbook name (Option A/B/C)
2. **Review:** Approve module reorganization structure
3. **Execute:** Use the implementation prompt above
4. **Write Content:** Later rounds add the 15 new agentic modules one by one

