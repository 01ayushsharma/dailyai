// ============================================================================
//  CATALOG - single source of truth for sections, items, prices and bundles.
//  Edit prices / titles here. Cheat sheet and project text lives in
//  content/<section>/<item-id>.md (every "# Heading" line starts a new chapter).
//  Courses are folders under content/courses/ (see docs/CONTENT_GUIDE.md):
//  course -> modules -> chapters -> lessons / quizzes.
//  The first readable unit of every paid item is a free preview.
// ============================================================================
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { marked } = require('marked');
require('./config'); // loads .env, so COURSES_DIR set there applies to scripts that use the catalog directly

const CONTENT_DIR = path.join(__dirname, '..', 'content');
// Tests point this at test/fixtures/courses so they do not depend on course content that is still being written.
const COURSES_DIR = process.env.COURSES_DIR ? path.resolve(process.env.COURSES_DIR) : path.join(CONTENT_DIR, 'courses');

const sections = [
  {
    id: 'cheatsheets',
    title: 'Cheat Sheets',
    icon: '📄',
    free: true,
    tagline: 'Quick-revision sheets for the night before the interview.',
    description:
      'Dense, scannable one-pagers covering the core GenAI stack. Free forever - just sign in to read and save your progress.',
  },
  {
    id: 'courses',
    title: 'Courses',
    icon: '📘',
    itemPrice: 299,
    bundlePrice: 999,
    tagline: 'Six courses in learning order, from first program to production. Each card shows its price.',
    description:
      'Every course is organised into modules and chapters of short lessons and quizzes, from fundamentals to production. Courses marked Free need only a sign-in; the others give lifetime access, including every lesson we add later.',
  },
  {
    id: 'projects',
    title: 'AI Projects',
    icon: '🛠️',
    itemPrice: 199,
    bundlePrice: 699,
    tagline: 'Portfolio projects you can build, demo and talk about in interviews.',
    description:
      'Step-by-step builds with architecture, starter code, extension ideas and the exact talking points interviewers want to hear.',
  },
  {
    id: 'calls',
    title: '1:1 Calls',
    icon: '🎯',
    tagline: 'Personal mock interviews, profile reviews and mentorship.',
    description:
      'Book a live session with an experienced GenAI engineer. Buy a session, pick a slot that works for you.',
  },
];

// "Pro" is the all-access pass (sku 'all'): it unlocks every paid item, which in turn unlocks every practice
// deck and the DSA section. 1:1 calls are live sessions and stay a separate purchase.
const fullCourse = {
  sku: 'all',
  title: 'Pro - All Access',
  price: 1499,
  tagline: 'Unlock everything: every course, every project, all interview practice and DSA - plus all future additions.',
  perks: [
    'All Courses',
    'All AI Projects',
    'Every interview practice deck',
    'Full DSA practice with hints & solutions',
    'All future courses & projects at no extra cost',
    'Priority replies on WhatsApp',
  ],
};

// 1:1 sessions are consumed (not lifetime). Each purchase = one bookable session.
const calls = [
  {
    id: 'resume-linkedin',
    title: 'Resume & LinkedIn Review',
    minutes: 30,
    price: 499,
    tagline: 'Get a GenAI-ready profile that recruiters actually reply to.',
    includes: ['Line-by-line resume feedback', 'LinkedIn headline & About rewrite tips', 'Project positioning advice'],
  },
  {
    id: 'mock-interview',
    title: 'Mock Interview',
    minutes: 45,
    price: 999,
    popular: true,
    tagline: 'A realistic GenAI engineer interview with honest, detailed feedback.',
    includes: ['Live technical Q&A (LLMs, RAG, agents, system design)', 'Written feedback & score card', 'Personalised 2-week improvement plan'],
  },
  {
    id: 'mentorship',
    title: 'Career Mentorship',
    minutes: 60,
    price: 1499,
    tagline: 'A roadmap tailored to your background and target companies.',
    includes: ['Skill-gap analysis', 'Custom study & project roadmap', 'Job-search and salary negotiation strategy'],
  },
];

