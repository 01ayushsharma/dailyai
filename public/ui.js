// Global UI: header, footer, modals, auth, cart drawer, checkout, booking.
import {
  $, $$, html, raw, state, api, toast, icons, money, ownsAll, navFor, profileLinks, activeNavId,
  setCart, removeFromCart, fmtDay, fmtTime, fmtDateTime, getUtm, errBox,
} from './lib.js';
import { consentConfigured } from './consent.js';

// ------------------------------------------------------------------ header / footer
// Top bar: signed-out `Courses | Cheat Sheets | Roadmaps | Practice | Pricing`, signed-in `Home | My Learning | Courses |
// Cheat Sheets | Roadmaps | Practice` plus a Profile menu. On phones a bottom bar gives the five main places; the menu
// button lists everything.
export function renderHeader() {
  const { user, cart, catalog } = state;
  const route = location.hash || '#/';
  const active = activeNavId(route, user);
  const initials = (user?.name || user?.email || user?.phone || '?').trim().slice(0, 1).toUpperCase();
  const pro = ownsAll();
  const onLink = (href) => route === href || (href !== '#/' && route.startsWith(`${href}/`));
  const drop = (g) => html`<div class="nav-group">
    <a href="${g.href}" class="nav-top ${active === g.id ? 'active' : ''}" ${active === g.id ? raw('aria-current="true"') : ''}>${g.label}<span class="caret" aria-hidden="true">▾</span></a>
    <div class="nav-drop">${g.links.map((l) => html`<a href="${l.href}" class="${onLink(l.href) ? 'active' : ''}">
      <span class="nd-icon" aria-hidden="true">${l.icon}</span><span><b>${l.label}</b><small>${l.desc}</small></span></a>`)}</div></div>`;
  const plain = (g) => html`<a href="${g.href}" class="nav-top ${active === g.id ? 'active' : ''}" ${active === g.id ? raw('aria-current="page"') : ''}>${g.label}</a>`;
  const bar = [
    ['home', '#/', '🏠', 'Home'], ['courses', '#/courses', '📘', 'Courses'], ['cheatsheets', '#/section/cheatsheets', '📄', 'Cheat Sheets'],
    ['practice', '#/practice', '🧠', 'Practice'],
  ];
  const profileActive = route.startsWith('#/profile') || route.startsWith('#/bookmarks') || route.startsWith('#/notes');
  $('#header').innerHTML = html`
    <header class="site-header">
      <div class="container nav">
        <a href="#/" class="logo"><span class="logo-mark">✦</span>${catalog.brand}</a>
        <nav class="nav-links" id="navlinks" aria-label="Main">
          ${navFor(user).map((g) => (g.links ? drop(g) : plain(g)))}
          <div class="nav-extra">
            ${user ? html`<a href="#/pricing" class="nav-top">Pricing</a>` : ''}
            <a href="#/contact" class="nav-top">Contact</a>
            ${user
              ? html`${profileLinks(user).map((l) => html`<a href="${l.href}" class="nav-top">${l.label}</a>`)}<button class="nav-top nav-btn" data-act="logout">Log out</button>`
              : html`<button class="nav-top nav-btn" data-act="login">Log in</button>`}
          </div>
        </nav>
        <div class="nav-right">
          ${pro ? html`<span class="pro-badge hide-sm" title="You have Pro - everything is unlocked">✦ PRO</span>` : ''}
          <a class="icon-btn" href="#/search" aria-label="Search">${icons.search}</a>
          <button class="icon-btn" data-act="open-cart" aria-label="Open cart, ${cart.length} items">
            ${icons.cart}${cart.length ? html`<span class="badge-count">${cart.length}</span>` : ''}
          </button>
          ${user
            ? html`<div class="user-menu">
                <button class="icon-btn" data-act="toggle-menu" aria-label="Profile menu" aria-haspopup="true" aria-expanded="false"><b>${initials}</b></button>
                <div class="menu hidden" id="usermenu">
                  <div class="who"><b>${user.name || 'Welcome'}</b><div class="small muted">${user.email || user.phone}</div></div>
                  ${profileLinks(user).map((l) => html`<a href="${l.href}">${l.label}</a>`)}
                  <button data-act="logout">Log out</button>
                </div>
              </div>`
            : html`<button class="btn sm hide-sm" data-act="login">Log in</button><button class="btn primary sm hide-sm" data-act="login">Start free</button>`}
          <button class="icon-btn menu-btn" data-act="toggle-nav" aria-label="Menu" aria-expanded="false" aria-controls="navlinks">${icons.menu}</button>
        </div>
      </div>
    </header>
    <nav class="bottom-bar" aria-label="Quick links">
        ${bar.map(([id, href, ico, label]) => html`<a href="${href}" class="${active === id ? 'active' : ''}" ${active === id ? raw('aria-current="page"') : ''}><span aria-hidden="true">${ico}</span>${label}</a>`)}
        ${user
          ? html`<a href="#/profile" class="${profileActive ? 'active' : ''}"><span aria-hidden="true">👤</span>Profile</a>`
          : html`<button type="button" data-act="login"><span aria-hidden="true">👤</span>Profile</button>`}
    </nav>`.s;
}

