// Admin panel (#/admin/<tab>). Every action goes through the /api/admin endpoints, which re-check the admin role.
import { $, $$, html, raw, state, api, toast, money, fmtDay, fmtDate, fmtDateTime, errBox } from './lib.js';
import { openAuth, openModal, closeOverlay } from './ui.js';

const TABS = [['overview', 'Overview'], ['orders', 'Orders'], ['users', 'Users'], ['calls', 'Calls'], ['slots', 'Slots'], ['messages', 'Messages'], ['coupons', 'Coupons'], ['feedback', 'Feedback'], ['dsa', 'DSA data'], ['audit', 'Audit log']];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const who = (x) => x.email || x.phone || '-';
const table = (head, rows) => html`<div class="card table-wrap"><table class="t"><thead><tr>${head.map((h) => html`<th>${h}</th>`)}</tr></thead><tbody>${rows}</tbody></table></div>`;
const qs = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== '' && v != null)).toString();
const spinner = html`<div class="spinner" role="status" aria-label="Loading"></div>`;

// Re-fetches and redraws one panel region; `draw(data)` returns html and `bind(box, data, reload)` wires its controls.
function region(load, draw, bind) {
  return async function reload(box) {
    box.innerHTML = spinner.s;
    try {
      const data = await load();
      box.innerHTML = draw(data).s;
      bind(box, data, () => reload(box));
    } catch (e) { box.innerHTML = html`<div class="notice">${e.message} <button class="link-btn" data-retry>Retry</button></div>`.s; $('[data-retry]', box)?.addEventListener('click', () => reload(box)); }
  };
}

function pager(d) {
  const pages = Math.max(1, Math.ceil(d.total / d.pageSize));
  return html`<div class="row" style="justify-content:space-between;margin-top:12px"><span class="muted small">${d.total} total \u00b7 page ${d.page} of ${pages}</span>
    <span class="row" style="gap:8px"><button class="btn sm" data-page="${d.page - 1}" ${d.page <= 1 ? 'disabled' : ''}>Previous</button>
    <button class="btn sm" data-page="${d.page + 1}" ${d.page >= pages ? 'disabled' : ''}>Next</button></span></div>`;
}

// ------------------------------------------------------------------ overview
const plainTable = (head, rows) => html`<div class="table-wrap"><table class="t"><thead><tr>${head.map((h) => html`<th>${h}</th>`)}</tr></thead><tbody>${rows}</tbody></table></div>`;
const dayTs = (day) => Date.parse(`${day}T12:00:00+05:30`);

