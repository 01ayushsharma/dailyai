// Server-rendered <head> tags and a crawlable summary for each public page. The SPA itself uses hash routes,
// which crawlers and link-preview bots never see, so shareable path URLs (/item/hb-rag) are served here and the
// client maps them onto the hash router.
const fs = require('node:fs');
const path = require('node:path');
const config = require('./config');
const catalog = require('./catalog');
const dsa = require('./dsa');
const roadmaps = require('./roadmaps');

const TEMPLATE = path.join(__dirname, '..', 'public', 'index.html');
let cached = null;
const template = () => (config.isProd && cached ? cached : (cached = fs.readFileSync(TEMPLATE, 'utf8')));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n = 200) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

const HOME = {
  title: `${config.brand} - Become a GenAI Engineer & Crack the Interview`,
  description: 'Free cheat sheets, structured AI engineering courses, portfolio projects and 1:1 mock interviews. Learn RAG, agentic AI, MCP, fine-tuning and more. Lifetime access.',
};

function metaFor(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const [page, id] = parts;
  const base = { ...HOME, path: '/', type: 'website', noindex: false, body: '' };

  if (!page) {
    base.body = `<h1>${esc(HOME.title)}</h1><p>${esc(HOME.description)}</p><ul>` +
      catalog.sections.map((s) => `<li><a href="/section/${s.id}">${esc(s.title)}</a> - ${esc(s.tagline)}</li>`).join('') + '</ul>';
    base.jsonld = { '@context': 'https://schema.org', '@type': 'Organization', name: config.brand, url: config.siteUrl };
    return base;
  }
  if (page === 'section' && catalog.getSection(id)) {
    const s = catalog.getSection(id);
    const list = catalog.itemsInSection(s.id);
    return {
      ...base, title: `${s.title} | ${config.brand}`, description: clip(`${s.tagline} ${s.description}`), path: `/section/${s.id}`,
      body: `<h1>${esc(s.title)}</h1><p>${esc(s.description)}</p><ul>${list.map((i) => `<li><a href="/item/${i.id}">${esc(i.title)}</a> - ${esc(i.tagline)}</li>`).join('')}</ul>`,
    };
  }
  if ((page === 'item' || page === 'read') && catalog.getItem(id)) {
    const i = catalog.getItem(id);
    const outcomes = (i.outcomes || []).join('. ');
    return {
      ...base, title: `${i.title} | ${config.brand}`, description: clip(`${i.tagline} ${outcomes}`), path: `/item/${i.id}`, type: 'article',
      body: `<h1>${esc(i.title)}</h1><p>${esc(i.tagline)}</p>` + (i.outline
        ? `<ol>${i.outline.map((m) => {
          const lessons = m.chapters.flatMap((c) => c.lessons);
          return `<li>${esc(m.title)}${m.description ? ` - ${esc(m.description)}` : ''}${lessons.length ? `<ul>${lessons.map((l) => `<li>${esc(l.title)}</li>`).join('')}</ul>` : ''}</li>`;
        }).join('')}</ol>`
        : `<ol>${i.chapters.map((c) => `<li>${esc(c.title)}</li>`).join('')}</ol>`),
      jsonld: i.free ? null : {
        '@context': 'https://schema.org', '@type': 'Course', name: i.title, description: i.tagline,
        provider: { '@type': 'Organization', name: config.brand, sameAs: config.siteUrl },
        offers: { '@type': 'Offer', price: i.price, priceCurrency: 'INR', category: 'Paid' },
      },
    };
  }
  if (page === 'legal' && ['terms', 'privacy', 'refund'].includes(id)) {
    const names = { terms: 'Terms of Use', privacy: 'Privacy Policy', refund: 'Refund & Cancellation Policy' };
    return { ...base, title: `${names[id]} | ${config.brand}`, description: `${names[id]} for ${config.brand}.`, path: `/legal/${id}`, body: `<h1>${names[id]}</h1>` };
  }
  if (page === 'dsa') {
    const q = id && dsa.getQuestion(id);
    const title = q ? `${q.title} - DSA Practice` : 'DSA Practice';
    const description = q
      ? `${q.difficulty} ${q.topic} interview problem with hints, the pattern behind it and Python solutions, linked to LeetCode and GeeksforGeeks.`
      : `${dsa.QUESTIONS.length} interview DSA problems ranked by importance, with hints, patterns and Python solutions, linked to LeetCode and GeeksforGeeks. Included with any ${config.brand} purchase.`;
    return { ...base, title: `${title} | ${config.brand}`, description, path: q ? `/dsa/${q.id}` : '/dsa', body: `<h1>${esc(title)}</h1><p>${esc(description)}</p>` };
  }
  if (page === 'contact') {
    return { ...base, title: `Contact | ${config.brand}`, description: `Questions about courses, payments or 1:1 sessions? Contact ${config.brand}.`, path: '/contact', body: '<h1>Contact us</h1>' };
  }
  if (page === 'pricing') {
    const fc = catalog.fullCourse;
    const description = `Start free, buy single courses and projects, or get ${config.brand} Pro for ₹${fc.price.toLocaleString('en-IN')} and unlock every course, project, practice deck and DSA solution. One-time payment, lifetime access.`;
    return {
      ...base, title: `Pricing - ${config.brand} Pro | ${config.brand}`, description, path: '/pricing',
      body: `<h1>Pricing</h1><p>${esc(description)}</p><ul>${fc.perks.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`,
      jsonld: { '@context': 'https://schema.org', '@type': 'Product', name: `${config.brand} Pro`, description: fc.tagline, offers: { '@type': 'Offer', price: fc.price, priceCurrency: 'INR' } },
    };
  }
  if (page === 'courses' && (!id || ['free', 'paid'].includes(id))) {
    const title = id === 'free' ? 'Free courses' : id === 'paid' ? 'Paid courses' : 'Courses';
    const list = catalog.itemsInSection('courses').filter((c) => !id || (id === 'free' ? c.free : !c.free));
    return {
      ...base, title: `${title} | ${config.brand}`, description: clip(`${title}: ${list.map((c) => c.title).join(', ')}.`), path: id ? `/courses/${id}` : '/courses',
      body: `<h1>${esc(title)}</h1><ul>${list.map((c) => `<li><a href="/item/${c.id}">${esc(c.title)}</a> - ${esc(c.tagline)}</li>`).join('')}</ul>`,
    };
  }
  if (page === 'roadmaps') {
    const list = roadmaps.roadmaps;
    const r = id && list.find((x) => x.id === id);
    if (id && !r) return { ...base, noindex: true };
    const title = r ? r.title : 'Learning roadmaps';
    return {
      ...base, title: `${title} | ${config.brand}`, path: r ? `/roadmaps/${r.id}` : '/roadmaps',
      description: r ? clip(r.description) : 'Pick a learning path that fits your goal: beginner to AI engineer, developer to AI engineer, agentic AI, forward deployed engineer and AI product manager.',
      body: r ? `<h1>${esc(r.title)}</h1><p>${esc(r.description)}</p><ol>${r.steps.map((s) => `<li>${esc(s.note)}</li>`).join('')}</ol>`
        : `<h1>Roadmaps</h1><ul>${list.map((x) => `<li><a href="/roadmaps/${x.id}">${esc(x.title)}</a> - ${esc(x.description)}</li>`).join('')}</ul>`,
    };
  }
  return { ...base, noindex: true };
}

