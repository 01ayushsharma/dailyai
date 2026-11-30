// Shared helpers: safe HTML templating, API client, app state, cart, formatting.

// ---- HTML templating: every interpolation is escaped unless wrapped in raw() ----
export class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = (s) => new Raw(s);
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
function part(v) {
  if (v == null || v === false) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(part).join('');
  return esc(v);
}
export const html = (strings, ...vals) => new Raw(strings.reduce((out, s, i) => out + s + (i < vals.length ? part(vals[i]) : ''), ''));

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---- state ----
function loadCart() {
  try { return JSON.parse(localStorage.getItem('dailyai_cart') || '[]'); } catch { return []; }
}
export const state = {
  catalog: null,
  user: null,
  cart: loadCart(),
  coupon: '',
  rerender: () => {}, // set by app.js; re-renders header + current page
};

// ---- API ----
// `keepalive` lets a request finish while the tab is closing (used for the reading position).
export async function api(path, { method = 'GET', body, keepalive = false } = {}) {
  let res;
  try {
    res = await fetch('/api' + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'same-origin',
      keepalive,
    });
  } catch {
    const offline = navigator.onLine === false;
    throw Object.assign(new Error(offline ? 'You appear to be offline. Please check your connection and try again.' : 'Network error. Please check your connection.'), { status: 0, offline });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: res.status });
  return data;
}

// ---- toasts ----
export function toast(message, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), type === 'error' ? 6000 : 3800);
}

// Shows (or clears) the message in the .error-text box inside a form or dialog.
export const errBox = (root, msg) => { const e = $('.error-text', root); if (e) e.textContent = msg || ''; };

// ---- cart ----
function saveCart() {
  try { localStorage.setItem('dailyai_cart', JSON.stringify(state.cart)); } catch { /* storage unavailable */ }
}
export const setCart = (skus) => { state.cart = skus; saveCart(); };
// Only things that can be bought: not free courses, archived courses or unknown ids.
export function canBuy(sku) {
  const [kind, id] = sku.split(':');
  if (kind === 'item') { const i = getItem(id); return !!i && !i.free; }
  if (kind === 'section') return !!getSection(id)?.bundlePrice;
  return true;
}
// Drops cart lines that can no longer be bought (an old browser cart may hold an archived or now-free course).
export function pruneCart() {
  const kept = state.cart.filter(canBuy);
  if (kept.length !== state.cart.length) setCart(kept);
}
export function addToCart(sku) {
  if (!canBuy(sku)) return;
  const isCall = sku.startsWith('call:');
  if (!isCall && state.cart.includes(sku)) return;
  if (isCall && state.cart.filter((s) => s.startsWith('call:')).length >= 5) return toast('You can buy up to 5 sessions at a time.', 'error');
  setCart([...state.cart, sku]);
}
export function removeFromCart(sku) {
  const i = state.cart.indexOf(sku);
  if (i >= 0) setCart(state.cart.filter((_, n) => n !== i));
}

// ---- ownership (mirrors the server's rules; the server is still the source of truth) ----
const ent = () => state.user?.entitlements || [];
export const ownsAll = () => ent().some((e) => e.scope === 'all');
export const ownsSection = (id) => ownsAll() || ent().some((e) => e.scope === 'section' && e.target === id);
// A purchase of an archived course also opens the course that replaced it (state.catalog.redirects).
export const ownsItem = (item) => item.free || ownsSection(item.section)
  || ent().some((e) => e.scope === 'item' && (e.target === item.id || state.catalog?.redirects?.[e.target] === item.id));
export const getItem = (id) => state.catalog.items.find((i) => i.id === id);
export const getSection = (id) => state.catalog.sections.find((s) => s.id === id);