const items = [
  // ----------------------------- Cheat sheets (free) ---------------------------
  { id: 'cs-python-ai', section: 'cheatsheets', title: 'Python for AI', tagline: 'The Python you actually use: typing, async, pandas, numpy, packaging.', level: 'Beginner', tags: ['Python'] },
  { id: 'cs-llm-prompting', section: 'cheatsheets', title: 'LLM APIs & Prompting', tagline: 'Parameters, structured output, prompt patterns, token maths.', level: 'Beginner', tags: ['LLM', 'Prompting'] },
  { id: 'cs-rag', section: 'cheatsheets', title: 'RAG', tagline: 'Chunking, embeddings, retrieval, reranking and failure modes.', level: 'Intermediate', tags: ['RAG'] },
  { id: 'cs-agents', section: 'cheatsheets', title: 'AI Agents', tagline: 'Loops, tools, memory, planning and guardrails on one page.', level: 'Intermediate', tags: ['Agents'] },
  { id: 'cs-mcp', section: 'cheatsheets', title: 'Model Context Protocol', tagline: 'Primitives, transports and a minimal server skeleton.', level: 'Intermediate', tags: ['MCP'] },
  { id: 'cs-finetuning', section: 'cheatsheets', title: 'Fine-tuning', tagline: 'When to fine-tune, LoRA/QLoRA settings and data formats.', level: 'Intermediate', tags: ['Fine-tuning'] },
  { id: 'cs-interview-rapid-fire', section: 'cheatsheets', title: 'Interview Rapid-Fire', tagline: '40 one-line answers to the most asked GenAI questions.', level: 'All levels', tags: ['Interview'] },
  { id: 'cs-vector-dbs', section: 'cheatsheets', title: 'Vector Databases', tagline: 'Index types, distance metrics, filtering and how to pick a store.', level: 'Intermediate', tags: ['Vector DB', 'RAG'] },
  { id: 'cs-evaluation', section: 'cheatsheets', title: 'LLM Evaluation', tagline: 'Golden sets, metrics, LLM judges and regression testing.', level: 'Intermediate', tags: ['Evals'] },
  { id: 'cs-prompt-injection', section: 'cheatsheets', title: 'Prompt-Injection Defence', tagline: 'Attack types and the layered defences that actually hold up.', level: 'Intermediate', tags: ['Security', 'Agents'] },
  { id: 'cs-fastapi', section: 'cheatsheets', title: 'FastAPI', tagline: 'Dependencies, Pydantic v2, async, auth, testing and the questions interviewers ask.', level: 'Intermediate', tags: ['FastAPI', 'Python', 'Backend'] },
  { id: 'cs-langgraph', section: 'cheatsheets', title: 'LangGraph', tagline: 'State, nodes, edges, checkpoints and human-in-the-loop on one page.', level: 'Intermediate', tags: ['Agents', 'LangGraph'] },

  // -------------------------------- Projects (paid) ----------------------------
  {
    id: 'pj-pdf-rag', section: 'projects', title: 'Chat with Your PDFs (RAG)', level: 'Beginner',
    tagline: 'Upload documents, ask questions, get cited answers.',
    tags: ['RAG', 'FastAPI', 'Vector DB'],
    outcomes: ['Ingest and chunk documents', 'Retrieve with embeddings + reranking', 'Return answers with citations', 'Deploy as a web app'],
  },
  {
    id: 'pj-support-agent', section: 'projects', title: 'AI Customer Support Agent', level: 'Intermediate',
    tagline: 'A tool-using agent that looks up orders, answers FAQs and escalates.',
    tags: ['Agents', 'Tool calling', 'Guardrails'],
    outcomes: ['Design tools and schemas', 'Add guardrails and human handoff', 'Log traces for debugging', 'Evaluate with test conversations'],
  },
  {
    id: 'pj-text-to-sql', section: 'projects', title: 'Text-to-SQL Data Analyst', level: 'Intermediate',
    tagline: 'Ask questions in English, get safe SQL, results and charts.',
    tags: ['SQL', 'Agents', 'Safety'],
    outcomes: ['Schema-aware prompting', 'Read-only query sandboxing', 'Self-correction on SQL errors', 'Natural language result summaries'],
  },
  {
    id: 'pj-mcp-server', section: 'projects', title: 'Build Your Own MCP Server', level: 'Intermediate',
    tagline: 'Expose a real API as MCP tools and use it from an AI client.',
    tags: ['MCP', 'Python', 'APIs'],
    outcomes: ['Design tools, resources and prompts', 'Implement stdio and HTTP transports', 'Add auth and input validation', 'Test with an MCP client'],
  },
  {
    id: 'pj-lora-finetune', section: 'projects', title: 'Fine-tune a Small LLM with LoRA', level: 'Advanced',
    tagline: 'Fine-tune an open model on your own dataset on a free GPU.',
    tags: ['LoRA', 'Hugging Face', 'PEFT'],
    outcomes: ['Create an instruction dataset', 'Train with LoRA on Colab', 'Compare against the base model', 'Merge and serve the adapter'],
  },
  {
    id: 'pj-research-agents', section: 'projects', title: 'Multi-Agent Research Assistant', level: 'Advanced',
    tagline: 'Planner, researcher and writer agents that produce cited reports.',
    tags: ['Multi-agent', 'Web search', 'Orchestration'],
    outcomes: ['Orchestrate multiple agents', 'Use search and browsing tools', 'Share state between agents', 'Produce structured, cited reports'],
  },
  {
    id: 'pj-hr-assistant', section: 'projects', title: 'Precedence-Aware HR Assistant (RAG + Tools)', level: 'Advanced',
    tagline: 'A real-world HR assistant that picks the right policy for each employee, cites it, and books leave safely.',
    tags: ['RAG', 'Hybrid search', 'Agents', 'FastAPI'],
    outcomes: ['Parse PDF, DOCX, HTML and scanned pages (OCR)', 'Hybrid BM25 + embedding search with access filtering before ranking', 'Resolve conflicting documents with code-enforced precedence', 'Build a tool-using agent with confirm-before-write and PII scrubbing'],
  },
  {
    id: 'pj-incident-copilot', section: 'projects', title: 'Incident & Ticket Enrichment Copilot (Multi-Agent + MCP)', level: 'Advanced',
    tagline: 'A supervisor and five least-privilege agents triage alarms over your own MCP server and draft tickets a human approves.',
    tags: ['Multi-agent', 'MCP', 'RAG', 'Safety'],
    outcomes: ['Build an MCP server and scoped, budgeted MCP clients', 'Plan with an LLM and dispatch specialists in parallel waves', 'Ground answers with hybrid RAG and a critic that can retry once', 'Keep writes behind human approval and prove it with tests'],
  },
];