// Inline SVG bar chart, one bar per day. Each bar has a tooltip, the chart is summarised in its aria-label,
// and the non-zero days are also available as a table (readable on small screens and by screen readers).
function barChart(points, value, format, label) {
  const W = 560, H = 210, L = 64, R = 8, T = 14, B = 30;
  const max = Math.max(1, ...points.map(value));
  const bw = (W - L - R) / points.length;
  const y = (v) => T + (H - T - B) * (1 - v / max);
  const total = points.reduce((n, p) => n + value(p), 0);
  const days = points.filter((p) => value(p));
  return html`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label} per day over the last ${points.length} days, ${format(total)} in total">
    <line class="axis" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"/>
    <text class="tick" x="${L - 8}" y="${T + 5}" text-anchor="end">${format(max)}</text>
    <text class="tick" x="${L - 8}" y="${H - B + 5}" text-anchor="end">${format(0)}</text>
    ${points.map((p, i) => html`<rect class="bar" x="${(L + i * bw + 1).toFixed(1)}" y="${y(value(p)).toFixed(1)}" width="${Math.max(1, bw - 2).toFixed(1)}" height="${(H - B - y(value(p))).toFixed(1)}"><title>${fmtDay(dayTs(p.day))}: ${format(value(p))}</title></rect>`)}
    ${points.map((p, i) => (i % 10 === 0 ? html`<text class="tick" x="${(L + i * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${fmtDay(dayTs(p.day))}</text>` : ''))}
  </svg>
  <details class="chart-data"><summary class="small muted">Show as a table</summary>${days.length
    ? plainTable(['Day', label], days.map((p) => html`<tr><td>${fmtDay(dayTs(p.day))}</td><td>${format(value(p))}</td></tr>`))
    : html`<p class="muted small">Nothing in this period.</p>`}</details>`;
}

function funnelChart(f) {
  const steps = [['Signed up', f.signups], ['Started checkout', f.startedCheckout], ['Bought something', f.purchased]];
  const width = (n) => Math.max(2, (230 * n) / Math.max(1, f.signups));
  return html`<svg class="chart" viewBox="0 0 440 150" role="img" aria-label="${steps.map(([l, n]) => `${l}: ${n}`).join(', ')}">
    ${steps.map(([label, n], i) => html`<text class="lbl" x="0" y="${i * 50 + 29}">${label}</text>
      <rect class="bar" x="140" y="${i * 50 + 8}" width="${width(n).toFixed(1)}" height="32" rx="6"/>
      <text class="val" x="${(148 + width(n)).toFixed(1)}" y="${i * 50 + 29}">${n}${i && f.signups ? ` (${Math.round((n / f.signups) * 100)}%)` : ''}</text>`)}
  </svg>`;
}

async function overview() {
  const [d, a] = await Promise.all([api('/admin/summary'), api('/admin/analytics?days=30')]);
  const stat = (n, label) => html`<div class="stat"><b>${n}</b><span>${label}</span></div>`;
  const empty = (text) => html`<p class="muted small">${text}</p>`;
  return {
    view: html`${d.placeholders.length ? html`<div class="notice" style="margin-bottom:18px"><b>Placeholder contact details.</b> ${d.placeholders.join(', ')} still ${d.placeholders.length === 1 ? 'has its' : 'have their'} value from <code>.env.example</code>, so the site hides those links (footer, contact page and the WhatsApp button). Set real values in <code>.env</code> and restart.</div>` : ''}<div class="stats">${stat(d.users, 'Users')}${stat(d.paidOrders, 'Paid orders')}${stat(money(d.revenue), 'Revenue')}
      ${stat(d.upcomingCalls, 'Upcoming calls')}${stat(d.newMessages, 'New messages')}${stat(d.subscribers, 'Subscribers')}</div>
      <p style="margin-top:24px"><a class="btn" href="/api/admin/subscribers.csv">Export subscribers (CSV)</a></p>

      <h2 style="margin-top:36px">Notify-me lists</h2>
      ${d.waitlists.length
        ? html`<div class="card">${plainTable(['Course or topic', 'People waiting'], d.waitlists.map((w) => html`<tr><td>${w.title}</td><td>${w.count}</td></tr>`))}
            <p style="margin:12px 0 0"><a class="btn sm" href="/api/admin/waitlist.csv">Export waitlists (CSV)</a></p></div>`
        : empty('Nobody has asked to be notified yet.')}

      <h2 style="margin-top:36px">Last ${a.days} days</h2>
      <div class="stats">${stat(money(a.totals.revenue), 'Revenue')}${stat(a.totals.orders, 'Paid orders')}${stat(money(a.totals.averageOrder), 'Average order')}${stat(a.totals.refunds, 'Refunds')}</div>
      <div class="grid wide-2" style="margin-top:18px">
        <div class="card"><h3>Revenue by day</h3>${barChart(a.daily, (x) => x.revenue, money, 'Revenue')}</div>
        <div class="card"><h3>Paid orders by day</h3>${barChart(a.daily, (x) => x.orders, String, 'Paid orders')}</div>
      </div>
      <div class="grid wide-2" style="margin-top:18px">
        <div class="card"><h3>Sign-up to purchase</h3><p class="muted small">People who signed up in this period.</p>${funnelChart(a.funnel)}</div>
        <div class="card"><h3>Top items</h3>${a.topItems.length
          ? plainTable(['Item', 'Sold', 'List value'], a.topItems.map((t) => html`<tr><td>${t.title}</td><td>${t.units}</td><td>${money(t.value)}</td></tr>`))
          : empty('No paid orders in this period.')}</div>
        <div class="card"><h3>Coupon usage</h3>${a.coupons.length
          ? plainTable(['Code', 'Paid orders', 'Discount given', 'Revenue'], a.coupons.map((c) => html`<tr><td><b>${c.code}</b></td><td>${c.orders}</td><td>${money(c.discount)}</td><td>${money(c.revenue)}</td></tr>`))
          : empty('No coupons used in this period.')}</div>
        <div class="card"><h3>Where people came from</h3><p class="muted small">First-touch utm_source.</p>
          ${a.utm.signups.length || a.utm.orders.length ? html`${plainTable(['Source', 'Sign-ups'], a.utm.signups.map((u) => html`<tr><td>${u.source}</td><td>${u.count}</td></tr>`))}
            <div style="margin-top:12px">${plainTable(['Source', 'Paid orders', 'Revenue'], a.utm.orders.map((u) => html`<tr><td>${u.source}</td><td>${u.orders}</td><td>${money(u.revenue)}</td></tr>`))}</div>`
          : empty('No sign-ups or orders in this period.')}</div>
      </div>`,
  };
}

// ------------------------------------------------------------------ orders
function orders() {
  const s = { q: '', status: '', page: 1 };
  const load = () => api(`/admin/orders?${qs(s)}`);
  const draw = (d) => html`${table(['#', 'Date', 'Customer', 'Items', 'Total', 'Status', ''], d.rows.map((o) => html`<tr>
      <td>${o.id}</td><td>${fmtDate(o.created_at)}</td><td>${who(o)}<div class="small muted">${o.name || ''}</div></td>
      <td>${o.items}${o.coupon ? html` <span class="pill">${o.coupon}</span>` : ''}${o.utm ? html`<div class="small muted">${Object.values(JSON.parse(o.utm)).join(' / ')}</div>` : ''}</td>
      <td>${money(o.total)}</td><td><span class="pill ${o.status === 'paid' ? 'good' : o.status === 'refunded' ? 'warn' : ''}">${o.status}</span></td>
      <td>${o.status === 'paid' ? html`<button class="btn sm" data-refund="${o.id}">Mark refunded</button>` : ''}</td></tr>`))}${pager(d)}`;
  const bind = (box, _d, reload) => {
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
    $$('[data-refund]', box).forEach((b) => b.addEventListener('click', async () => {
      if (!confirm(`Mark order #${b.dataset.refund} as refunded? This revokes the access it granted. Return the money from your payment gateway dashboard.`)) return;
      try { await api(`/admin/orders/${b.dataset.refund}/refund`, { method: 'POST' }); toast('Order marked refunded; access revoked.', 'ok'); reload(); } catch (e) { toast(e.message, 'error'); }
    }));
  };
  const reload = region(load, draw, bind);
  return {
    view: html`<form class="row filters" data-filter style="margin-bottom:14px" role="search">
        <input name="q" placeholder="Search order #, email, phone, coupon, item" aria-label="Search orders" style="max-width:340px">
        <select name="status" aria-label="Filter by status" style="max-width:170px"><option value="">All statuses</option>
          ${['paid', 'created', 'failed', 'abandoned', 'refunded'].map((x) => html`<option>${x}</option>`)}</select>
        <button class="btn" type="submit">Search</button><a class="btn" data-csv href="/api/admin/orders.csv">Export CSV</a></form>
      <div data-box></div>`,
    mount(root) {
      const form = $('[data-filter]', root);
      const sync = () => { $('[data-csv]', root).href = `/api/admin/orders.csv?${qs({ q: s.q, status: s.status })}`; };
      form.addEventListener('submit', (e) => { e.preventDefault(); s.q = form.q.value.trim(); s.status = form.status.value; s.page = 1; sync(); reload($('[data-box]', root)); });
      reload($('[data-box]', root));
    },
  };
}

