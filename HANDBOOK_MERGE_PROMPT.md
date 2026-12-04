# HANDBOOK MERGE PROMPT
## Merge Agentic AI Engineer into AI Engineer + Soft-Delete Archives

**Start Date:** [TODAY]  
**Effort Estimate:** 2.5-3 hours  
**Risk Level:** LOW (soft deletion, redirects preserved, no content rewrite)

---

## ONE-LINE GOAL

**Consolidate three handbooks (AI Engineer + Agentic AI Engineer + RAG Engineer) into ONE comprehensive "AI Engineer" handbook with 6 learning paths, while preserving all user data through soft archival and redirects.**

---

## WHAT TO DO (Step-by-Step)

### STEP 1: Pre-Flight Check (10 min)
```bash
cd c:\Users\SharmaAy.AP\Downloads\Ayush\ P\DailyAi

# 1. Create a fresh backup
npm run backup

# 2. Check baseline (record output)
npm test 2>&1 | tee test-baseline.txt

# 3. Count affected users (run these in a database client or Node REPL)
# SELECT COUNT(*) FROM orders WHERE course_id = 'agentic-ai-engineer';
# SELECT COUNT(*) FROM orders WHERE course_id = 'rag-engineering';
# Record results in HANDBOOK_MERGE_DECISIONS.md
```

---

### STEP 2: Rename & Update Handbook Metadata (20 min)

**File:** `content/courses/ai-engineer/course.json`

**Replace top-level fields:**
```json
{
  "order": 1,
  "title": "AI Engineer: Generative & Agentic Systems",
  "level": "Beginner",
  "tagline": "Master generative AI: from Python and RAG to building autonomous agents and deploying to production. 6-part progression from foundations to agentic systems.",
  "tags": [
    "Python",
    "GenAI",
    "RAG",
    "Agents",
    "LangGraph",
    "MCP",
    "LLMOps",
    "FastAPI"
  ],
  "outcomes": [
    "Build production-ready LLM applications with Python, data processing, and RAG systems",
    "Design and implement autonomous agents with tool calling, LangGraph, and safety guardrails",
    "Deploy, monitor, and operate AI systems at scale with FastAPI and LLMOps practices",
    "Secure AI systems against injection, poisoning, and access-control vulnerabilities",
    "Make architectural decisions: agent vs. workflow, RAG vs. fine-tuning, in-house vs. hosted"
  ]
}
```

---

### STEP 3: Restructure Modules into 6 Parts (45 min)

**Current:** 18 modules in flat list  
**New:** 32 modules in 6 sequential parts with section headers

**Replace the `"modules"` array entirely with:**

