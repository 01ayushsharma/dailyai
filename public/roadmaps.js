// Roadmaps (#/roadmaps, #/roadmaps/<id>) and Bookmarks (#/bookmarks).
import { $$, html, state, api, toast, plural, getItem } from './lib.js';
import { loginNeeded } from './ui.js';

const notFoundView = () => html`<section class="container center" style="padding:90px 20px"><div style="font-size:3rem">🧭</div><h1>Page not found</h1>
  <p class="muted">The page you're looking for doesn't exist.</p><a class="btn primary" href="#/roadmaps">See roadmaps</a></section>`;
const TYPE_LABEL = { course: 'Course', module: 'Module', cheatsheet: 'Cheat sheet', project: 'Project', dsa: 'Practice' };
const pct = (p) => (p && p.total ? Math.round((p.done / p.total) * 100) : 0);
const finished = (s) => !!s.progress && s.progress.total > 0 && s.progress.done >= s.progress.total;

// One roadmap as a vertical path. Steps for lessons that are not written yet stay in the path as "Coming soon".
function pathView(r) {
  return html`<ol class="rm-path">${r.steps.map((s, i) => html`<li class="rm-step ${finished(s) ? 'done' : ''} ${s.ready ? '' : 'soon'}">
    <span class="rm-dot" aria-hidden="true">${finished(s) ? '✓' : i + 1}</span>
    <div class="rm-body">
      <div class="rm-head"><span class="pill">${TYPE_LABEL[s.type]}</span>${s.ready ? '' : html`<span class="pill">Coming soon</span>`}
        ${finished(s) ? html`<span class="pill good">Done</span>` : ''}</div>
      <h3><a href="${s.href}">${s.title}</a></h3>
      ${s.parent ? html`<div class="small muted">in ${s.parent}</div>` : ''}
      <p class="muted small" style="margin:4px 0 0">${s.note}</p>
      ${s.progress && s.progress.total ? html`<div class="progress" style="margin-top:10px"><i style="width:${pct(s.progress)}%"></i></div>
        <div class="small muted" style="margin-top:4px">${s.progress.done}/${s.progress.total} lessons done</div>` : ''}
    </div></li>`)}</ol>`;
}

export async function roadmaps() {
  const { roadmaps: list } = await api('/roadmaps');
  return {
    title: 'Roadmaps',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Roadmaps</div>
      <h1>🧭 Roadmaps</h1><p class="muted" style="max-width:720px">Not sure where to start? Pick the path that fits your goal. Each one lists the courses, cheat sheets and projects in the order we suggest.</p></section>
      <section class="container" style="padding-bottom:40px"><div class="grid cols-3">
        ${list.map((r) => {
          const started = r.steps.filter((s) => s.progress && s.progress.done > 0).length;
          return html`<a class="card hover hub-card" href="#/roadmaps/${r.id}">
            <span class="pill accent" style="align-self:flex-start">${r.audience}</span><h3>${r.title}</h3>
            <p class="muted small" style="margin:0">${r.description}</p>
            <div class="foot"><div class="small muted">${plural(r.steps.length, 'step')}${state.user && started ? ` · ${started} started` : ''}</div><span class="btn sm">View →</span></div></a>`;
        })}
      </div></section>`,
  };
}

export async function roadmap(id) {
  const { roadmaps: list } = await api('/roadmaps');
  const r = list.find((x) => x.id === id);
  if (!r) return notFoundView();
  const doneCount = r.steps.filter(finished).length;
  return {
    title: r.title,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/roadmaps">Roadmaps</a> / ${r.title}</div>
      <span class="pill accent">${r.audience}</span><h1 style="margin-top:10px">${r.title}</h1>
      <p class="muted" style="max-width:720px">${r.description}</p>
      ${state.user ? html`<p class="small muted">${doneCount} of ${plural(r.steps.length, 'step')} finished</p>` : html`<p class="small muted"><button class="link-btn" data-act="login">Sign in</button> to see your progress on each step.</p>`}</section>
      <section class="container" style="padding-bottom:50px;max-width:820px">${pathView(r)}
        <p style="margin-top:28px"><a class="btn" href="#/roadmaps">All roadmaps</a></p></section>`,
  };
}