// ------------------------------- content loading ------------------------------
const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

// Reading time: prose at ~200 words/min plus ~6 seconds per line of code.
function readingMinutes(md) {
  const blocks = md.match(/```[\s\S]*?```/g) || [];
  const codeLines = blocks.reduce((n, b) => n + Math.max(0, b.split('\n').length - 2), 0);
  const words = md.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200 + (codeLines * 6) / 60));
}

// Split a markdown file into chapters on top-level "# " headings (ignoring code fences).
function parseChapters(md) {
  const chapters = [];
  let current = null;
  let inFence = false;
  for (const line of md.split(/\r?\n/)) {
    if (/^```/.test(line)) inFence = !inFence;
    const h = !inFence && line.match(/^# (.+)$/);
    if (h) {
      current = { title: h[1].trim(), lines: [] };
      chapters.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return chapters.map((c) => {
    const body = c.lines.join('\n').trim();
    return { id: slugify(c.title), title: c.title, md: body, minutes: readingMinutes(body), html: null };
  });
}

// Practice flashcards come from each "Interview Questions" chapter ("**Q1. Question?**" followed by the answer)
// and from free cheat sheets written as "1. **Question?** Answer." lines. A card id hashes its question, so
// editing an answer keeps a learner's progress while rewording the question starts that card afresh.
function parseCards(item) {
  const cards = [];
  const ids = new Set();
  const add = (chapterIndex, q, md) => {
    let id = `${item.id}:${crypto.createHash('sha1').update(q.toLowerCase().replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 10)}`;
    if (ids.has(id)) id += `-${cards.length}`;
    ids.add(id);
    cards.push({ id, itemId: item.id, chapterIndex, chapterId: item.chapters[chapterIndex].id, q: q.trim(), md: md.trim(), html: null });
  };
  item.chapters.forEach((ch, i) => {
    const interview = /^interview questions/i.test(ch.title);
    if (!interview && item.section !== 'cheatsheets') return;
    let current = null;
    let inFence = false;
    const flush = () => { if (current) add(i, current.q, current.lines.join('\n')); current = null; };
    for (const line of ch.md.split(/\r?\n/)) {
      if (/^```/.test(line)) inFence = !inFence;
      if (inFence) { current?.lines.push(line); continue; }
      const q = interview ? line.match(/^\*\*Q\d+\.\s*(.+?)\*\*\s*$/) : null;
      const oneLiner = !interview ? line.match(/^\s*\d+\.\s+\*\*(.+?\?)\*\*\s*(.+)$/) : null;
      if (q) { flush(); current = { q: q[1], lines: [] }; } else if (oneLiner) add(i, oneLiner[1], oneLiner[2]); else current?.lines.push(line);
    }
    flush();
  });
  return cards;
}