```json
"modules": [
  {
    "id": "part-1-setup",
    "title": "PART 1: Foundations",
    "description": "Python, math, and data wrangling for AI — everything you need to follow the rest.",
    "section": true,
    "chapters": []
  },
  {
    "id": "python-genai-basics",
    "title": "Python Basics for GenAI",
    "description": "Python from installation to classes: values and text, decisions and loops, collections, functions, errors, modules, files, CSV and JSON, and object-oriented design.",
    "plannedLessons": 50,
    "chapters": [
      // ... keep existing chapters from current course.json
    ]
  },
  {
    "id": "numpy",
    "title": "NumPy Essentials",
    "description": "Numerical computing with NumPy: arrays, operations, broadcasting, indexing.",
    "plannedLessons": 15,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "pandas",
    "title": "Pandas for Data Work",
    "description": "Data manipulation, cleaning, and analysis with Pandas: DataFrames, Series, groupby, merging.",
    "plannedLessons": 18,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "gen-ai-with-python",
    "title": "GenAI with Python",
    "description": "Connect to LLMs from Python: API calls, streaming, handling errors, rate limiting.",
    "plannedLessons": 20,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  
  {
    "id": "part-2-core-concepts",
    "title": "PART 2: Core GenAI Concepts",
    "description": "Prompting, ML foundations, fine-tuning, embeddings, and responsible AI — the science behind systems.",
    "section": true,
    "chapters": []
  },
  {
    "id": "prompt-engineering-essentials",
    "title": "Prompt & Context Engineering",
    "description": "How prompts work, few-shot learning, structured output, reasoning techniques, context grounding.",
    "plannedLessons": 20,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "ml-dl-foundations",
    "title": "ML & Deep Learning Foundations",
    "description": "Supervised learning, neural networks, training, evaluation, overfitting — theory and practice.",
    "plannedLessons": 25,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "fine-tuning-with-lora-qlora",
    "title": "Fine-tuning with LoRA & QLoRA",
    "description": "Adapt pre-trained models efficiently: LoRA theory, quantized fine-tuning, evaluation.",
    "plannedLessons": 18,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "vector-embeddings",
    "title": "Vector Embeddings & Similarity",
    "description": "How embeddings work, similarity metrics, dimension reduction, embeddings in RAG.",
    "plannedLessons": 15,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "responsible-ai",
    "title": "Responsible & Secure AI",
    "description": "Bias, fairness, hallucinations, prompt injection, data poisoning, audit trails.",
    "plannedLessons": 12,
    "chapters": [
      // ... keep existing chapters
    ]
  },

  {
    "id": "part-3-retrieval-augmented",
    "title": "PART 3: Retrieval-Augmented Generation",
    "description": "Build systems where the LLM cites its sources — from plain Python to production architectures.",
    "section": true,
    "chapters": []
  },
  {
    "id": "rag-with-plain-python",
    "title": "RAG with Plain Python",
    "description": "Retrieval basics, chunking, vector search, ranking, answer generation, evaluation.",
    "plannedLessons": 20,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "advanced-rag",
    "title": "Advanced RAG Architectures",
    "description": "Hybrid search, re-ranking, query transformation, corrective RAG, production patterns.",
    "plannedLessons": 18,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "llm-evaluations",
    "title": "Evaluating GenAI Systems",
    "description": "Build eval harnesses, measure quality, regression testing, guardrails, approval workflows.",
    "plannedLessons": 15,
    "chapters": [
      // ... keep existing chapters
    ]
  },

  {
    "id": "part-4-agentic-systems",
    "title": "PART 4: Agentic AI Systems",
    "description": "Build autonomous agents: tool calling, workflows, multi-agent systems, agentic patterns, and production safety.",
    "section": true,
    "chapters": []
  },
  {
    "id": "agents-defined",
    "title": "What Makes Software an Agent?",
    "description": "Agent vs. workflow vs. chatbot. Autonomy levels. Decide when to build an agent.",
    "plannedLessons": 11,
    "chapters": [
      {
        "id": "what-counts-as-an-agent",
        "title": "Agent, workflow or chatbot?",
        "lessons": [
          {
            "id": "agent-or-workflow",
            "title": "Agent, workflow, chatbot: where the line actually falls",
            "level": "advanced"
          },
          {
            "id": "autonomy-levels",
            "title": "Five levels of autonomy, and where to stop climbing",
            "level": "advanced"
          },
          {
            "id": "plain-engineering-under-agents",
            "title": "The ordinary engineering underneath",
            "level": "advanced"
          }
        ]
      },
      {
        "id": "talking-to-a-model-from-code",
        "title": "Talking to a model from code",
        "lessons": [
          {
            "id": "model-call-anatomy",
            "title": "What one model call is made of",
            "level": "advanced"
          }
          // ... more existing lessons from agentic-ai-engineer/agents-defined
        ]
      }
    ]
  },
  {
    "id": "tool-calling",
    "title": "Tool Calling from Scratch",
    "description": "Build an agent loop by hand: parsing tool calls, schemas, budgets, stop conditions.",
    "plannedLessons": 12,
    "chapters": []
  },
  {
    "id": "langgraph-essentials",
    "title": "LangGraph Essentials",
    "description": "Nodes, edges, state management, interrupts, graph structure for workflows.",
    "plannedLessons": 15,
    "chapters": []
  },
  {
    "id": "langgraph-advanced",
    "title": "LangGraph Advanced Patterns",
    "description": "Branches, loops, human-in-the-loop, checkpointing, recovery, dynamic graphs.",
    "plannedLessons": 14,
    "chapters": []
  },
  {
    "id": "multi-agent-systems",
    "title": "Multi-Agent Systems",
    "description": "Coordinating multiple agents, routing, consensus, hierarchical design.",
    "plannedLessons": 13,
    "chapters": []
  },
  {
    "id": "mcp-protocol",
    "title": "Model Context Protocol (MCP)",
    "description": "Serving and consuming tools over MCP. Building tool servers.",
    "plannedLessons": 10,
    "chapters": []
  },
  {
    "id": "google-adk-agents",
    "title": "Agents with Google ADK",
    "description": "Building agents with Google AI Development Kit. Comparison with LangGraph.",
    "plannedLessons": 10,
    "chapters": []
  },
  {
    "id": "memory-long-running",
    "title": "Memory & Long-Running Workflows",
    "description": "Checkpoints, persistence, recovery, side effects, idempotency.",
    "plannedLessons": 12,
    "chapters": []
  },
  {
    "id": "evaluating-agents",
    "title": "Evaluating & Securing Agents",
    "description": "Testing frameworks, security gates, permission checks, spending limits, audit trails.",
    "plannedLessons": 11,
    "chapters": []
  },
  {
    "id": "agentic-system-design",
    "title": "Agentic System Design Case Studies",
    "description": "Real-world examples: decision trees, failure patterns, architectural decisions.",
    "plannedLessons": 10,
    "chapters": []
  },

  {
    "id": "part-5-deployment",
    "title": "PART 5: Deployment & Operations",
    "description": "Put it in production: APIs, monitoring, observability, incident response.",
    "section": true,
    "chapters": []
  },
  {
    "id": "fastapi-mastery",
    "title": "FastAPI Mastery",
    "description": "Building APIs: routing, models, validation, async, dependencies, testing.",
    "plannedLessons": 20,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "llmops",
    "title": "LLMOps: Operating AI in Production",
    "description": "Monitoring, logging, evaluation gates, A/B testing, incident response.",
    "plannedLessons": 18,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "mastering-cursor",
    "title": "AI-Powered Development with Cursor",
    "description": "Using AI to code faster: prompting the AI, reviewing suggestions, debugging.",
    "plannedLessons": 10,
    "chapters": [
      // ... keep existing chapters
    ]
  },

  {
    "id": "part-6-capstone",
    "title": "PART 6: Capstone & Projects",
    "description": "Build real systems. Choose your path: GenAI, RAG, or Agentic.",
    "section": true,
    "chapters": []
  },
  {
    "id": "projects-genai-development-with-pure-python",
    "title": "AI Projects: GenAI & RAG",
    "description": "End-to-end projects: chatbots, retrieval systems, production deployment.",
    "plannedLessons": 15,
    "chapters": [
      // ... keep existing chapters
    ]
  },
  {
    "id": "agent-capstone",
    "title": "Capstone: Build an Autonomous Agent",
    "description": "Design and deploy an agent: tool design, evaluation, deployment, monitoring.",
    "plannedLessons": 12,
    "chapters": []
  }
]
```