// ---- site structure: the top bar differs for signed-out and signed-in learners ----
const COURSES_MENU = {
  id: 'courses', label: 'Courses', href: '#/courses',
  links: [
    { href: '#/courses', label: 'All courses', icon: '📘', desc: 'Eight courses in learning order, from Python to AI products' },
    { href: '#/section/projects', label: 'AI Projects', icon: '🛠️', desc: 'Portfolio builds with talking points' },
    { href: '#/roadmaps', label: 'Not sure where to start?', icon: '🧭', desc: 'Pick a roadmap that fits your goal' },
  ],
};
const PRACTICE_MENU = {
  id: 'practice', label: 'Practice', href: '#/practice',
  links: [
    { href: '#/dsa', label: 'DSA', icon: '🧩', desc: 'Ranked coding problems with hints & solutions' },
    { href: '#/practice', label: 'Interview flashcards', icon: '🧠', desc: 'Spaced repetition from your courses and cheat sheets' },
    { href: '#/section/calls', label: '1:1 mock interviews & mentorship', icon: '🎯', desc: 'Book a live session with an expert' },
  ],
};
const CHEATSHEETS = { id: 'cheatsheets', label: 'Cheat Sheets', href: '#/section/cheatsheets' };
const ROADMAPS = { id: 'roadmaps', label: 'Roadmaps', href: '#/roadmaps' };
export const navFor = (user) => (user
  ? [{ id: 'home', label: 'Home', href: '#/' }, { id: 'learning', label: 'My Learning', href: '#/dashboard' }, COURSES_MENU, CHEATSHEETS, ROADMAPS, PRACTICE_MENU]
  : [COURSES_MENU, CHEATSHEETS, ROADMAPS, PRACTICE_MENU, { id: 'pricing', label: 'Pricing', href: '#/pricing' }]);
// Links shown in the Profile menu and, with everything else, in the mobile menu.
export const profileLinks = (user) => [
  { href: '#/bookmarks', label: 'Bookmarks' }, { href: '#/notes', label: 'Notes' }, { href: '#/profile', label: 'Profile & account' },
  ...(user?.isAdmin ? [{ href: '#/admin', label: 'Admin' }] : []),
];