function headTags(m) {
  const url = config.siteUrl + (m.path === '/' ? '' : m.path);
  const image = `${config.siteUrl}/og-image.png`;
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<link rel="canonical" href="${esc(url || config.siteUrl)}">`,
    m.noindex ? '<meta name="robots" content="noindex">' : '',
    `<meta property="og:site_name" content="${esc(config.brand)}">`,
    `<meta property="og:type" content="${m.type}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${esc(url || config.siteUrl)}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
    m.jsonld ? `<script type="application/ld+json">${JSON.stringify(m.jsonld).replace(/</g, '\\u003c')}</script>` : '',
  ];
  return tags.filter(Boolean).join('\n  ');
}

// Google Fonts is opt-in (GOOGLE_FONTS=true) so that, by default, pages make no third-party requests.
const FONT_TAGS = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">',
].join('\n  ');

// `assetVersion` versions the stylesheet and script URLs so browsers can cache them for a year (see static.js).
function renderPage(pathname, assetVersion = '') {
  const m = metaFor(pathname);
  const v = assetVersion ? `?v=${assetVersion}` : '';
  return template()
    .replace('<!--SEO-->', headTags(m))
    .replace('<!--FONTS-->', config.googleFonts ? FONT_TAGS : '')
    .replace('href="/styles.css"', `href="/styles.css${v}"`)
    .replace('src="/app.js"', `src="/app.js${v}"`)
    .replace('<!--NOSCRIPT-->', `<noscript><div class="container" style="padding:40px 20px">${m.body}<p>Please enable JavaScript to use ${esc(config.brand)}.</p></div></noscript>`);
}

function sitemap() {
  const urls = ['/', '/courses', '/courses/free', '/courses/paid', '/roadmaps', ...roadmaps.roadmaps.map((r) => `/roadmaps/${r.id}`), '/pricing', '/contact', '/dsa', ...dsa.QUESTIONS.map((q) => `/dsa/${q.id}`), ...catalog.sections.map((s) => `/section/${s.id}`), ...catalog.items.map((i) => `/item/${i.id}`), '/legal/terms', '/legal/privacy', '/legal/refund'];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${esc(config.siteUrl + (u === '/' ? '' : u))}</loc></url>`).join('\n') + '\n</urlset>\n';
}

const robots = () => `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${config.siteUrl}/sitemap.xml\n`;

module.exports = { renderPage, sitemap, robots, metaFor };