// Bookmarked lessons and cheat-sheet chapters, grouped by course or sheet, each removable.
export async function bookmarks() {
  if (!state.user) return loginNeeded('Sign in to see your bookmarks.');
  const { rows } = await api('/bookmarks');
  const marked = rows.filter((m) => m.bookmarked);
  const groups = new Map();
  for (const m of marked) (groups.get(m.itemId) || groups.set(m.itemId, []).get(m.itemId)).push(m);
  const KIND = { courses: 'Course', cheatsheets: 'Cheat sheet', projects: 'Project' };
  return {
    title: 'Bookmarks',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Bookmarks</div>
      <h1>★ Bookmarks</h1><p class="muted">Lessons and cheat-sheet chapters you saved while reading. Your written notes are in <a href="#/notes">Notes</a>.</p></section>
      <section class="container" style="padding-bottom:40px;max-width:820px">
      ${marked.length ? [...groups].map(([itemId, list]) => html`<div class="card" style="margin-bottom:16px">
        <div class="small muted">${KIND[getItem(itemId)?.section] || ''}</div>
        <h3 style="margin:2px 0 10px"><a href="#/item/${itemId}" style="color:inherit">${list[0].itemTitle}</a></h3>
        <ul class="marks">${list.map((m) => html`<li class="row" style="justify-content:space-between;gap:12px;align-items:flex-start">
          <div><a href="#/read/${m.itemId}/${m.chapterId}">★ ${m.chapterTitle}</a>
</div>
          <button class="btn sm" data-unbookmark data-item="${m.itemId}" data-chapter="${m.chapterId}" aria-label="Remove bookmark: ${m.chapterTitle}">Remove</button></li>`)}</ul></div>`)
        : html`<div class="card center"><p class="muted">No bookmarks yet. Press ☆ Bookmark while reading a lesson to save it here.</p>
          <a class="btn primary" href="#/courses/free">Open a free course</a> <a class="btn" href="#/section/cheatsheets">Cheat sheets</a></div>`}
      </section>`,
    mount(root) {
      $$('[data-unbookmark]', root).forEach((btn) => btn.addEventListener('click', async () => {
        btn.disabled = true;
        try {
          await api(`/items/${btn.dataset.item}/chapters/${btn.dataset.chapter}/state`, { method: 'PUT', body: { bookmarked: false } });
          toast('Bookmark removed.', 'ok');
          state.rerender();
        } catch (e) { toast(e.message, 'error'); btn.disabled = false; }
      }));
    },
  };
}

// Notes are private text written in the reader; shown apart from bookmarks, grouped by course.
export async function notes() {
  if (!state.user) return loginNeeded('Sign in to see your notes.');
  const { rows } = await api('/bookmarks');
  const noted = rows.filter((m) => m.note);
  const groups = new Map();
  for (const m of noted) (groups.get(m.itemId) || groups.set(m.itemId, []).get(m.itemId)).push(m);
  const KIND = { courses: 'Course', cheatsheets: 'Cheat sheet', projects: 'Project' };
  return {
    title: 'Notes',
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Notes</div>
      <h1>Notes</h1><p class="muted">Private notes you wrote while reading. Saved lessons are in <a href="#/bookmarks">Bookmarks</a>.</p></section>
      <section class="container" style="padding-bottom:40px;max-width:820px">
      ${noted.length ? [...groups].map(([itemId, list]) => html`<div class="card" style="margin-bottom:16px">
        <div class="small muted">${KIND[getItem(itemId)?.section] || ''}</div>
        <h3 style="margin:2px 0 10px"><a href="#/item/${itemId}" style="color:inherit">${list[0].itemTitle}</a></h3>
        <ul class="marks">${list.map((m) => html`<li class="row" style="justify-content:space-between;gap:12px;align-items:flex-start">
          <div><a href="#/read/${m.itemId}/${m.chapterId}">${m.chapterTitle}</a>
            <p class="small muted" style="margin:2px 0 0;white-space:pre-wrap">${m.note}</p></div>
          <button class="btn sm" data-delnote data-item="${m.itemId}" data-chapter="${m.chapterId}" aria-label="Delete note: ${m.chapterTitle}">Delete</button></li>`)}</ul></div>`)
        : html`<div class="card center"><p class="muted">No notes yet. Write one in the Notes box while reading a lesson.</p>
          <a class="btn primary" href="#/courses/free">Open a free course</a></div>`}
      </section>`,
    mount(root) {
      $$('[data-delnote]', root).forEach((btn) => btn.addEventListener('click', async () => {
        if (!confirm('Delete this note?')) return;
        btn.disabled = true;
        try {
          await api(`/items/${btn.dataset.item}/chapters/${btn.dataset.chapter}/state`, { method: 'PUT', body: { note: '' } });
          toast('Note deleted.', 'ok');
          state.rerender();
        } catch (e) { toast(e.message, 'error'); btn.disabled = false; }
      }));
    },
  };
}
