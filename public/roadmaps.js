// Roadmaps: #/roadmaps (the list), #/roadmaps/<id> (stages > topic groups > topics) and #/roadmaps/<id>/<topic>.
import { $, $$, html, raw, state, api, toast, plural, getItem } from './lib.js';
import { openAuth } from './ui.js';
import { priceBlock, notifyButton } from './cards.js';

const LEVEL = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const LEVEL_CLASS = { beginner: 'good', intermediate: 'accent', advanced: 'warn' };
const TYPE = { lesson: 'Lesson', module: 'Module', course: 'Course', cheatsheet: 'Cheat sheet', project: 'Project', 'dsa-topic': 'DSA topic', 'dsa-question': 'DSA problem' };
const pct = (p) => (p && p.total ? Math.round((p.done / p.total) * 100) : 0);
const mins = (m) => (m >= 90 ? `${Math.round(m / 6) / 10} h` : `${m} min`);
const hasMaterial = (t) => t.links.some((l) => l.ready);

const notFoundView = () => html`<section class="container center" style="padding:90px 20px"><div style="font-size:3rem">🧭</div><h1>Page not found</h1>
  <p class="muted">The page you're looking for doesn't exist.</p><a class="btn primary" href="#/roadmaps">See roadmaps</a></section>`;

// Which topic groups are expanded; kept while the learner ticks topics so the page does not fold back up.
const openGroups = new Set();

// One link to our material. A course link also shows its price block.
function linkChip(l) {
  const course = l.type === 'course' ? getItem(l.itemId) : null;
  return html`<a class="rmx-link ${l.ready ? '' : 'soon'}" href="${l.href}"><span class="rmx-type">${TYPE[l.type]}</span><span>${l.title}</span>
    ${l.ready ? '' : html`<span class="pill">Coming soon</span>`}${course ? priceBlock(course) : ''}</a>`;
}

// The tick box. A topic finished through its lessons is checked and locked; ticking while signed out asks to sign in.
function tickBox(t) {
  const auto = t.byLessons && !t.manual;
  return html`<label class="rmx-check"><input type="checkbox" data-tick="${t.id}" ${t.done ? raw('checked') : ''} ${auto ? raw('disabled') : ''}
    aria-label="${auto ? 'Done through its lessons: ' : 'Mark as done: '}${t.title}"${auto ? raw(' title="Done: every lesson in this topic is complete"') : ''}><span aria-hidden="true"></span></label>`;
}

function topicRow(t, rid) {
  return html`<li class="rmx-topic ${t.done ? 'done' : ''}">
    ${tickBox(t)}
    <div class="rmx-main">
      <div class="rmx-line"><a class="rmx-title" href="#/roadmaps/${rid}/${t.id}">${t.title}</a>
        <span class="pill ${LEVEL_CLASS[t.level]}">${LEVEL[t.level]}</span>${t.optional ? html`<span class="pill" title="Good to know, not required">Optional</span>` : ''}
        <span class="small muted">${mins(t.estMinutes)}</span></div>
      <p class="small muted rmx-sum">${t.summary}</p>
      <div class="rmx-links">${t.links.map(linkChip)}
        ${hasMaterial(t) ? '' : html`<span class="small muted">Material coming soon</span>${notifyButton(`topic:${t.id}`, 'btn sm')}`}</div>
    </div></li>`;
}

function groupView(r, s, g, gi) {
  const key = `${r.id}:${s.n}:${gi}`;
  return html`<details class="card module rmx-group" data-group="${key}" ${openGroups.has(key) ? raw('open') : ''}>
    <summary><span class="mod-title">${g.title}</span>
      <span class="mod-meta"><span class="rmx-count" aria-label="${g.progress.done} of ${plural(g.progress.total, 'topic')} done">${g.progress.done}/${g.progress.total}</span></span></summary>
    ${g.summary ? html`<p class="muted small mod-desc">${g.summary}</p>` : ''}
    <ul class="rmx-topics">${g.topics.map((t) => topicRow(t, r.id))}</ul>
    ${g.hasDsa && r.role ? html`<p class="small rmx-dsa"><a href="#/dsa/roles/${r.role}">Practice problems for ${r.roleName} roles →</a></p>` : ''}
  </details>`;
}

function stageView(r, s) {
  return html`<section class="rmx-stage" id="rmx-stage-${s.n}" aria-labelledby="rmx-h-${s.n}">
    <header class="rmx-stage-head"><span class="rmx-num" aria-hidden="true">${s.n}</span>
      <div><h2 id="rmx-h-${s.n}" tabindex="-1"><span class="sr-only">Stage ${s.n}: </span>${s.title}</h2><p class="muted">${s.goal}</p></div>
      <span class="rmx-count" aria-label="${s.progress.done} of ${plural(s.progress.total, 'topic')} done in this stage">${s.progress.done}/${s.progress.total}</span></header>
    <div class="rmx-groups">${s.groups.map((g, gi) => groupView(r, s, g, gi))}</div>
    ${s.milestone ? html`<div class="rmx-milestone"><span class="rmx-flag" aria-hidden="true">🏁</span><div><b>Hands-on milestone</b><div>${s.milestone.title}
      ${s.milestone.link ? html`<a href="${s.milestone.link.href}">${s.milestone.link.title}</a>` : ''}</div></div></div>` : ''}
  </section>`;
}