// ------------------------------- courses ---------------------------------------
// content/courses/<course-id>/course.json holds the outline: modules -> chapters -> lessons.
// A lesson is a string (its title) or { id?, title, type?: 'lesson' | 'task' | 'quiz', free?, level?, optional?, placement? }.
// Its content lives in <course-id>/<module-id>/<lesson-id>.md (lesson, task) or .json (quiz: [{ q, options[], answer, explain }]).
// Lessons without a file are listed as "coming soon" and are not readable yet.
//   - course "free": true      the whole course is free (readable by any signed-in user, never sold or put in a cart)
//   - module "free": true      only that module is free
//   - module "part"            optional group heading, e.g. "Part 4 - Agents"; the outline shows it where the part changes
//   - lesson "level"           'beginner' | 'intermediate' | 'advanced' (badge only)
//   - lesson "optional": true  a deep dive: not needed to finish the course (not counted in progress or the certificate)
//   - quiz "placement": true   a level check (free to take, never required): every question has a "module" id; the result says which module to start from
//   - module "sharedFrom": { course, module }  reuses another course's module (same files; lesson ids get this module's id as a prefix)
// An optional <course-id>/quiz.json is the end-of-course quiz.
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const LEVELS = ['beginner', 'intermediate', 'advanced'];

function validQuiz(questions, where, { modules = null, placement = false } = {}) {
  if (!Array.isArray(questions) || !questions.length) throw new Error(`${where}: a quiz must be a non-empty array of questions.`);
  questions.forEach((x, i) => {
    const ok = x && typeof x.q === 'string' && Array.isArray(x.options) && x.options.length >= 2 && x.options.every((o) => typeof o === 'string')
      && Number.isInteger(x.answer) && x.answer >= 0 && x.answer < x.options.length && (x.explain === undefined || typeof x.explain === 'string');
    if (!ok) throw new Error(`${where}: question ${i + 1} needs q, at least 2 options, a valid answer index and an optional explain text.`);
    if (placement && !(typeof x.module === 'string' && modules?.has(x.module))) {
      throw new Error(`${where}: placement question ${i + 1} needs a "module" that is one of this course's module ids.`);
    }
  });
  return questions.map((x) => ({ q: x.q, options: x.options, answer: x.answer, explain: x.explain || '', ...(placement ? { module: x.module } : {}) }));
}

function readSpec(dir, id) {
  const where = `courses/${id}`;
  if (!ID_RE.test(id)) throw new Error(`${where}: folder names must be lowercase letters, digits and dashes.`);
  const spec = JSON.parse(fs.readFileSync(path.join(dir, id, 'course.json'), 'utf8'));
  if (!spec.title || !Array.isArray(spec.modules)) throw new Error(`${where}/course.json needs a title and a modules array.`);
  return spec;
}

