// DSA practice: #/dsa lists hand-picked problems (filter by topic, level, importance or text; sort by importance,
// difficulty, topic or name). Clicking a problem opens it on LeetCode; each row also links to GeeksforGeeks and to
// our own page, #/dsa/<id>, with hints, the pattern and Python solutions. The section unlocks with any purchase
// (the server enforces it: locked users get the titles only).
import { $, $$, html, raw, api, plural, toast, state, icons } from './lib.js';

const levelClass = (l) => (l === 'Easy' ? 'good' : l === 'Hard' ? 'warn' : 'accent');
const KIND = { opt: ['Optimal', 'good'], brute: ['Brute force', 'warn'], alt: ['Alternative', 'accent'], py: ['Pythonic', ''] };
const TIER = { 1: ['Must know', 'warn'], 2: ['Very likely', 'accent'], 3: ['Good to know', ''] };
const LEVEL_ORDER = { Easy: 1, Medium: 2, Hard: 3 };
const SORTS = {
  importance: (a, b) => a.tier - b.tier || LEVEL_ORDER[a.difficulty] - LEVEL_ORDER[b.difficulty],
  difficulty: (a, b) => LEVEL_ORDER[a.difficulty] - LEVEL_ORDER[b.difficulty] || a.tier - b.tier,
  topic: (a, b) => a.topicIndex - b.topicIndex || a.tier - b.tier,
  name: (a, b) => a.title.localeCompare(b.title),
};
const SOLVED_KEY = 'dailyai_dsa_solved';
const SORT_KEY = 'dailyai_dsa_sort';