**Key changes:**
- Added 15 new modules from agentic-ai-engineer
- Grouped into 6 parts with section headers
- Updated descriptions to reflect combined scope
- Updated outcomes to cover all 3 handbooks
- Kept all existing lesson structure for current 18 modules

---

### STEP 4: Archive Courses (Soft Delete) (15 min)

**Command 1: Move directories**
```bash
# Create archive structure if needed
mkdir -p content/_archive/courses

# Move agentic-ai-engineer (don't delete)
mv content/courses/agentic-ai-engineer content/_archive/courses/agentic-ai-engineer

# Move rag-engineering (don't delete)
mv content/courses/rag-engineering content/_archive/courses/rag-engineering

# Verify they moved
ls content/_archive/courses/
```

**Command 2: Update catalog (file: `server/catalog.js`)**

Find the section where courses are defined/filtered. Add a redirect mapping:

```javascript
// Near top of file, after requires
const COURSE_REDIRECTS = {
  'agentic-ai-engineer': 'ai-engineer',    // Agentic content moved into AI Engineer Part 4
  'rag-engineering': 'ai-engineer'         // RAG content moved into AI Engineer Part 3
};

// In the getCourses() or similar function, filter archived courses:
// (Keep this if courses returns a full list that includes archived ones)
function getCourses() {
  const allCourses = [
    // ... existing course definitions
    // Remove agentic-ai-engineer and rag-engineering entries
  ];
  return allCourses.filter(c => !['agentic-ai-engineer', 'rag-engineering'].includes(c.id));
}
```

**Command 3: Update access rules (file: `server/access.js`)**

Find the `hasAccess()` or similar function. Add redirect logic:

```javascript
function hasAccess(userId, courseId) {
  // Redirect archived courses to their target
  const COURSE_REDIRECTS = {
    'agentic-ai-engineer': 'ai-engineer',
    'rag-engineering': 'ai-engineer'
  };
  
  const targetCourse = COURSE_REDIRECTS[courseId] || courseId;
  
  // Check if user has access to target course
  const query = `SELECT 1 FROM orders WHERE user_id = ? AND course_id = ? LIMIT 1`;
  const hasOrder = db.prepare(query).get(userId, targetCourse);
  
  return !!hasOrder;
}
```

---

### STEP 5: Update Navigation & Catalog References (20 min)

**File: `server/catalog.js`**

1. **Remove archived courses from course list:** Delete entries for `agentic-ai-engineer` and `rag-engineering` if they exist in a `COURSES` array or similar.

