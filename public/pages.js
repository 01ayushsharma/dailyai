// Page renderers. Each returns an html fragment, or { view, mount(root) } when it needs behaviour.
import {
  $, $$, html, raw, state, api, toast, money, plural, icons, getItem, getSection, isCourse, courseCounts, countChips, countsOf, requiredUnits,
  ownsAll, ownsSection, ownsItem, fmtDateTime, fmtDate, fmtMonthYear, linkedinShareUrl, errBox,
} from './lib.js';
import { openAuth, openModal, closeOverlay, loginNeeded } from './ui.js';
import { admin } from './admin.js';
import { practice, flashcards } from './practice.js';
import * as dsa from './dsa.js';
import { itemCard, levelClass, priceBlock, notifyButton } from './cards.js';
export { admin, practice };
export { roadmaps, roadmap, roadmapTopic } from './roadmaps.js';
export { bookmarks, notes } from './bookmarks.js';

const sections = () => state.catalog.sections;
const itemsOf = (sectionId) => state.catalog.items.filter((i) => i.section === sectionId);

// ------------------------------------------------------------------ shared pieces

function bundleBanner(section) {
  if (!section.bundlePrice) return '';
  if (ownsSection(section.id)) {
    return html`<div class="bundle"><div><b>✓ You own every paid ${section.title.toLowerCase()} course</b><div class="muted small">Lifetime access, including everything we add later.</div></div></div>`;
  }
  return html`<div class="bundle">
    <div><b>Get all ${section.count} paid ${section.title.toLowerCase()} for ${money(section.bundlePrice)}</b>
      <div class="muted small">Buying separately costs ${money(section.sumPrice)} - you save <b style="color:var(--good)">${money(section.savings)}</b>. Includes future additions.</div></div>
    <button class="btn primary" data-act="buy" data-sku="section:${section.id}">Buy all ${section.count} · ${money(section.bundlePrice)}</button>
  </div>`;
}

// Slim upsell shown on section and dashboard pages for anyone without Pro.
function proStrip() {
  if (ownsAll()) return '';
  return html`<div class="pro-strip"><div><b>✦ Go Pro - unlock everything for ${money(state.catalog.fullCourse.price)}</b>
    <div class="muted small">All courses, projects, practice decks and DSA solutions. One payment, lifetime access.</div></div>
    <div class="row"><a class="btn sm" href="#/pricing">See what's included</a><button class="btn sm primary" data-act="buy" data-sku="all">Buy Pro</button></div></div>`;
}

