// Bookmarks (#/bookmarks) and Notes (#/notes).
import { $$, html, state, api, toast, getItem } from './lib.js';
import { loginNeeded } from './ui.js';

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
          <a class="btn primary" href="#/courses">Browse courses</a> <a class="btn" href="#/section/cheatsheets">Cheat sheets</a></div>`}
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
          <a class="btn primary" href="#/courses">Browse courses</a></div>`}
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
