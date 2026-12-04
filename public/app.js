// Entry point: boots the app, wires the hash router and global click handling.
import { $, $$, state, api, toast, addToCart, html, captureUtm, shareLink, getItem, pruneCart } from './lib.js';
import { renderHeader, renderFooter, openAuth, openCart, openBooking, closeOverlay } from './ui.js';
import { initConsent, reopenConsent } from './consent.js';
import * as pages from './pages.js';

const main = $('#main');
let renderToken = 0;

// Share links and crawlers use real paths (/item/pj-pdf-rag); the SPA routes on the hash, so map one onto the other.
function mapPathToHash() {
  if (location.pathname !== '/' && !location.hash) history.replaceState(null, '', `/${location.search}#${location.pathname}`);
}

// The route is the path part of the hash; a query string (#/dsa?role=ai-engineer) belongs to the page, not the router.
function parseRoute() {
  return (location.hash.replace(/^#\/?/, '').split('?')[0] || '').split('/').filter(Boolean).map(decodeURIComponent);
}

// Send the browser to another hash route without adding a history entry, then render it.
const go = (hash) => { history.replaceState(null, '', hash); return resolve(parseRoute()); };

async function resolve([page, a, b, c]) {
  // Links to archived courses land on the course that now covers the topic, or on the same lesson when it moved there.
  const moved = ['item', 'read', 'quiz', 'practice'].includes(page) && a && !getItem(a) && state.catalog.redirects?.[a];
  if (moved) return go(page === 'read' && b && getItem(moved)?.chapters.some((u) => u.id === b) ? `#/read/${moved}/${b}${c ? `/${encodeURIComponent(c)}` : ''}` : `#/item/${moved}`);
  // Links to a module that was merged into another open the module that now holds its lessons.
  const movedModule = page === 'item' && b && state.catalog.movedModules?.[a]?.[b];
  if (movedModule) return go(`#/item/${a}/${movedModule}`);
  switch (page) {
    case undefined: return pages.home();
    case 'section': return a === 'courses' ? go('#/courses') : pages.section(a);
    case 'courses': return a ? go('#/courses') : pages.courses();
    case 'roadmaps': return a ? (b ? pages.roadmapTopic(a, b) : pages.roadmap(a)) : pages.roadmaps();
    case 'bookmarks': return pages.bookmarks();
    case 'notes': return pages.notes();
    case 'explore': return go('#/section/cheatsheets');
    case 'programs': return go('#/courses');
    case 'pricing': return pages.pricing(a);
    case 'item': return pages.itemPage(a, b);
    case 'read': return pages.reader(a, b, c);
    case 'quiz': return pages.quiz(a);
    case 'practice': return pages.practice(a, b);
    case 'dsa':
      if (a === 'roles') return pages.dsaRoles(b);
      if (a === 'companies') return pages.dsaCompanies(b);
      if (a === 'patterns') return pages.dsaPatterns(b);
      return a ? pages.dsaQuestion(a) : pages.dsaList();
    case 'search': return pages.search(a || '');
    case 'dashboard': return pages.dashboard();
    case 'profile': return pages.profile();
    case 'contact': return pages.contact();
    case 'legal': return pages.legal(a);
    case 'admin': return pages.admin(a);
    case 'login': return { view: await pages.home(), mount: () => openAuth() };
    default: return pages.notFound();
  }
}

function addCopyButtons() {
  $$('.prose pre').forEach((pre) => {
    if ($('.copy-btn', pre)) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText($('code', pre).innerText); btn.textContent = 'Copied'; } catch { btn.textContent = 'Press Ctrl+C'; }
      setTimeout(() => (btn.textContent = 'Copy'), 1500);
    });
    pre.appendChild(btn);
  });
}