// ------------------------------------------------------------------ pricing
export function pricing(sub) {
  const { fullCourse: fc, calls, brand } = state.catalog;
  const co = getSection('courses'), pj = getSection('projects'), cs = getSection('cheatsheets');
  const freeCourses = itemsOf('courses').filter((c) => c.free);
  const sum = sections().reduce((n, s) => n + (s.sumPrice || 0), 0);
  const pro = ownsAll();
  const Y = html`<span class="yes" aria-label="Included">✓</span>`, N = html`<span class="no" aria-label="Not included">-</span>`;
  const rows = [
    [`${cs.count} cheat sheets`, Y, Y, Y, Y],
    [`Courses (${co.total})`, `${plural(freeCourses.length, 'free course')} · first lesson of the rest`, 'The one you buy, plus the free ones', `All ${co.total}`, `All ${co.total}`],
    [`AI projects (${pj.count})`, 'First chapter preview', N, N, 'All'],
    ['New lessons added to a course you own', N, Y, Y, Y],
    ['Interview practice decks', 'Rapid-fire only', 'For what you own', 'For what you own', 'All decks'],
    [`DSA practice (${state.catalog.dsaCount} problems)`, 'Titles only', Y, Y, Y],
    ['Quizzes & completion certificates', 'Quizzes in free courses', 'For what you own', 'For what you own', Y],
    ['Priority replies on WhatsApp', N, N, N, Y],
    ['1:1 calls', 'Book separately', 'Book separately', 'Book separately', 'Book separately'],
  ];
  const plans = html`<div class="plans">
    <article class="card plan"><span class="pill good" style="align-self:flex-start">Free</span><h3 style="margin:4px 0 0">Start free</h3>
      <div class="price">₹0</div><p class="muted small" style="margin:0">Everything you need to start learning today.</p>
      <ul class="checks"><li>${freeCourses.length ? freeCourses.map((c) => c.title).join(' and ') : 'Free courses'}</li><li>All ${cs.count} cheat sheets</li><li>First-lesson preview of every paid course</li><li>Progress tracking &amp; bookmarks</li></ul>
      ${state.user ? html`<a class="btn block" href="#/courses">Browse courses</a>` : html`<button class="btn block" data-act="login">Start free</button>`}</article>
    <article class="card plan"><span class="pill accent" style="align-self:flex-start">Pay as you go</span><h3 style="margin:4px 0 0">Single course</h3>
      <div class="price">${money(co.itemPrice)}<span class="muted small" style="font-weight:400"> each</span></div>
      <p class="muted small" style="margin:0">Buy only the course you need. Lifetime access, including new lessons.</p>
      <ul class="checks"><li>One paid course, every lesson and quiz</li><li>Practice decks for that course</li><li>DSA practice unlocked with any purchase</li><li>Projects ${money(pj.itemPrice)} each</li></ul>
      <a class="btn block" href="#/courses">Browse courses</a></article>
    <article class="card plan"><span class="pill accent" style="align-self:flex-start">Courses bundle</span><h3 style="margin:4px 0 0">All paid courses</h3>
      <div class="price">${money(co.bundlePrice)}</div>
      <p class="muted small" style="margin:0">All ${co.count} paid courses. <s>${money(co.sumPrice)}</s> if bought one by one - save ${money(co.savings)}.</p>
      <ul class="checks"><li>Every paid course, now and later</li><li>Every course practice deck</li><li>DSA practice with solutions</li></ul>
      ${ownsSection('courses') || pro ? html`<a class="btn block" href="#/dashboard">✓ You have the bundle</a>` : html`<button class="btn block" data-act="buy" data-sku="section:courses">Buy the bundle · ${money(co.bundlePrice)}</button>`}</article>
    <article class="card plan featured"><span class="tag">BEST VALUE</span><span class="pill accent" style="align-self:flex-start">✦ ${brand} Pro</span>
      <h3 style="margin:4px 0 0">Pro - All Access</h3>
      <div class="price gradient-text">${money(fc.price)}</div>
      <p class="muted small" style="margin:0">One-time payment, lifetime access. <s>${money(sum)}</s> if bought separately - save ${money(sum - fc.price)}.</p>
      <ul class="checks">${fc.perks.map((p) => html`<li>${p}</li>`)}</ul>
      ${pro ? html`<a class="btn primary block" href="#/dashboard">✓ You're Pro - go to My Learning</a>`
        : html`<button class="btn primary block lg" data-act="buy" data-sku="all">Buy Pro &amp; unlock everything</button>`}</article>
  </div>`;
  return {
    title: 'Pricing',
    view: html`<section class="container page-head center"><div class="crumbs"><a href="#/">Home</a> / Pricing</div>
      <span class="eyebrow">Pricing</span><h1>Start free. <span class="gradient-text">Pay only for what you need.</span></h1>
      <p class="muted" style="max-width:660px;margin:0 auto">Free and paid courses, plus cheat sheets, first. Then a single course, the bundle of all paid courses, or ${brand} Pro for everything - including what we add later.</p></section>
    <section class="container" style="padding-bottom:20px">${plans}</section>

    <section class="section" id="compare"><div class="container">
      <div class="section-head"><span class="eyebrow">Compare plans</span><h2>What you get with each plan</h2></div>
      <div class="compare-wrap"><table class="compare">
        <thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Single course</th><th scope="col">Courses bundle</th><th scope="col" class="pro-col">✦ Pro</th></tr></thead>
        <tbody>${rows.map(([f, a, b, c, d]) => html`<tr><th scope="row" style="font-weight:500">${f}</th><td>${a}</td><td>${b}</td><td>${c}</td><td class="pro-col">${d}</td></tr>`)}</tbody>
      </table></div>
    </div></section>

    ${pro ? '' : html`<section class="section" style="padding-top:0"><div class="container">
      <div class="section-head"><span class="eyebrow">Just projects?</span><h2>Project bundle</h2></div>
      ${bundleBanner(pj)}</div></section>`}

    <section class="section" style="padding-top:0"><div class="container">
      <div class="section-head"><span class="eyebrow">Expert guidance</span><h2>Add a 1:1 call</h2>
        <p class="muted">Live sessions are booked separately - buy a session, then pick a slot that suits you.</p></div>
      <div class="grid cols-3">${calls.map(callCard)}</div></div></section>

    <section class="section" style="padding-top:0"><div class="container" style="max-width:820px">
      <div class="section-head center"><span class="eyebrow">FAQ</span><h2>Pricing questions</h2></div>
      ${faq().filter(([q]) => /lifetime|Pro|free|buy just one|payment methods/i.test(q)).map(([q, a]) => html`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`)}
      <div class="card center" style="margin-top:28px"><h3>Still deciding?</h3><p class="muted">Ask us anything about plans, payments or invoices.</p>
        <a class="btn primary" href="#/contact">Contact us</a></div>
    </div></section>`,
    mount() {
      if (sub === 'compare') document.getElementById('compare')?.scrollIntoView({ block: 'start' });
    },
  };
}

// Built on demand so every price comes from the catalogue.
const faq = () => {
  const co = getSection('courses'), pj = getSection('projects');
  return [
    ['Is "lifetime access" really lifetime?', 'Yes. Once you buy Pro, a course, a project or a bundle you keep access for as long as the platform operates, including every update we make to it. There are no renewals or hidden charges.'],
    ['What does Pro unlock?', 'Everything self-paced: every course and project (including lessons and courses we add later), every interview practice deck and the full DSA section with hints and solutions. 1:1 calls are live sessions with a mentor, so they are booked separately.'],
    ['What is free?', 'Python for AI, Prompt & Context Engineering and all cheat sheets are free for signed-in learners. The first lesson of every paid course and project is also a free preview.'],
    ['Can I buy just one course or project?', `Absolutely. Buy a single course (${money(co.itemPrice)}) or project (${money(pj.itemPrice)}), all paid courses together (${money(co.bundlePrice)}), or Pro for the best value.`],
    ['Do I need prior experience?', 'Courses are labelled Beginner, Intermediate or Advanced. New to programming? Start with Python for AI, then Prompt & Context Engineering and AI Engineer. Already a developer? Go straight to AI Engineer.'],
    ['How do 1:1 calls work?', 'Buy a session, pick a time slot (IST) and tell us what you want to focus on. We share the meeting link on WhatsApp/email before the call. You can reschedule up to 12 hours before the start.'],
    ['Which payment methods can I use?', 'UPI, debit/credit cards and net banking once our payment gateway goes live. All prices include applicable taxes.'],
    ['How do I contact you?', state.catalog.contact.whatsapp ? 'Use the WhatsApp button on the page, email us, or fill in the contact form. We usually reply within one working day.' : 'Fill in the contact form on the Contact page. We usually reply within one working day.'],
  ];
};

// A public preview lesson: the first lesson of a paid project or course that needs no sign-in.
function previewLesson() {
  for (const i of [...itemsOf('projects'), ...itemsOf('courses').filter((c) => !c.free)]) {
    const first = i.chapters[0];
    if (first && !first.free) return { item: i, unit: first };
  }
  return null;
}

// ------------------------------------------------------------------ home
export async function home() {
  return state.user ? homeSignedIn() : landing();
}

function landing() {
  const courses = itemsOf('courses'), projects = itemsOf('projects'), sheets = itemsOf('cheatsheets');
  const co = getSection('courses'), fc = state.catalog.fullCourse;
  const preview = previewLesson();
  return html`
    <section class="hero"><div class="container hero-grid">
      <div>
        <span class="eyebrow">For aspiring AI engineers</span>
        <h1>Become an <span class="gradient-text">AI engineer</span>: from Python basics to production</h1>
        <p class="lead">Free courses and cheat sheets, deep courses on LLMs, RAG and agents, portfolio projects and 1:1 mock interviews - in one place.</p>
        <div class="hero-cta">
          <button class="btn primary lg" data-act="login">Start free</button>
          <a class="btn lg" href="#/roadmaps">See roadmaps</a>
        </div>
        <div class="trust"><span>Free courses, no card needed</span><span>Pay once, lifetime access</span></div>
      </div>
      <aside class="entry-points" aria-label="Where do you want to start?">
        <h2 class="entry-title">Where are you starting from?</h2>
        <a class="card hover entry" href="#/item/python-for-ai"><span class="icon" aria-hidden="true">🌱</span><div><b>I'm new to coding</b><span class="muted small">Start with Python for AI - it's free</span></div></a>
        <a class="card hover entry" href="#/item/ai-engineer"><span class="icon" aria-hidden="true">⚙️</span><div><b>I'm a developer</b><span class="muted small">Jump straight into AI Engineer</span></div></a>
      </aside>
    </div></section>

    <section class="section" id="courses"><div class="container">
      <div class="section-head"><span class="eyebrow">Courses</span><h2>${courses.length} courses, from first program to production</h2>
        <p class="muted">Every card shows its price, and some courses are free. Counts show lessons that are written today.</p></div>
      <div class="grid cols-3">${courses.map(itemCard)}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="container">
      <div class="section-head"><span class="eyebrow">Free cheat sheets</span><h2>Quick revision for the night before</h2>
        <p class="muted">${plural(sheets.length, 'sheet')}, free forever - sign in to read and save your progress.</p></div>
      <div class="chips">${sheets.map((x) => html`<a class="chip" href="#/item/${x.id}">${x.title}</a>`)}</div>
      <p style="margin-top:16px"><a class="btn" href="#/section/cheatsheets">Open all cheat sheets</a></p>
    </div></section>

    ${preview ? html`<section class="section" style="padding-top:0"><div class="container"><div class="card try-free">
      <div><span class="eyebrow" style="margin:0">Try a free lesson</span>
        <h3 style="margin:4px 0 2px">${preview.unit.title}</h3><div class="muted small">From ${preview.item.title} · no sign-in needed</div></div>
      <a class="btn primary" href="#/read/${preview.item.id}/${preview.unit.id}">Read it now</a></div></div></section>` : ''}

    ${projects.length ? html`<section class="section" style="padding-top:0"><div class="container">
      <div class="section-head"><span class="eyebrow">AI projects</span><h2>Portfolio projects you can show in interviews</h2></div>
      <div class="grid cols-4">${projects.slice(0, 4).map(itemCard)}</div>
      <p style="margin-top:16px"><a class="btn" href="#/section/projects">See all ${projects.length} projects</a></p>
    </div></section>` : ''}

    <section class="section" style="padding-top:0"><div class="container">
      <div class="section-head"><span class="eyebrow">Pricing</span><h2>Start free, pay for what you need</h2></div>
      <div class="price-strip">
        <div class="stat"><b>₹0</b><span>Free courses and cheat sheets</span></div>
        <div class="stat"><b>${money(co.itemPrice)}</b><span>Per paid course</span></div>
        <div class="stat"><b>${money(co.bundlePrice)}</b><span>All ${co.count} paid courses</span></div>
        <div class="stat"><b>${money(fc.price)}</b><span>Pro: everything</span></div>
      </div>
      <p style="margin-top:16px"><a class="btn primary" href="#/pricing">See pricing</a></p>
    </div></section>

    <section class="section"><div class="container" style="max-width:820px">
      <div class="section-head center"><span class="eyebrow">FAQ</span><h2>Questions? Answered.</h2></div>
      ${faq().map(([q, a]) => html`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`)}
    </div></section>

    <section class="section"><div class="container"><div class="card center" style="padding:44px 22px;background:linear-gradient(135deg,#17204a,#101734)">
      <h2>Your AI career starts with one free course</h2>
      <p class="muted">No card needed. Sign in and start learning in under a minute.</p>
      <button class="btn primary lg" data-act="login">Start free</button></div></div></section>`;
}

// Signed-in home: where to continue, progress, the next topic of the followed roadmap, flashcards due and DSA.
async function homeSignedIn() {
  const quiet = (p, fallback) => p.catch(() => fallback);
  const [next, d, p, followed, dsaInfo] = await Promise.all([
    quiet(api('/continue').then((r) => r.next), null), quiet(api('/dashboard'), null), quiet(api('/practice'), null),
    state.user.roadmap ? quiet(api(`/roadmaps/${state.user.roadmap}`).then((r) => r.roadmap), null) : null, quiet(api('/dsa'), null),
  ]);
  const learning = (d?.learning || []).filter((l) => l.section === 'courses');
  const name = state.user.name ? `, ${state.user.name.split(' ')[0]}` : '';
  return html`
    <section class="container page-head"><h1>Welcome back${name}</h1></section>
    <section class="container" style="padding-bottom:40px">
      ${next ? html`<a class="resume card hover" href="#/read/${next.itemId}/${next.chapterId}" style="margin-bottom:22px">
        <div><span class="eyebrow" style="margin:0">Continue learning</span>
          <h3 style="margin:4px 0 2px">${next.title}</h3><div class="muted small">${next.chapterTitle} · ${next.done}/${next.total} done</div></div>
        <span class="btn primary">Resume →</span></a>`
        : html`<div class="card resume" style="margin-bottom:22px"><div><span class="eyebrow" style="margin:0">Start here</span>
          <h3 style="margin:4px 0 2px">Pick your first lesson</h3><div class="muted small">Some courses and all cheat sheets need only a sign-in.</div></div>
          <a class="btn primary" href="#/courses">Browse courses</a></div>`}

      <div class="grid cols-3 home-tiles">
        ${followed?.next ? html`<div class="card"><span class="eyebrow" style="margin:0">Recommended next</span>
          <h3 style="margin:6px 0 2px"><a href="${followed.next.href}" style="color:inherit">${followed.next.title}</a></h3>
          <p class="muted small" style="margin:0 0 10px">The next topic on your roadmap, ${followed.title}: ${followed.progress.done} of ${plural(followed.progress.total, 'topic')} done.</p>
          <div class="row" style="gap:8px"><a class="btn sm primary" href="${followed.next.href}">Go</a><a class="btn sm" href="#/roadmaps/${followed.id}">Open roadmap</a></div></div>`
          : html`<div class="card"><span class="eyebrow" style="margin:0">Roadmaps</span><h3 style="margin:6px 0 2px">${followed ? 'Roadmap finished' : 'Follow a roadmap'}</h3>
          <p class="muted small" style="margin:0 0 10px">${followed ? `You have done every topic of ${followed.title}.` : 'Choose one and we will suggest your next topic here.'}</p><a class="btn sm primary" href="#/roadmaps">See roadmaps</a></div>`}
        <div class="card"><span class="eyebrow" style="margin:0">Interview flashcards</span>
          <h3 style="margin:6px 0 2px">${p ? (p.dueToday ? `${plural(p.dueToday, 'card')} due today` : 'All caught up today') : 'Practise questions'}</h3>
          <p class="muted small" style="margin:0 0 10px">${p?.streak?.current ? `🔥 ${plural(p.streak.current, 'day')} streak` : 'Practise today to start a streak'}</p>
          <a class="btn sm primary" href="${p?.dueToday ? '#/practice/today' : '#/practice'}">${p?.dueToday ? 'Practise now' : 'Open practice'}</a></div>
        <div class="card"><span class="eyebrow" style="margin:0">DSA practice</span>
          <h3 style="margin:6px 0 2px">${plural(state.catalog.dsaCount, 'problem')}</h3>
          <p class="muted small" style="margin:0 0 10px">${dsaInfo?.unlocked ? 'Hints and solutions are unlocked.' : 'Hints and solutions unlock with any purchase.'}</p>
          <a class="btn sm primary" href="#/dsa">Open DSA</a></div>
      </div>

      <h2 style="margin-top:36px">Your courses</h2>
      ${learning.length ? html`<div class="grid cols-3">${learning.map(learnCard)}</div>`
        : html`<div class="card center"><p class="muted">You have not started a course yet.</p><a class="btn primary" href="#/courses">Browse courses</a></div>`}
      <p class="small muted" style="margin-top:14px"><a href="#/dashboard">My Learning</a> shows everything, including quizzes, bookmarks and your 1:1 sessions.</p>
      ${proStrip()}
    </section>`;
}

function callCard(c) {
  return html`<article class="card call-card hover ${c.popular ? 'popular' : ''}">
    <div class="row" style="justify-content:space-between"><span class="pill accent">${c.minutes} min</span>${c.popular ? html`<span class="pill good">Most popular</span>` : ''}</div>
    <h3 style="margin-top:12px">${c.title}</h3><p class="muted small">${c.tagline}</p>
    <ul class="checks">${c.includes.map((i) => html`<li>${i}</li>`)}</ul>
    <div class="row" style="justify-content:space-between"><span class="price">${money(c.price)}</span>
      <button class="btn primary" data-act="buy" data-sku="call:${c.id}">Buy session</button></div>
  </article>`;
}

// ------------------------------------------------------------------ section page
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export async function section(id) {
  const s = getSection(id);
  if (!s) return notFound();
  const list = itemsOf(id);
  let credits = [];
  if (id === 'calls' && state.user) {
    try { credits = (await api('/dashboard')).credits; } catch { /* ignore: banner is optional */ }
  }
  const body = id === 'calls'
    ? html`${credits.length ? html`<div class="bundle"><div><b>You have ${plural(credits.length, 'unbooked session')}</b><div class="muted small">Pick a time that works for you.</div></div>
          <a class="btn primary" href="#/dashboard">Book now</a></div>` : ''}
        <div class="grid cols-3">${state.catalog.calls.map(callCard)}</div>
        <div class="steps" style="margin-top:44px">
          <div class="card"><h3>Buy a session</h3><p class="muted small">Choose the call that fits your goal.</p></div>
          <div class="card"><h3>Pick your slot</h3><p class="muted small">Evenings on weekdays, mornings and evenings on weekends (IST).</p></div>
          <div class="card"><h3>Join &amp; get feedback</h3><p class="muted small">We share the meeting link on WhatsApp/email and send written feedback after the call.</p></div>
        </div>`
    : html`${proStrip()}${bundleBanner(s)}
        <form class="filters" role="search" data-filters>
          <input type="search" name="q" placeholder="Search ${s.title.toLowerCase()}..." aria-label="Search ${s.title}">
          <select name="level" aria-label="Filter by level"><option value="">All levels</option>
            ${[...new Set(list.map((i) => i.level))].sort((a, b) => (LEVELS.indexOf(a) + 1 || 9) - (LEVELS.indexOf(b) + 1 || 9)).map((l) => html`<option>${l}</option>`)}</select>
        </form>
        <p class="muted small" data-count aria-live="polite"></p>
        <div class="grid cols-3" data-list>${list.map(itemCard)}</div>
        <div class="card center hidden" data-empty><p class="muted" style="margin:0">Nothing matches your search. Try a different word or level.</p></div>
        ${s.free ? html`<div class="card center" style="margin-top:34px"><h3>Ready to go deeper?</h3>
          <p class="muted">Courses go module by module from fundamentals to production, with lessons and quizzes.</p><a class="btn primary" href="#/courses">Explore courses</a></div>` : ''}`;
  return {
    title: s.title,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / ${s.title}</div>
      <h1>${s.icon} ${s.title}</h1><p class="muted" style="max-width:720px">${s.description}</p></section>
    <section class="container" style="padding-bottom:30px">${body}</section>`,
    mount(root) {
      const form = $('[data-filters]', root);
      if (!form) return;
      const apply = () => {
        const q = form.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const level = form.level.value;
        let shown = 0;
        for (const card of $$('[data-item]', root)) {
          const ok = q.every((w) => card.dataset.search.includes(w)) && (!level || card.dataset.level === level);
          card.classList.toggle('hidden', !ok);
          if (ok) shown++;
        }
        $('[data-empty]', root).classList.toggle('hidden', shown > 0);
        $('[data-count]', root).textContent = q.length || level ? plural(shown, 'result') : '';
      };
      form.addEventListener('input', apply);
      form.addEventListener('submit', (e) => e.preventDefault());
    },
  };
}