export function renderFooter() {
  const { brand, contact, business } = state.catalog;
  const owner = business.name || brand;
  $('#footer').innerHTML = html`
    <footer class="site-footer">
      <div class="container">
        <div class="foot-grid">
          <div>
            <a href="#/" class="logo"><span class="logo-mark">✦</span>${brand}</a>
            <p class="muted small" style="margin-top:12px;max-width:320px">Everything you need to learn GenAI engineering and crack the interview - courses, cheat sheets, projects and 1:1 mentoring.</p>
            <form class="newsletter" data-newsletter>
              <label for="nl-email" class="small">Get GenAI interview tips by email</label>
              <div class="row" style="flex-wrap:nowrap;gap:8px">
                <input id="nl-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
                <button class="btn sm primary" type="submit">Subscribe</button>
              </div>
            </form>
          </div>
          <div><h4>Learn</h4>
            <a href="#/courses">Courses</a><a href="#/section/projects">AI Projects</a>
            <a href="#/section/cheatsheets">Cheat Sheets</a><a href="#/roadmaps">Roadmaps</a>
          </div>
          <div><h4>Practice</h4>
            <a href="#/dsa">DSA</a><a href="#/practice">Interview flashcards</a><a href="#/section/calls">1:1 mock interviews</a><a href="#/pricing">Pricing</a>
          </div>
          <div><h4>Support</h4>
            <a href="#/contact">Contact us</a>
            ${contact.whatsapp ? html`<a href="https://wa.me/${contact.whatsapp}" target="_blank" rel="noopener">WhatsApp: ${contact.whatsappDisplay}</a>` : ''}
            ${contact.email ? html`<a href="mailto:${contact.email}">${contact.email}</a>` : ''}<a href="#/dashboard">My Learning</a>
          </div>
          <div><h4>Legal</h4>
            <a href="#/legal/terms">Terms of Use</a><a href="#/legal/privacy">Privacy Policy</a><a href="#/legal/refund">Refund Policy</a>
            ${consentConfigured() ? html`<a href="#" data-act="cookie-settings">Cookie settings</a>` : ''}
          </div>
        </div>
        ${business.name || business.address || business.gstin ? html`<p class="muted small" style="margin:26px 0 0">${[business.name, business.address, business.gstin && `GSTIN: ${business.gstin}`].filter(Boolean).join(' · ')}</p>` : ''}
        <div class="copyright"><span>© ${new Date().getFullYear()} ${owner}. All rights reserved.</span><span>All prices in INR, inclusive of applicable taxes.</span></div>
      </div>
    </footer>
    ${contact.whatsapp ? html`<a class="wa-float" href="https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hi ' + brand + ', I have a question.')}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icons.chat}</a>` : ''}`.s;
}

// ------------------------------------------------------------------ overlays
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
let returnFocus = null;

// While a dialog is open the page behind it is inert, and Tab cycles inside the dialog.
function setBackgroundInert(on) {
  for (const id of ['main', 'header', 'footer']) { const el = document.getElementById(id); if (el) el.inert = on; }
}