// "Solved" marks are a per-browser convenience, so they live in localStorage rather than the database.
function loadSolved() {
  try { return new Set(JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]')); } catch { return new Set(); }
}
function saveSolved(set) {
  try { localStorage.setItem(SOLVED_KEY, JSON.stringify([...set])); } catch { toast('Could not save your progress in this browser.', 'error'); }
}

function loadSort() {
  try { const v = localStorage.getItem(SORT_KEY); return SORTS[v] ? v : 'importance'; } catch { return 'importance'; }
}
function saveSort(v) {
  try { localStorage.setItem(SORT_KEY, v); } catch { /* storage unavailable */ }
}

// Not cached: whether the section is unlocked changes when the user signs in or buys something.
const loadAll = () => api('/dsa');

const tierPill = (t) => html`<span class="pill ${TIER[t][1]}">${TIER[t][0]}</span>`;

function lockedBanner() {
  return html`<div class="bundle dsa-lock" role="region" aria-label="DSA practice is locked">
    <div><b>${icons.lock} Unlock DSA practice with Pro or any purchase</b>
      <div class="muted small">Go Pro, or buy any course, project or 1:1 session, and every problem opens up for good: LeetCode and GeeksforGeeks links, hints, the pattern behind each problem and tested Python solutions.${state.user ? '' : ' Already a customer? Sign in.'}</div></div>
    <div class="row">${state.user ? '' : html`<button class="btn" data-act="login">Sign in</button>`}<a class="btn primary" href="#/pricing">✦ Go Pro</a><a class="btn" href="#/section/courses">See courses</a><a class="btn" href="#/section/projects">See projects</a></div>
  </div>`;
}

const NEW_TAB = html`<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`;
const ext = (href, label, cls = '') => html`<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${NEW_TAB}</a>`;

function row(q, solved) {
  const hay = `${q.title} ${q.topic} ${q.difficulty} ${TIER[q.tier][0]}`.toLowerCase();
  const open = !!q.links;
  return html`<li class="card ${open ? 'hover' : ''} dsa-row" data-q="${q.id}" data-search="${hay}">
    ${open
      ? html`<label class="dsa-check"><input type="checkbox" data-solved="${q.id}" ${solved.has(q.id) ? raw('checked') : ''} aria-label="Mark ${q.title} as solved"></label>`
      : html`<span class="dsa-check muted" aria-hidden="true">${icons.lock}</span>`}
    <div class="dsa-main">
      ${open ? html`<a class="title" href="${q.links.leetcode}" target="_blank" rel="noopener noreferrer">${q.title} ${NEW_TAB}</a>` : html`<span class="title">${q.title}</span>`}
      <div class="small muted">${q.topic}</div>
    </div>
    ${tierPill(q.tier)}
    <span class="pill ${levelClass(q.difficulty)}">${q.difficulty}</span>
    ${open ? html`<span class="dsa-links small">
      ${ext(q.links.leetcode, 'LeetCode')}
      ${ext(q.links.gfg, 'GFG')}
      <a href="#/dsa/${q.id}">Hints${q.hasSolutions ? ' & solutions' : ''}</a>
    </span>` : ''}
  </li>`;
}

export async function list() {
  const { unlocked, topics, levels, questions } = await loadAll();
  questions.forEach((q) => { q.topicIndex = topics.indexOf(q.topic); });
  const solved = loadSolved();
  const sort = loadSort();
  const must = questions.filter((q) => q.tier === 1).length;
  return {
    title: 'DSA Practice',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / DSA Practice</div>
      <h1>DSA practice</h1>
      <p class="muted">${plural(questions.length, 'hand-picked interview problem')} across ${plural(topics.length, 'topic')}, ranked by how often they come up: start with the ${must} marked "Must know". Click a problem to open it on LeetCode, or use the links on the right for GeeksforGeeks and for hints, the pattern and Python solutions.</p></section>
      <section class="container">
        ${unlocked ? '' : lockedBanner()}
        <form class="filters" role="search" data-filters>
          <input type="search" name="q" placeholder="Search problems..." aria-label="Search problems">
          <select name="topic" aria-label="Filter by topic"><option value="">All topics</option>${topics.map((t) => html`<option>${t}</option>`)}</select>
          <select name="level" aria-label="Filter by difficulty"><option value="">All levels</option>${levels.map((l) => html`<option>${l}</option>`)}</select>
          <select name="tier" aria-label="Filter by importance"><option value="">Any importance</option>${[1, 2, 3].map((t) => html`<option value="${t}">${TIER[t][0]}</option>`)}</select>
          <select name="sort" aria-label="Sort problems">${[['importance', 'Sort: most important first'], ['difficulty', 'Sort: easiest first'], ['topic', 'Sort: by topic'], ['name', 'Sort: A to Z']].map(([v, l]) => html`<option value="${v}" ${v === sort ? raw('selected') : ''}>${l}</option>`)}</select>
        </form>
        <p class="muted small" data-count aria-live="polite"></p>
        <ul class="dsa-list" data-list>${[...questions].sort(SORTS[sort]).map((q) => row(q, solved))}</ul>
        <div class="card center hidden" data-empty><p class="muted" style="margin:0">Nothing matches your filters. Try a different word, topic or level.</p></div>
      </section>`,
    mount(root) {
      const form = $('[data-filters]', root);
      const list = $('[data-list]', root);
      const rows = $$('[data-q]', root);
      const byId = new Map(questions.map((q) => [q.id, q]));
      let sorted = sort;
      const apply = () => {
        const f = new FormData(form);
        const words = String(f.get('q')).trim().toLowerCase().split(/\s+/).filter(Boolean);
        const topic = f.get('topic');
        const level = f.get('level');
        const tier = Number(f.get('tier')) || 0;
        if (f.get('sort') !== sorted) {
          sorted = f.get('sort');
          saveSort(sorted);
          rows.sort((a, b) => SORTS[sorted](byId.get(a.dataset.q), byId.get(b.dataset.q))).forEach((el) => list.appendChild(el));
        }
        let shown = 0;
        for (const el of rows) {
          const q = byId.get(el.dataset.q);
          const ok = words.every((w) => el.dataset.search.includes(w)) && (!topic || q.topic === topic) && (!level || q.difficulty === level) && (!tier || q.tier === tier);
          el.classList.toggle('hidden', !ok);
          if (ok) shown++;
        }
        $('[data-empty]', root).classList.toggle('hidden', shown > 0);
        const done = [...solved].filter((id) => questions.some((q) => q.id === id)).length;
        $('[data-count]', root).textContent = unlocked ? `${plural(shown, 'problem')} shown · ${done} of ${questions.length} marked solved on this device` : `${plural(shown, 'problem')} shown`;
      };
      form.addEventListener('input', apply);
      form.addEventListener('submit', (e) => e.preventDefault());
      list.addEventListener('change', (e) => {
        const box = e.target.closest('[data-solved]');
        if (!box) return;
        if (box.checked) solved.add(box.dataset.solved); else solved.delete(box.dataset.solved);
        saveSolved(solved);
        apply();
      });
      apply();
    },
  };
}

const solution = (s) => {
  const [label, cls] = KIND[s.kind];
  return html`<details class="faq dsa-sol"><summary>${s.name} <span class="pill ${cls}">${label}</span>${s.time ? html` <span class="small muted">time ${s.time}${s.space ? `, space ${s.space}` : ''}</span>` : ''}</summary>
    <pre><code>${s.code}</code></pre>${s.note ? html`<p class="small">${s.note}</p>` : ''}</details>`;
};

export async function question(id) {
  // The list says whether the section is unlocked, so a locked visitor never requests the details (and sees no 401/403).
  const { unlocked, questions } = await loadAll();
  const t = questions.find((x) => x.id === id);
  if (!t) return null;
  const detail = unlocked
    ? await api(`/dsa/${encodeURIComponent(id)}`).catch((err) => { if ([401, 403].includes(err.status)) return { status: err.status }; throw err; })
    : { status: 403 };
  if (detail.status) {
    return {
      title: `${t.title} - DSA Practice`,
      view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/dsa">DSA Practice</a> / ${t.title}</div>
        <div class="meta">${tierPill(t.tier)}<span class="pill ${levelClass(t.difficulty)}">${t.difficulty}</span><span class="pill">${t.topic}</span></div>
        <h1>${t.title}</h1></section>
        <section class="container dsa-detail">${lockedBanner()}<div class="row"><a class="btn" href="#/dsa">All problems</a></div></section>`,
    };
  }
  const q = detail.question;
  const i = questions.findIndex((x) => x.id === q.id);
  const solved = loadSolved();
  const sameTopic = questions.filter((x) => x.topic === q.topic && x.id !== q.id).sort(SORTS.importance);
  return {
    title: `${q.title} - DSA Practice`,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/dsa">DSA Practice</a> / ${q.title}</div>
      <div class="meta">${tierPill(q.tier)}<span class="pill ${levelClass(q.difficulty)}">${q.difficulty}</span><span class="pill">${q.topic}</span></div>
      <h1>${q.title}</h1></section>
      <section class="container dsa-detail">
        <div class="card"><span class="eyebrow">The problem</span><p>${q.statement}</p>
          <p class="small muted" style="margin-bottom:0">This is a short summary. The full statement, examples and constraints are on the judge site.</p></div>
        <div class="card dsa-go"><span class="eyebrow">Solve it</span>
          <p class="muted small">Both open in a new tab, and you can come back here for hints.</p>
          <div class="row">${ext(q.links.leetcode, 'Solve on LeetCode', 'btn primary lg')}${ext(q.links.gfg, 'Find on GeeksforGeeks', 'btn lg')}</div>
          <label class="dsa-solved"><input type="checkbox" data-solved ${solved.has(q.id) ? raw('checked') : ''}> I solved this one</label></div>
        ${q.hints.length || q.pattern ? html`<div class="card"><span class="eyebrow">Hints</span>
          <p class="muted small">Try on your own first. Reveal one hint at a time.</p>
          ${q.hints.map((h, n) => html`<details class="faq dsa-hint"><summary>Hint ${n + 1}</summary><p>${h}</p></details>`)}
          ${q.pattern ? html`<details class="faq dsa-hint"><summary>Pattern and complexity</summary>
            <p><b>Pattern:</b> ${q.pattern}</p><p style="margin-bottom:0"><b>Time:</b> ${q.time} · <b>Space:</b> ${q.space}</p></details>` : ''}</div>` : ''}
        ${q.solutions.length ? html`<div class="card prose"><span class="eyebrow">Python solutions</span>
          <p class="muted small">From brute force to optimal. Write the optimal one from memory before you leave the topic.</p>
          ${q.pitch ? html`<details class="faq dsa-sol"><summary>How to explain it in an interview</summary><p>${q.pitch}</p></details>` : ''}
          ${q.solutions.map(solution)}
          ${q.edge ? html`<p class="small muted"><b>Edge cases to mention:</b> ${q.edge}</p>` : ''}</div>` : ''}
        ${sameTopic.length ? html`<div class="card"><span class="eyebrow">More in ${q.topic}</span>
          <ul class="dsa-more">${sameTopic.map((x) => html`<li><a href="#/dsa/${x.id}">${x.title}</a> <span class="pill ${levelClass(x.difficulty)}">${x.difficulty}</span></li>`)}</ul></div>` : ''}
        <div class="row"><a class="btn" href="#/dsa">All problems</a>${questions[i + 1] ? html`<a class="btn" href="#/dsa/${questions[i + 1].id}">Next: ${questions[i + 1].title}</a>` : ''}</div>
      </section>`,
    mount(root) {
      $('[data-solved]', root).addEventListener('change', (e) => {
        if (e.target.checked) solved.add(q.id); else solved.delete(q.id);
        saveSolved(solved);
      });
    },
  };
}