// ------------------------------------------------------------------ search across everything
// One search over courses, lessons (titles), cheat sheets, projects, roadmap topics and DSA problems; results are grouped by type.
const SEARCH_CAP = 12;
const words = (text) => text.trim().toLowerCase().split(/\s+/).filter(Boolean);
const matches = (hay, ws) => ws.every((w) => hay.toLowerCase().includes(w));

function searchIndex({ topics, problems }) {
  const lessons = state.catalog.items.filter((i) => i.outline).flatMap((i) => {
    const shared = new Set(i.outline.filter((m) => m.sharedFrom).map((m) => m.id)); // shown under the course they come from
    return i.chapters.filter((c) => !shared.has(c.module) && !c.placement)
      .map((c) => ({ href: `#/read/${i.id}/${c.id}`, title: c.title, note: `${i.title}${c.module ? ` · ${i.outline.find((m) => m.id === c.module)?.title || ''}` : ''}`, hay: `${c.title} ${i.title}` }));
  });
  return {
    lessons,
    topics: topics.map((t) => ({ href: `#/roadmaps/${t.roadmap}/${t.id}`, title: t.title, note: t.summary, pill: t.level, hay: `${t.title} ${t.summary}` })).filter((t) => t.href && !t.href.includes('/null/')),
    problems: problems.map((q) => ({ href: `#/dsa/${q.id}`, title: q.title, note: `${q.topic} · ${q.difficulty}`, hay: `${q.title} ${q.topic} ${q.companies.map((c) => c.name).join(' ')}` })),
  };
}

export async function search(initial = '') {
  const quiet = (p, fallback) => p.catch(() => fallback);
  const [t, d] = await Promise.all([quiet(api('/roadmap-topics'), { topics: [] }), quiet(api('/dsa'), { questions: [] })]);
  const index = searchIndex({ topics: t.topics, problems: d.questions });
  const byType = (section, ws) => state.catalog.items.filter((i) => i.section === section && matches([i.title, i.tagline, i.level, ...i.tags, ...(i.outcomes || []), ...i.chapters.map((c) => c.title)].join(' '), ws));
  const group = (id, title, count, body, more) => html`<section class="search-group" id="sg-${id}" aria-labelledby="sg-${id}-h"><h2 id="sg-${id}-h">${title} <span class="muted small">(${count})</span></h2>${body}${more > 0 ? html`<p class="small muted">and ${more} more. Add a word to narrow it down.</p>` : ''}</section>`;
  const rows = (found) => html`<ul class="search-rows">${found.slice(0, SEARCH_CAP).map((r) => html`<li><a href="${r.href}">${r.title}</a>${r.pill ? html` <span class="pill">${r.pill}</span>` : ''}<div class="small muted">${r.note}</div></li>`)}</ul>`;
  const results = (text) => {
    const ws = words(text);
    if (!ws.length) return html`<p class="muted">Type a topic like <i>RAG</i>, <i>LoRA</i> or <i>MCP</i> to find courses, lessons, cheat sheets, projects, roadmap topics and DSA problems.</p>`;
    const cards = [['courses', 'Courses'], ['cheatsheets', 'Cheat sheets'], ['projects', 'Projects']].map(([s, title]) => [s, title, byType(s, ws)]);
    const lists = [['lessons', 'Lessons', index.lessons], ['topics', 'Roadmap topics', index.topics], ['problems', 'DSA problems', index.problems]].map(([id, title, all]) => [id, title, all.filter((r) => matches(r.hay, ws))]);
    const total = cards.reduce((n, [, , f]) => n + f.length, 0) + lists.reduce((n, [, , f]) => n + f.length, 0);
    if (!total) return html`<div class="card center"><p class="muted" style="margin:0">No matches for "${text}". Try a broader word.</p></div>`;
    const order = [cards[0], lists[0], cards[1], cards[2], lists[1], lists[2]];
    return html`<p class="muted small" aria-live="polite">${plural(total, 'result')}</p>${order.filter(([, , f]) => f.length).map(([id, title, f]) => (cards.some((c) => c[0] === id)
      ? group(id, title, f.length, html`<div class="grid cols-3">${f.map(itemCard)}</div>`, 0)
      : group(id, title, f.length, rows(f), f.length - SEARCH_CAP)))}`;
  };
  return {
    title: 'Search',
    view: html`<section class="container page-head"><h1>Search</h1>
      <form role="search" data-search-form><input type="search" name="q" value="${initial}" placeholder="Search courses, lessons, cheat sheets, topics and problems" aria-label="Search everything" style="max-width:560px"></form></section>
      <section class="container" style="padding-bottom:30px" data-results>${results(initial)}</section>`,
    mount(root) {
      const form = $('[data-search-form]', root);
      form.q.focus();
      form.addEventListener('submit', (e) => e.preventDefault());
      form.q.addEventListener('input', () => {
        $('[data-results]', root).innerHTML = results(form.q.value).s;
        history.replaceState(null, '', form.q.value.trim() ? `#/search/${encodeURIComponent(form.q.value.trim())}` : '#/search');
      });
    },
  };
}

// ------------------------------------------------------------------ item page
// Labels for a lesson in lists: its type (quiz, mini project, level check), its level and whether it is a deep dive.
const LEVEL_LABEL = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const typePill = (u) => html`${u.placement ? html`<span class="pill accent">Level check</span>` : u.type === 'quiz' ? html`<span class="pill accent">Quiz</span>` : u.type === 'task' ? html`<span class="pill warn">Mini project</span>` : ''}${u.level ? html`<span class="pill lvl lvl-${u.level}">${LEVEL_LABEL[u.level]}</span>` : ''}${u.optional && !u.placement ? html`<span class="pill" title="Not needed to finish the course">Deep dive</span>` : ''}`;

// Counts shown as icon chips (lib.js countChips) for a list of outline lessons.
const countLabel = (lessons, opts) => countChips(countsOf(lessons), opts);

// Course outline: collapsible modules -> chapters -> lessons and quizzes. Lessons without content show as "coming soon".
// `moduleId` (from #/item/<course>/<module>) opens that module instead of the one holding the next lesson.
function courseSyllabus(item, done, lessonRow, moduleId) {
  const index = new Map(item.chapters.map((c, i) => [c.id, i]));
  const total = item.chapters.length;
  // Open the module that holds the next lesson to read.
  const next = item.chapters.find((c) => !done.includes(c.id)) || item.chapters[0];
  const openId = (item.outline.some((m) => m.id === moduleId) && moduleId) || next?.module || item.outline[0]?.id;
  return html`<div class="syllabus-head"><div><h2>Course content</h2>
      <p class="muted small">${plural(item.outline.length, 'module')}${total ? '' : ' · lessons coming soon'}${item.hasQuiz ? html` · <span class="pill accent">Final quiz</span>` : ''}</p>
      ${total ? html`<div class="syllabus-counts"><span class="small muted">Written so far</span>${countChips(courseCounts(item))}</div>` : ''}</div>
      ${item.outline.length > 1 ? html`<button class="btn sm" data-act="toggle-modules" aria-pressed="false">Expand all</button>` : ''}</div>
    <div class="modules">${item.outline.map((m, mi) => {
      const lessons = m.chapters.flatMap((c) => c.lessons);
      const written = lessons.filter((l) => l.ready);
      const finished = written.filter((l) => !l.optional && done.includes(l.id)).length;
      const required = written.filter((l) => !l.optional).length;
      const pct = required ? Math.round((finished / required) * 100) : 0;
      // A small heading wherever the course moves into a new part ("Part 4 - Agents").
      const partHead = m.part && m.part !== item.outline[mi - 1]?.part ? html`<h3 class="mod-part">${m.part}</h3>` : '';
      return html`${partHead}<details class="card module ${pct === 100 ? 'complete' : ''}" id="mod-${m.id}" ${m.id === openId ? raw('open') : ''}>
        <summary><span class="mod-num" aria-label="Module ${mi + 1}">${pct === 100 ? '✓' : String(mi + 1).padStart(2, '0')}</span>
          <span class="mod-head"><span class="mod-title">${m.title}</span>
            <span class="mod-meta">${m.sharedFrom ? html`<span class="pill" title="This module is shared with ${m.sharedFrom.courseTitle}">Also in ${m.sharedFrom.courseTitle.split(':')[0]}</span>` : ''}${m.free && !item.free ? html`<span class="pill good">Free</span>` : ''}
              ${written.length ? html`${countLabel(written)}${written.length < lessons.length ? html`<span class="small muted">more coming</span>` : ''}` : html`<span class="pill">Coming soon</span>`}</span></span>
          ${finished ? html`<span class="mod-progress" title="${finished} of ${required} done"><span class="small">${finished}/${required}</span><span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span></span>` : ''}</summary>
        ${m.description ? html`<p class="muted small mod-desc">${m.description}</p>` : ''}
        ${written.length ? '' : html`<div class="mod-desc"><span class="small muted">No lessons are written yet. </span>${notifyButton(`module:${item.id}/${m.id}`)}</div>`}
        ${m.chapters.length
          ? html`<div class="mod-chapters">${m.chapters.map((c, ci) => {
              const ready = c.lessons.filter((l) => l.ready);
              const requiredHere = ready.filter((l) => !l.optional);
              const doneHere = requiredHere.filter((l) => done.includes(l.id)).length;
              const complete = requiredHere.length > 0 && doneHere === requiredHere.length && ready.length === c.lessons.length;
              // Only the chapter holding the next lesson starts open; the rest open on click.
              const open = m.id === openId && c.lessons.some((l) => l.id === next?.id);
              return html`<details class="mod-chapter ${complete ? 'complete' : ''}" ${open ? raw('open') : ''}>
                <summary><span class="ch-num">${complete ? '✓' : ci + 1}</span>
                  <span class="ch-title">${c.title}</span>
                  <span class="ch-meta">${doneHere ? html`<span class="small muted">${doneHere}/${requiredHere.length} done</span>` : ''}${countLabel(c.lessons, { compact: true })}</span></summary>
                <ol class="chapters" style="list-style:none">${c.lessons.map((l, li) => (l.ready
                  ? lessonRow(item.chapters[index.get(l.id)], index.get(l.id), li + 1)
                  : html`<li><div class="locked soon"><span class="num">${li + 1}</span><span>${l.title}</span>${typePill(l)}<span class="pill">Coming soon</span></div></li>`))}</ol>
              </details>`;
            })}</div>`
          : html`<p class="small muted mod-desc">Lessons for this module are being written${m.plannedLessons ? ` (${plural(m.plannedLessons, 'lesson')} planned)` : ''}.</p>`}
      </details>`;
    })}</div>`;
}