const errorView = (err) => html`<section class="container center" style="padding:80px 20px" role="alert">
  <div style="font-size:2.6rem">${err.offline ? '📡' : '⚠️'}</div>
  <h1>${err.offline ? 'You appear to be offline' : 'Something went wrong'}</h1>
  <p class="muted">${err.offline ? 'Check your internet connection. This page will work again once you are back online.' : err.message}</p>
  <div class="row" style="justify-content:center"><button class="btn primary" data-act="retry">Try again</button><a class="btn" href="#/">Back to home</a></div></section>`;

async function render({ keepScroll = false } = {}) {
  const token = ++renderToken;
  renderHeader();
  // Only show a spinner if the page is slow to arrive, so quick navigations do not flash.
  const slow = keepScroll ? null : setTimeout(() => { if (token === renderToken) main.innerHTML = '<div class="spinner" role="status" aria-label="Loading"></div>'; }, 200);
  let result;
  try {
    result = await resolve(parseRoute());
  } catch (err) {
    result = errorView(err);
  }
  clearTimeout(slow);
  if (token !== renderToken) return; // a newer navigation superseded this one
  // Lets the stylesheet hide the WhatsApp button where it would cover the content (lessons, quizzes, a DSA problem).
  const [page, second] = parseRoute();
  document.body.dataset.page = page === 'dsa' && second && !['roles', 'companies', 'patterns'].includes(second) ? 'dsa-problem' : page || 'home';
  const view = result.view ?? result;
  main.innerHTML = view.s ?? view;
  addCopyButtons();
  const { brand } = state.catalog;
  document.title = result.title ? `${result.title} | ${brand}` : `${brand} - Become a GenAI Engineer`;
  if (!keepScroll) { window.scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }
  try {
    result.mount?.(main, { keepScroll });
  } catch (err) {
    main.innerHTML = errorView(err).s;
  }
}

// ---- error boundary: unexpected errors from our own code show a notice with a way to recover ----
// Errors from third-party scripts (analytics, payment widgets) are ignored: the site must keep working without them.
const appError = $('#app-error');
function showAppError(message) {
  appError.innerHTML = html`<span>${message || 'Something went wrong on this page.'}</span>
    <button class="btn sm" data-act="retry">Reload this page</button><button class="link-btn" data-act="dismiss-error">Dismiss</button>`.s;
  appError.classList.remove('hidden');
}
const hideAppError = () => appError.classList.add('hidden');
window.addEventListener('error', (e) => {
  if (e.filename && e.filename.startsWith(location.origin)) showAppError();
});
window.addEventListener('unhandledrejection', (e) => {
  const r = e.reason;
  if (r instanceof Error && (r.status !== undefined || String(r.stack || '').includes(location.origin))) showAppError(r.message);
});

state.rerender = () => render({ keepScroll: true });