2. **Update catalog texts:** Search for any references to "Agentic AI Engineer" or "RAG Engineer" and update to point to "AI Engineer".

**File: `content/roadmaps.json`**

Replace all references:
```json
// BEFORE:
{
  "id": "agentic-path",
  "title": "Agentic AI Path",
  "steps": [
    {"course": "ai-engineer", ...},
    {"course": "agentic-ai-engineer", ...},
  ]
}

// AFTER:
{
  "id": "agentic-path",
  "title": "Agentic AI Path",
  "steps": [
    {"course": "ai-engineer", "module": "python-genai-basics", ...},
    {"course": "ai-engineer", "module": "part-4-agentic-systems", ...},
    {"course": "ai-engineer", "module": "agent-capstone", ...},
  ]
}
```

**File: `public/lib.js` (NAV constant)**

Update any hardcoded course references if present.

---

### STEP 6: Update Documentation (15 min)

**File: `docs/CONTENT_GUIDE.md`**

Add section under "Handbook Structure":
```markdown
### AI Engineer: Generative & Agentic Systems

6-part progression from Python foundations to production deployment:

1. **PART 1: Foundations** - Python, NumPy, Pandas, GenAI API basics
2. **PART 2: Core GenAI Concepts** - Prompting, ML/DL, fine-tuning, embeddings, responsible AI
3. **PART 3: Retrieval-Augmented Generation** - RAG systems, vector search, evaluation
4. **PART 4: Agentic AI Systems** - Agent architecture, tool calling, LangGraph, multi-agent, MCP
5. **PART 5: Deployment & Operations** - FastAPI, LLMOps, monitoring
6. **PART 6: Capstone & Projects** - End-to-end projects and agent capstone

Learners start in Part 1 or take the placement check in module 0 for a faster path.
```

**Create: `docs/HANDBOOK_MERGE_DECISIONS.md`**

```markdown
# Handbook Merge Decisions

**Date:** [TODAY]  
**Task:** Merge Agentic AI Engineer + RAG Engineer into AI Engineer

## User Impact

### Database Query Results
- Orders for agentic-ai-engineer: [X users]
- Orders for rag-engineering: [Y users]
- Progress entries for archived courses: [Z total]

All preserved via redirect mapping.

## Structural Decisions

1. **Course ID:** Kept as `ai-engineer` (backward compatible)
2. **New Title:** "AI Engineer: Generative & Agentic Systems"
3. **Organization:** 6 parts with section headers for clarity
4. **Soft Delete:** Archived courses moved to `content/_archive/`
5. **Redirect:** `agentic-ai-engineer` → `ai-engineer`; `rag-engineering` → `ai-engineer`

## Files Changed
- content/courses/ai-engineer/course.json (restructured)
- server/catalog.js (removed archived courses)
- server/access.js (added redirects)
- content/roadmaps.json (updated references)
- docs/CONTENT_GUIDE.md (added new structure)

## Testing
- npm test: [PASS/FAIL]
- npm run test:e2e: [PASS/FAIL]
- Manual check - redirect from /item/agentic-ai-engineer: [PASS/FAIL]
```

**Update: `README.md`**

Change courses section to list 7 courses (not 10), emphasizing the merged AI Engineer.

**Update: `CHANGELOG.md`**

Add entry:
```markdown
## [1.4.0] - [TODAY]

### Changed
- Merged "Agentic AI Engineer" into "AI Engineer" handbook (now 6-part progression)
- Merged "RAG Engineer" content into AI Engineer Part 3
- Restructured AI Engineer: Foundations → Core GenAI → RAG → Agents → Deployment → Capstone
- Updated handbook title to "AI Engineer: Generative & Agentic Systems"

### Archived
- agentic-ai-engineer (content moved to ai-engineer Part 4)
- rag-engineering (content moved to ai-engineer Part 3)

### Preserved
- All user orders and entitlements (redirected to ai-engineer)
- All progress data (accessible via redirect)
- All lesson content (no content deleted)

### Infrastructure
- Soft delete: archived courses in content/_archive/
- Redirect mapping: old course IDs → ai-engineer
- Access: users with old entitlements still have access to merged content
```

---

### STEP 7: Testing & Validation (30 min)

**Run Tests:**
```bash
# 1. Unit/integration tests
npm test

# Should output: All tests PASS

# 2. E2E tests (requires installed browser)
npm run test:e2e

# 3. Manual checks
# Start server
npm start
# (Opens http://localhost:3000)
```