// Course facts as stat tiles: modules, written lessons, quizzes and projects, and the estimated reading time.
function courseFacts(item) {
  const m = item.estMinutes;
  const c = courseCounts(item);
  const time = !m ? null : m >= 90 ? [`${(m / 60).toFixed(1).replace(/\.0$/, '')} h`, 'of lessons'] : [`${m} min`, 'of lessons'];
  const tiles = [
    [c.modules, c.modules === 1 ? 'module' : 'modules'],
    c.lessons && [c.lessons, c.lessons === 1 ? 'lesson' : 'lessons'],
    c.quizzes && [c.quizzes, c.quizzes === 1 ? 'quiz' : 'quizzes'],
    c.projects && [c.projects, c.projects === 1 ? 'mini project' : 'mini projects'],
    time,
  ].filter(Boolean);
  return html`<div class="stat-tiles" aria-label="Course size${c.written ? ', written so far' : ''}">${tiles.map(([n, label]) => html`<div class="stat-tile"><b>${n}</b><span>${label}</span></div>`)}</div>
    ${c.written ? '' : html`<p class="small muted" style="margin:6px 0 0">Lessons are being written.</p>`}`;
}

// "Recommended first: Python for AI" with each named course turned into a link.
function withCourseLinks(text, ids = []) {
  const courses = ids.map(getItem).filter(Boolean).sort((a, b) => b.title.length - a.title.length);
  if (!courses.length) return text;
  const pattern = new RegExp(`(${courses.map((c) => c.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text.split(pattern).map((part) => { const c = courses.find((x) => x.title === part); return c ? html`<a href="#/item/${c.id}">${part}</a>` : part; });
}

export async function itemPage(id, moduleId) {
  const base = getItem(id);
  if (!base) return notFound();
  const d = await api(`/items/${id}`);
  const { item, done, chapterAccess, quiz, certificate } = d;
  const sec = getSection(item.section);
  const owned = ownsItem(item);
  const required = requiredUnits(item);
  const pct = required.length ? Math.round((required.filter((c) => done.includes(c.id)).length / required.length) * 100) : 0;
  const first = item.chapters.find((c) => !c.placement) || item.chapters[0];
  const course = isCourse(item);
  const roadmapsWith = course ? (await api(`/items/${id}/roadmaps`).catch(() => ({ roadmaps: [] }))).roadmaps : [];
  const placement = course ? item.chapters.find((c) => c.placement) : null;
  const related = item.relatedCourse ? getItem(item.relatedCourse) : null;
  const firstFree = course ? item.chapters.find((c) => c.free) : null;
  const comingSoon = course && !item.chapters.length;
  const soon = comingSoon
    ? html`<div class="notice" style="margin-top:14px"><b>Coming soon.</b> Lessons are being written, and everything we add is included in your access.
        <div style="margin-top:10px">${notifyButton(`course:${item.id}`)}</div></div>` : '';

  const buy = item.free && course
    ? html`<span class="pill good">Free course</span>
        <h3 style="margin:10px 0">${state.user ? `${pct}% complete` : 'Free for signed-in learners'}</h3>
        ${state.user ? html`<div class="progress"><i style="width:${pct}%"></i></div>` : html`<div class="muted small">Sign in once and every lesson is open.</div>`}
        ${first ? html`<a class="btn primary block lg" style="margin-top:16px" href="#/read/${item.id}">${!state.user ? 'Start free' : done.length ? 'Continue learning' : 'Start learning'}</a>` : soon}
        ${quiz ? html`<a class="btn block" style="margin-top:10px" href="#/quiz/${item.id}">Take the final quiz</a>` : ''}
        ${shareButtons(item)}`
    : item.free
    ? html`<span class="pill good">Free</span><h3 style="margin:10px 0">Free forever</h3>
        <a class="btn primary block lg" href="#/read/${item.id}">${state.user ? 'Read now' : 'Sign in to read free'}</a>
        ${related ? html`<a class="btn block" style="margin-top:10px" href="#/item/${related.id}">Go deeper: ${related.title}</a>` : ''}
        ${shareButtons(item)}`
    : owned
      ? html`<span class="pill good">✓ You own this</span>
          <h3 style="margin:10px 0">${pct}% complete</h3><div class="progress"><i style="width:${pct}%"></i></div>
          ${first ? html`<a class="btn primary block lg" style="margin-top:16px" href="#/read/${item.id}">${done.length ? 'Continue learning' : 'Start learning'}</a>` : soon}
          ${placement ? html`<a class="btn block" style="margin-top:10px" href="#/read/${item.id}/${placement.id}">Take the level check</a>` : ''}
          ${quiz ? html`<a class="btn block" style="margin-top:10px" href="#/quiz/${item.id}">${quiz.attempts ? `Retake quiz · best ${quiz.best}/${quiz.questions}` : `Take the ${quiz.questions}-question ${course ? 'final ' : ''}quiz`}</a>` : ''}
          ${item.cardCount ? html`<a class="btn block" style="margin-top:10px" href="#/practice/${item.id}">Practise ${item.cardCount} interview questions</a>` : ''}
          ${certificate ? html`<a class="btn block" style="margin-top:10px" href="/api/items/${item.id}/certificate.pdf">Download certificate (PDF)</a>` : ''}`
      : html`${comingSoon ? html`<span class="pill">Coming soon</span>` : ''}<div class="price">${money(item.price)}</div><div class="muted small" style="margin-bottom:14px">One-time · lifetime access</div>
          <button class="btn primary block lg" data-act="buy" data-sku="item:${item.id}">Buy now</button>
          ${comingSoon ? html`<div style="margin-top:10px">${notifyButton(`course:${item.id}`, 'btn block')}</div>` : ''}
          ${placement ? html`<a class="btn block" style="margin-top:10px" href="#/read/${item.id}/${placement.id}">Take the level check</a>` : ''}
          ${firstFree ? html`<a class="btn block" style="margin-top:10px" href="#/read/${item.id}/${firstFree.id}">Start the free module</a>`
            : first ? html`<a class="btn block" style="margin-top:10px" href="#/read/${item.id}/${first.id}">Read free preview</a>` : ''}
          <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
          <div class="small muted" style="margin-bottom:8px">Better value</div>
          ${sec.bundlePrice ? html`<button class="btn block" data-act="buy" data-sku="section:${sec.id}">All ${sec.count} ${sec.title} · ${money(sec.bundlePrice)}</button>` : ''}
          <button class="btn block" style="margin-top:8px" data-act="buy" data-sku="all">✦ Pro - unlock everything · ${money(state.catalog.fullCourse.price)}</button>`;

  const lessonRow = (c, i, label) => {
    const a = chapterAccess[i];
    const inner = html`<span class="num">${done.includes(c.id) ? '✓' : label}</span><span>${c.title}</span>
      ${typePill(c)}
      ${a === 'preview' ? html`<span class="pill good">Free preview</span>` : ''}${a === 'locked' ? icons.lock : ''}<span class="time">${c.minutes} min</span>`;
    return a === 'locked'
      ? html`<li><div class="locked">${inner}</div></li>`
      : html`<li class="${done.includes(c.id) ? 'done' : ''}"><a href="#/read/${item.id}/${c.id}">${inner}</a></li>`;
  };
  const contents = course
    ? courseSyllabus(item, done, lessonRow, moduleId)
    : html`<h2 style="margin-top:30px">${item.free ? 'Contents' : 'Syllabus'} · ${plural(item.chapters.length, 'chapter')}</h2>
        <div class="card" style="padding:8px"><ol class="chapters" style="list-style:none">${item.chapters.map((c, i) => lessonRow(c, i, i + 1))}</ol></div>`;

  return {
    title: item.title,
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/section/${sec.id}">${sec.title}</a> / ${item.title}</div></section>
    <section class="container item-layout" style="padding-bottom:40px">
      <div>
        <div class="row" style="margin-bottom:10px"><span class="pill ${levelClass(item.level)}">${item.level}</span>
          ${item.tags.map((t) => html`<span class="pill">${t}</span>`)}</div>
        <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${item.title}</h1>
        <p class="muted" style="font-size:1.1rem">${item.tagline}</p>
        ${course ? courseFacts(item) : ''}
        ${item.prerequisites ? html`<p class="prereq small"><b>Before you start:</b> ${withCourseLinks(item.prerequisites, item.prerequisiteCourses)}</p>` : ''}
        ${roadmapsWith.length ? html`<p class="small muted">On the roadmaps: ${roadmapsWith.map((r, i) => html`${i ? ', ' : ''}<a href="#/roadmaps/${r.id}">${r.title}</a>`)}</p>` : ''}
        ${item.outcomes ? html`<div class="card" style="margin:24px 0"><h3>What you'll be able to do</h3><ul class="outcomes">${item.outcomes.map((o) => html`<li>${o}</li>`)}</ul></div>` : ''}
        ${course && item.builds.length ? html`<div class="card" style="margin:24px 0"><h3>What you will build</h3><ul class="outcomes">${item.builds.slice(0, 8).map((b) => html`<li>${b.title} <span class="small muted">in ${b.module}${b.ready ? '' : ' · coming soon'}</span></li>`)}</ul>
          ${item.builds.length > 8 ? html`<p class="small muted" style="margin:8px 0 0">and ${item.builds.length - 8} more mini projects in the course content.</p>` : ''}</div>` : ''}
        ${contents}
        ${feedbackSection(d.feedback)}
      </div>
      <aside class="card buy-card">${buy}
        <ul class="checks" style="margin:18px 0 0">${item.free && course
          ? html`<li>Free for signed-in learners</li><li>Includes new lessons</li><li>Lessons &amp; quizzes in every module</li>`
          : html`<li>Lifetime access</li><li>Includes future updates</li><li>${course ? 'Lessons & quizzes in every module' : raw('Interview Q&amp;A inside')}</li>`}</ul></aside>
    </section>`,
    mount(root, { keepScroll } = {}) {
      if (moduleId && !keepScroll) $(`#mod-${CSS.escape(moduleId)}`, root)?.scrollIntoView({ block: 'start' });
      const form = $('[data-rating]', root);
      if (!form) return;
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        if (!fd.get('stars')) { errBox(form, 'Choose from 1 to 5 stars.'); return; }
        try {
          await api(`/items/${item.id}/rating`, { method: 'PUT', body: { stars: Number(fd.get('stars')), comment: fd.get('comment') } });
          toast('Thanks! Your rating is saved.', 'ok');
          state.rerender();
        } catch (err) { errBox(form, err.message); }
      });
      $('[data-rating-delete]', form)?.addEventListener('click', async () => {
        if (!confirm('Delete your rating?')) return;
        try { await api(`/items/${item.id}/rating`, { method: 'DELETE' }); toast('Your rating was deleted.', 'ok'); state.rerender(); }
        catch (err) { errBox(form, err.message); }
      });
    },
  };
}