// ------------------------------------------------------------------ users
function users() {
  const s = { q: '', page: 1 };
  const draw = (d) => html`${table(['ID', 'Name', 'Contact', 'Source', 'Joined', ''], d.rows.map((u) => html`<tr><td>${u.id}</td><td>${u.name || '-'}</td><td>${who(u)}</td>
      <td class="small muted">${u.utm ? Object.values(JSON.parse(u.utm)).join(' / ') : ''}</td><td>${fmtDate(u.created_at)}</td>
      <td><button class="btn sm" data-user="${u.id}">Manage access</button></td></tr>`))}${pager(d)}`;
  const bind = (box, _d, reload) => {
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
    $$('[data-user]', box).forEach((b) => b.addEventListener('click', () => userModal(b.dataset.user)));
  };
  const reload = region(() => api(`/admin/users?${qs(s)}`), draw, bind);
  return {
    view: html`<form class="row" data-filter style="margin-bottom:14px" role="search"><input name="q" placeholder="Search name, email, phone or ID" aria-label="Search users" style="max-width:340px">
      <button class="btn" type="submit">Search</button></form><div data-box></div>`,
    mount(root) {
      const form = $('[data-filter]', root);
      form.addEventListener('submit', (e) => { e.preventDefault(); s.q = form.q.value.trim(); s.page = 1; reload($('[data-box]', root)); });
      reload($('[data-box]', root));
    },
  };
}