function loadCourse(dir, id, spec, specs) {
  const where = `courses/${id}`;
  const units = [];
  const unitIds = new Set();
  const uniqueId = (raw, title, seen, what) => {
    const uid = raw || slugify(title);
    if (!title || !ID_RE.test(uid)) throw new Error(`${where}: ${what} "${title || raw}" needs a title and an id of lowercase letters, digits and dashes.`);
    if (seen.has(uid)) throw new Error(`${where}: duplicate ${what} id "${uid}".`);
    seen.add(uid);
    return uid;
  };
  const moduleIdOf = (m) => m.id || slugify(m.title || '');
  const moduleIdSet = new Set(spec.modules.map(moduleIdOf));
  const moduleIds = new Set();
  const modules = spec.modules.map((entry) => {
    const mid = uniqueId(moduleIdOf(entry), entry.title || entry.id, moduleIds, 'module');
    if (entry.part !== undefined && (typeof entry.part !== 'string' || !entry.part.trim())) throw new Error(`${where}: module "${mid}" part must be a non-empty string such as "Part 1 - Foundations".`);
    // A shared module takes its chapters and lessons from another course's module.
    let m = entry;
    let from = null;
    let srcCourse = id;
    let srcModuleId = mid;
    if (entry.sharedFrom !== undefined) {
      const ref = entry.sharedFrom;
      if (!ref || typeof ref.course !== 'string' || typeof ref.module !== 'string') throw new Error(`${where}: module "${mid}" sharedFrom needs { course, module }.`);
      const srcSpec = specs.get(ref.course);
      if (!srcSpec) throw new Error(`${where}: module "${mid}" shares from unknown course "${ref.course}".`);
      if (ref.course === id) throw new Error(`${where}: module "${mid}" cannot share from its own course.`);
      const found = srcSpec.modules.find((x) => moduleIdOf(x) === ref.module);
      if (!found) throw new Error(`${where}: module "${mid}" shares from missing module "${ref.course}/${ref.module}".`);
      if (found.sharedFrom !== undefined) throw new Error(`${where}: module "${mid}" shares from "${ref.course}/${ref.module}", which is itself shared (no chains or cycles).`);
      m = { ...found, title: entry.title || found.title, description: entry.description ?? found.description, free: entry.free ?? found.free };
      from = { course: ref.course, courseTitle: SHORT_TITLES[ref.course] || srcSpec.title, module: ref.module };
      srcCourse = ref.course;
      srcModuleId = ref.module;
    }
    const chapterIds = new Set();
    const chapters = (m.chapters || []).map((c) => {
      const cid = uniqueId(c.id, c.title, chapterIds, `chapter in module ${mid}`);
      const lessons = (c.lessons || []).map((l) => {
        const lesson = typeof l === 'string' ? { title: l } : l;
        const type = lesson.type || 'lesson';
        if (!['lesson', 'task', 'quiz'].includes(type)) throw new Error(`${where}: lesson "${lesson.title}" has unknown type "${type}" (use lesson, task or quiz).`);
        if (lesson.level !== undefined && !LEVELS.includes(lesson.level)) throw new Error(`${where}: lesson "${lesson.title}" has unknown level "${lesson.level}" (use ${LEVELS.join(', ')}).`);
        if (lesson.placement && type !== 'quiz') throw new Error(`${where}: only a quiz can be a placement ("${lesson.title}").`);
        const srcLid = lesson.id || slugify(lesson.title || '');
        const lid = uniqueId(from ? `${mid}-${srcLid}` : srcLid, lesson.title, unitIds, 'lesson');
        const placement = !!lesson.placement;
        const free = !!(spec.free || m.free || lesson.free || placement); // a level check needs a sign-in, not a purchase
        const optional = !!lesson.optional || placement; // a level check is never required for completion
        const level = lesson.level || null;
        const file = path.join(dir, srcCourse, srcModuleId, `${srcLid}.${type === 'quiz' ? 'json' : 'md'}`);
        const ready = fs.existsSync(file);
        if (ready) {
          const base = { id: lid, title: lesson.title, type, free, level, optional, placement, module: mid, moduleTitle: m.title, group: cid, groupTitle: c.title, html: null };
          if (type === 'quiz') {
            const quiz = validQuiz(JSON.parse(fs.readFileSync(file, 'utf8')), `courses/${srcCourse}/${srcModuleId}/${srcLid}.json`, { modules: moduleIdSet, placement });
            units.push({ ...base, md: '', quiz, minutes: Math.max(1, Math.ceil(quiz.length * 0.75)) });
          } else {
            const md = fs.readFileSync(file, 'utf8').trim();
            units.push({ ...base, md, minutes: readingMinutes(md) });
          }
        }
        return { id: lid, title: lesson.title, type, free, level, optional, placement, ready };
      });
      return { id: cid, title: c.title, lessons };
    });
    // The part belongs to this course's outline, so a shared module never inherits the source course's part.
    return { id: mid, title: m.title, description: m.description || '', plannedLessons: m.plannedLessons || null, free: !!(spec.free || m.free), sharedFrom: from, part: entry.part ? entry.part.trim() : null, chapters };
  });
  const quizFile = path.join(dir, id, 'quiz.json');
  // What a learner builds: the last mini project of each module (written or planned); hours come from the written lessons only.
  const builds = modules.flatMap((m) => {
    const tasks = m.chapters.flatMap((c) => c.lessons.filter((l) => l.type === 'task'));
    const last = tasks[tasks.length - 1];
    return last ? [{ title: last.title, module: m.title, ready: last.ready }] : [];
  });
  return {
    id, section: 'courses', order: Number(spec.order) || 999, title: SHORT_TITLES[id] || spec.title, level: spec.level || 'All levels',
    estMinutes: units.reduce((n, u) => n + u.minutes, 0), builds,
    tagline: spec.tagline || '', tags: spec.tags || [], outcomes: spec.outcomes, prerequisites: spec.prerequisites || PREREQUISITES[id] || '', free: !!spec.free,
    outline: modules, chapters: units,
    quiz: fs.existsSync(quizFile) ? validQuiz(JSON.parse(fs.readFileSync(quizFile, 'utf8')), `${where}/quiz.json`) : null,
  };
}

function loadCourses(dir = COURSES_DIR) {
  if (!fs.existsSync(dir)) return [];
  const ids = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'course.json')))
    .map((e) => e.name);
  const specs = new Map(ids.map((id) => [id, readSpec(dir, id)]));
  return ids
    .map((id) => loadCourse(dir, id, specs.get(id), specs))
    .sort((a, b) => courseRank(a) - courseRank(b) || a.order - b.order || a.title.localeCompare(b.title));
}