// Which top-level menu a route belongs to (for highlighting).
export function activeNavId(route, user) {
  const r = route.replace(/^#\/?/, '/').split('?')[0];
  const part = r.split('/').filter(Boolean);
  const [page, a] = part;
  if (!page) return user ? 'home' : '';
  if (page === 'dashboard') return 'learning';
  if (page === 'courses' || page === 'login') return page === 'courses' ? 'courses' : '';
  if (page === 'roadmaps') return 'roadmaps';
  if (page === 'practice' || page === 'dsa') return 'practice';
  if (page === 'pricing') return 'pricing';
  const sectionOf = page === 'section' ? a : ['item', 'read', 'quiz'].includes(page) ? state.catalog?.items.find((i) => i.id === a)?.section : null;
  if (sectionOf === 'courses' || sectionOf === 'projects') return 'courses';
  if (sectionOf === 'cheatsheets') return 'cheatsheets';
  if (sectionOf === 'calls') return 'practice';
  return '';
}

// ---- courses: counts come from the written content, never from plans ----
export const isCourse = (item) => !!item.outline;
export function courseCounts(item) {
  const n = (t) => item.chapters.filter((u) => (u.type || 'lesson') === t).length;
  return { modules: item.outline.length, lessons: n('lesson'), quizzes: n('quiz'), projects: n('task'), written: item.chapters.length };
}
// "24 lessons · 3 quizzes · 2 projects", or "Coming soon" while nothing is written.
export function courseSummary(item) {
  const c = courseCounts(item);
  if (!c.written) return 'Coming soon';
  return [plural(c.lessons, 'lesson'), c.quizzes && plural(c.quizzes, 'quiz', 'quizzes'), c.projects && plural(c.projects, 'project')].filter(Boolean).join(' · ');
}
// Required lessons only: optional deep dives and placement quizzes do not count towards finishing.
export const requiredUnits = (item) => item.chapters.filter((u) => !u.optional);

// Small icon chips for lesson, quiz and mini-project counts ("📖 44  ? 8  🔧 23"). `compact` drops the words (the
// full wording stays in the tooltip and for screen readers); zero counts are left out.
const COUNT_KINDS = [
  ['lessons', 'lesson', 'lesson', 'lessons'],
  ['quizzes', 'quiz', 'quiz', 'quizzes'],
  ['projects', 'project', 'mini project', 'mini projects'],
];
export function countChips(counts, { compact = false } = {}) {
  const chips = COUNT_KINDS.filter(([key]) => counts[key]).map(([key, kind, one, many]) => {
    const n = counts[key];
    const words = `${n} ${n === 1 ? one : many}`;
    return html`<span class="cnt cnt-${kind}" title="${words}">${icons[kind]}<b>${n}</b> ${compact ? html`<span class="sr-only">${n === 1 ? one : many}</span>` : html`<span class="cnt-label">${n === 1 ? one : many}</span>`}</span>`;
  });
  return chips.length ? html`<span class="cnts${compact ? ' compact' : ''}">${chips}</span>` : '';
}
// Counts by type for a list of outline lessons or readable units.
export const countsOf = (list) => {
  const n = (t) => list.filter((u) => (u.type || 'lesson') === t).length;
  return { lessons: n('lesson'), quizzes: n('quiz'), projects: n('task') };
};

// ---- campaign attribution: first-touch utm_* parameters, kept in localStorage and sent on sign-up and checkout ----
export function captureUtm() {
  try {
    if (localStorage.getItem('dailyai_utm')) return;
    const params = new URLSearchParams(location.search);
    const utm = {};
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) if (params.get(k)) utm[k] = params.get(k).slice(0, 100);
    if (Object.keys(utm).length) localStorage.setItem('dailyai_utm', JSON.stringify(utm));
  } catch { /* storage unavailable */ }
}
export function getUtm() {
  try { return JSON.parse(localStorage.getItem('dailyai_utm') || 'null') || undefined; } catch { return undefined; }
}

// ---- sharing: the native share sheet on touch devices, otherwise copy the link ----
// (Desktop browsers on Windows also expose navigator.share, but there a plain copy with a confirmation is what people expect.)
export async function shareLink(url, title) {
  if (navigator.share && window.matchMedia?.('(pointer: coarse)').matches) {
    try { await navigator.share({ url, title }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('Link copied to clipboard.', 'ok'); } catch { toast(url); }
}
export const linkedinShareUrl = (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

// ---- formatting ----
export const money = (n) => (Number(n) < 0 ? '-' : '') + '₹' + Math.abs(Number(n)).toLocaleString('en-IN');
const IST = { timeZone: 'Asia/Kolkata' };
export const fmtDay = (ts) => new Intl.DateTimeFormat('en-IN', { ...IST, weekday: 'short', day: 'numeric', month: 'short' }).format(ts);
export const fmtTime = (ts) => new Intl.DateTimeFormat('en-IN', { ...IST, hour: 'numeric', minute: '2-digit', hour12: true }).format(ts).toUpperCase();
export const fmtDateTime = (ts) => `${fmtDay(ts)}, ${fmtTime(ts)} IST`;
export const fmtDate = (ts) => new Intl.DateTimeFormat('en-IN', { ...IST, day: 'numeric', month: 'short', year: 'numeric' }).format(ts);
export const fmtMonthYear = (ts) => new Intl.DateTimeFormat('en-IN', { ...IST, month: 'long', year: 'numeric' }).format(ts);
export const plural = (n, w, many = `${w}s`) => `${n} ${n === 1 ? w : many}`;

export const icons = {
  cart: raw('<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>'),
  lock: raw('<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'),
  menu: raw('<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>'),
  search: raw('<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'),
  lesson: raw('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>'),
  quiz: raw('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>'),
  project: raw('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg>'),
  chat: raw('<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.3z"/></svg>'),
};