function trapFocus(container) {
  container.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = $$(FOCUSABLE, container).filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!items.length) { e.preventDefault(); return; }
    const first = items[0], last = items[items.length - 1];
    if (!container.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

function beginOverlay() {
  if (!$('#overlays').children.length) returnFocus = document.activeElement;
  setBackgroundInert(true);
}

export function closeOverlay() {
  if (!$('#overlays').children.length) return;
  $('#overlays').replaceChildren();
  setBackgroundInert(false);
  if (returnFocus && returnFocus.isConnected) returnFocus.focus();
  returnFocus = null;
}

// One overlay at a time. Returns helpers to update its content.
export function openModal(content, { wide = false } = {}) {
  beginOverlay();
  const wrap = document.createElement('div');
  wrap.className = 'overlay';
  wrap.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" tabindex="-1"><button class="close" data-close aria-label="Close">×</button><div class="m-body"></div></div>`;
  wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) closeOverlay(); });
  wrap.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeOverlay(); });
  $('#overlays').replaceChildren(wrap);
  trapFocus(wrap);
  const dialog = $('.modal', wrap);
  const body = $('.m-body', wrap);
  const api_ = {
    body,
    close: closeOverlay,
    set(c) {
      body.innerHTML = c.s ?? c;
      const h = $('h2', body);
      if (h) { h.id = 'modal-title'; dialog.setAttribute('aria-labelledby', 'modal-title'); }
      (($('input, textarea', body)) || dialog).focus();
    },
  };
  api_.set(content);
  return api_;
}

function openDrawer() {
  beginOverlay();
  const wrap = document.createElement('div');
  wrap.className = 'drawer-wrap';
  wrap.innerHTML = '<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your cart" tabindex="-1"></aside>';
  wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) closeOverlay(); });
  $('#overlays').replaceChildren(wrap);
  trapFocus(wrap);
  return $('.drawer', wrap);
}

// Disabling a focused button drops keyboard focus, so it is put back when the button is enabled again.
const busy = (btn, on, label) => {
  btn.disabled = on;
  if (label) btn.textContent = on ? 'Please wait...' : label;
  if (!on && document.activeElement === document.body) btn.focus();
};

// Page body for routes that need a signed-in user; opens the sign-in dialog and re-renders afterwards.
export function loginNeeded(what) {
  return {
    view: html`<section class="section"><div class="container center" style="max-width:520px">
      <div style="font-size:2.4rem">🔐</div><h1>Sign in to continue</h1>
      <p class="muted">${what}</p><button class="btn primary lg" data-act="login">Sign in with mobile or email</button></div></section>`,
    mount: () => openAuth({ next: () => state.rerender() }),
  };
}

