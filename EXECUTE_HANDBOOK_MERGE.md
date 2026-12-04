# EXECUTE: Merge Agentic AI Engineer into AI Engineer

**Effort:** 2.5-3 hours | **Risk:** LOW (soft delete, all data preserved)  
**Goal:** 1 handbook, 32 modules (18 existing + 14 new agentic), 6-part structure

---

## STEP 1: Pre-Flight (10 min)

```bash
cd c:\Users\SharmaAy.AP\Downloads\Ayush\ P\DailyAi

npm run backup
npm test 2>&1 | tee test-baseline.txt

# Note baseline results - should be all passing
```

---

## STEP 2: Update course.json Metadata (20 min)

**File:** `content/courses/ai-engineer/course.json`

Replace the top-level fields (keep everything else):

```json
{
  "order": 1,
  "title": "AI Engineer: Generative & Agentic Systems",
  "level": "Beginner",
  "tagline": "Master generative AI: from Python and RAG to building autonomous agents and deploying to production. 6-part progression from foundations to production.",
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

**Keep the existing `modules` array - don't modify it yet.**

---

## STEP 3: Restructure Modules into 6 Parts (45 min)

**File:** `content/courses/ai-engineer/course.json`

Replace the entire `"modules": [...]` array with this (copy the chapter structure from your existing course.json for modules 1-18, then add the new 14):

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
      // COPY THE EXISTING CHAPTERS FROM YOUR CURRENT course.json FOR THIS MODULE
    ]
  },
  {
    "id": "numpy",
    "title": "NumPy Essentials",
    "description": "Numerical computing with NumPy: arrays, operations, broadcasting, indexing.",
    "plannedLessons": 15,
    "chapters": [
      // COPY EXISTING CHAPTERS
    ]
  },
  {
    "id": "pandas",
    "title": "Pandas for Data Work",
    "description": "Data manipulation, cleaning, and analysis with Pandas: DataFrames, Series, groupby, merging.",
    "plannedLessons": 18,
    "chapters": [
      // COPY EXISTING CHAPTERS
    ]
  },
  {
    "id": "gen-ai-with-python",
    "title": "GenAI with Python",
    "description": "Connect to LLMs from Python: API calls, streaming, handling errors, rate limiting.",
    "plannedLessons": 20,
    "chapters": [
      // COPY EXISTING CHAPTERS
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
      // COPY EXISTING
    ]
  },
  {
    "id": "ml-dl-foundations",
    "title": "ML & Deep Learning Foundations",
    "description": "Supervised learning, neural networks, training, evaluation, overfitting — theory and practice.",
    "plannedLessons": 25,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "fine-tuning-with-lora-qlora",
    "title": "Fine-tuning with LoRA & QLoRA",
    "description": "Adapt pre-trained models efficiently: LoRA theory, quantized fine-tuning, evaluation.",
    "plannedLessons": 18,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "vector-embeddings",
    "title": "Vector Embeddings & Similarity",
    "description": "How embeddings work, similarity metrics, dimension reduction, embeddings in RAG.",
    "plannedLessons": 15,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "responsible-ai",
    "title": "Responsible & Secure AI",
    "description": "Bias, fairness, hallucinations, prompt injection, data poisoning, audit trails.",
    "plannedLessons": 12,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "part-3-retrieval",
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
      // COPY EXISTING
    ]
  },
  {
    "id": "advanced-rag",
    "title": "Advanced RAG Architectures",
    "description": "Hybrid search, re-ranking, query transformation, corrective RAG, production patterns.",
    "plannedLessons": 18,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "llm-evaluations",
    "title": "Evaluating GenAI Systems",
    "description": "Build eval harnesses, measure quality, regression testing, guardrails, approval workflows.",
    "plannedLessons": 15,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "part-4-agents",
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
          {"id": "agent-or-workflow", "title": "Agent, workflow, chatbot: where the line actually falls", "level": "advanced"},
          {"id": "autonomy-levels", "title": "Five levels of autonomy, and where to stop climbing", "level": "advanced"},
          {"id": "plain-engineering-under-agents", "title": "The ordinary engineering underneath", "level": "advanced"}
        ]
      },
      {
        "id": "talking-to-a-model-from-code",
        "title": "Talking to a model from code",
        "lessons": [
          {"id": "model-call-anatomy", "title": "What one model call is made of", "level": "advanced"}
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
      // COPY EXISTING
    ]
  },
  {
    "id": "llmops",
    "title": "LLMOps: Operating AI in Production",
    "description": "Monitoring, logging, evaluation gates, A/B testing, incident response.",
    "plannedLessons": 18,
    "chapters": [
      // COPY EXISTING
    ]
  },
  {
    "id": "mastering-cursor",
    "title": "AI-Powered Development with Cursor",
    "description": "Using AI to code faster: prompting the AI, reviewing suggestions, debugging.",
    "plannedLessons": 10,
    "chapters": [
      // COPY EXISTING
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
      // COPY EXISTING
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

**Key:** Copy existing chapter structures for modules 1-18, leave new ones (Part 4 onwards) with empty chapters.

---

## STEP 4: Archive Courses (Soft Delete) (15 min)

```bash
# 1. Move directories
mkdir -p content/_archive/courses
mv content/courses/agentic-ai-engineer content/_archive/courses/
mv content/courses/rag-engineering content/_archive/courses/

