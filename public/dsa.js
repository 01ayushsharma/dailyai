// DSA practice. #/dsa lists hand-picked problems and filters them by topic, level, importance, role, company and text
// (the filters live in the address, e.g. #/dsa?company=acme&role=ai-engineer, so a view can be shared and survives a
// reload). #/dsa/roles[/<id>], #/dsa/companies[/<id>] and #/dsa/patterns[/<slug>] group the same problems. Clicking a
// problem opens it on LeetCode; each row also links to GeeksforGeeks and to our own page, #/dsa/<id>, with hints, the
// pattern and Python solutions. Hints, links and solutions unlock with any purchase (the server enforces it: locked
// users get titles, topics, companies and roles only).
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
async function loadAll() {
  const data = await api('/dsa');
  data.questions.forEach((q) => { q.topicIndex = data.topics.indexOf(q.topic); });
  return data;
}

const tierPill = (t) => html`<span class="pill ${TIER[t][1]}">${TIER[t][0]}</span>`;
const slugTitle = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const solvedOf = (list, solved) => list.filter((q) => solved.has(q.id)).length;

function lockedBanner() {
  return html`<div class="bundle dsa-lock" role="region" aria-label="DSA practice is locked">
    <div><b>${icons.lock} Unlock DSA practice with Pro or any purchase</b>
      <div class="muted small">Go Pro, or buy any course, project or 1:1 session, and every problem opens up for good: LeetCode and GeeksforGeeks links, hints, the pattern behind each problem and tested Python solutions.${state.user ? '' : ' Already a customer? Sign in.'}</div></div>
    <div class="row">${state.user ? '' : html`<button class="btn" data-act="login">Sign in</button>`}<a class="btn primary" href="#/pricing">✦ Go Pro</a><a class="btn" href="#/courses">See courses</a><a class="btn" href="#/section/projects">See projects</a></div>
  </div>`;
}

const NEW_TAB = html`<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`;
const ext = (href, label, cls = '') => html`<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${NEW_TAB}</a>`;

// The tabs under the page heading. Company and pattern views are left out until there is data for them.
function subnav(active, data) {
  const hasPatterns = data.questions.some((q) => q.patterns.length);
  const tabs = [['all', '#/dsa', 'All problems'], ['roles', '#/dsa/roles', 'By role'],
    ...(data.companies.length ? [['companies', '#/dsa/companies', 'By company']] : []), ...(hasPatterns ? [['patterns', '#/dsa/patterns', 'By pattern']] : [])];
  return html`<nav class="tabs" aria-label="DSA views">${tabs.map(([id, href, label]) => html`<a href="${href}" class="${id === active ? 'on' : ''}" ${id === active ? raw('aria-current="page"') : ''}>${label}</a>`)}</nav>`;
}

// "Asked at Google (2025), Amazon": one chip per company, with the source on hover (title) or tap (a toast). Nothing when there is no data.
function askedAt(q) {
  if (!q.companies.length) return '';
  const by = new Map();
  for (const c of q.companies) (by.get(c.company) || by.set(c.company, []).get(c.company)).push(c);
  return html`<span class="asked small muted">Asked at ${[...by.values()].map((list, i) => {
    const years = [...new Set(list.map((c) => c.year).filter(Boolean))].sort();
    const source = list.map((c) => c.source).join(' · ');
    return html`${i ? ', ' : ''}<button type="button" class="co-chip" data-source="${list[0].name}: ${source}" title="Source: ${source}">${list[0].name}${years.length ? ` (${years.join(', ')})` : ''}</button>`;
  })}</span>`;
}