// ------------------------------------------------------------------ auth
export function openAuth({ next, reason } = {}) {
  let step = 'id';
  let channel = 'phone';
  let identifier = '';
  let devOtp = null;
  let resendAt = 0;
  let timer = null;
  const m = openModal('');
  const finish = () => { clearInterval(timer); m.close(); state.rerender(); if (next) next(); };

  function idStep() {
    m.set(html`
      <h2>Sign in or create your account</h2>
      <p class="muted">We'll send a one-time code. No password to remember.</p>
      ${reason ? html`<div class="notice info" style="margin-bottom:14px">${reason}</div>` : ''}
      <div class="seg" role="tablist">
        <button type="button" data-ch="phone" class="${channel === 'phone' ? 'on' : ''}">Mobile</button>
        <button type="button" data-ch="email" class="${channel === 'email' ? 'on' : ''}">Email</button>
      </div>
      <form class="form-grid" novalidate>
        <div>
          <label for="idf">${channel === 'phone' ? 'Mobile number' : 'Email address'}</label>
          <input id="idf" name="identifier" value="${identifier}" ${channel === 'phone'
            ? raw('type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit number, or +country code"')
            : raw('type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"')}>
        </div>
        <div class="error-text" role="alert"></div>
        <button class="btn primary block" type="submit">Send code</button>
      </form>
      <p class="small muted" style="margin:14px 0 0">By continuing you agree to our <a href="#/legal/terms" data-close>Terms</a> and <a href="#/legal/privacy" data-close>Privacy Policy</a>.</p>`);
    $$('[data-ch]', m.body).forEach((b) => b.addEventListener('click', () => { channel = b.dataset.ch; identifier = ''; idStep(); }));
    $('form', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      identifier = new FormData(e.target).get('identifier').trim();
      const btn = $('button[type=submit]', m.body);
      busy(btn, true);
      try {
        const r = await api('/auth/request', { method: 'POST', body: { identifier } });
        identifier = r.identifier; channel = r.channel; devOtp = r.devOtp || null; resendAt = Date.now() + 30_000;
        otpStep();
      } catch (err) { errBox(m.body, err.message); busy(btn, false, 'Send code'); }
    });
  }

  function otpStep() {
    m.set(html`
      <h2>Enter the 6-digit code</h2>
      <p class="muted">Sent to <b>${identifier}</b> · <button class="link-btn" type="button" data-back>change</button></p>
      ${devOtp ? html`<div class="dev-otp" style="margin-bottom:14px">Dev mode: SMS/email are dummies. Your code is <b>${devOtp}</b>
        <button class="link-btn" type="button" data-fill style="margin-left:8px">fill it</button></div>` : ''}
      <form class="form-grid" novalidate>
        <input class="otp-input" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="······" aria-label="One-time code">
        <div class="error-text" role="alert"></div>
        <button class="btn primary block" type="submit">Verify &amp; continue</button>
      </form>
      <p class="small muted" style="margin:14px 0 0"><button class="link-btn" type="button" data-resend disabled>Resend code</button></p>`);
    const code = $('[name=code]', m.body);
    $('[data-back]', m.body).addEventListener('click', idStep);
    $('[data-fill]', m.body)?.addEventListener('click', () => { code.value = devOtp; });
    const resend = $('[data-resend]', m.body);
    clearInterval(timer);
    timer = setInterval(() => {
      if (!resend.isConnected) return clearInterval(timer);
      const left = Math.ceil((resendAt - Date.now()) / 1000);
      resend.disabled = left > 0;
      resend.textContent = left > 0 ? `Resend code in ${left}s` : 'Resend code';
    }, 500);
    resend.addEventListener('click', async () => {
      try {
        const r = await api('/auth/request', { method: 'POST', body: { identifier } });
        devOtp = r.devOtp || null; resendAt = Date.now() + 30_000; toast('A new code was sent.', 'ok'); otpStep();
      } catch (err) { errBox(m.body, err.message); }
    });
    $('form', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = $('button[type=submit]', m.body);
      busy(btn, true);
      try {
        const r = await api('/auth/verify', { method: 'POST', body: { identifier, code: code.value, utm: getUtm() } });
        state.user = r.user;
        if (r.isNew && !r.user.name) nameStep(); else { toast('Signed in. Welcome back!', 'ok'); finish(); }
      } catch (err) { errBox(m.body, err.message); busy(btn, false, 'Verify & continue'); }
    });
  }

  function nameStep() {
    clearInterval(timer);
    m.set(html`
      <h2>Welcome aboard 🎉</h2>
      <p class="muted">What should we call you?</p>
      <form class="form-grid">
        <input name="name" maxlength="80" placeholder="Your name" autocomplete="name">
        <div class="error-text" role="alert"></div>
        <button class="btn primary block" type="submit">Continue</button>
        <button class="link-btn" type="button" data-skip>Skip for now</button>
      </form>`);
    $('[data-skip]', m.body).addEventListener('click', finish);
    $('form', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const r = await api('/me', { method: 'PATCH', body: { name: new FormData(e.target).get('name') } });
        state.user = r.user; finish();
      } catch (err) { errBox(m.body, err.message); }
    });
  }

  idStep();
}

// ------------------------------------------------------------------ cart & checkout
let lastQuote = null;

async function fetchQuote() {
  const body = () => ({ skus: state.cart, coupon: state.coupon });
  try {
    return await api('/quote', { method: 'POST', body: body() });
  } catch (e) {
    if (state.coupon && /coupon/i.test(e.message)) {
      state.coupon = '';
      toast(e.message, 'error');
      return api('/quote', { method: 'POST', body: body() });
    }
    throw e;
  }
}