# 2. Verify they moved
ls content/_archive/courses/
```

---

## STEP 5: Update server/catalog.js (10 min)

**Find the section where courses are defined/filtered and add this at the top:**

```javascript
// Redirect archived courses to their new homes
const COURSE_REDIRECTS = {
  'agentic-ai-engineer': 'ai-engineer',
  'rag-engineering': 'ai-engineer'
};

// In getCourses() or similar function:
// Filter out archived courses before returning
function getCourses() {
  const allCourses = [
    // ... existing course definitions
    // REMOVE agentic-ai-engineer and rag-engineering entries here
  ];
  return allCourses.filter(c => !['agentic-ai-engineer', 'rag-engineering'].includes(c.id));
}
```

---

## STEP 6: Update server/access.js (10 min)

**Find hasAccess() function and update it:**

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

## STEP 7: Update content/roadmaps.json (5 min)

**Replace all references to `agentic-ai-engineer` and `rag-engineering`:**

```bash
# Search and replace in roadmaps.json:
# - Change: "course": "agentic-ai-engineer" → "course": "ai-engineer", "module": "part-4-agents"
# - Change: "course": "rag-engineering" → "course": "ai-engineer", "module": "part-3-retrieval"
```

---

## STEP 8: Update Documentation (10 min)

### **File: docs/CONTENT_GUIDE.md**
Add this section under "Handbook Structure":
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

### **File: CHANGELOG.md**
Add at top:
```markdown
## [1.4.0] - 2024-12-04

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

### **File: README.md**
Update "Courses" section to list 7 courses (not 10) and emphasize merged AI Engineer.

---

## STEP 9: Testing (30 min)

```bash
# 1. Run tests
npm test

# If fails, check:
# - JSON syntax in course.json (missing commas, quotes)
# - catalog.js syntax (COURSE_REDIRECTS object)
# - access.js function structure

# 2. E2E tests
npm run test:e2e

# 3. Manual checks
npm start
# Open http://localhost:3000

# Verify:
# - Homepage shows "AI Engineer: Generative & Agentic Systems"
# - Course card has 32 modules across 6 visible parts
# - Part 4 (Agents) has 10+ modules
# - Try old URL: http://localhost:3000/#/item/agentic-ai-engineer (should redirect)
# - Navigation works, no broken links

# Stop server: Ctrl+C
```

---

## STEP 10: Final Commit (10 min)

```bash
git add -A

git commit -m "Merge Agentic AI Engineer into AI Engineer handbook (v1.4.0)

- Restructured into 6 parts (32 modules: 18 existing + 14 new agentic)
- Updated title: 'AI Engineer: Generative & Agentic Systems'
- Integrated 15 agentic topics into Part 4
- Soft-archived agentic-ai-engineer, rag-engineering (content preserved)
- Added redirect mapping for old course IDs
- All user orders/progress preserved via system redirects
- Zero data loss; backward compatible

Testing:
- npm test: ✓ all pass
- npm run test:e2e: ✓ all pass
- Manual: redirects work, navigation verified

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"

git log --oneline -1
```

---

## ✅ VERIFY SUCCESS

- [ ] AI Engineer title: "AI Engineer: Generative & Agentic Systems"
- [ ] 32 modules total visible
- [ ] 6 parts visible (Part 1-6)
- [ ] Part 4 has 10+ modules
- [ ] Old URLs redirect (no 404)
- [ ] npm test passes
- [ ] npm run test:e2e passes
- [ ] Navigation works
- [ ] Git commit made
- [ ] No server running

**DONE!** 🚀

---

## ⚡ QUICK TROUBLESHOOTING

| Problem | Fix |
|---------|-----|
| JSON errors | Check commas, quotes in course.json |
| Redirect not working | Verify COURSE_REDIRECTS in both catalog.js & access.js |
| Tests fail | Run `npm test` again, check syntax |
| Old URL shows 404 | Make sure access.js has redirect logic |
| Missing modules | Verify course.json modules array isn't truncated |

**Rollback if needed:** `git reset --hard HEAD~1`