// Verified-buyer ratings. The average, count and comments only exist (and are shown) from the public threshold up.
const stars = (n) => html`<span class="stars" role="img" aria-label="${n} out of 5 stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span></span>`;
function feedbackSection(fb) {
  if (!fb || !(fb.summary || fb.canRate || fb.mine)) return '';
  const s = fb.summary;
  const mine = fb.mine;
  return html`<section aria-labelledby="fb-title" style="margin-top:34px">
    <h2 id="fb-title">Ratings from verified buyers</h2>
    ${s ? html`<div class="card"><div class="row" style="gap:10px"><b class="rating-avg">${s.average.toFixed(1)}</b>${stars(Math.round(s.average))}
        <span class="muted small">${plural(s.count, 'rating')}</span></div>
        ${s.comments.length ? html`<ul class="comments">${s.comments.map((c) => html`<li>${stars(c.stars)}
          <span class="small muted">${c.name || 'A verified buyer'} · verified buyer · ${fmtDate(c.updatedAt)}</span><p>${c.comment}</p></li>`)}</ul>` : ''}</div>`
      : html`<p class="muted small">Ratings are shown here once at least ${fb.minPublic} buyers have rated it.</p>`}
    ${fb.canRate ? html`<form class="card form-grid rating-form" data-rating style="margin-top:14px">
      <fieldset class="star-input"><legend>${mine ? 'Your rating' : 'You bought this - how would you rate it?'}</legend>
        ${[1, 2, 3, 4, 5].map((n) => html`<label><input type="radio" name="stars" value="${n}" ${mine?.stars === n ? raw('checked') : ''}> ${n} ★</label>`)}
      </fieldset>
      <div><label for="rating-comment">Comment (optional; shown with your first name)</label>
        <textarea id="rating-comment" name="comment" rows="3" maxlength="500">${mine?.comment || ''}</textarea></div>
      ${mine?.hidden ? html`<p class="notice small">A moderator has hidden your comment. Your star rating still counts.</p>` : ''}
      <div class="error-text" role="alert"></div>
      <div class="row"><button class="btn primary" type="submit">${mine ? 'Update rating' : 'Submit rating'}</button>
        ${mine ? html`<button class="btn" type="button" data-rating-delete>Delete my rating</button>` : ''}</div>
    </form>` : ''}
  </section>`;
}

// Share links use the crawlable path URL (/item/<id>) so link previews show the right title and image.
function shareButtons(item) {
  const url = `${state.catalog.siteUrl}/item/${item.id}`;
  return html`<div class="share" style="margin-top:14px"><div class="small muted" style="margin-bottom:6px">Share this cheat sheet</div>
    <div class="row" style="gap:8px"><button class="btn sm" data-act="share" data-url="${url}" data-title="${item.title}">Copy / share link</button>
    <a class="btn sm" href="${linkedinShareUrl(url)}" target="_blank" rel="noopener">Share on LinkedIn</a></div></div>`;
}

// ------------------------------------------------------------------ reader
const NOTE_MAX = 2000;
const noteView = (note) => (note ? html`<div class="card note-view"><div class="small muted">Your private note</div><p>${note}</p></div>` : '');
const tocView = (item, ch, toc) => html`<nav class="toc card" aria-label="On this page"><details open><summary>On this page · ${plural(toc.length, 'section')}</summary>
  <ol>${toc.map((t) => html`<li class="lvl${t.level}"><a href="#/read/${item.id}/${ch.id}/${t.id}" data-act="anchor" data-anchor="${t.id}">${t.text}</a></li>`)}</ol></details></nav>`;

// Saves how far down the chapter the reader is (best effort: a lost update only means resuming a little earlier).
function trackPosition(save, prose, start) {
  let last = start ?? 0;
  let timer = null;
  const current = () => {
    const r = prose.getBoundingClientRect();
    return r.height > 0 ? Math.min(1, Math.max(0, (window.innerHeight * 0.3 - r.top) / r.height)) : last;
  };
  const flush = (keepalive = false) => {
    clearTimeout(timer);
    timer = null;
    const pos = Math.round(current() * 1000) / 1000;
    if (Math.abs(pos - last) < 0.02) return;
    last = pos;
    save({ position: pos }, { keepalive }).catch(() => {});
  };
  const stop = () => {
    clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('hashchange', onLeave);
    document.removeEventListener('visibilitychange', onHide);
  };
  const onScroll = () => { if (!prose.isConnected) stop(); else if (!timer) timer = setTimeout(flush, 2500); };
  const onLeave = () => { if (prose.isConnected) flush(); stop(); }; // runs before the next page replaces this one
  const onHide = () => { if (document.visibilityState === 'hidden' && prose.isConnected) flush(true); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', onLeave);
  document.addEventListener('visibilitychange', onHide);
}

// Reader sidebar row for one readable unit (chapter, lesson or quiz).
function sidebarRow(item, x, i, done, chapterAccess, idx, label = i + 1) {
  const a = chapterAccess[i];
  const inner = html`<span class="num">${done.includes(x.id) ? '✓' : x.type === 'quiz' ? '?' : label}</span><span class="small">${x.title}</span>${a === 'locked' ? icons.lock : ''}`;
  return a === 'locked'
    ? html`<li><div class="locked">${inner}</div></li>`
    : html`<li class="${done.includes(x.id) ? 'done' : ''}"><a href="#/read/${item.id}/${x.id}" ${i === idx ? raw('aria-current="page" class="current"') : ''}>${inner}</a></li>`;
}

// Course sidebar: one collapsible group per module (only the current one open), chapter titles inside.
function courseSidebar(item, done, chapterAccess, idx) {
  const current = item.chapters[idx];
  return html`<div class="toc-modules">${item.outline.map((m) => {
    const units = item.chapters.map((x, i) => [x, i]).filter(([x]) => x.module === m.id);
    if (!units.length) return '';
    const finished = units.filter(([x]) => done.includes(x.id)).length;
    return html`<details class="toc-mod" ${m.id === current.module ? raw('open') : ''}>
      <summary><span class="toc-module">${m.title}</span><span class="toc-count">${finished}/${units.length}</span></summary>
      <ol class="chapters" style="list-style:none">${m.chapters.map((c) => {
        const rows = units.filter(([x]) => x.group === c.id);
        if (!rows.length) return '';
        const showTitle = !(c.lessons.length === 1 && c.lessons[0].title === c.title);
        return html`${showTitle ? html`<li class="toc-group">${c.title}</li>` : ''}${rows.map(([x, i], n) => sidebarRow(item, x, i, done, chapterAccess, idx, n + 1))}`;
      })}</ol>
    </details>`;
  })}</div>`;
}

export async function reader(id, chapterId, anchor) {
  if (!getItem(id)) return notFound();
  const d = await api(`/items/${id}`);
  const { item, done, chapterAccess } = d;
  if (!item.chapters.length) return itemPage(id);
  let idx = item.chapters.findIndex((c) => c.id === chapterId);
  if (idx < 0) {
    const firstUndone = item.chapters.findIndex((c, i) => chapterAccess[i] === 'granted' && !done.includes(c.id));
    idx = chapterAccess[0] === 'granted' && firstUndone >= 0 ? firstUndone : 0;
  }
  const ch = item.chapters[idx];
  const access = chapterAccess[idx];
  const sec = getSection(item.section);
  const granted = chapterAccess.includes('granted');
  const required = requiredUnits(item);
  const requiredDone = required.filter((c) => done.includes(c.id)).length;
  const pct = required.length ? Math.round((requiredDone / required.length) * 100) : 0;
  const saveState = (body, opts = {}) => api(`/items/${item.id}/chapters/${ch.id}/state`, { method: 'PUT', body, ...opts });

  let content;
  let c = null;
  let needAuth = false;
  if (access === 'login') {
    needAuth = true;
    content = html`<div class="paywall"><h2>Sign in to read this free cheat sheet</h2><p class="muted">It takes under a minute - no password needed.</p>
      <button class="btn primary lg" data-act="login">Sign in</button></div>`;
  } else if (access === 'locked') {
    content = paywall(item, sec);
  } else {
    c = await api(`/items/${id}/chapters/${ch.id}`);
    const isDone = done.includes(ch.id);
    const mine = c.mine;
    const isQuiz = c.type === 'quiz';
    content = html`${c.module ? html`<div class="crumbs" style="margin-bottom:6px">${c.module} › ${c.group}</div>` : ''}
      <h1 style="font-size:clamp(1.7rem,3.5vw,2.3rem)">${c.title}</h1>
      <div class="row" style="gap:6px;margin-bottom:6px">${typePill(c)}</div>
      ${c.placement ? html`<p class="notice">This level check is optional. It never marks a lesson complete - it just tells you which module to start from.</p>` : ''}
      <p class="muted small">${isQuiz ? `Quiz · ${plural(c.questions.length, 'question')}${c.attempts ? ` · best ${c.best}/${c.questions.length}` : ''}` : `${c.minutes} min read`}${access === 'preview' ? ' · free preview' : ''}</p>
      ${isQuiz ? '' : html`<div class="reader-tools row" role="toolbar" aria-label="Chapter tools">
        ${mine ? html`<button class="btn sm" type="button" data-bookmark aria-pressed="${mine.bookmarked}">${mine.bookmarked ? '★ Bookmarked' : '☆ Bookmark'}</button>
          <button class="btn sm" type="button" data-note-toggle aria-expanded="false" aria-controls="note-editor">${mine.note ? 'Edit note' : 'Add note'}</button>` : ''}
        <button class="btn sm" type="button" data-print>Print</button>
        ${item.section === 'cheatsheets' ? html`<a class="btn sm" href="/api/items/${item.id}/cheatsheet.pdf" download>Download PDF</a>` : ''}
      </div>`}
      ${mine && !isQuiz ? html`<div data-note-view>${noteView(mine.note)}</div>
        <form class="card form-grid note-editor hidden" id="note-editor" data-note-form>
          <label for="note-text" style="margin:0">Private note - only you can see it</label>
          <textarea id="note-text" name="note" rows="4" maxlength="${NOTE_MAX}">${mine.note}</textarea>
          <div class="row" style="justify-content:space-between"><span class="small muted" data-note-count aria-live="polite">${mine.note.length}/${NOTE_MAX}</span>
            <span class="row" style="gap:8px"><button class="btn sm" type="button" data-note-delete ${mine.note ? '' : raw('hidden')}>Delete note</button><button class="btn sm primary" type="submit">Save note</button></span></div>
          <div class="error-text" role="alert"></div>
        </form>` : ''}
      ${c.toc.length >= 3 ? tocView(item, ch, c.toc) : ''}
      ${ch.cards ? html`<div class="notice info row practice-cta"><span>This chapter has ${plural(ch.cards, 'interview question')}. Test yourself on them as flashcards.</span>
        <button class="btn sm primary" type="button" data-practice-mode>Practice mode</button></div>` : ''}
      <div class="prose">${raw(c.html)}</div>
      ${isQuiz ? html`<div data-lesson-quiz>${access === 'granted'
        ? html`<form data-quiz class="stack">${quizQuestions(c.questions)}<div class="error-text" role="alert"></div>
            <button class="btn primary lg" type="submit" style="justify-self:start">Submit answers</button></form>`
        : html`<p class="notice">Sign in and unlock this course to take the quiz.</p>`}</div>` : ''}
      ${access === 'granted' && !isQuiz ? html`<div style="margin-top:30px"><button class="btn ${isDone ? '' : 'primary'}" data-act="toggle-done" data-item="${item.id}" data-chapter="${ch.id}" data-done="${isDone ? 0 : 1}">${isDone ? '✓ Completed - undo' : 'Mark as complete'}</button></div>` : ''}
      ${access === 'preview' ? paywall(item, sec, true) : ''}
      ${item.free ? shareButtons(item) : ''}
      ${item.section === 'cheatsheets' && item.relatedCourse && getItem(item.relatedCourse) ? html`<div class="card related-course"><div><span class="eyebrow" style="margin:0">Related course</span>
        <h3 style="margin:4px 0 2px">${getItem(item.relatedCourse).title}</h3><div class="muted small">Go deeper with lessons, quizzes and projects.</div></div>
        <a class="btn primary" href="#/item/${item.relatedCourse}">View course</a></div>` : ''}
      <div class="reader-nav">
        ${c.prev ? html`<a class="btn" href="#/read/${item.id}/${c.prev.id}">← ${c.prev.title}</a>` : html`<span></span>`}
        ${c.next ? html`<a class="btn ${access === 'granted' ? 'primary' : ''}" href="#/read/${item.id}/${c.next.id}">${c.next.title} →</a>`
          : item.hasQuiz && access === 'granted' ? html`<a class="btn primary" href="#/quiz/${item.id}">Take the ${isCourse(item) ? 'final' : 'chapter'} quiz →</a>`
          : html`<a class="btn primary" href="#/dashboard">Back to My Learning</a>`}
      </div>`;
  }

  return {
    title: `${ch.title} - ${item.title}`,
    view: html`<div class="container"><div class="reader">
      <aside class="card" aria-label="Chapters">
        <a href="#/item/${item.id}" class="small muted">← ${item.title}</a>
        ${granted ? html`<div style="margin:12px 0 4px" class="small muted">${requiredDone}/${required.length} complete</div><div class="progress"><i style="width:${pct}%"></i></div>` : ''}
        ${isCourse(item) ? courseSidebar(item, done, chapterAccess, idx) : html`<ol class="chapters" style="margin-top:10px;list-style:none">
          ${item.chapters.map((x, i) => sidebarRow(item, x, i, done, chapterAccess, idx))}
        </ol>`}
      </aside>
      <article>${content}</article>
    </div></div>`,
    mount(root, { keepScroll = false } = {}) {
      if (needAuth && !state.user) openAuth({ next: () => state.rerender() });
      // Long courses: scroll the sidebar (not the page) so the current lesson is visible.
      const aside = $('.reader aside', root), current = $('.reader aside a.current', root);
      if (aside && current && aside.scrollHeight > aside.clientHeight) aside.scrollTop = current.offsetTop - aside.clientHeight / 2;
      $('[data-practice-mode]', root)?.addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
          const { cards } = await api(`/practice/session?item=${encodeURIComponent(item.id)}&chapter=${encodeURIComponent(ch.id)}&mode=all`);
          const article = $('.reader article', root);
          flashcards(article, cards, { exitLabel: 'Back to reading', onExit: () => state.rerender() });
          $('[data-reveal]', article)?.focus();
        } catch (err) { toast(err.message, 'error'); btn.disabled = false; btn.focus(); }
      });
      if (!c) return;
      const quizForm = $('[data-lesson-quiz] form', root);
      if (quizForm) {
        quizForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const answers = readAnswers(quizForm, c.questions);
          if (!answers) { errBox(quizForm, 'Please answer every question.'); return; }
          try {
            const r = await api(`/items/${item.id}/chapters/${ch.id}/quiz`, { method: 'POST', body: { answers } });
            const box = $('[data-lesson-quiz]', root);
            box.innerHTML = html`<h2>You scored ${r.score}/${r.total}</h2><p class="muted small">Best so far: ${r.best}/${r.total} · attempts: ${r.attempts}.${r.placement ? '' : ' This lesson is now marked complete.'}</p>
              ${r.placement ? placementResult(item, r.placement) : ''}
              ${quizReview(c.questions, r, answers)}<button class="btn" type="button" data-quiz-again style="margin-top:16px">Try again</button>`.s;
            $('[data-quiz-again]', box).addEventListener('click', () => state.rerender());
            box.scrollIntoView({ block: 'start' });
          } catch (err) { errBox(quizForm, err.message); }
        });
      }
      if (c.type === 'quiz') return;
      const prose = $('.prose', root);
      $('[data-print]', root).addEventListener('click', () => window.print());

      // Deep link to a section, or resume where the reader stopped (only on a fresh visit, not a same-page re-render).
      const target = !keepScroll && anchor && document.getElementById(`h-${anchor}`);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        target.focus({ preventScroll: true });
      } else if (!keepScroll && c.mine?.position > 0.03 && c.mine.position < 0.97) {
        const r = prose.getBoundingClientRect();
        window.scrollTo({ top: Math.max(0, r.top + window.scrollY + c.mine.position * r.height - window.innerHeight * 0.3), behavior: 'instant' });
        toast('Picked up where you left off.');
      }
      if (!c.mine) return;
      trackPosition(saveState, prose, c.mine.position);

      $('[data-bookmark]', root).addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.disabled = true;
        try {
          await saveState({ bookmarked: on });
          btn.setAttribute('aria-pressed', String(on));
          btn.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
          toast(on ? 'Bookmarked. You will find it in My Learning.' : 'Bookmark removed.', 'ok');
        } catch (err) { toast(err.message, 'error'); }
        btn.disabled = false;
        btn.focus(); // disabling the focused button dropped keyboard focus
      });

      const form = $('[data-note-form]', root);
      const toggle = $('[data-note-toggle]', root);
      const textarea = $('textarea', form);
      const show = (open) => {
        form.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', String(open));
        if (open) textarea.focus();
      };
      toggle.addEventListener('click', () => show(form.classList.contains('hidden')));
      textarea.addEventListener('input', () => { $('[data-note-count]', form).textContent = `${textarea.value.length}/${NOTE_MAX}`; });
      const saveNote = async (note) => {
        errBox(form, '');
        try {
          const r = await saveState({ note });
          $('[data-note-view]', root).innerHTML = noteView(r.note).s ?? '';
          textarea.value = r.note;
          toggle.textContent = r.note ? 'Edit note' : 'Add note';
          $('[data-note-delete]', form).hidden = !r.note;
          show(false);
          toggle.focus();
          toast(r.note ? 'Note saved.' : 'Note deleted.', 'ok');
        } catch (err) { errBox(form, err.message); }
      };
      form.addEventListener('submit', (e) => { e.preventDefault(); saveNote(textarea.value); });
      $('[data-note-delete]', form).addEventListener('click', () => { if (confirm('Delete this note?')) saveNote(''); });
    },
  };
}