async function userModal(id) {
  const m = openModal(spinner, { wide: true });
  const label = (e) => (e.scope === 'all' ? 'Pro (all access)' : e.scope === 'section' ? `All ${state.catalog.sections.find((x) => x.id === e.target)?.title || e.target}` : state.catalog.items.find((x) => x.id === e.target)?.title || e.target);
  const draw = async () => {
    const d = await api(`/admin/users/${id}`);
    const paid = state.catalog.items.filter((i) => !i.free);
    m.set(html`<h2>${d.user.name || 'User'} <span class="muted small">#${d.user.id}</span></h2><p class="muted small">${who(d.user)}</p>
      <h3 style="font-size:1rem">Access</h3>
      ${d.entitlements.length ? html`<ul class="stack" style="list-style:none;padding:0">${d.entitlements.map((e) => html`<li class="row" style="justify-content:space-between;flex-wrap:nowrap">
        <span>${label(e)} <span class="pill">${e.source === 'admin' ? 'manual' : `order #${e.order_id}`}</span></span>
        <button class="btn sm" data-revoke="${e.scope}|${e.target}">Revoke</button></li>`)}</ul>` : html`<p class="muted small">No paid access.</p>`}
      <form class="row" data-grant style="flex-wrap:nowrap;margin-top:10px"><select name="what" aria-label="Access to grant">
        <option value="all|all">Pro (all access)</option>
        ${state.catalog.sections.filter((x) => x.bundlePrice).map((x) => html`<option value="section|${x.id}">All ${x.title}</option>`)}
        ${paid.map((i) => html`<option value="item|${i.id}">${i.title}</option>`)}</select><button class="btn primary sm" type="submit">Grant</button></form>
      <div class="error-text" role="alert"></div>
      <h3 style="font-size:1rem;margin-top:18px">Recent orders</h3>
      ${d.orders.length ? html`<ul style="padding-left:18px;margin:0">${d.orders.map((o) => html`<li>#${o.id} \u00b7 ${money(o.total)} \u00b7 ${o.status} \u00b7 ${fmtDate(o.created_at)}</li>`)}</ul>` : html`<p class="muted small">None.</p>`}`);
    $$('[data-revoke]', m.body).forEach((b) => b.addEventListener('click', async () => {
      const [scope, target] = b.dataset.revoke.split('|');
      if (!confirm('Revoke this access?')) return;
      try { await api(`/admin/users/${id}/access`, { method: 'DELETE', body: { scope, target } }); await draw(); } catch (e) { errBox(m.body, e.message); }
    }));
    $('[data-grant]', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      const [scope, target] = new FormData(e.target).get('what').split('|');
      try { await api(`/admin/users/${id}/access`, { method: 'POST', body: { scope, target } }); toast('Access granted.', 'ok'); await draw(); } catch (err) { errBox(m.body, err.message); }
    });
  };
  try { await draw(); } catch (e) { toast(e.message, 'error'); closeOverlay(); }
}

// ------------------------------------------------------------------ calls
function calls() {
  const s = { when: 'upcoming', page: 1 };
  const statusPill = (b) => html`<span class="pill ${b.status === 'confirmed' ? 'accent' : b.status === 'done' ? 'good' : 'warn'}">${b.status.replace('_', ' ')}</span>`;
  const draw = (d) => html`<div class="seg" style="max-width:300px"><button data-when="upcoming" class="${s.when === 'upcoming' ? 'on' : ''}">Upcoming</button><button data-when="past" class="${s.when === 'past' ? 'on' : ''}">Past</button></div>
    ${table(['When (IST)', 'Type', 'Customer', 'Topic / notes', 'Status', ''], d.rows.map((b) => html`<tr><td>${fmtDateTime(b.slot_start)}</td><td>${b.call_id}</td>
      <td>${b.name || '-'}<div class="small muted">${who(b)}</div></td>
      <td>${b.topic}<div class="small muted">${b.notes}</div>${b.admin_notes ? html`<div class="small" style="color:var(--warn)">Note: ${b.admin_notes}</div>` : ''}
        ${b.meeting_link ? html`<div class="small"><a href="${b.meeting_link}" target="_blank" rel="noopener noreferrer">meeting link</a></div>` : ''}</td>
      <td>${statusPill(b)}</td><td><button class="btn sm" data-edit="${b.id}">Edit</button></td></tr>`))}${pager(d)}`;
  const bind = (box, d, reload) => {
    $$('[data-when]', box).forEach((b) => b.addEventListener('click', () => { s.when = b.dataset.when; s.page = 1; reload(); }));
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
    $$('[data-edit]', box).forEach((b) => b.addEventListener('click', () => {
      const bk = d.rows.find((r) => r.id === Number(b.dataset.edit));
      const m = openModal(html`<h2>Session #${bk.id}</h2><p class="muted small">${fmtDateTime(bk.slot_start)} \u00b7 ${bk.name || who(bk)}</p>
        <form class="form-grid">
          <div><label for="bl">Meeting link</label><input id="bl" name="meetingLink" value="${bk.meeting_link || ''}" placeholder="https://meet.google.com/..."></div>
          <div><label for="bs">Status</label><select id="bs" name="status">${[['confirmed', 'Confirmed'], ['done', 'Done'], ['no_show', 'No-show']].map(([v, l]) => html`<option value="${v}" ${v === bk.status ? 'selected' : ''}>${l}</option>`)}</select></div>
          <div><label for="bn">Private notes (never shown to the customer)</label><textarea id="bn" name="adminNotes" rows="4" maxlength="2000">${bk.admin_notes || ''}</textarea></div>
          <div class="error-text" role="alert"></div><button class="btn primary" type="submit">Save</button></form>`);
      $('form', m.body).addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          await api(`/admin/bookings/${bk.id}`, { method: 'PATCH', body: { meetingLink: fd.get('meetingLink'), status: fd.get('status'), adminNotes: fd.get('adminNotes') } });
          toast('Saved. If the link changed the customer was emailed.', 'ok'); closeOverlay(); reload();
        } catch (err) { errBox(m.body, err.message); }
      });
    }));
  };
  const reload = region(() => api(`/admin/bookings?${qs(s)}`), draw, bind);
  return { view: html`<div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ slots
function slots() {
  const draw = (d) => html`<div class="card"><h3>Weekly availability (IST, 24-hour)</h3>
      <p class="muted small">Comma-separated times for each weekday, e.g. <code>19:00, 20:30</code>. Customers can book slots up to 14 days ahead, at least 12 hours before the start.</p>
      <form class="form-grid" data-rules>${DAYS.map((day, i) => html`<div class="row" style="flex-wrap:nowrap"><label for="d${i}" style="width:100px;margin:0">${day}</label>
        <input id="d${i}" name="d${i}" value="${d.rules[i].join(', ')}" placeholder="(no sessions)"></div>`)}
        <div class="error-text" role="alert"></div><button class="btn primary" type="submit" style="justify-self:start">Save availability</button></form></div>
    <div class="card" style="margin-top:18px"><h3>Blocked dates</h3>
      ${d.blocked.length ? html`<ul class="stack" style="list-style:none;padding:0">${d.blocked.map((b) => html`<li class="row" style="justify-content:space-between"><span>${fmtDate(Date.parse(`${b.date}T12:00:00+05:30`))}${b.reason ? ` \u00b7 ${b.reason}` : ''}</span>
        <button class="btn sm" data-unblock="${b.date}">Remove</button></li>`)}</ul>` : html`<p class="muted small">No blocked dates.</p>`}
      <form class="row" data-block><input type="date" name="date" required aria-label="Date to block" style="max-width:190px"><input name="reason" placeholder="Reason (optional)" aria-label="Reason (optional)" maxlength="100" style="max-width:240px"><button class="btn" type="submit">Block date</button></form>
      <div class="error-text" role="alert" data-block-error></div></div>`;
  const bind = (box, _d, reload) => {
    $('[data-rules]', box).addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const rules = DAYS.map((_, i) => String(fd.get(`d${i}`)).split(',').map((t) => t.trim()).filter(Boolean));
      try { await api('/admin/slots', { method: 'PUT', body: { rules } }); toast('Availability saved.', 'ok'); reload(); } catch (err) { errBox(e.target, err.message); }
    });
    $('[data-block]', box).addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const r = await api('/admin/blocked-dates', { method: 'POST', body: { date: fd.get('date'), reason: fd.get('reason') } });
        toast(r.conflicts ? `Date blocked. ${r.conflicts} existing booking(s) on that day still need rescheduling.` : 'Date blocked.', r.conflicts ? 'info' : 'ok'); reload();
      } catch (err) { $('[data-block-error]', box).textContent = err.message; }
    });
    $$('[data-unblock]', box).forEach((b) => b.addEventListener('click', async () => { await api(`/admin/blocked-dates/${b.dataset.unblock}`, { method: 'DELETE' }); reload(); }));
  };
  const reload = region(() => api('/admin/slots'), draw, bind);
  return { view: html`<div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ messages
function messages() {
  const s = { status: 'new', page: 1 };
  const draw = (d) => html`<div class="seg" style="max-width:360px"><button data-status="new" class="${s.status === 'new' ? 'on' : ''}">New</button><button data-status="handled" class="${s.status === 'handled' ? 'on' : ''}">Handled</button><button data-status="all" class="${s.status === 'all' ? 'on' : ''}">All</button></div>
    ${d.rows.length ? d.rows.map((m) => html`<div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><b>${m.name}</b><span class="muted small">${fmtDate(m.created_at)} \u00b7 ${m.email || m.phone}</span></div>
      <p style="white-space:pre-wrap">${m.message}</p>
      ${m.reply ? html`<div class="notice info small" style="white-space:pre-wrap"><b>Your reply:</b> ${m.reply}</div>` : ''}
      <form class="form-grid" data-reply="${m.id}">
        ${m.email ? html`<textarea name="reply" rows="3" maxlength="4000" placeholder="Reply by email to ${m.email}" aria-label="Reply to ${m.name}"></textarea>` : html`<p class="muted small">No email address - reply on WhatsApp (${m.phone}) and mark as handled.</p>`}
        <div class="row">${m.email ? html`<button class="btn primary sm" type="submit">Send reply</button>` : ''}
          <button class="btn sm" type="button" data-handled="${m.id}" data-value="${m.status === 'handled' ? 0 : 1}">${m.status === 'handled' ? 'Re-open' : 'Mark handled'}</button></div>
        <div class="error-text" role="alert"></div></form></div>`) : html`<p class="muted">Nothing here.</p>`}${d.total > d.pageSize ? pager(d) : ''}`;
  const bind = (box, _d, reload) => {
    $$('[data-status]', box).forEach((b) => b.addEventListener('click', () => { s.status = b.dataset.status; s.page = 1; reload(); }));
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
    $$('[data-reply]', box).forEach((f) => f.addEventListener('submit', async (e) => {
      e.preventDefault();
      try { await api(`/admin/messages/${f.dataset.reply}/reply`, { method: 'POST', body: { reply: new FormData(f).get('reply') } }); toast('Reply sent.', 'ok'); reload(); } catch (err) { errBox(f, err.message); }
    }));
    $$('[data-handled]', box).forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/messages/${b.dataset.handled}/handled`, { method: 'POST', body: { handled: b.dataset.value === '1' } }); reload(); } catch (err) { toast(err.message, 'error'); }
    }));
  };
  const reload = region(() => api(`/admin/messages?${qs(s)}`), draw, bind);
  return { view: html`<div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ coupons
function coupons() {
  const draw = (d) => html`${table(['Code', 'Discount', 'Label', 'Expires', 'Used', 'Active', ''], d.rows.map((c) => html`<tr><td><b>${c.code}</b></td><td>${c.percent}%</td><td>${c.label}</td>
      <td>${c.expires_at ? fmtDate(c.expires_at) : 'Never'}</td><td>${c.used}${c.usage_limit != null ? ` / ${c.usage_limit}` : ''}</td><td>${c.active ? 'Yes' : 'No'}</td>
      <td class="row" style="gap:6px"><button class="btn sm" data-toggle="${c.code}" data-pct="${c.percent}" data-label="${c.label}" data-exp="${c.expires_at || ''}" data-limit="${c.usage_limit ?? ''}" data-active="${c.active ? 1 : 0}">${c.active ? 'Deactivate' : 'Activate'}</button>
        <button class="btn sm" data-del="${c.code}">Delete</button></td></tr>`))}
    <form class="card form-grid" data-new style="margin-top:18px"><h3 style="margin:0">Add a coupon</h3>
      <div class="row"><input name="code" placeholder="CODE" required style="max-width:150px;text-transform:uppercase" aria-label="Coupon code">
        <input name="percent" type="number" min="1" max="100" placeholder="% off" required style="max-width:110px" aria-label="Percent off">
        <input name="label" placeholder="Label shown in cart" style="max-width:240px" aria-label="Label"></div>
      <div class="row"><label class="small" style="margin:0">Expires <input name="expires" type="date" aria-label="Expiry date" style="max-width:170px"></label>
        <input name="usageLimit" type="number" min="1" placeholder="Usage limit (blank = unlimited)" style="max-width:250px" aria-label="Usage limit"></div>
      <div class="error-text" role="alert"></div><button class="btn primary" type="submit" style="justify-self:start">Save coupon</button></form>`;
  const bind = (box, _d, reload) => {
    $('[data-new]', box).addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const expiresAt = fd.get('expires') ? new Date(`${fd.get('expires')}T23:59:59+05:30`).getTime() : null;
      try { await api('/admin/coupons', { method: 'POST', body: { code: fd.get('code'), percent: Number(fd.get('percent')), label: fd.get('label'), expiresAt, usageLimit: fd.get('usageLimit') } }); toast('Coupon saved.', 'ok'); reload(); } catch (err) { errBox(e.target, err.message); }
    });
    $$('[data-toggle]', box).forEach((b) => b.addEventListener('click', async () => {
      const d = b.dataset;
      try { await api('/admin/coupons', { method: 'POST', body: { code: d.toggle, percent: Number(d.pct), label: d.label, expiresAt: d.exp ? Number(d.exp) : null, usageLimit: d.limit, active: d.active !== '1' } }); reload(); } catch (err) { toast(err.message, 'error'); }
    }));
    $$('[data-del]', box).forEach((b) => b.addEventListener('click', async () => {
      if (!confirm(`Delete coupon ${b.dataset.del}?`)) return;
      try { await api(`/admin/coupons/${b.dataset.del}`, { method: 'DELETE' }); reload(); } catch (err) { toast(err.message, 'error'); }
    }));
  };
  const reload = region(() => api('/admin/coupons'), draw, bind);
  return { view: html`<div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ feedback (verified-buyer ratings)
function feedback() {
  const s = { status: '', page: 1 };
  const draw = (d) => html`<div class="seg" style="max-width:360px">${[['', 'All'], ['visible', 'Visible'], ['hidden', 'Hidden']]
      .map(([v, l]) => html`<button type="button" data-status="${v}" class="${s.status === v ? 'on' : ''}">${l}</button>`)}</div>
    <p class="muted small">Hiding a comment removes it from the item page; the star rating still counts. Items show ratings only from 5 verified buyers up.</p>
    ${d.rows.length ? html`${table(['Item', 'Customer', 'Stars', 'Comment', 'Updated', ''], d.rows.map((r) => html`<tr>
      <td>${r.itemTitle}</td><td>${r.name || '-'}<div class="small muted">${who(r)}</div></td><td>${r.stars}/5</td>
      <td style="max-width:380px;white-space:pre-wrap;overflow-wrap:anywhere">${r.comment || html`<span class="muted">(no comment)</span>`}${r.hidden ? html` <span class="pill warn">hidden</span>` : ''}</td>
      <td>${fmtDate(r.updated_at)}</td>
      <td>${r.comment ? html`<button class="btn sm" type="button" data-hide="${r.id}" data-value="${r.hidden ? 0 : 1}">${r.hidden ? 'Show comment' : 'Hide comment'}</button>` : ''}</td></tr>`))}${pager(d)}`
      : html`<p class="muted">No ratings yet.</p>`}`;
  const bind = (box, _d, reload) => {
    $$('[data-status]', box).forEach((b) => b.addEventListener('click', () => { s.status = b.dataset.status; s.page = 1; reload(); }));
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
    $$('[data-hide]', box).forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/ratings/${b.dataset.hide}/hidden`, { method: 'POST', body: { hidden: b.dataset.value === '1' } }); reload(); } catch (e) { toast(e.message, 'error'); }
    }));
  };
  const reload = region(() => api(`/admin/ratings?${qs(s)}`), draw, bind);
  return { view: html`<div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ audit log
const ACTIONS = [['', 'All actions'], ['access', 'Access grants & revokes'], ['order', 'Refunds'], ['coupon', 'Coupons'], ['slots', 'Weekly slots'],
  ['date', 'Blocked dates'], ['booking', 'Bookings'], ['rating', 'Comment moderation'], ['message', 'Messages']];
const details = (d) => (d ? Object.entries(d).map(([k, v]) => `${k}: ${typeof v === 'object' && v !== null ? JSON.stringify(v) : v}`).join(' · ') : '');

function auditLog() {
  const s = { action: '', page: 1 };
  const draw = (d) => html`<form class="row" data-filter style="margin-bottom:14px"><select name="action" aria-label="Filter by action" style="max-width:260px">
      ${ACTIONS.map(([v, l]) => html`<option value="${v}" ${s.action === v ? raw('selected') : ''}>${l}</option>`)}</select></form>
    ${d.rows.length ? html`${table(['When', 'Admin', 'Action', 'Target', 'Details'], d.rows.map((r) => html`<tr><td>${fmtDateTime(r.created_at)}</td><td>${r.admin_email || '-'}</td>
      <td><code>${r.action}</code></td><td>${r.target || ''}</td><td class="small muted" style="max-width:420px;overflow-wrap:anywhere">${details(r.details)}</td></tr>`))}${pager(d)}`
      : html`<p class="muted">No admin actions recorded${s.action ? ' for this filter' : ' yet'}.</p>`}`;
  const bind = (box, _d, reload) => {
    $('[data-filter] select', box).addEventListener('change', (e) => { s.action = e.target.value; s.page = 1; reload(); });
    $$('[data-page]', box).forEach((b) => b.addEventListener('click', () => { s.page = Number(b.dataset.page); reload(); }));
  };
  const reload = region(() => api(`/admin/audit?${qs(s)}`), draw, bind);
  return { view: html`<p class="muted small">Every access grant or revoke, refund, coupon, slot, booking and moderation change, newest first.</p><div data-box></div>`, mount: (root) => reload($('[data-box]', root)) };
}

// ------------------------------------------------------------------ DSA data
// Read-only: coverage of the problem data and the result of the last company-tag import (run scripts/import-company-tags.js to import).
async function dsaData() {
  const d = await api('/admin/dsa');
  const counts = (title, label, rows) => html`<div class="card"><h3>${title}</h3>${plainTable([label, 'Problems'], rows.map((r) => html`<tr><td>${r.name}</td><td>${r.count}</td></tr>`))}</div>`;
  const li = d.lastImport;
  return {
    view: html`<div class="stats"><div class="stat"><b>${d.total}</b><span>Problems</span></div><div class="stat"><b>${d.companiesWithData}</b><span>Companies with data</span></div>
        <div class="stat"><b>${d.withoutCompanyData}</b><span>Problems without company data</span></div></div>
      <div class="card" style="margin-top:18px"><h3>Last company import</h3>
        ${li ? html`<p class="${li.ok ? '' : 'error-text'}">${li.ok ? 'Succeeded' : 'Failed, nothing was imported'} on ${fmtDateTime(Date.parse(li.importedAt))} from ${li.file}: ${li.imported} tag(s) imported, ${li.skippedExamples} example row(s) skipped.</p>
          ${li.errors.length ? html`<ul>${li.errors.map((e) => html`<li class="small">${e}</li>`)}</ul>` : ''}`
          : html`<p class="muted">No import has been run yet.</p>`}
        <p class="muted small" style="margin:0">Importing is done on the computer with <code>npm run import:companies</code> (reads <code>content/dsa/company-tags.csv</code>). This tab only reports.</p></div>
      <div class="grid wide-2" style="margin-top:18px">${counts('By topic', 'Topic', d.byTopic)}${counts('By level', 'Level', d.byLevel)}${counts('By role', 'Role', d.byRole)}${counts('By company', 'Company', d.byCompany.length ? d.byCompany : [{ name: 'No companies yet', count: 0 }])}</div>`,
  };
}

// ------------------------------------------------------------------ entry
export async function admin(tab = 'overview') {
  const gate = (msg, signIn) => ({
    view: html`<section class="container page-head"><h1>Admin</h1><div class="notice">${msg}</div></section>`,
    mount: () => { if (signIn) openAuth({ next: () => state.rerender() }); },
  });
  if (!state.user) return gate('Sign in with an admin account.', true);
  if (!state.user.isAdmin) return gate('Your account does not have admin access. Add your email to ADMIN_EMAILS in .env.');
  const panels = { overview, orders, users, calls, slots, messages, coupons, feedback, dsa: dsaData, audit: auditLog };
  const id = panels[tab] ? tab : 'overview';
  const panel = await panels[id]();
  return {
    title: 'Admin',
    view: html`<section class="container page-head"><h1>Admin</h1>
        <nav class="tabs" aria-label="Admin sections">${TABS.map(([t, l]) => html`<a href="#/admin/${t}" class="${t === id ? 'active' : ''}" ${t === id ? raw('aria-current="page"') : ''}>${l}</a>`)}</nav></section>
      <section class="container" style="padding-bottom:50px">${panel.view}</section>`,
    mount: panel.mount,
  };
}