export async function openCart() {
  const drawer = openDrawer();
  const shell = (inner) => { drawer.innerHTML = inner.s; };
  shell(html`<header><h2 style="margin:0;font-size:1.2rem">Your cart</h2><button class="link-btn" data-close-drawer>Close</button></header><div class="body"><div class="spinner"></div></div>`);
  $('[data-close-drawer]', drawer).addEventListener('click', closeOverlay);

  let q;
  try { q = state.cart.length ? await fetchQuote() : null; } catch (e) {
    shell(html`<header><h2 style="margin:0;font-size:1.2rem">Your cart</h2><button class="link-btn" data-close-drawer>Close</button></header>
      <div class="body center" style="padding-top:60px" role="alert"><p>${e.message}</p><button class="btn primary" data-retry-cart>Try again</button></div>`);
    $('[data-close-drawer]', drawer).addEventListener('click', closeOverlay);
    $('[data-retry-cart]', drawer).addEventListener('click', () => openCart());
    $('[data-retry-cart]', drawer).focus();
    return;
  }
  if (q) { setCart(q.lines.map((l) => l.sku)); lastQuote = q; renderHeader(); }

  if (!q || !q.lines.length) {
    shell(html`<header><h2 style="margin:0;font-size:1.2rem">Your cart</h2><button class="link-btn" data-close-drawer>Close</button></header>
      <div class="body center" style="padding-top:60px"><div style="font-size:2.4rem">🛒</div><h3>Your cart is empty</h3>
        ${q?.notes.map((n) => html`<p class="muted small">${n.text}</p>`)}
        <p class="muted">Start with the free cheat sheets, or pick a course or project.</p>
        <a class="btn primary" href="#/courses" data-close-drawer>Browse courses</a></div>`);
    $$('[data-close-drawer]', drawer).forEach((b) => b.addEventListener('click', closeOverlay));
    return;
  }

  shell(html`
    <header><h2 style="margin:0;font-size:1.2rem">Your cart (${q.lines.length})</h2><button class="link-btn" data-close-drawer>Close</button></header>
    <div class="body">
      ${q.lines.map((l) => html`<div class="cart-line"><div><b>${l.title}</b>
        <div class="small muted">${l.kind === 'call' ? 'One session · book a slot after payment' : 'Lifetime access'}</div>
        <button class="x" data-rm="${l.sku}">Remove ${l.title}</button></div><b>${money(l.price)}</b></div>`)}
      ${q.credits.map((c) => html`<div class="cart-line credit"><div><b>${c.title}</b><div class="small muted">Already paid, deducted from the bundle</div></div><b style="color:var(--good)">${money(c.price)}</b></div>`)}
      ${q.notes.map((n) => html`<div class="notice info small" style="margin-top:12px">${n.text}
        ${n.type === 'upgrade' ? html` <button class="link-btn" data-upgrade="${n.sku}">Switch &amp; save</button>` : ''}</div>`)}
      <form class="coupon" data-coupon>
        <input name="coupon" placeholder="Coupon code" value="${q.coupon?.code || state.coupon}" aria-label="Coupon code">
        <button class="btn sm" type="submit">Apply</button>
      </form>
    </div>
    <footer>
      <div class="totals">
        <div><span class="muted">Subtotal</span><span>${money(q.subtotal)}</span></div>
        ${q.discount ? html`<div><span class="muted">Discount ${q.coupon ? `(${q.coupon.label})` : ''}</span><span style="color:var(--good)">−${money(q.discount)}</span></div>` : ''}
        <div class="grand"><span>Total</span><span>${money(q.total)}</span></div>
      </div>
      <button class="btn primary block lg" data-checkout style="margin-top:14px">${!state.user ? 'Sign in to checkout' : q.total === 0 ? 'Complete order' : 'Pay securely'}</button>
      <p class="small muted center" style="margin:10px 0 0">Prices include taxes. One-time payment, lifetime access.</p>
    </footer>`);

  $$('[data-close-drawer]', drawer).forEach((b) => b.addEventListener('click', closeOverlay));
  $$('[data-rm]', drawer).forEach((b) => b.addEventListener('click', () => { removeFromCart(b.dataset.rm); renderHeader(); openCart(); }));
  $$('[data-upgrade]', drawer).forEach((b) => b.addEventListener('click', () => { setCart([...state.cart, b.dataset.upgrade]); openCart(); }));
  $('[data-coupon]', drawer).addEventListener('submit', (e) => {
    e.preventDefault();
    state.coupon = new FormData(e.target).get('coupon').trim().toUpperCase();
    openCart();
  });
  $('[data-checkout]', drawer).addEventListener('click', checkout);
  $('[data-close-drawer]', drawer)?.focus();
}

// ------------------------------------------------------------------ checkout
async function checkout() {
  if (!state.user) return openAuth({ reason: 'Sign in to complete your purchase. Your cart is saved.', next: openCart });
  try {
    const order = await api('/orders', { method: 'POST', body: { skus: state.cart, coupon: state.coupon, utm: getUtm() } });
    openPayment(order);
  } catch (e) { toast(e.message, 'error'); }
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = resolve;
    s.onerror = () => reject(new Error('Could not load the payment window. Check your connection and try again.'));
    document.head.appendChild(s);
  });
}