// "Start from: <module>" after a placement quiz, with a link to that module's first written lesson.
const placementResult = (item, p) => html`<div class="card placement-result"><span class="eyebrow" style="margin:0">${p.allCorrect ? 'Great score' : 'Your starting point'}</span>
  <h3 style="margin:4px 0 6px">${p.allCorrect ? 'You can skip ahead - start from:' : 'Start from:'} ${p.moduleTitle}</h3>
  <a class="btn primary" href="${p.lessonId ? `#/read/${item.id}/${p.lessonId}` : `#/item/${item.id}`}">${p.lessonId ? 'Open that module' : 'See the course outline'}</a></div>`;

// ------------------------------------------------------------------ quiz
// Shared by the end-of-course quiz page and quiz lessons in the reader.
const quizQuestions = (questions) => questions.map((x, i) => html`<fieldset class="card quiz-q"><legend><b>${i + 1}. ${x.q}</b></legend>
  ${x.options.map((o, n) => html`<label class="quiz-opt"><input type="radio" name="q${i}" value="${n}"> <span>${o}</span></label>`)}</fieldset>`);
const quizReview = (questions, r, answers) => questions.map((x, i) => html`<div class="card quiz-q ${r.results[i].correct ? 'right' : 'wrong'}">
  <b>${i + 1}. ${x.q}</b>
  <p style="margin:8px 0 4px">${r.results[i].correct ? '\u2713 Correct' : `\u2717 Your answer: ${x.options[answers[i]]}`}</p>
  ${r.results[i].correct ? '' : html`<p style="margin:0 0 4px">Right answer: <b>${x.options[r.results[i].answer]}</b></p>`}
  ${r.results[i].explain ? html`<p class="muted small" style="margin:0">${r.results[i].explain}</p>` : ''}</div>`);
// Selected option per question, or null if any question is unanswered.
function readAnswers(form, questions) {
  const fd = new FormData(form);
  const answers = questions.map((_, i) => (fd.has(`q${i}`) ? Number(fd.get(`q${i}`)) : -1));
  return answers.includes(-1) ? null : answers;
}

export async function quiz(id) {
  if (!state.user) return loginNeeded('Sign in to take the quiz.');
  const base = getItem(id);
  if (!base || !base.hasQuiz) return notFound();
  let q;
  try { q = await api(`/items/${id}/quiz`); } catch (e) {
    if (e.status !== 403) throw e;
    return html`<section class="container center" style="padding:80px 20px"><h1>Unlock ${base.title} to take this quiz</h1>
      <a class="btn primary" href="#/item/${id}">View ${base.title}</a></section>`;
  }
  const form = (note = '') => html`
    <section class="container page-head"><div class="crumbs"><a href="#/item/${id}">${base.title}</a> / Quiz</div><h1>${base.title}: quick quiz</h1>
      <p class="muted">${q.questions.length} questions. ${q.attempts ? `Your best score so far: ${q.best}/${q.questions.length}.` : 'Your result is saved to your account.'}</p></section>
    <section class="container" style="max-width:780px;padding-bottom:50px">
      <form data-quiz class="stack">
        ${quizQuestions(q.questions)}
        <div class="error-text" role="alert">${note}</div>
        <button class="btn primary lg" type="submit" style="justify-self:start">Submit answers</button>
      </form>
    </section>`;

  return {
    title: `${base.title} quiz`,
    view: form(),
    mount(root) {
      const bind = () => {
        $('[data-quiz]', root).addEventListener('submit', async (e) => {
          e.preventDefault();
          const answers = readAnswers(e.target, q.questions);
          if (!answers) { errBox(e.target, 'Please answer every question.'); return; }
          try {
            const r = await api(`/items/${id}/quiz`, { method: 'POST', body: { answers } });
            q.best = r.best; q.attempts = r.attempts;
            show(r, answers);
          } catch (err) { errBox(e.target, err.message); }
        });
      };
      const show = (r, answers) => {
        const view = html`
          <section class="container page-head"><div class="crumbs"><a href="#/item/${id}">${base.title}</a> / Quiz</div>
            <h1>You scored ${r.score}/${r.total}</h1><p class="muted">Best so far: ${r.best}/${r.total}. Attempts: ${r.attempts}.</p></section>
          <section class="container" style="max-width:780px;padding-bottom:50px">
            ${quizReview(q.questions, r, answers)}
            <div class="row" style="margin-top:20px"><button class="btn primary" data-retake>Retake quiz</button><a class="btn" href="#/item/${id}">Back to ${base.title}</a></div>
          </section>`;
        main().innerHTML = view.s;
        window.scrollTo(0, 0);
        $('[data-retake]', root).addEventListener('click', () => { main().innerHTML = form().s; window.scrollTo(0, 0); bind(); });
      };
      bind();
    },
  };
}
const main = () => document.getElementById('main');

function paywall(item, sec, afterPreview = false) {
  return html`<div class="paywall">
    <div style="font-size:1.8rem">🔒</div>
    <h2>${afterPreview ? 'Enjoyed the preview? Unlock the rest.' : 'This chapter is locked'}</h2>
    <p class="muted">Get lifetime access to <b>${item.title}</b>${sec.bundlePrice ? ` - or save by buying the whole ${sec.title} section.` : '.'}</p>
    <div class="row" style="justify-content:center">
      <button class="btn primary lg" data-act="buy" data-sku="item:${item.id}">Buy for ${money(item.price)}</button>
      ${sec.bundlePrice ? html`<button class="btn lg" data-act="buy" data-sku="section:${sec.id}">All ${sec.title} · ${money(sec.bundlePrice)}</button>` : ''}
      <button class="btn lg" data-act="buy" data-sku="all">✦ Pro · ${money(state.catalog.fullCourse.price)}</button>
    </div></div>`;
}