// Catalogue order of the real courses; any other course (for example a test fixture) sorts after them by its "order".
const COURSE_ORDER = ['python-for-ai', 'prompt-engineering', 'ai-engineer', 'ai-ml-engineer', 'forward-deployed-engineer', 'ai-product-management'];
const courseRank = (c) => (COURSE_ORDER.includes(c.id) ? COURSE_ORDER.indexOf(c.id) : COURSE_ORDER.length);

// One short name per course everywhere (cards, menus, roadmaps); the longer line from course.json stays the tagline.
const SHORT_TITLES = { 'ai-engineer': 'AI Engineer' };

// The "Before you start" line for a course whose course.json does not set "prerequisites" itself.
const PREREQUISITES = { 'ai-engineer': 'Recommended first: Python for AI (free).' };

// Old course ids that were archived (content/_archive/courses) and the course that now covers the topic.
const ARCHIVED_COURSES = {
  'mcp': 'ai-engineer',
  'google-adk-agents': 'ai-engineer',
  'agentic-system-design': 'ai-engineer',
  'llm-evaluation': 'ai-engineer',
  'genai-under-the-hood': 'ai-engineer',
  'genai-essentials': 'ai-engineer',
  'llm-engineer': 'ai-engineer',
  'python-for-beginners': 'python-for-ai',
};

// Whole courses merged into another course (content/_archive/courses keeps the soft-deleted copy). Buyers keep access
// through hasAccess(), old links redirect like ARCHIVED_COURSES, and /read/<old>/<lesson> opens the same lesson in
// the new course when it was carried over under the same id.
const ARCHIVED_COURSE_IDS = {
  'agentic-ai-engineer': 'ai-engineer',
  'rag-engineering': 'ai-engineer',
};

// Module ids that were merged into another module of the same course: old links (/item/<course>/<old>) go to the new one.
const MOVED_MODULES = {
  'ai-engineer': {
    'python-essentials-for-genai-part-1': 'python-genai-basics',
    'python-essentials-for-genai-part-2': 'python-genai-basics',
    'machine-learning': 'ml-dl-foundations',
    'deep-learning': 'ml-dl-foundations',
    'tool-calling': 'designing-tools',
    'langgraph-advanced': 'langgraph-essentials',
    'memory-long-running': 'context-and-memory',
    'evaluating-agents': 'testing-tracing-agents',
    'agentic-system-design': 'agent-design-studio',
    'google-adk-agents': 'crewai-and-adk',
  },
  'forward-deployed-engineer': {
    'client-discovery': 'finding-the-problem',
    'enterprise-data-access': 'client-data',
    'enterprise-architecture': 'fitting-their-systems',
    'security-compliance': 'security-review',
    'stakeholder-handover': 'delivery-handover',
    'fde-interview-prep': 'fde-interviews',
  },
};

for (const item of items) {
  const file = path.join(CONTENT_DIR, item.section, `${item.id}.md`);
  item.chapters = fs.existsSync(file) ? parseChapters(fs.readFileSync(file, 'utf8')) : [];
  const quizFile = path.join(CONTENT_DIR, 'quizzes', `${item.id}.json`);
  item.quiz = fs.existsSync(quizFile) ? JSON.parse(fs.readFileSync(quizFile, 'utf8')) : null;
}
// The course each cheat sheet points to as "Related course" (shown only if that course exists).
const RELATED_COURSE = {
  'cs-python-ai': 'python-for-ai',
  'cs-llm-prompting': 'prompt-engineering',
  'cs-prompt-injection': 'prompt-engineering',
  'cs-rag': 'ai-engineer',
  'cs-vector-dbs': 'ai-engineer',
  'cs-agents': 'ai-engineer',
  'cs-mcp': 'ai-engineer',
  'cs-langgraph': 'ai-engineer',
  'cs-finetuning': 'ai-engineer',
  'cs-evaluation': 'ai-engineer',
  'cs-fastapi': 'ai-engineer',
  'cs-interview-rapid-fire': 'forward-deployed-engineer',
};
// Courses are listed after the cheat sheets and before the projects.
const firstProject = items.findIndex((i) => i.section === 'projects');
for (const course of loadCourses()) {
  if (items.some((i) => i.id === course.id)) throw new Error(`courses/${course.id}: id already used by another item.`);
  items.splice(firstProject < 0 ? items.length : firstProject + items.filter((i) => i.section === 'courses').length, 0, course);
}
for (const item of items) {
  const section = sections.find((s) => s.id === item.section);
  item.free = !!(section.free || item.free);
  item.price = item.free ? 0 : section.itemPrice;
  item.cards = parseCards(item);
}
for (const [sheet, course] of Object.entries(RELATED_COURSE)) {
  const item = items.find((i) => i.id === sheet);
  if (item && items.some((i) => i.id === course)) item.relatedCourse = course;
}
// Courses named in each course's "Before you start" line, so the course page can link to them.
const PREREQUISITE_COURSES = {
  'ai-engineer': ['python-for-ai'],
  'forward-deployed-engineer': ['ai-engineer'],
};
for (const item of items) {
  if (item.outline) item.prerequisiteCourses = (PREREQUISITE_COURSES[item.id] || []).filter((id) => items.some((i) => i.id === id));
}