function row(q, solved) {
  const hay = `${q.title} ${q.topic} ${q.difficulty} ${TIER[q.tier][0]} ${q.companies.map((c) => c.name).join(' ')}`.toLowerCase();
  const open = !!q.links;
  return html`<li class="card ${open ? 'hover' : ''} dsa-row" data-q="${q.id}" data-search="${hay}" data-roles="${q.roles.join(' ')}" data-companies="${[...new Set(q.companies.map((c) => c.company))].join(' ')}">
    ${open
      ? html`<label class="dsa-check"><input type="checkbox" data-solved="${q.id}" ${solved.has(q.id) ? raw('checked') : ''} aria-label="Mark ${q.title} as solved"></label>`
      : html`<span class="dsa-check muted" aria-hidden="true">${icons.lock}</span>`}
    <div class="dsa-main">
      ${open ? html`<a class="title" href="${q.links.leetcode}" target="_blank" rel="noopener noreferrer">${q.title} ${NEW_TAB}</a>` : html`<span class="title">${q.title}</span>`}
      <div class="small muted">${q.topic}</div>
      ${askedAt(q)}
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

// Tapping a company chip shows where the tag came from (hover shows it too, through the title).
function bindChips(root) {
  root.addEventListener('click', (e) => {
    const chip = e.target.closest('.co-chip');
    if (chip) toast(chip.dataset.source);
  });
}

// Behaviour shared by every list of rows: ticking "solved" and tapping a company chip.
function bindRows(root, solved, after) {
  root.addEventListener('change', (e) => {
    const box = e.target.closest('[data-solved]');
    if (!box) return;
    if (box.checked) solved.add(box.dataset.solved); else solved.delete(box.dataset.solved);
    saveSolved(solved);
    after();
  });
  bindChips(root);
}

// ------------------------------------------------------------------ filters in the address
const readFilters = () => {
  const p = new URLSearchParams(location.hash.split('?')[1] || '');
  return { q: p.get('q') || '', topic: p.get('topic') || '', level: p.get('level') || '', tier: p.get('tier') || '', role: p.get('role') || '', company: (p.get('company') || '').split(',').filter(Boolean), sort: p.get('sort') || '' };
};
function writeFilters(f) {
  const p = new URLSearchParams();
  for (const k of ['q', 'topic', 'level', 'tier', 'role', 'sort']) if (f[k]) p.set(k, f[k]);
  if (f.company.length) p.set('company', f.company.join(','));
  history.replaceState(null, '', `#/dsa${p.toString() ? `?${p}` : ''}`);
}

const opt = (value, label, current) => html`<option value="${value}" ${String(value) === String(current) ? raw('selected') : ''}>${label}</option>`;