// ------------------------------------------------------------------ dashboard
// Progress card for a course or cheat sheet the learner owns or has started.
const learnCard = (l) => html`<div class="card hover">
    <div class="small muted">${getSection(l.section).title}</div><h3 style="margin:4px 0 12px"><a href="#/read/${l.id}" style="color:inherit">${l.title}</a></h3>
    ${l.section === 'courses' && getItem(l.id) ? html`<div style="margin:-6px 0 12px">${priceBlock(getItem(l.id))}</div>` : ''}
    <div class="progress"><i style="width:${l.total ? Math.round((l.done / l.total) * 100) : 0}%"></i></div>
    <div class="small muted" style="margin:8px 0 12px">${l.total ? `${l.done}/${l.total} ${l.section === 'courses' ? 'lessons' : 'chapters'}` : 'Lessons coming soon'}${l.best != null ? ` \u00b7 quiz best ${l.best}` : ''}</div>
    <div class="row" style="gap:8px"><a class="btn sm primary" href="#/read/${l.id}">${l.done ? 'Continue' : 'Start'}</a>
      ${l.hasQuiz ? html`<a class="btn sm" href="#/quiz/${l.id}">Quiz</a>` : ''}
      ${!l.free && l.total && l.done >= l.total ? html`<a class="btn sm" href="/api/items/${l.id}/certificate.pdf">Certificate</a>` : ''}</div></div>`;

export async function dashboard() {
  if (!state.user) return loginNeeded('Sign in to see your courses, sessions and orders.');
  const [d, o, p, marks] = await Promise.all([api('/dashboard'), api('/orders'), api('/practice'), api('/bookmarks')]);
  const now = Date.now();
  const upcoming = d.bookings.filter((b) => b.slot_start > now);
  const past = d.bookings.filter((b) => b.slot_start <= now);
  const ownedPaid = d.learning.filter((l) => l.section !== 'cheatsheets');
  const free = d.learning.filter((l) => l.section === 'cheatsheets');

  return html`<section class="container page-head">
      <h1>Hi ${state.user.name || 'there'} 👋</h1>
      <p class="muted">${d.hasAll ? 'You are a Pro member - everything is unlocked.' : 'Pick up where you left off.'}</p></section>
    <section class="container" style="padding-bottom:40px">
      ${p.decks.length ? html`<div class="card practice-banner">
        <div><span class="eyebrow" style="margin:0">Interview practice</span>
          <h2 style="margin:4px 0 2px;font-size:1.25rem">${p.dueToday ? `${plural(p.dueToday, 'card')} due today` : 'All caught up for today'}</h2>
          <div class="muted small">${p.streak.current ? `🔥 ${plural(p.streak.current, 'day')} streak` : 'Practise today to start a streak'}${p.streak.best > p.streak.current ? ` · best ${plural(p.streak.best, 'day')}` : ''}</div></div>
        <a class="btn primary" href="${p.dueToday ? '#/practice/today' : '#/practice'}">${p.dueToday ? 'Practise now' : 'Open practice'}</a></div>` : ''}

      <h2>My learning</h2>
      ${ownedPaid.length || free.length
        ? html`<div class="grid cols-3">${[...ownedPaid, ...free].map(learnCard)}</div>`
        : html`<div class="card center"><p class="muted">Nothing here yet. Start with a free cheat sheet or unlock a course.</p>
            <a class="btn primary" href="#/section/cheatsheets">Free cheat sheets</a> <a class="btn" href="#/courses">Courses</a></div>`}
      ${d.hasAll ? html`<p class="muted small" style="margin-top:14px">Pro includes every course, project, practice deck and DSA problem: <a href="#/courses">Courses</a> · <a href="#/section/projects">Projects</a> · <a href="#/practice">Practice</a> · <a href="#/dsa">DSA</a>.</p>`
        : html`<div style="margin-top:20px">${proStrip()}</div>`}

      ${marks.rows.some((m) => m.bookmarked) ? html`<h2 style="margin-top:44px">Bookmarks</h2>
        <div class="card"><ul class="marks">${marks.rows.filter((m) => m.bookmarked).map((m) => html`<li>
          <a href="#/read/${m.itemId}/${m.chapterId}">★ ${m.chapterTitle}</a> <span class="small muted">· ${m.itemTitle}</span></li>`)}</ul>
          <p class="small" style="margin:10px 0 0"><a href="#/bookmarks">All bookmarks</a></p></div>` : ''}

      ${marks.rows.some((m) => m.note) ? html`<h2 style="margin-top:44px">Notes</h2>
        <div class="card"><ul class="marks">${marks.rows.filter((m) => m.note).map((m) => html`<li>
          <a href="#/read/${m.itemId}/${m.chapterId}">${m.chapterTitle}</a> <span class="small muted">· ${m.itemTitle}</span>
          <p class="small muted">${m.note.length > 160 ? `${m.note.slice(0, 160)}…` : m.note}</p></li>`)}</ul>
          <p class="small" style="margin:10px 0 0"><a href="#/notes">All notes</a></p></div>` : ''}

      ${d.quizzes.length ? html`<h2 style="margin-top:44px">Quiz history</h2>
        <div class="card table-wrap"><table class="t"><thead><tr><th>Course</th><th>Best</th><th>Attempts</th><th>Recent scores (newest first)</th></tr></thead><tbody>
        ${d.quizzes.map((q) => html`<tr><td><a href="#/quiz/${q.itemId}">${q.title}</a></td><td>${q.best}/${q.attempts[0].total}</td><td>${q.count}</td>
          <td><span class="row" style="gap:6px">${q.attempts.map((a) => html`<span class="pill">${a.score}/${a.total} · ${fmtDate(a.created_at)}</span>`)}</span></td></tr>`)}
        </tbody></table></div>` : ''}

      <h2 style="margin-top:44px">1:1 sessions</h2>
      ${d.credits.length ? html`<div class="grid cols-3">${d.credits.map((c) => html`<div class="card"><span class="pill good">Ready to book</span>
        <h3 style="margin:10px 0">${c.title.replace('1:1 - ', '')}</h3>
        <button class="btn primary" data-act="book" data-credit="${c.id}" data-title="${c.title.replace('1:1 - ', '')}">Pick a time slot</button></div>`)}</div>` : ''}
      ${upcoming.length ? html`<h3 style="margin-top:20px">Upcoming</h3><div class="grid cols-2">${upcoming.map((b) => html`<div class="card">
        <span class="pill ${b.status === 'confirmed' ? 'accent' : ''}">${b.status === 'confirmed' ? 'Confirmed' : b.status === 'done' ? 'Completed' : 'Missed'}</span><h3 style="margin:10px 0 4px">${b.call?.title || b.call_id}</h3>
        <div><b>${fmtDateTime(b.slot_start)}</b></div>${b.topic ? html`<div class="muted small">Focus: ${b.topic}</div>` : ''}
        ${b.meeting_link
          ? html`<div style="margin:10px 0"><a class="btn sm primary" href="${b.meeting_link}" target="_blank" rel="noopener noreferrer">Join meeting</a></div>`
          : html`<div class="muted small" style="margin:6px 0 12px">The meeting link will appear here and be emailed to you before the call.</div>`}
        <div class="row" style="gap:8px"><a class="btn sm" href="/api/bookings/${b.id}/ics">Add to calendar</a>
          ${b.status === 'confirmed' ? html`<button class="btn sm" data-act="cancel-booking" data-id="${b.id}">Cancel / reschedule</button>` : ''}</div></div>`)}</div>` : ''}
      ${past.length ? html`<p class="muted small" style="margin-top:14px">Past sessions: ${past.map((b) => `${b.call?.title || b.call_id} (${fmtDate(b.slot_start)}${b.status === 'no_show' ? ', missed' : ''})`).join(', ')}</p>` : ''}
      ${!d.credits.length && !upcoming.length ? html`<div class="card center"><p class="muted">Get a mock interview, resume review or mentorship call.</p><a class="btn primary" href="#/section/calls">See 1:1 calls</a></div>` : ''}

      <h2 style="margin-top:44px">Purchase history</h2>
      ${o.orders.length ? html`<div class="card table-wrap"><table class="t"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Amount</th><th>Status</th><th>Invoice</th></tr></thead><tbody>
        ${o.orders.map((x) => html`<tr><td>#${x.id}</td><td>${fmtDate(x.created_at)}</td><td>${x.items.map((i) => i.title).join(', ')}</td><td>${money(x.total)}</td>
          <td><span class="pill ${x.status === 'paid' ? 'good' : x.status === 'created' ? '' : 'warn'}">${x.status}</span></td>
          <td>${x.status === 'paid' || x.status === 'refunded' ? html`<a href="/api/orders/${x.id}/invoice.pdf">Download PDF</a>` : ''}</td></tr>`)}
        </tbody></table></div>` : html`<p class="muted">No purchases yet.</p>`}
    </section>`;
}

// ------------------------------------------------------------------ profile
export async function profile() {
  if (!state.user) return loginNeeded('Sign in to manage your account.');
  const u = state.user;
  const { rows: sessions } = await api('/me/sessions');
  const row = (label, value, channel) => html`<div class="row" style="justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)">
    <div><div class="small muted">${label}</div><div>${value || html`<span class="muted">Not added</span>`}</div></div>
    ${value ? html`<span class="pill good">Verified</span>` : html`<button class="btn sm" data-act="link-contact" data-channel="${channel}">Add ${label.toLowerCase()}</button>`}</div>`;
  return {
    title: 'Profile',
    view: html`<section class="container page-head"><h1>Profile &amp; account</h1></section>
      <section class="container" style="max-width:680px;padding-bottom:50px">
        <form class="card form-grid" id="name-form"><div><label for="nm">Your name</label><input id="nm" name="name" value="${u.name || ''}" maxlength="80" autocomplete="name"></div>
          <div class="error-text" role="alert"></div><button class="btn primary" style="justify-self:start">Save</button></form>
        <div class="card" style="margin-top:18px"><h3>Sign-in methods</h3>
          <p class="muted small">Add both your mobile number and email so your purchases follow you whichever way you sign in.</p>
          ${row('Email', u.email, 'email')}${row('Mobile', u.phone, 'phone')}</div>
        <form class="card" style="margin-top:18px" data-prefs><h3>Notifications</h3>
          <label class="check"><input type="checkbox" name="reminders" ${u.prefs.reminders ? raw('checked') : ''}>
            <span>Session reminders<span class="small muted">24 hours and 1 hour before a booked 1:1 call. Booking confirmations and receipts are always sent.</span></span></label>
          <label class="check"><input type="checkbox" name="newsletter" ${u.prefs.newsletter ? raw('checked') : ''} ${u.email ? '' : raw('disabled')}>
            <span>Newsletter<span class="small muted">${u.email ? 'Occasional GenAI interview tips and new content.' : 'Add an email address above to subscribe.'}</span></span></label>
          <div class="error-text" role="alert"></div></form>
        <div class="card" style="margin-top:18px" data-sessions><h3>Devices &amp; sessions</h3>
          <p class="muted small">Where you are signed in. Sign out anything you don't recognise.</p>
          <ul class="sessions">${sessions.map((s) => html`<li class="row">
            <div class="grow"><b>${s.device}</b>${s.current ? html` <span class="pill good">This device</span>` : ''}
              <div class="small muted">Signed in ${fmtDate(s.createdAt)} · last active ${fmtDateTime(s.lastUsedAt)}</div></div>
            <button class="btn sm" type="button" data-revoke="${s.id}" data-current="${s.current ? 1 : 0}">${s.current ? 'Sign out' : 'Sign out device'}</button></li>`)}</ul>
          ${sessions.length > 1 ? html`<button class="btn sm" type="button" data-revoke-others>Sign out all other devices</button>` : ''}</div>
        <div class="card" style="margin-top:18px"><h3>Your data</h3>
          <p class="muted small">Download everything we hold about you, or permanently delete your account. Paid orders are kept as anonymous records for tax purposes.</p>
          <div class="row"><a class="btn" href="/api/me/export">Download my data (JSON)</a>
            <button class="btn" data-act="delete-account" style="color:var(--bad)">Delete my account</button></div></div>
        <p style="margin-top:18px"><button class="btn" data-act="logout">Sign out</button></p>
      </section>`,
    mount(root) {
      $('#name-form', root).addEventListener('submit', async (e) => {
        e.preventDefault();
        try { state.user = (await api('/me', { method: 'PATCH', body: { name: new FormData(e.target).get('name') } })).user; toast('Saved', 'ok'); state.rerender(); }
        catch (err) { errBox(e.target, err.message); }
      });
      const prefs = $('[data-prefs]', root);
      prefs.addEventListener('change', async (e) => {
        const box = e.target;
        errBox(prefs, '');
        try {
          state.user = (await api('/me/preferences', { method: 'PATCH', body: { [box.name]: box.checked } })).user;
          toast(`${box.name === 'reminders' ? 'Session reminders' : 'Newsletter'} turned ${box.checked ? 'on' : 'off'}.`, 'ok');
        } catch (err) { box.checked = !box.checked; errBox(prefs, err.message); }
      });
      const sessionsBox = $('[data-sessions]', root);
      sessionsBox.addEventListener('click', async (e) => {
        const one = e.target.closest('[data-revoke]');
        const others = e.target.closest('[data-revoke-others]');
        if (!one && !others) return;
        try {
          if (others) {
            const r = await api('/me/sessions/revoke-others', { method: 'POST' });
            toast(`Signed out ${plural(r.revoked, 'other device')}.`, 'ok');
          } else {
            const r = await api(`/me/sessions/${encodeURIComponent(one.dataset.revoke)}`, { method: 'DELETE' });
            if (r.current) { state.user = null; toast('You have been signed out.'); location.hash = '#/'; return; }
            toast('That device has been signed out.', 'ok');
          }
          state.rerender();
        } catch (err) { toast(err.message, 'error'); }
      });
    },
  };
}