const byId = new Map(items.map((i) => [i.id, i]));
const sectionById = new Map(sections.map((s) => [s.id, s]));
const callById = new Map(calls.map((c) => [c.id, c]));
const cardById = new Map(items.flatMap((i) => i.cards.map((c) => [c.id, c])));

const getItem = (id) => byId.get(id);
const getSection = (id) => sectionById.get(id);
const getCall = (id) => callById.get(id);
const getCard = (id) => cardById.get(id);
const itemsInSection = (sectionId) => items.filter((i) => i.section === sectionId);

// Section headings get ids (prefixed "h-" so they never clash with the page shell's #header/#main/#footer)
// and are collected into the chapter's table of contents.
const decodeEntities = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
function chapterHtml(chapter) {
  if (chapter.html === null) {
    const used = new Set();
    const toc = [];
    chapter.html = marked.parse(chapter.md, { gfm: true }).replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
      const text = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim();
      const base = slugify(text) || 'section';
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      toc.push({ id, text, level: Number(level) });
      return `<h${level} id="h-${id}">${inner}</h${level}>`;
    });
    chapter.toc = toc;
  }
  return chapter.html;
}
const chapterToc = (chapter) => { chapterHtml(chapter); return chapter.toc; };

function cardHtml(card) {
  if (card.html === null) card.html = { q: marked.parseInline(card.q), a: marked.parse(card.md, { gfm: true }) };
  return card.html;
}

function sectionStats(section) {
  const list = itemsInSection(section.id);
  // Sections with a bundle sell their paid items only; free courses are neither counted nor priced.
  const paid = section.bundlePrice ? list.filter((i) => !i.free) : list;
  const sum = paid.length * (section.itemPrice || 0);
  return {
    count: paid.length,
    total: list.length,
    chapters: list.reduce((n, i) => n + i.chapters.length, 0),
    sumPrice: sum,
    savings: section.bundlePrice ? sum - section.bundlePrice : 0,
  };
}

// ---------------------------------- access rules ------------------------------
// ent: array of { scope, target } rows owned by the user (empty for guests)
function hasAccess(ent, item) {
  if (item.free) return true; // free items still need login, enforced by the route
  return ent.some(
    (e) => e.scope === 'all' || (e.scope === 'section' && e.target === item.section)
      || (e.scope === 'item' && (e.target === item.id || ARCHIVED_COURSES[e.target] === item.id || ARCHIVED_COURSE_IDS[e.target] === item.id))
  );
}

// ---------------------------------- SKUs & pricing -----------------------------
// Seeded into the coupons table on first run; after that coupons are managed in the admin panel.
const DEFAULT_COUPONS = {
  LAUNCH20: { percent: 20, label: '20% launch offer' },
  LINKEDIN10: { percent: 10, label: '10% LinkedIn offer' },
};

// Fallback lookup used when quote() is called without a database-backed resolver (e.g. in unit tests).
function defaultFindCoupon(code) {
  const c = DEFAULT_COUPONS[code];
  return c ? { code, ...c } : null;
}

function describeSku(sku) {
  if (sku === 'all') return { sku, kind: 'all', title: fullCourse.title, price: fullCourse.price };
  const [kind, id] = String(sku).split(':');
  if (kind === 'section') {
    const s = getSection(id);
    if (s && s.bundlePrice) return { sku, kind, id, title: `${s.title} - Full Section`, price: s.bundlePrice };
  } else if (kind === 'item') {
    const i = getItem(id);
    if (i && !i.free) return { sku, kind, id, title: i.title, price: i.price, section: i.section };
  } else if (kind === 'call') {
    const c = getCall(id);
    if (c) return { sku, kind, id, title: `1:1 - ${c.title}`, price: c.price };
  }
  return null;
}

function owns(ent, line) {
  if (line.kind === 'call') return false;
  if (ent.some((e) => e.scope === 'all')) return true;
  if (line.kind === 'all') return false;
  if (line.kind === 'section') return ent.some((e) => e.scope === 'section' && e.target === line.id);
  return ent.some((e) => (e.scope === 'section' && e.target === line.section) || (e.scope === 'item' && e.target === line.id));
}