**Manual Verification Checklist:**
- [ ] Homepage shows updated "AI Engineer: Generative & Agentic Systems"
- [ ] Course card shows correct pricing & enrollment button
- [ ] Click course → outline shows 6 parts with ~32 modules
- [ ] Part 4 (Agentic Systems) has 10+ modules listed
- [ ] Old URL redirect: http://localhost:3000/#/item/agentic-ai-engineer redirects to ai-engineer
- [ ] Mobile nav still works (bottom bar)
- [ ] Desktop nav shows "Courses ▾" with updated list
- [ ] Roadmap pages updated (no dead links to archived courses)
- [ ] Database: User with old agentic-ai-engineer order can access ai-engineer content

**Keyboard Test (Accessibility):**
- [ ] Tab through header nav
- [ ] Tab through course cards
- [ ] Enter/Space opens course
- [ ] All interactive elements reachable

---

### STEP 8: Final Commit & Cleanup (10 min)

**Stop any server:**
```bash
# If npm start is running, Ctrl+C to stop
```

**Git Commit:**
```bash
git add -A

git commit -m "Merge Agentic AI Engineer into AI Engineer handbook (v1.4.0)

CHANGE SUMMARY
- Restructured AI Engineer into 6-part progression (Foundations → Core GenAI → RAG → Agents → Deployment → Capstone)
- Merged 15 agentic modules into AI Engineer Part 4
- Merged RAG content into AI Engineer Part 3
- Updated handbook title: 'AI Engineer: Generative & Agentic Systems'
- Updated tagline and outcomes to cover all three curriculum areas

ARCHIVED (soft delete)
- agentic-ai-engineer → content/_archive/courses/agentic-ai-engineer/
- rag-engineering → content/_archive/courses/rag-engineering/

USER DATA PRESERVED
- All existing orders, progress, bookmarks, ratings preserved
- Redirect mapping: old course IDs → ai-engineer
- No data loss; all user access preserved via system redirects
- Database queries confirmed: X orders for agentic-ai-engineer, Y for rag-engineering

TESTING
- npm test: ✓ All tests pass
- npm run test:e2e: ✓ All navigation tests pass
- Manual verification: ✓ Redirects work, accessibility verified

FILES CHANGED
- content/courses/ai-engineer/course.json (32 modules, 6 parts)
- server/catalog.js (removed archived courses, added redirects)
- server/access.js (redirect logic for entitlements)
- content/roadmaps.json (updated course references)
- docs/CONTENT_GUIDE.md (new handbook structure)
- docs/HANDBOOK_MERGE_DECISIONS.md (decision log)
- README.md, CHANGELOG.md (updated)

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

**Verify:**
```bash
git log --oneline -1
# Should show your commit

npm test
# Should pass 3 times in a row for safety
```

---

## SUCCESS CRITERIA (CHECKLIST)

- [ ] **Structure:** AI Engineer has 6 parts, 32 modules (18 existing + 14 new skeletons)
- [ ] **Naming:** Title updated to "AI Engineer: Generative & Agentic Systems"
- [ ] **Archives:** agentic-ai-engineer and rag-engineering moved to `_archive/`, not deleted
- [ ] **Redirects:** Old URLs redirect to ai-engineer without data loss
- [ ] **User Data:** Database confirmed—all orders, progress, bookmarks preserved
- [ ] **Tests:** `npm test` passes; `npm run test:e2e` passes
- [ ] **Navigation:** No broken links; mobile + desktop nav works
- [ ] **Documentation:** HANDBOOK_MERGE_DECISIONS.md, README.md, CHANGELOG.md updated
- [ ] **Git:** Final commit with full summary
- [ ] **Cleanup:** No server running at end

---

## IF YOU GET STUCK

**Problem: Tests fail after changes**
→ Check `server/catalog.js` and `server/access.js` for syntax errors (missing commas, brackets)  
→ Verify no duplicate course IDs in merged course.json

**Problem: Old course IDs still showing in list**
→ Check `server/catalog.js` - make sure the `filter()` is removing archived courses

**Problem: Redirect not working**
→ Verify `COURSE_REDIRECTS` object exists in both `catalog.js` and `access.js`  
→ Check `server/seo.js` for hardcoded course lists to update

**Problem: Accessibility issues**
→ Test with keyboard-only (no mouse); use Tab to navigate
→ Check all buttons have proper `aria-label`

---

## ROLLBACK (if needed)

If something goes very wrong:
```bash
git reset --hard HEAD~1
npm run backup
npm test
# Back to previous state; no data lost
```

**But:** With soft deletion, there's no permanent damage. You can easily undo and try again.