export function linkContact(channel) {
  let identifier = '';
  const m = openModal('');
  const idStep = () => {
    m.set(html`<h2>Add your ${channel === 'email' ? 'email address' : 'mobile number'}</h2><p class="muted">We'll send a code to verify it.</p>
      <form class="form-grid"><input name="identifier" ${channel === 'email' ? raw('type="email" placeholder="you@example.com"') : raw('type="tel" placeholder="10-digit number or +country code"')}>
        <div class="error-text" role="alert"></div><button class="btn primary block">Send code</button></form>`);
    $('form', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const r = await api('/me/link/request', { method: 'POST', body: { identifier: new FormData(e.target).get('identifier') } });
        identifier = r.identifier; codeStep(r.devOtp);
      } catch (err) { errBox(m.body, err.message); }
    });
  };
  const codeStep = (devOtp) => {
    m.set(html`<h2>Enter the code</h2><p class="muted">Sent to <b>${identifier}</b></p>
      ${devOtp ? html`<div class="dev-otp" style="margin-bottom:12px">Dev mode code: <b>${devOtp}</b></div>` : ''}
      <form class="form-grid"><input class="otp-input" name="code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" aria-label="Code">
        <div class="error-text" role="alert"></div><button class="btn primary block">Verify</button></form>`);
    $('form', m.body).addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        state.user = (await api('/me/link/verify', { method: 'POST', body: { identifier, code: new FormData(e.target).get('code') } })).user;
        toast('Added and verified.', 'ok'); closeOverlay(); state.rerender();
      } catch (err) { errBox(m.body, err.message); }
    });
  };
  idStep();
}

// ------------------------------------------------------------------ contact
export function deleteAccount() {
  const m = openModal(html`<h2>Delete your account?</h2>
    <p class="muted">This removes your sign-in details, course access, progress and upcoming sessions. It cannot be undone, and purchases you made will not be refunded.</p>
    <form class="form-grid"><div><label for="del">Type DELETE to confirm</label><input id="del" name="confirm" autocomplete="off"></div>
      <div class="error-text" role="alert"></div>
      <button class="btn primary block" style="background:var(--bad)">Permanently delete my account</button></form>`);
  $('form', m.body).addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('/me', { method: 'DELETE', body: { confirm: new FormData(e.target).get('confirm') } });
      state.user = null; closeOverlay(); toast('Your account has been deleted.', 'ok'); location.hash = '#/'; state.rerender();
    } catch (err) { errBox(m.body, err.message); }
  });
}

export function contact() {
  const c = state.catalog.contact;
  const u = state.user;
  return {
    view: html`<section class="container page-head"><h1>Contact us</h1><p class="muted">Questions about the courses, payments or a 1:1 session? We usually reply within one working day.</p></section>
      <section class="container grid cols-2" style="padding-bottom:50px;align-items:start">
        <div class="stack">
          ${c.whatsapp ? html`<a class="card hover" href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener" style="display:block;color:inherit;text-decoration:none">
            <div style="color:#25d366">${icons.chat}</div><h3 style="margin-top:8px">WhatsApp</h3><p class="muted" style="margin:0">${c.whatsappDisplay} · fastest way to reach us</p></a>` : ''}
          ${c.email ? html`<a class="card hover" href="mailto:${c.email}" style="display:block;color:inherit;text-decoration:none">
            <div style="font-size:1.5rem">✉️</div><h3 style="margin-top:8px">Email</h3><p class="muted" style="margin:0">${c.email}</p></a>` : ''}
          <div class="card"><h3>Support hours</h3><p class="muted" style="margin:0">Mon-Sat, 10:00 AM - 8:00 PM IST</p></div>
        </div>
        <form class="card form-grid" id="contact-form">
          <h3 style="margin:0">Send us a message</h3>
          <div><label for="cn">Name</label><input id="cn" name="name" required maxlength="80" value="${u?.name || ''}"></div>
          <div><label for="ce">Email</label><input id="ce" name="email" type="email" maxlength="120" value="${u?.email || ''}"></div>
          <div><label for="cp">Mobile (optional if you gave email)</label><input id="cp" name="phone" type="tel" maxlength="30" value="${u?.phone || ''}"></div>
          <div><label for="cm">How can we help?</label><textarea id="cm" name="message" rows="5" required maxlength="2000"></textarea></div>
          <div class="error-text" role="alert"></div><button class="btn primary">Send message</button>
        </form>
      </section>`,
    mount(root) {
      const form = $('#contact-form', root);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = $('button.primary', form);
        btn.disabled = true;
        try {
          await api('/contact', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
          form.reset(); errBox(form, ''); toast('Thanks! We have your message and will reply soon.', 'ok');
        } catch (err) { errBox(form, err.message); }
        btn.disabled = false;
        if (document.activeElement === document.body) btn.focus();
      });
    },
  };
}

// ------------------------------------------------------------------ legal
const LEGAL = {
  terms: ['Terms of Use', [
    ['Using the service', 'DailyAI provides educational content (cheat sheets, courses, projects) and 1:1 sessions. You must provide accurate sign-in details and keep your account secure.'],
    ['Purchases and lifetime access', '"Lifetime access" means access to the purchased content for as long as DailyAI operates the platform, including updates to that content. Access is personal and non-transferable.'],
    ['Acceptable use', 'Do not share, resell, scrape or redistribute paid content or your account. We may suspend accounts that do.'],
    ['1:1 sessions', 'Sessions are scheduled in IST. You may reschedule or cancel at least 12 hours before the start time. Sessions are guidance only and do not guarantee a job offer.'],
    ['Disclaimer', 'Content is provided for learning purposes "as is". Tools and APIs change quickly; always check official documentation.'],
  ]],
  privacy: ['Privacy Policy', [
    ['What we collect', 'Your mobile number and/or email, optional name, purchase history, learning progress, quiz results, session bookings and messages you send us. If you arrive from a campaign link we also keep its utm_* tags (for example the source) on your account and orders.'],
    ['How we use it', 'To sign you in, deliver purchased content, process payments, issue invoices and certificates, schedule sessions and send reminders, provide support and improve the product.'],
    ['Cookies and analytics', 'A sign-in cookie is always used. Traffic analytics and advertising tags (such as Plausible, Google Analytics or the LinkedIn Insight Tag) load only if you accept them in the cookie banner. You can change your choice from the footer.'],
    ['Sharing', 'We share data only with service providers needed to run the platform (such as payment, SMS and email providers) or when required by law. We do not sell your data.'],
    ['Security & retention', 'OTP codes are stored hashed and expire quickly. We keep your account data while your account is active and keep paid order records as long as tax and legal rules require.'],
    ['Your choices', 'You can download your data and delete your account from the Profile page at any time, or contact us for help. Deleting your account removes your personal details; order records are kept without them.'],
  ]],
  refund: ['Refund & Cancellation Policy', [
    ['Digital content', 'Because courses and projects are delivered instantly, purchases are generally non-refundable once you have opened beyond the free preview lesson.'],
    ['When we will refund', 'Duplicate payments, payments that were charged but did not unlock access, and cases where the content is materially different from its description - contact us within 7 days.'],
    ['1:1 sessions', 'Cancel or reschedule at least 12 hours before the session for a free rebooking. Missed sessions are not refundable. If we cancel, you get a free rebooking or a full refund.'],
    ['How to request', 'Message us on WhatsApp or email with your order number. Approved refunds go back to the original payment method within 5-7 working days.'],
  ]],
};

export async function legal(kind) {
  const doc = LEGAL[kind];
  if (!doc) return notFound();
  let reviewed = null;
  try { reviewed = (await api(`/legal/${kind}`)).html; } catch { /* the draft below is shown if the reviewed text cannot be loaded */ }
  const biz = state.catalog.business;
  const operator = [biz.name, biz.address, biz.gstin && `GSTIN ${biz.gstin}`].filter(Boolean).join(', ');
  return {
    title: doc[0],
    view: html`<section class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Legal</div><h1>${doc[0]}</h1></section>
    <section class="container" style="max-width:760px;padding-bottom:50px">
      ${operator ? html`<p class="muted">Operated by ${operator}.</p>` : ''}
      ${reviewed
        ? html`<div class="prose">${raw(reviewed)}</div>`
        : html`<div class="notice small" style="margin-bottom:22px">Draft template. It will be replaced by reviewed legal text before launch.</div>
          ${doc[1].map(([h, p]) => html`<h3 style="margin-top:24px">${h}</h3><p class="muted">${p}</p>`)}`}
      <p class="small muted">Last updated: ${fmtMonthYear(Date.now())}</p>
    </section>`,
  };
}

export const dsaList = () => dsa.list();
export async function dsaQuestion(id) { return (await dsa.question(id)) || notFound(); }
export async function dsaRoles(id) { return (await dsa.roles(id)) || notFound(); }
export async function dsaCompanies(id) { return (await dsa.companies(id)) || notFound(); }
export async function dsaPatterns(slug) { return (await dsa.patterns(slug)) || notFound(); }

// #/courses lists every course in learning order; the old #/courses/free and #/courses/paid are redirected in app.js.
export const courses = () => section('courses');

export function notFound() {
  return html`<section class="container center" style="padding:90px 20px"><div style="font-size:3rem">🧭</div><h1>Page not found</h1>
    <p class="muted">The page you're looking for doesn't exist.</p><a class="btn primary" href="#/">Back to home</a></section>`;
}
