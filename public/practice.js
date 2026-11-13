// Practice page and flashcard sessions: #/practice, #/practice/today, #/practice/<item-id>[/<chapter-id>].
// The same flashcards() component also powers the reader's practice mode.
import { $, $$, html, raw, state, api, plural, getItem, getSection } from './lib.js';
import { loginNeeded } from './ui.js';

// Runs a flashcard session inside `box`. Each answer is saved before moving on; a failed save keeps the card
// on screen with the error, so pressing the grade button again retries it.
export function flashcards(box, cards, { exitHref = '', exitLabel = 'Back to practice', onExit } = {}) {
  let queue = cards;
  let i = 0;
  let knew = 0;
  let missed = [];
  let revealed = false;
  let saving = false;

  const exit = () => (exitHref ? html`<a class="btn" href="${exitHref}">${exitLabel}</a>` : html`<button class="btn" type="button" data-exit>${exitLabel}</button>`);
  const bindExit = () => $('[data-exit]', box)?.addEventListener('click', () => onExit?.());

  function draw(error = '') {
    const card = queue[i];
    box.innerHTML = html`<div class="fc" role="region" aria-label="Flashcards">
      <div class="row fc-top">
        <span class="small muted" aria-live="polite">Card ${i + 1} of ${queue.length}${card.itemTitle ? ` · ${card.itemTitle}` : ''}</span>
        ${card.box ? html`<span class="pill">Box ${card.box} of 5</span>` : html`<span class="pill accent">New card</span>`}
      </div>
      <div class="progress" aria-hidden="true"><i style="width:${Math.round((i / queue.length) * 100)}%"></i></div>
      <div class="card fc-card">
        <span class="eyebrow">Question</span>
        <h2 class="fc-q">${raw(card.q)}</h2>
        ${revealed ? html`<div class="fc-a prose" tabindex="-1"><span class="eyebrow">Model answer</span>${raw(card.a)}</div>` : ''}
      </div>
      <div class="error-text" role="alert">${error}</div>
      <div class="row fc-actions">
        ${revealed
          ? html`<button class="btn lg" type="button" data-grade="0">\u2717 Didn't know</button><button class="btn primary lg" type="button" data-grade="1">\u2713 Knew it</button>`
          : html`<button class="btn primary lg" type="button" data-reveal>Show answer</button>`}
        ${exit()}
      </div>
      <p class="small muted fc-keys">Say your answer first, then reveal. Keys: <kbd>Space</kbd> show answer, <kbd>K</kbd> knew it, <kbd>D</kbd> didn't know.</p>
    </div>`.s;
    $('[data-reveal]', box)?.addEventListener('click', reveal);
    $$('[data-grade]', box).forEach((b) => b.addEventListener('click', () => grade(b.dataset.grade === '1')));
    bindExit();
  }

  function reveal() {
    revealed = true;
    draw();
    $('.fc-a', box)?.focus();
  }

  async function grade(value) {
    if (saving) return;
    saving = true;
    $$('[data-grade]', box).forEach((b) => { b.disabled = true; });
    const card = queue[i];
    try {
      await api(`/practice/cards/${encodeURIComponent(card.id)}/grade`, { method: 'POST', body: { knew: value } });
    } catch (err) {
      saving = false;
      draw(`${err.message} Your answer was not saved yet - press the button again to retry.`);
      $(`[data-grade="${value ? 1 : 0}"]`, box)?.focus();
      return;
    }
    saving = false;
    if (value) knew++; else missed.push(card);
    i++;
    revealed = false;
    if (i < queue.length) { draw(); $('[data-reveal]', box)?.focus(); } else done();
  }

  function done() {
    box.innerHTML = html`<div class="fc card center" role="status">
      <div class="success-mark">\u2713</div>
      <h2 tabindex="-1">Session complete</h2>
      <p class="muted">You knew ${knew} of ${queue.length}. ${missed.length ? 'The ones you missed come back tomorrow.' : 'These cards come back in a few days.'}</p>
      <div class="row" style="justify-content:center">
        ${missed.length ? html`<button class="btn primary" type="button" data-again>Go through the ${plural(missed.length, 'missed card')} again</button>` : ''}
        ${exit()}
      </div></div>`.s;
    $('[data-again]', box)?.addEventListener('click', () => {
      queue = missed;
      missed = [];
      knew = 0;
      i = 0;
      draw();
      $('[data-reveal]', box)?.focus();
    });
    bindExit();
    ($('[data-again]', box) || $('h2', box)).focus();
  }

  const onKey = (e) => {
    if (!box.isConnected || !$('.fc-card', box)) { if (!box.isConnected) document.removeEventListener('keydown', onKey); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (document.getElementById('overlays')?.children.length) return; // a dialog is open
    const key = e.key.toLowerCase();
    if (!revealed && key === ' ' && !e.target.closest?.('button, a')) { e.preventDefault(); reveal(); }
    else if (revealed && key === 'k') grade(true);
    else if (revealed && key === 'd') grade(false);
  };
  document.addEventListener('keydown', onKey);
  draw();
}

// ------------------------------------------------------------------ pages
export async function practice(itemId, chapterId) {
  if (!state.user) return loginNeeded('Sign in to practise interview questions as flashcards. The rapid-fire cheat sheet questions are free.');
  if (!itemId) return overview();
  return session(itemId === 'today' ? '' : itemId, chapterId);
}

const deckCard = (d) => html`<article class="card deck">
  <div class="small muted">${getSection(d.section)?.title || ''}</div>
  <h3 style="margin:4px 0 10px">${d.title}</h3>
  <div class="progress" aria-hidden="true"><i style="width:${Math.round((d.seen / d.total) * 100)}%"></i></div>
  <p class="small muted" style="margin:8px 0 12px">${d.seen}/${d.total} seen · ${d.due} due · ${d.mastered} mastered</p>
  <a class="btn sm primary" href="#/practice/${d.itemId}">Practise all ${d.total}</a></article>`;

async function overview() {
  const s = await api('/practice');
  const locked = state.catalog.items.filter((i) => i.cardCount && !s.decks.some((d) => d.itemId === i.id));
  const streakNote = s.streak.current && !s.streak.today ? ' (practise today to keep it)' : '';
  return {
    title: 'Practice',
    view: html`<section class="container page-head"><h1>Practice</h1>
      <p class="muted" style="max-width:740px">Flashcards built from the interview questions in your courses and the rapid-fire cheat sheet.
        Answer out loud, reveal the model answer, then grade yourself honestly. Cards you miss come back tomorrow; cards you know come back after 2, 4, 8 and then 16 days.</p></section>
    <section class="container" style="padding-bottom:50px">
      <div class="stats">
        <div class="stat"><b>${s.dueToday}</b><span>Cards due today</span></div>
        <div class="stat"><b>${s.streak.current}</b><span>Day streak${streakNote}</span></div>
        <div class="stat"><b>${s.streak.best}</b><span>Best streak</span></div>
      </div>
      <div style="margin:22px 0 36px">${s.dueToday
        ? html`<a class="btn primary lg" href="#/practice/today">Start today's review · ${plural(s.dueToday, 'card')}</a>
          <p class="small muted" style="margin:10px 0 0">Includes up to ${s.newPerDay} new cards a day so the reviews stay manageable.</p>`
        : html`<div class="notice">You're all caught up for today. Come back tomorrow, or practise any deck below.</div>`}</div>
      <h2>Your decks</h2>
      ${s.decks.length ? html`<div class="grid cols-3">${s.decks.map(deckCard)}</div>` : html`<p class="muted">No decks yet.</p>`}
      ${locked.length ? html`<h2 style="margin-top:40px">Unlock more questions</h2>
        <p class="muted small">Buy a topic to unlock its deck, or <a href="#/pricing">go Pro</a> to unlock all ${plural(locked.reduce((n, i) => n + i.cardCount, 0), 'question')} at once.</p>
        <div class="grid cols-3">${locked.map((i) => html`<article class="card deck">
        <div class="small muted">${getSection(i.section)?.title || ''}</div><h3 style="margin:4px 0 8px">${i.title}</h3>
        <p class="small muted">${plural(i.cardCount, 'interview question')} with model answers.</p>
        <a class="btn sm" href="#/item/${i.id}">See ${i.title}</a></article>`)}</div>` : ''}
    </section>`,
  };
}

async function session(itemId, chapterId) {
  const query = itemId ? `item=${encodeURIComponent(itemId)}&mode=all${chapterId ? `&chapter=${encodeURIComponent(chapterId)}` : ''}` : '';
  let data;
  try {
    data = await api(`/practice/session?${query}`);
  } catch (err) {
    const item = getItem(itemId);
    if (err.status !== 403 || !item) throw err;
    return html`<section class="container center" style="padding:80px 20px"><h1>Unlock ${item.title} to practise its questions</h1>
      <p class="muted">${plural(item.cardCount, 'interview question')} with model answers are waiting.</p>
      <div class="row" style="justify-content:center"><a class="btn primary" href="#/item/${item.id}">View ${item.title}</a><a class="btn" href="#/pricing">✦ Go Pro - unlock every deck</a></div></section>`;
  }
  const title = data.item ? data.item.title : "Today's review";
  return {
    title: `Practice: ${title}`,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/practice">Practice</a> / ${title}</div><h1>${title}</h1></section>
      <section class="container" style="padding-bottom:50px" data-fc></section>`,
    mount(root) {
      const box = $('[data-fc]', root);
      if (!data.cards.length) {
        box.innerHTML = html`<div class="card center"><p>Nothing is due right now. Nice work!</p><a class="btn" href="#/practice">Back to practice</a></div>`.s;
        return;
      }
      flashcards(box, data.cards, { exitHref: '#/practice' });
    },
  };
}
