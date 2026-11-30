// Cards shared by every page that lists courses, projects and cheat sheets, so price and status never drift apart.
import { html, raw, state, money, plural, isCourse, courseSummary, courseCounts, countChips, ownsItem } from './lib.js';

export const levelClass = (l) => (l === 'Beginner' ? 'good' : l === 'Advanced' ? 'warn' : 'accent');

// A course whose modules have no written lessons yet.
export const comingSoon = (item) => isCourse(item) && item.chapters.length === 0;

// Card footer summary: courses show written lessons, quizzes and projects (or "Coming soon"), other items count chapters.
export const sizeLabel = (item) => (isCourse(item) ? courseSummary(item) : plural(item.chapters.length, 'chapter'));

// The same summary as icon chips, with the module count first, for course cards.
function sizeChips(item) {
  if (!isCourse(item)) return html`<span class="small muted">${sizeLabel(item)}</span>`;
  const c = courseCounts(item);
  return html`<span class="card-counts"><span class="small muted">${plural(c.modules, 'module')}</span>${c.written ? countChips(c, { compact: true }) : html`<span class="small muted">Coming soon</span>`}</span>`;
}

// "Free", "Owned", or the rupee price with "Included in Pro".
export function priceBlock(item) {
  if (item.free) return html`<span class="price-block"><b class="price-now free">Free</b></span>`;
  if (ownsItem(item)) return html`<span class="price-block"><b class="price-now owned">✓ Owned</b></span>`;
  return html`<span class="price-block"><b class="price-now">${money(item.price)}</b><small class="muted">Included in Pro</small></span>`;
}

// Toggle button for a notify-me list; `topic` is "course:<id>", "module:<course>/<module>" or "topic:<id>".
export function notifyButton(topic, cls = 'btn sm') {
  const on = !!state.user?.waitlist?.includes(topic);
  return html`<button class="${cls}" data-act="notify" data-topic="${topic}" aria-pressed="${String(on)}" ${on ? raw('title="Click to stop notifications"') : ''}>${on ? '✓ We will notify you' : 'Notify me'}</button>`;
}

export function itemCard(item) {
  const owned = ownsItem(item);
  const course = isCourse(item);
  const soon = comingSoon(item);
  const haystack = [item.title, item.tagline, item.level, ...item.tags, ...(item.outline || []).map((m) => m.title)].join(' ').toLowerCase();
  const open = item.chapters.length ? 'read' : 'item';
  return html`
    <article class="card hover item-card" data-item data-search="${haystack}" data-level="${item.level}">
      <div class="meta"><span class="pill ${levelClass(item.level)}">${item.level}</span>
        ${soon ? html`<span class="pill">Coming soon</span>` : ''}
        ${course && !item.free && !soon && item.outline.some((m) => m.free) ? html`<span class="pill good">Free modules</span>` : ''}</div>
      <h3><a class="title" href="#/item/${item.id}">${item.title}</a></h3>
      <p class="muted small" style="margin:0">${item.tagline}</p>
      <div class="tags">${item.tags.map((t) => html`<span class="pill">${t}</span>`)}</div>
      <div class="foot">
        <div class="foot-info">${sizeChips(item)}${priceBlock(item)}</div>
        <span class="row" style="gap:8px">
          ${soon
            ? html`<a class="btn sm" href="#/item/${item.id}">View course</a>${notifyButton(`course:${item.id}`)}`
            : owned
              ? html`<a class="btn sm primary" href="#/${open}/${item.id}">${!item.chapters.length ? 'View course' : item.free ? (course ? 'Start free' : 'Read free') : 'Open'}</a>`
              : html`<a class="btn sm" href="#/item/${item.id}">${course ? 'View course' : 'Preview'}</a>
                     <button class="btn sm primary" data-act="buy" data-sku="item:${item.id}">Buy ${money(item.price)}</button>`}
        </span>
      </div>
    </article>`;
}