// ------------------------------------------------------------------ the list
export async function roadmaps() {
  const { roadmaps: list, following } = await api('/roadmaps');
  return {
    title: 'Roadmaps',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Roadmaps</div>
      <h1>🧭 Roadmaps</h1><p class="muted" style="max-width:720px">Detailed skill roadmaps: stages of topic groups, each topic linked to our own lessons, cheat sheets, projects and practice. Tick topics off as you go.</p></section>
      <section class="container" style="padding-bottom:40px"><div class="grid cols-3">
        ${list.map((r) => html`<a class="card hover hub-card" href="#/roadmaps/${r.id}">
          <div class="row" style="gap:6px"><span class="pill accent">${r.roleName || 'Role-neutral'}</span>${following === r.id ? html`<span class="pill good">Following</span>` : ''}</div>
          <h3>${r.title}</h3><div class="small muted">${r.audience}</div>
          <p class="muted small" style="margin:0">${r.description}</p>
          <div class="small muted">About ${plural(r.estWeeks, 'week')} · ${plural(r.stages, 'stage')} · ${plural(r.topics, 'topic')}</div>
          ${r.progress ? html`<div><div class="progress"><i style="width:${pct(r.progress)}%"></i></div><div class="small muted" style="margin-top:4px">${r.progress.done}/${r.progress.total} topics done</div></div>` : ''}
          <div class="foot"><span></span><span class="btn sm">View →</span></div></a>`)}
      </div></section>`,
  };
}

// ------------------------------------------------------------------ one roadmap
async function toggleTopic(box, rerender) {
  if (!state.user) { box.checked = !box.checked; openAuth({ reason: 'Sign in to track your progress.', next: () => rerender() }); return; }
  try {
    await api(`/roadmap-topics/${box.dataset.tick}/done`, { method: 'POST', body: { done: box.checked } });
    rerender();
  } catch (e) { box.checked = !box.checked; toast(e.message, 'error'); }
}

export async function roadmap(id) {
  let data;
  try { data = await api(`/roadmaps/${encodeURIComponent(id)}`); } catch (e) { if (e.status === 404) return notFoundView(); throw e; }
  const r = data.roadmap;
  // An old roadmap id resolves to the new roadmap; show its address.
  if (r.id !== id) history.replaceState(null, '', `#/roadmaps/${r.id}`);
  const signedIn = !!state.user;
  const next = r.next;
  return {
    title: r.title,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/roadmaps">Roadmaps</a> / ${r.title}</div>
      <div class="row" style="gap:6px"><span class="pill accent">${r.roleName || 'Role-neutral'}</span><span class="pill">${r.audience}</span></div>
      <h1 style="margin-top:10px">${r.title}</h1>
      <p class="muted" style="max-width:760px">${r.description}</p>
      <p class="small muted">About ${plural(r.estWeeks, 'week')} at eight hours a week · ${plural(r.stages.length, 'stage')} · ${plural(r.groups, 'topic group')} · ${plural(r.topics, 'topic')} (${r.optionalTopics} optional)</p>
      ${signedIn ? html`<div style="max-width:520px"><div class="progress"><i style="width:${pct(r.progress)}%"></i></div>
          <div class="small muted" style="margin-top:4px">${r.progress.done} of ${plural(r.progress.total, 'topic')} done</div></div>`
        : html`<p class="small muted"><button class="link-btn" data-act="login">Sign in to track progress</button> and tick topics off.</p>`}
      <div class="row" style="margin-top:14px">
        ${next ? html`<a class="btn primary" href="${next.href}">${r.progress?.done ? 'Continue' : 'Start'}: ${next.title}</a>` : html`<span class="pill good">You have finished every topic</span>`}
        <button class="btn" data-follow="${r.id}" aria-pressed="${String(data.following)}">${data.following ? '✓ Following this roadmap' : 'Follow this roadmap'}</button>
        <button class="btn" data-expand aria-pressed="false">Expand all groups</button>
      </div></section>
      <section class="container rmx-layout" style="padding-bottom:50px">
        <nav class="rmx-map" aria-label="Stages of ${r.title}"><ol>${r.stages.map((s) => html`<li><button type="button" class="rmx-map-btn" data-stage="${s.n}">
          <span class="rmx-map-n">${s.n}</span><span class="rmx-map-t">${s.title}</span><span class="rmx-map-c">${s.progress.done}/${s.progress.total}</span></button></li>`)}</ol></nav>
        <div class="rmx-stages">${r.stages.map((s) => stageView(r, s))}
          <p><a class="btn" href="#/roadmaps">All roadmaps</a></p></div>
      </section>`,
    mount(root) {
      const rerender = () => state.rerender();
      $$('[data-tick]', root).forEach((box) => box.addEventListener('change', () => toggleTopic(box, rerender)));
      $$('[data-group]', root).forEach((d) => d.addEventListener('toggle', () => { if (d.open) openGroups.add(d.dataset.group); else openGroups.delete(d.dataset.group); }));
      $$('[data-stage]', root).forEach((b) => b.addEventListener('click', () => {
        const el = document.getElementById(`rmx-stage-${b.dataset.stage}`);
        el.scrollIntoView({ block: 'start' });
        $('h2', el).focus({ preventScroll: true });
      }));
      const expand = $('[data-expand]', root);
      expand.addEventListener('click', () => {
        const open = expand.getAttribute('aria-pressed') !== 'true';
        expand.setAttribute('aria-pressed', String(open));
        expand.textContent = open ? 'Collapse all groups' : 'Expand all groups';
        $$('[data-group]', root).forEach((d) => { d.open = open; });
      });
      $('[data-follow]', root).addEventListener('click', async () => {
        if (!state.user) { openAuth({ reason: 'Sign in to follow a roadmap.', next: rerender }); return; }
        try {
          await api('/me/roadmap', { method: 'PUT', body: { roadmap: data.following ? null : r.id } });
          state.user.roadmap = data.following ? null : r.id;
          toast(data.following ? 'You are no longer following this roadmap.' : 'You are following this roadmap. Your home page will suggest its next topic.', 'ok');
          rerender();
        } catch (e) { toast(e.message, 'error'); }
      });
    },
  };
}

// ------------------------------------------------------------------ one topic
export async function roadmapTopic(rid, tid) {
  let d;
  try { d = await api(`/roadmap-topics/${encodeURIComponent(tid)}?roadmap=${encodeURIComponent(rid)}`); } catch (e) { if (e.status === 404) return notFoundView(); throw e; }
  const t = d.topic;
  const ctx = d.siblings?.roadmap;
  const here = d.roadmaps.find((x) => x.id === ctx?.id);
  const href = (id) => `#/roadmaps/${ctx.id}/${id}`;
  return {
    title: t.title,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/roadmaps">Roadmaps</a>${ctx ? html` / <a href="#/roadmaps/${ctx.id}">${ctx.title}</a>` : ''} / ${t.title}</div>
      <div class="row" style="gap:6px"><span class="pill ${LEVEL_CLASS[t.level]}">${LEVEL[t.level]}</span>${t.optional ? html`<span class="pill">Optional</span>` : ''}
        <span class="pill">${mins(t.estMinutes)}</span>${here ? html`<span class="pill accent">Stage ${here.stage}: ${here.stageTitle}</span>` : ''}</div>
      <h1 style="margin-top:10px">${t.title}</h1><p class="muted" style="max-width:720px">${t.summary}</p>
      <div class="rmx-done">${tickBox(t)}<span>${t.byLessons && !t.manual ? 'Done: every lesson in this topic is complete.' : t.done ? 'Marked as done' : 'Mark as done'}</span></div></section>
      <section class="container rmx-topic-page" style="padding-bottom:50px">
        <div class="card"><span class="eyebrow">Learning material</span>
          ${t.links.length ? html`<div class="rmx-links col">${t.links.map(linkChip)}</div>` : ''}
          ${hasMaterial(t) ? '' : html`<p class="muted" style="margin:${t.links.length ? '12px' : '0'} 0 10px">Material coming soon.</p>${notifyButton(`topic:${t.id}`, 'btn')}`}</div>
        ${d.cheatsheets.length ? html`<div class="card"><span class="eyebrow">Related cheat sheets</span>
          <ul class="dsa-more">${d.cheatsheets.map((c) => html`<li><a href="${c.href}">${c.title}</a></li>`)}</ul></div>` : ''}
        ${d.questions.length ? html`<div class="card"><span class="eyebrow">Related DSA problems</span>
          <ul class="dsa-more">${d.questions.map((q) => html`<li><a href="#/dsa/${q.id}">${q.title}</a> <span class="pill">${q.difficulty}</span> <span class="small muted">${q.topic}</span></li>`)}</ul>
          ${ctx?.role ? html`<p class="small" style="margin:10px 0 0"><a href="#/dsa/roles/${ctx.role}">All practice problems for this role →</a></p>` : ''}</div>` : ''}
        <div class="card"><span class="eyebrow">Also in these roadmaps</span>
          <ul class="dsa-more">${d.roadmaps.map((x) => html`<li><a href="#/roadmaps/${x.id}">${x.title}</a> <span class="small muted">stage ${x.stage}: ${x.stageTitle}</span></li>`)}</ul></div>
        <div class="reader-nav" style="margin-top:0">
          ${d.siblings?.prev ? html`<a class="btn" href="${href(d.siblings.prev.id)}">← ${d.siblings.prev.title}</a>` : html`<span></span>`}
          ${ctx ? html`<a class="btn" href="#/roadmaps/${ctx.id}">Back to the roadmap</a>` : ''}
          ${d.siblings?.next ? html`<a class="btn" href="${href(d.siblings.next.id)}">${d.siblings.next.title} →</a>` : html`<span></span>`}
        </div>
      </section>`,
    mount(root) {
      $$('[data-tick]', root).forEach((box) => box.addEventListener('change', () => toggleTopic(box, () => state.rerender())));
    },
  };
}