// ---- global click actions (data-act="...") ----
const actions = {
  login: () => openAuth(),
  retry: () => { hideAppError(); return state.catalog ? render() : location.reload(); },
  'dismiss-error': () => hideAppError(),
  skip: () => main.focus(),
  'open-cart': () => openCart(),
  'cookie-settings': () => reopenConsent(),
  'delete-account': () => pages.deleteAccount(),
  share: (el) => shareLink(el.dataset.url, el.dataset.title),
  // Table-of-contents links: scroll to the section and update the address without re-rendering the page.
  anchor(el) {
    const target = document.getElementById(`h-${el.dataset.anchor}`);
    if (!target) return;
    history.replaceState(null, '', el.getAttribute('href'));
    target.setAttribute('tabindex', '-1');
    target.scrollIntoView({ block: 'start' });
    target.focus({ preventScroll: true });
  },
  'toggle-menu'(el) {
    const menu = $('#usermenu');
    menu?.classList.toggle('hidden');
    el.setAttribute('aria-expanded', String(!menu?.classList.contains('hidden')));
  },
  'toggle-nav'(el) {
    const open = $('#navlinks')?.classList.toggle('open');
    el.setAttribute('aria-expanded', String(!!open));
  },
  // Course page: open or close every module at once.
  'toggle-modules'(el) {
    const open = el.getAttribute('aria-pressed') !== 'true';
    $$('.modules > details.module').forEach((d) => { d.open = open; });
    el.setAttribute('aria-pressed', String(open));
    el.textContent = open ? 'Collapse all' : 'Expand all';
  },
  async logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
    } catch (e) {
      toast(`${e.message} You are still signed in.`, 'error');
      return;
    }
    state.user = null;
    toast('You have been signed out.');
    location.hash = '#/';
    render();
  },
  buy(el) {
    addToCart(el.dataset.sku);
    renderHeader();
    openCart();
  },
  book: (el) => openBooking(Number(el.dataset.credit), el.dataset.title),
  'link-contact': (el) => pages.linkContact(el.dataset.channel),
  async notify(el) {
    const topic = el.dataset.topic;
    if (!state.user) { openAuth({ next: () => actions.notify({ dataset: { topic } }) }); return; }
    const on = state.user.waitlist?.includes(topic);
    try {
      if (on) await api(`/waitlist?topic=${encodeURIComponent(topic)}`, { method: 'DELETE' });
      else await api('/waitlist', { method: 'POST', body: { topic } });
      state.user.waitlist = on ? state.user.waitlist.filter((t) => t !== topic) : [...(state.user.waitlist || []), topic];
      toast(on ? 'You will not be notified.' : 'Done. We will let you know when it is ready.', 'ok');
      state.rerender();
    } catch (e) { toast(e.message, 'error'); }
  },
  async 'toggle-done'(el) {
    try {
      await api(`/items/${el.dataset.item}/chapters/${el.dataset.chapter}/progress`, { method: 'POST', body: { done: el.dataset.done === '1' } });
      state.rerender();
    } catch (e) { toast(e.message, 'error'); }
  },
  async 'cancel-booking'(el) {
    if (!confirm('Cancel this session? You can rebook a new slot with the same session credit.')) return;
    try { await api(`/bookings/${el.dataset.id}`, { method: 'DELETE' }); toast('Session cancelled. Pick a new slot any time.', 'ok'); state.rerender(); }
    catch (e) { toast(e.message, 'error'); }
  },
};

document.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]');
  if (act) { e.preventDefault(); actions[act.dataset.act]?.(act); return; }
  const scroll = e.target.closest('[data-scroll]');
  if (scroll) {
    e.preventDefault();
    const target = document.getElementById(scroll.dataset.scroll);
    if (location.hash !== '#/' && location.hash !== '') { location.hash = '#/'; setTimeout(() => document.getElementById(scroll.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }), 300); }
    else target?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (!e.target.closest('.user-menu')) $('#usermenu')?.classList.add('hidden');
  if (e.target.closest('.nav-links a')) $('#navlinks')?.classList.remove('open');
});

document.addEventListener('submit', async (e) => {
  const form = e.target.closest('[data-newsletter]');
  if (!form) return;
  e.preventDefault();
  try {
    await api('/subscribe', { method: 'POST', body: { email: new FormData(form).get('email'), source: 'footer' } });
    form.reset();
    toast('Thanks for subscribing!', 'ok');
  } catch (err) { toast(err.message, 'error'); }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeOverlay();
  const menu = $('#usermenu');
  if (menu && !menu.classList.contains('hidden')) { menu.classList.add('hidden'); $('[data-act="toggle-menu"]')?.focus(); }
});
window.addEventListener('hashchange', () => { closeOverlay(); hideAppError(); render(); });

// ---- offline notice ----
const offline = $('#offline');
const syncOnline = () => offline.classList.toggle('hidden', navigator.onLine);
window.addEventListener('online', () => { syncOnline(); toast('You are back online.', 'ok'); });
window.addEventListener('offline', syncOnline);
syncOnline();

// ---- boot ----
(async function boot() {
  mapPathToHash();
  captureUtm();
  try {
    const [catalog, me] = await Promise.all([api('/catalog'), api('/me')]);
    state.catalog = catalog;
    state.user = me.user;
    pruneCart();
  } catch (err) {
    main.innerHTML = errorView(err).s;
    return;
  }
  renderFooter();
  initConsent();
  await render();
})();