export async function list() {
  const data = await loadAll();
  const { unlocked, topics, levels, roles, companies, questions } = data;
  const solved = loadSolved();
  const f = readFilters();
  const sort = SORTS[f.sort] ? f.sort : loadSort();
  const must = questions.filter((q) => q.tier === 1).length;
  return {
    title: 'DSA Practice',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / DSA Practice</div>
      <h1>DSA practice</h1>
      <p class="muted">${plural(questions.length, 'hand-picked interview problem')} across ${plural(topics.length, 'topic')}, ranked by how often they come up: start with the ${must} marked "Must know". Click a problem to open it on LeetCode, or use the links on the right for GeeksforGeeks and for hints, the pattern and Python solutions.</p>
      ${subnav('all', data)}</section>
      <section class="container">
        ${unlocked ? '' : lockedBanner()}
        <form class="filters" role="search" data-filters>
          <input type="search" name="q" value="${f.q}" placeholder="Search problems..." aria-label="Search problems">
          <select name="topic" aria-label="Filter by topic"><option value="">All topics</option>${topics.map((t) => opt(t, t, f.topic))}</select>
          <select name="level" aria-label="Filter by difficulty"><option value="">All levels</option>${levels.map((l) => opt(l, l, f.level))}</select>
          <select name="tier" aria-label="Filter by importance"><option value="">Any importance</option>${[1, 2, 3].map((t) => opt(t, TIER[t][0], f.tier))}</select>
          <select name="role" aria-label="Filter by role"><option value="">All roles</option>${roles.map((r) => opt(r.id, r.name, f.role))}</select>
          ${companies.length ? html`<details class="multi" data-multi><summary>Company <span class="multi-count" data-multi-count></span></summary>
            <div class="multi-panel" role="group" aria-label="Filter by company">${companies.map((c) => html`<label class="multi-opt"><input type="checkbox" name="company" value="${c.id}" ${f.company.includes(c.id) ? raw('checked') : ''}>
              <span>${c.name}</span><span class="muted small">${c.count}</span></label>`)}</div></details>` : ''}
          <select name="sort" aria-label="Sort problems">${[['importance', 'Sort: most important first'], ['difficulty', 'Sort: easiest first'], ['topic', 'Sort: by topic'], ['name', 'Sort: A to Z']].map(([v, l]) => opt(v, l, sort))}</select>
        </form>
        <p class="small muted" data-role-note hidden></p>
        <p class="muted small" data-count aria-live="polite"></p>
        <ul class="dsa-list" data-list>${[...questions].sort(SORTS[sort]).map((q) => row(q, solved))}</ul>
        <div class="card center hidden" data-empty><p class="muted" style="margin:0">Nothing matches your filters. Try a different word, topic, role or level.</p></div>
      </section>`,
    mount(root) {
      const form = $('[data-filters]', root);
      const listEl = $('[data-list]', root);
      const rows = $$('[data-q]', root);
      const byId = new Map(questions.map((q) => [q.id, q]));
      const roleById = new Map(roles.map((r) => [r.id, r]));
      let sorted = sort;
      const current = () => {
        const fd = new FormData(form);
        return { q: String(fd.get('q')).trim(), topic: fd.get('topic'), level: fd.get('level'), tier: fd.get('tier'), role: fd.get('role'), company: fd.getAll('company'), sort: fd.get('sort') === 'importance' ? '' : fd.get('sort') };
      };
      const apply = ({ write = true } = {}) => {
        const c = current();
        const sortKey = c.sort || 'importance';
        if (sortKey !== sorted) {
          sorted = sortKey;
          saveSort(sorted);
          rows.sort((a, b) => SORTS[sorted](byId.get(a.dataset.q), byId.get(b.dataset.q))).forEach((el) => listEl.appendChild(el));
        }
        const words = c.q.toLowerCase().split(/\s+/).filter(Boolean);
        let shown = 0;
        for (const el of rows) {
          const q = byId.get(el.dataset.q);
          const ok = words.every((w) => el.dataset.search.includes(w)) && (!c.topic || q.topic === c.topic) && (!c.level || q.difficulty === c.level)
            && (!c.tier || q.tier === Number(c.tier)) && (!c.role || el.dataset.roles.split(' ').includes(c.role))
            && (!c.company.length || c.company.some((id) => el.dataset.companies.split(' ').includes(id)));
          el.classList.toggle('hidden', !ok);
          if (ok) shown++;
        }
        $('[data-empty]', root).classList.toggle('hidden', shown > 0);
        const count = $('[data-multi-count]', root);
        if (count) count.textContent = c.company.length ? `(${c.company.length})` : '';
        const note = $('[data-role-note]', root);
        const role = roleById.get(c.role);
        note.hidden = !role;
        if (role) note.innerHTML = html`<b>${role.name}:</b> ${role.note} <a href="#/dsa/roles/${role.id}">See the full list for this role</a>`.s;
        const done = [...solved].filter((id) => questions.some((q) => q.id === id)).length;
        $('[data-count]', root).textContent = unlocked ? `${plural(shown, 'problem')} shown · ${done} of ${questions.length} marked solved on this device` : `${plural(shown, 'problem')} shown`;
        if (write) writeFilters(c);
      };
      form.addEventListener('input', () => apply());
      form.addEventListener('change', () => apply());
      form.addEventListener('submit', (e) => e.preventDefault());
      bindRows(listEl, solved, () => apply({ write: false }));
      apply({ write: false });
    },
  };
}

// ------------------------------------------------------------------ grouped views
function head(title, crumb, intro, data, active) {
  return html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/dsa">DSA Practice</a> / ${crumb}</div>
    <h1>${title}</h1>${intro ? html`<p class="muted" style="max-width:760px">${intro}</p>` : ''}${subnav(active, data)}</section>`;
}
const progressText = (list, solved) => `${solvedOf(list, solved)}/${list.length} solved`;
const rowsOf = (list, solved) => html`<ul class="dsa-list">${list.map((q) => row(q, solved))}</ul>`;
const empty = (text) => html`<div class="card center"><p class="muted" style="margin:0">${text}</p><p style="margin:12px 0 0"><a class="btn" href="#/dsa">All problems</a></p></div>`;

// Rebinds a grouped page after ticking: the counts change, so draw the page again where it stands.
const groupedMount = (solved) => (root) => bindRows(root, solved, () => state.rerender());

export async function roles(id) {
  const data = await loadAll();
  const solved = loadSolved();
  if (!id) {
    return {
      title: 'DSA by role',
      view: html`${head('DSA practice by role', 'By role', 'Pick the role you are interviewing for and practise the topics that matter most for it. This is editorial guidance, not company data.', data, 'roles')}
        <section class="container" style="padding-bottom:40px"><div class="grid cols-3">${data.roles.map((r) => {
          const list = data.questions.filter((q) => q.roles.includes(r.id));
          return html`<a class="card hover hub-card" href="#/dsa/roles/${r.id}"><h3>${r.name}</h3><p class="muted small" style="margin:0">${r.note}</p>
            <div class="small muted">${plural(list.length, 'problem')} · ${plural(r.topics.length, 'topic')}</div>
            <div class="foot"><span class="small muted">${progressText(list, solved)}</span><span class="btn sm">Open →</span></div></a>`;
        })}</div></section>`,
    };
  }
  const role = data.roles.find((r) => r.id === id);
  if (!role) return null;
  const list = data.questions.filter((q) => q.roles.includes(role.id));
  // The role's own topic order first, then any topic that only appears because a problem lists the role.
  const order = [...role.topics, ...data.topics.filter((t) => !role.topics.includes(t))];
  const groups = order.map((t) => [t, list.filter((q) => q.topic === t).sort(SORTS.importance)]).filter(([, g]) => g.length);
  return {
    title: `${role.name} - DSA`,
    view: html`${head(`DSA practice for ${role.name}`, role.name, role.note, data, 'roles')}
      <section class="container" style="padding-bottom:40px">
        ${data.unlocked ? '' : lockedBanner()}
        <p class="muted small" aria-live="polite">${plural(list.length, 'problem')} · ${progressText(list, solved)} on this device · <a href="#/dsa?role=${role.id}">Filter the full list for this role</a></p>
        ${groups.length ? groups.map(([topic, g]) => html`<section class="dsa-group"><h2 class="dsa-group-h">${topic} <span class="small muted">${progressText(g, solved)}</span></h2>${rowsOf(g, solved)}</section>`) : empty('No problems match this role yet.')}
      </section>`,
    mount: groupedMount(solved),
  };
}

export async function companies(id) {
  const data = await loadAll();
  const solved = loadSolved();
  const frequency = (q, company) => q.companies.filter((c) => c.company === company).length;
  if (!data.companies.length) {
    return { title: 'DSA by company', view: html`${head('DSA practice by company', 'By company', '', data, 'all')}<section class="container" style="padding-bottom:40px">${empty('Company data has not been added yet.')}</section>` };
  }
  if (!id) {
    return {
      title: 'DSA by company',
      view: html`${head('DSA practice by company', 'By company', 'Problems that candidates or the owner have reported for each company. Every tag has a source; hover or tap a company chip to see it.', data, 'companies')}
        <section class="container" style="padding-bottom:40px"><div class="grid cols-3">${data.companies.map((c) => {
          const list = data.questions.filter((q) => q.companies.some((x) => x.company === c.id));
          return html`<a class="card hover hub-card" href="#/dsa/companies/${c.id}"><div class="row" style="flex-wrap:nowrap"><span class="co-logo" style="${c.color ? `background:${c.color}` : ''}" aria-hidden="true">${c.letter}</span><h3 style="margin:0">${c.name}</h3></div>
            <div class="small muted">${plural(list.length, 'problem')}</div>
            <div class="foot"><span class="small muted">${progressText(list, solved)}</span><span class="btn sm">Open →</span></div></a>`;
        })}</div></section>`,
    };
  }
  const company = data.companies.find((c) => c.id === id);
  if (!company) return null;
  const list = data.questions.filter((q) => q.companies.some((c) => c.company === id))
    .sort((a, b) => frequency(b, id) - frequency(a, id) || SORTS.importance(a, b));
  return {
    title: `${company.name} - DSA`,
    view: html`${head(`${company.name} problems`, company.name, 'Sorted by how often the company is reported for each problem, then by importance.', data, 'companies')}
      <section class="container" style="padding-bottom:40px">
        ${data.unlocked ? '' : lockedBanner()}
        <p class="muted small" aria-live="polite">${progressText(list, solved)} on this device</p>
        ${rowsOf(list, solved)}</section>`,
    mount: groupedMount(solved),
  };
}

export async function patterns(slug) {
  const data = await loadAll();
  const solved = loadSolved();
  const all = new Map();
  for (const q of data.questions) for (const p of q.patterns) (all.get(p) || all.set(p, []).get(p)).push(q);
  const names = [...all.keys()].sort();
  if (slug && !all.has(slug)) return null;
  const shown = slug ? [slug] : names;
  return {
    title: 'DSA by pattern',
    view: html`${head('DSA practice by pattern', 'By pattern', 'The same idea shows up again and again. Practise one pattern at a time.', data, 'patterns')}
      <section class="container" style="padding-bottom:40px">
        ${data.unlocked ? '' : lockedBanner()}
        ${names.length ? html`<div class="chips" style="margin-bottom:18px">${names.map((p) => html`<a class="chip" href="#/dsa/patterns/${p}">${slugTitle(p)} <span class="muted">${all.get(p).length}</span></a>`)}</div>` : ''}
        ${shown.length ? shown.map((p) => html`<section class="dsa-group"><h2 class="dsa-group-h">${slugTitle(p)} <span class="small muted">${progressText(all.get(p), solved)}</span></h2>${rowsOf([...all.get(p)].sort(SORTS.importance), solved)}</section>`) : empty('No problems have been tagged with a pattern yet.')}
      </section>`,
    mount: groupedMount(solved),
  };
}

// ------------------------------------------------------------------ one problem
const solution = (s) => {
  const [label, cls] = KIND[s.kind];
  return html`<details class="faq dsa-sol"><summary>${s.name} <span class="pill ${cls}">${label}</span>${s.time ? html` <span class="small muted">time ${s.time}${s.space ? `, space ${s.space}` : ''}</span>` : ''}</summary>
    <pre><code>${s.code}</code></pre>${s.note ? html`<p class="small">${s.note}</p>` : ''}</details>`;
};

const roleChips = (q, data) => (q.roles.length ? html`<p class="small muted" style="margin:10px 0 0">Relevant for: ${q.roles.map((id, i) => html`${i ? ', ' : ''}<a href="#/dsa/roles/${id}">${data.roles.find((r) => r.id === id)?.name || id}</a>`)}</p>` : '');
const patternChips = (q) => (q.patterns.length ? html`<p class="small muted" style="margin:6px 0 0">Patterns: ${q.patterns.map((p, i) => html`${i ? ', ' : ''}<a href="#/dsa/patterns/${p}">${slugTitle(p)}</a>`)}</p>` : '');

export async function question(id) {
  // The list says whether the section is unlocked, so a locked visitor never requests the details (and sees no 401/403).
  const data = await loadAll();
  const { unlocked, questions } = data;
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
        <h1>${t.title}</h1><div>${askedAt(t)}</div></section>
        <section class="container dsa-detail">${lockedBanner()}<div class="row"><a class="btn" href="#/dsa">All problems</a></div></section>`,
      mount: bindChips,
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
      <h1>${q.title}</h1><div>${askedAt(t)}</div>${roleChips(t, data)}${patternChips(t)}</section>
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
      bindChips(root);
    },
  };
}