// After a dropped connection the gateway webhook may still have confirmed the payment.
async function waitUntilPaid(orderId) {
  for (let i = 0; i < 10; i++) {
    try { if ((await api(`/orders/${orderId}/status`)).status === 'paid') return true; } catch { /* keep polling */ }
    await new Promise((r) => setTimeout(r, 2000));
  }
  return false;
}

function openPayment(order) {
  const mode = order.mode; // 'mock' | 'razorpay' | 'free'
  const lines = [...(lastQuote?.lines || []), ...(lastQuote?.credits || [])];
  const m = openModal('');

  const summary = html`
    <div class="card" style="padding:14px 16px;margin:14px 0">
      ${lines.map((l) => html`<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span>${l.title}</span><span>${money(l.price)}</span></div>`)}
      ${lastQuote?.discount ? html`<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span>Discount</span><span>\u2212${money(lastQuote.discount)}</span></div>` : ''}
      <div class="row" style="justify-content:space-between;border-top:1px solid var(--line);margin-top:8px;padding-top:8px"><b>Total payable</b><b>${money(order.total)}</b></div>
    </div>`;

  const draw = (error = '') => {
    m.set(html`
      <h2>Secure checkout</h2>
      ${summary}
      ${mode === 'mock' ? html`
        <div class="notice">Demo mode - this is a simulated checkout. <b>No real money is charged.</b></div>
        <div class="pay-methods" role="radiogroup" aria-label="Payment method">
          <label><input type="radio" name="method" value="upi" checked> UPI (GPay, PhonePe, Paytm)</label>
          <label><input type="radio" name="method" value="card"> Credit / Debit card</label>
          <label><input type="radio" name="method" value="netbanking"> Net banking</label>
        </div>
        <div class="error-text" role="alert">${error}</div>
        <button class="btn primary block lg" data-pay>Pay ${money(order.total)}</button>
        <p class="center small" style="margin:12px 0 0"><button class="link-btn" data-fail>Simulate a failed payment</button></p>`
        : mode === 'razorpay' ? html`
        <p class="muted small">You will pay on Razorpay's secure window using UPI, card or net banking.</p>
        <div class="error-text" role="alert">${error}</div>
        <button class="btn primary block lg" data-pay>${error ? 'Try again' : `Pay ${money(order.total)}`}</button>`
        : html`<div class="notice">Online payments are not enabled yet. Please <a href="#/contact" data-close-drawer>contact us</a>${state.catalog.contact.whatsapp ? ' on WhatsApp' : ''} to complete your purchase.</div>`}`);
    $('[data-pay]', m.body)?.addEventListener('click', (e) => (mode === 'razorpay' ? payRazorpay(e.target) : payMock(e.target, 'success')));
    $('[data-fail]', m.body)?.addEventListener('click', (e) => payMock(e.target, 'fail'));
  };

  async function success() {
    setCart([]); state.coupon = '';
    try { state.user = (await api('/me')).user; } catch { toast('Your payment went through. Refresh the page if your new access does not show yet.'); }
    state.rerender();
    const hasCall = lines.some((l) => l.kind === 'call');
    m.set(html`
      <div class="center">
        <div class="success-mark">\u2713</div>
        <h2>Payment successful!</h2>
        <p class="muted">${hasCall ? 'Your access is unlocked and your session is ready to book.' : 'Lifetime access is now unlocked on your account.'}</p>
        <div class="stack">
          ${hasCall ? html`<a class="btn primary block" href="#/dashboard" data-close>Book your session</a>` : ''}
          <a class="btn ${hasCall ? '' : 'primary'} block" href="#/dashboard" data-close>Go to My Learning</a>
        </div>
        <p class="small muted" style="margin-top:14px">Order #${order.orderId} \u00b7 ${state.user?.email ? 'a receipt has been emailed to you' : 'download your invoice from My Learning'}.</p>
      </div>`);
  }

  async function payMock(btn, outcome) {
    busy(btn, true, btn.textContent);
    try { await api(`/orders/${order.orderId}/pay-mock`, { method: 'POST', body: { outcome } }); } catch (err) { draw(err.message); return; }
    success();
  }

  async function confirmPayment(resp) {
    m.set(html`<div class="center"><div class="spinner"></div><p class="muted">Confirming your payment...</p></div>`);
    try {
      await api(`/orders/${order.orderId}/verify`, { method: 'POST', body: resp });
      return success();
    } catch (err) {
      if ((err.status === 0 || err.status >= 500) && (await waitUntilPaid(order.orderId))) return success();
      draw(`${err.message} (Order #${order.orderId})`);
    }
  }

  async function payRazorpay(btn) {
    busy(btn, true, btn.textContent);
    try { await loadRazorpay(); } catch (err) { draw(err.message); return; }
    const u = state.user;
    const rzp = new window.Razorpay({
      key: order.keyId,
      order_id: order.razorpayOrderId,
      amount: order.total * 100,
      currency: 'INR',
      name: state.catalog.brand,
      description: `Order #${order.orderId}`,
      prefill: { name: u.name || '', email: u.email || '', contact: u.phone || '' },
      theme: { color: '#6c7bff' },
      handler: confirmPayment,
      modal: { ondismiss: () => draw('Payment was not completed. Your cart is saved - you can try again.') },
    });
    rzp.on('payment.failed', (r) => draw(r?.error?.description || 'The payment failed. You were not charged - please try again.'));
    rzp.open();
  }

  if (order.paid) success(); else draw();
}