const MAX_CALLS_PER_ORDER = 5;
const inr = (n) => '₹' + n.toLocaleString('en-IN'); // same format as money() in the front end

// Turns a raw list of SKUs into a priced, de-duplicated quote. Used both for the
// cart preview and when creating an order, so what the user sees is what they pay.
//   opts.paid:       { [itemId]: rupees } already paid by this user for single items (credited against a section bundle)
//   opts.findCoupon: (code) => { code, percent, label } | null  (may throw a 400 for expired/used-up coupons)
function quote(skus, ent = [], couponCode = '', opts = {}) {
  const { paid = {}, findCoupon = defaultFindCoupon } = opts;
  const notes = [];
  const seen = new Set();
  let lines = [];
  let callCount = 0;

  for (const raw of skus) {
    const line = describeSku(raw);
    if (!line) throw Object.assign(new Error(`Unknown product: ${raw}`), { status: 400 });
    if (line.kind === 'call') {
      if (++callCount > MAX_CALLS_PER_ORDER) throw Object.assign(new Error('You can buy up to 5 sessions at a time.'), { status: 400 });
      lines.push(line);
      continue;
    }
    if (seen.has(line.sku)) continue;
    seen.add(line.sku);
    if (owns(ent, line)) {
      notes.push({ type: 'owned', text: `You already own "${line.title}".` });
      continue;
    }
    lines.push(line);
  }

  // Drop anything made redundant by a bigger bundle in the same cart.
  const hasAll = lines.some((l) => l.kind === 'all');
  const sectionsInCart = new Set(lines.filter((l) => l.kind === 'section').map((l) => l.id));
  lines = lines.filter((l) => {
    const redundant = (hasAll && l.kind !== 'all' && l.kind !== 'call') || (l.kind === 'item' && sectionsInCart.has(l.section));
    if (redundant) notes.push({ type: 'covered', text: `"${l.title}" is already included in your bundle.` });
    return !redundant;
  });

  // Buying a section bundle after owning some of its single items: credit what was already paid (never below zero).
  const credits = [];
  for (const l of lines) {
    if (l.kind !== 'section') continue;
    const already = itemsInSection(l.id).reduce((n, i) => n + (paid[i.id] || 0), 0);
    const amount = Math.min(already, l.price);
    if (amount > 0) {
      credits.push({ sku: `credit:${l.sku}`, kind: 'credit', title: `Credit for ${getSection(l.id).title} you already own`, price: -amount });
      notes.push({ type: 'credit', text: `${inr(amount)} already paid for items in ${getSection(l.id).title} is deducted from this bundle.` });
    }
  }

  // Suggest a cheaper bundle when single items add up to more than the bundle price.
  if (!hasAll) {
    for (const s of sections) {
      if (!s.bundlePrice || sectionsInCart.has(s.id)) continue;
      const picked = lines.filter((l) => l.kind === 'item' && l.section === s.id);
      const sum = picked.reduce((n, l) => n + l.price, 0);
      if (picked.length && sum > s.bundlePrice) {
        notes.push({ type: 'upgrade', sku: `section:${s.id}`, text: `Your ${s.title} picks cost ${inr(sum)}. Get the full section for ${inr(s.bundlePrice)} and save ${inr(sum - s.bundlePrice)}.` });
      }
    }
    const rest = lines.filter((l) => l.kind !== 'call').reduce((n, l) => n + l.price, 0);
    if (rest > fullCourse.price) {
      notes.push({ type: 'upgrade', sku: 'all', text: `Go Pro for ${inr(fullCourse.price)} and save ${inr(rest - fullCourse.price)}.` });
    }
  }

  const gross = lines.reduce((n, l) => n + l.price, 0);
  const subtotal = gross + credits.reduce((n, c) => n + c.price, 0); // credits are negative
  let discount = 0;
  let coupon = null;
  if (couponCode) {
    const code = String(couponCode).trim().toUpperCase();
    const c = findCoupon(code);
    if (!c) throw Object.assign(new Error('That coupon code is not valid.'), { status: 400 });
    coupon = { code, label: c.label };
    discount = Math.floor((subtotal * c.percent) / 100);
  }
  return { lines, credits, gross, subtotal, discount, total: subtotal - discount, coupon, notes };
}

module.exports = {
  sections, items, calls, fullCourse, DEFAULT_COUPONS,
  getItem, getSection, getCall, getCard, itemsInSection, chapterHtml, chapterToc, cardHtml, sectionStats,
  hasAccess, describeSku, quote, readingMinutes, loadCourses, validQuiz, ARCHIVED_COURSES, ARCHIVED_COURSE_IDS, MOVED_MODULES, COURSE_ORDER,
};
