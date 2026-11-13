const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

process.env.COURSES_DIR = path.join(__dirname, 'fixtures', 'courses');
process.env.ROADMAPS_FILE = path.join(__dirname, 'fixtures', 'roadmaps.json');
const catalog = require('../server/catalog');

const { quote, hasAccess, getItem } = catalog;

test('prices come from the catalog and totals add up', () => {
  const q = quote(['item:hb-rag', 'item:pj-pdf-rag', 'call:mock-interview']);
  assert.equal(q.subtotal, 299 + 199 + 999);
  assert.equal(q.total, q.subtotal);
  assert.deepEqual(q.lines.map((l) => l.sku), ['item:hb-rag', 'item:pj-pdf-rag', 'call:mock-interview']);
});

test('unknown SKUs and free items are rejected', () => {
  assert.throws(() => quote(['item:nope']), /Unknown product/);
  assert.throws(() => quote(['item:cs-rag']), /Unknown product/);
  assert.throws(() => quote(['section:cheatsheets']), /Unknown product/);
});

test('duplicates collapse, but calls can repeat up to the limit', () => {
  assert.equal(quote(['item:hb-rag', 'item:hb-rag']).lines.length, 1);
  assert.equal(quote(Array(5).fill('call:mentorship')).lines.length, 5);
  assert.throws(() => quote(Array(6).fill('call:mentorship')), /up to 5/);
});

test('a bundle drops redundant lines and the full course covers everything but calls', () => {
  const q = quote(['item:hb-rag', 'item:hb-mcp', 'section:courses']);
  assert.deepEqual(q.lines.map((l) => l.sku), ['section:courses']);
  const all = quote(['section:courses', 'item:pj-pdf-rag', 'all', 'call:mock-interview']);
  assert.deepEqual(all.lines.map((l) => l.sku).sort(), ['all', 'call:mock-interview']);
});

test('already-owned products are skipped with a note', () => {
  const q = quote(['item:hb-rag', 'item:hb-mcp'], [{ scope: 'item', target: 'hb-rag' }]);
  assert.deepEqual(q.lines.map((l) => l.sku), ['item:hb-mcp']);
  assert.ok(q.notes.some((n) => n.type === 'owned'));
  assert.equal(quote(['item:hb-rag'], [{ scope: 'all', target: 'all' }]).lines.length, 0);
});

test('suggests the cheaper bundle when singles cost more', () => {
  const skus = ['hb-python', 'hb-genai', 'hb-rag', 'hb-agentic'].map((i) => `item:${i}`); // 4 x 299 = 1196 > 999
  const q = quote(skus);
  const up = q.notes.find((n) => n.type === 'upgrade');
  assert.equal(up.sku, 'section:courses');
  assert.match(up.text, /save ₹197/);
  assert.match(up.text, /cost ₹1,196\./, 'prices in notes use the same format as the rest of the site');
  const both = quote(['section:courses', 'section:projects']); // 999 + 699 > 1499
  assert.ok(both.notes.some((n) => n.text === 'Go Pro for ₹1,499 and save ₹199.'));
});

test('coupons use the supplied resolver and floor the discount', () => {
  const q = quote(['item:hb-rag'], [], 'launch20');
  assert.equal(q.discount, Math.floor((299 * 20) / 100));
  assert.equal(q.total, 299 - 59);
  assert.throws(() => quote(['item:hb-rag'], [], 'NOPE'), /not valid/);
  const custom = quote(['item:hb-rag'], [], 'x', { findCoupon: (c) => ({ code: c, percent: 50, label: 'half' }) });
  assert.equal(custom.total, 299 - 149);
});

test('bundle upgrade credits what was already paid for single items in that section', () => {
  const ent = [{ scope: 'item', target: 'hb-rag' }, { scope: 'item', target: 'hb-mcp' }];
  const q = quote(['section:courses'], ent, '', { paid: { 'hb-rag': 299, 'hb-mcp': 239 } });
  assert.equal(q.lines[0].price, 999);
  assert.equal(q.credits.length, 1);
  assert.equal(q.credits[0].price, -538);
  assert.equal(q.subtotal, 999 - 538);
  assert.equal(q.total, 999 - 538);
});

test('credit never exceeds the bundle price and ignores other sections', () => {
  const paid = Object.fromEntries(catalog.itemsInSection('courses').map((i) => [i.id, 500])); // 8 x 500 > 999
  const q = quote(['section:courses'], [], '', { paid: { ...paid, 'pj-pdf-rag': 199 } });
  assert.equal(q.subtotal, 0);
  assert.equal(q.total, 0);
  const projects = quote(['section:projects'], [], '', { paid });
  assert.equal(projects.credits.length, 0);
});

test('coupon applies after the credit', () => {
  const q = quote(['section:courses'], [], 'LAUNCH20', { paid: { 'hb-rag': 299 } });
  assert.equal(q.subtotal, 700);
  assert.equal(q.discount, 140);
  assert.equal(q.total, 560);
});

test('no credit is given for single items bought on their own', () => {
  const q = quote(['item:hb-rag'], [], '', { paid: { 'hb-rag': 299 } });
  assert.equal(q.credits.length, 0);
});

test('access rules: item, section and all scopes', () => {
  const rag = getItem('hb-rag');
  assert.equal(hasAccess([], rag), false);
  assert.equal(hasAccess([{ scope: 'item', target: 'hb-rag' }], rag), true);
  assert.equal(hasAccess([{ scope: 'item', target: 'hb-mcp' }], rag), false);
  assert.equal(hasAccess([{ scope: 'section', target: 'courses' }], rag), true);
  assert.equal(hasAccess([{ scope: 'section', target: 'projects' }], rag), false);
  assert.equal(hasAccess([{ scope: 'all', target: 'all' }], rag), true);
  assert.equal(hasAccess([], getItem('cs-rag')), true); // free items (login is enforced by the route)
});

test('reading time reflects prose length and code lines', () => {
  const prose = Array(2000).fill('word').join(' ');
  assert.equal(catalog.readingMinutes(prose), 10);
  assert.equal(catalog.readingMinutes('short'), 1);
  const code = '```python\n' + Array(100).fill('x = 1').join('\n') + '\n```';
  assert.equal(catalog.readingMinutes(code), 10); // 100 lines x 6s
});