// ------------------------------------------------------------------ booking
export async function openBooking(creditId, title) {
  const m = openModal(html`<div class="spinner"></div>`, { wide: true });
  let slots;
  try { ({ slots } = await api('/slots')); } catch (e) {
    m.set(html`<h2>Book your session</h2><div class="notice" role="alert">${e.message}</div>
      <p style="margin-top:16px"><button class="btn primary" type="button" data-retry-slots>Try again</button></p>`);
    $('[data-retry-slots]', m.body).addEventListener('click', () => { closeOverlay(); openBooking(creditId, title); });
    $('[data-retry-slots]', m.body).focus();
    return;
  }
  const days = new Map();
  for (const s of slots) { const k = fmtDay(s); if (!days.has(k)) days.set(k, []); days.get(k).push(s); }
  let chosen = null;

  m.set(html`
    <h2>Book your session</h2>
    <p class="muted">${title} · all times in IST (India Standard Time)</p>
    ${slots.length ? '' : html`<div class="notice">No slots are open right now. Please ${state.catalog.contact.whatsapp ? 'message us on WhatsApp' : html`<a href="#/contact">contact us</a>`} and we'll arrange one.</div>`}
    <div class="slot-days">
      ${[...days].map(([day, list]) => html`<div class="slot-day"><b>${day}</b><div class="slots">
        ${list.map((s) => html`<button type="button" class="slot" data-slot="${s}">${fmtTime(s)}</button>`)}</div></div>`)}
    </div>
    <form class="form-grid" style="margin-top:18px">
      <div><label for="topic">What do you want to focus on?</label>
        <input id="topic" name="topic" maxlength="200" placeholder="e.g. RAG system design, resume for AI roles"></div>
      <div><label for="notes">Anything we should know? (optional)</label>
        <textarea id="notes" name="notes" rows="3" maxlength="1000" placeholder="Your experience, target companies, resume link..."></textarea></div>
      <div class="error-text" role="alert"></div>
      <button class="btn primary block" type="submit" disabled>Pick a time slot</button>
    </form>`);

  const submit = $('button[type=submit]', m.body);
  $$('[data-slot]', m.body).forEach((b) => b.addEventListener('click', () => {
    chosen = Number(b.dataset.slot);
    $$('.slot', m.body).forEach((x) => x.classList.toggle('sel', x === b));
    submit.disabled = false;
    submit.textContent = `Confirm ${fmtDateTime(chosen)}`;
  }));
  $('form', m.body).addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    submit.disabled = true;
    try {
      await api('/bookings', { method: 'POST', body: { creditId, slotStart: chosen, topic: fd.get('topic'), notes: fd.get('notes') } });
      toast('Session booked! We will share the meeting link before the call.', 'ok');
      closeOverlay();
      state.rerender();
    } catch (err) { errBox(m.body, err.message); submit.disabled = false; submit.focus(); }
  });
}
