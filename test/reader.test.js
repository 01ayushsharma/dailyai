const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');

let srv, admin;
test.before(async () => {
  srv = await start();
  admin = srv.client();
  await admin.login('admin@test.local', 'Admin');
});
test.after(async () => { await srv.close(); });

const catalog = () => require('../server/catalog');
async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
  return o.json.orderId;
}
const ragChapter = (i) => catalog().getItem('hb-rag').chapters[i].id;

test('section headings get unique, prefixed ids and long chapters expose a table of contents', async () => {
  const { chapterHtml, chapterToc } = catalog();
  const fake = { md: '## Setup & run\n\ntext\n\n## Setup & run\n\n### Footer\n\n```md\n## not a heading\n```', html: null };
  const out = chapterHtml(fake);
  assert.match(out, /<h2 id="h-setup-run">Setup &amp; run<\/h2>/);
  assert.match(out, /<h2 id="h-setup-run-2">/);
  assert.match(out, /<h3 id="h-footer">/, 'prefixed, so it cannot clash with the page footer');
  assert.deepEqual(chapterToc(fake).map((t) => [t.id, t.level]), [['setup-run', 2], ['setup-run-2', 2], ['footer', 3]]);

  const c = srv.client();
  const r = (await c.get(`/api/items/hb-rag/chapters/${ragChapter(0)}`)).json;
  assert.ok(r.toc.length >= 3);
  assert.ok(r.toc.every((t) => r.html.includes(`id="h-${t.id}"`)));
  assert.equal(r.mine, null, 'guests have no reader state');
});

test('bookmarks, notes and reading position are private, validated and limited to readable chapters', async () => {
  const owner = srv.client();
  await owner.login('reader@example.com');
  const url = (i) => `/api/items/hb-rag/chapters/${ragChapter(i)}/state`;
  assert.equal((await srv.client().put(url(0), { bookmarked: true })).status, 401);
  assert.equal((await owner.put(url(1), { bookmarked: true })).status, 403, 'locked chapter');
  assert.equal((await owner.put(url(0), { bookmarked: true })).status, 200, 'the free preview chapter is readable');
  await buy(owner, ['item:hb-rag']);

  const note = 'Remember: <script>alert(1)</script> & "rerank" top-20';
  const saved = (await owner.put(url(1), { note, bookmarked: true, position: 0.4567 })).json;
  assert.deepEqual(saved, { bookmarked: true, note, position: 0.457 });
  assert.equal((await owner.put(url(1), { position: 0.6 })).json.note, note, 'partial updates keep the other fields');
  for (const bad of [{ bookmarked: 'yes' }, { note: 42 }, { note: 'x'.repeat(2001) }, { position: 1.5 }, { position: '0.5' }]) {
    assert.equal((await owner.put(url(1), bad)).status, 400, JSON.stringify(bad).slice(0, 40));
  }
  assert.equal((await owner.put('/api/items/hb-rag/chapters/nope/state', { bookmarked: true })).status, 404);

  const ch = (await owner.get(`/api/items/hb-rag/chapters/${ragChapter(1)}`)).json;
  assert.deepEqual(ch.mine, { bookmarked: true, note, position: 0.6 });
  assert.ok(!ch.html.includes('<script>alert(1)'), 'notes never mix into the shared chapter html');

  const stranger = srv.client();
  await stranger.login('stranger@example.com');
  await buy(stranger, ['item:hb-rag']);
  assert.deepEqual((await stranger.get(`/api/items/hb-rag/chapters/${ragChapter(1)}`)).json.mine, { bookmarked: false, note: '', position: null });
  assert.equal((await stranger.get('/api/bookmarks')).json.rows.length, 0);

  const marks = (await owner.get('/api/bookmarks')).json.rows;
  assert.deepEqual(marks.map((m) => [m.chapterId, m.bookmarked, m.note]), [[ragChapter(1), true, note], [ragChapter(0), true, '']]);
});

test('a refund hides paid bookmarks from the list but keeps them in the data export; deletion erases them', async () => {
  const { db } = require('../server/db');
  const c = srv.client();
  const user = await c.login('refunded-reader@example.com');
  const orderId = await buy(c, ['item:hb-mcp']);
  const chapter = catalog().getItem('hb-mcp').chapters[2].id;
  await c.put(`/api/items/hb-mcp/chapters/${chapter}/state`, { bookmarked: true, note: 'tool schemas' });
  assert.equal((await c.get('/api/bookmarks')).json.rows.length, 1);
  assert.equal((await admin.post(`/api/admin/orders/${orderId}/refund`)).status, 200);
  assert.equal((await c.get('/api/bookmarks')).json.rows.length, 0);
  assert.equal((await c.get('/api/me/export')).json.bookmarksAndNotes[0].note, 'tool schemas');
  assert.equal((await c.del('/api/me', { confirm: 'DELETE' })).status, 200);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM chapter_state WHERE user_id = ?').get(user.id).n, 0);
});

test('free cheat sheets download as a multi-page-capable PDF; paid items and guests get none', async () => {
  assert.equal((await srv.client().get('/api/items/cs-rag/cheatsheet.pdf')).status, 401);
  const c = srv.client();
  await c.login('pdf@example.com');
  assert.equal((await c.get('/api/items/hb-rag/cheatsheet.pdf')).status, 404);
  const r = await c.get('/api/items/cs-interview-rapid-fire/cheatsheet.pdf');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /application\/pdf/);
  assert.match(r.headers.get('content-disposition'), /cs-interview-rapid-fire\.pdf/);
  assert.ok(r.text.startsWith('%PDF-1.4') && r.text.trimEnd().endsWith('%%EOF'));
  assert.ok(r.text.includes('Interview Rapid-Fire'));
  assert.ok(r.text.includes('What is a token?'));
  assert.match(r.text, /\/BaseFont \/Courier/);
  const pages = Number(r.text.match(/\/Type \/Pages \/Kids \[[^\]]*\] \/Count (\d+)/)[1]);
  assert.ok(pages >= 2, `40 Q&A lines span pages (got ${pages})`);
  assert.ok(r.text.includes(`Page ${pages} of ${pages}`));
});

test('the PDF writer produces valid cross-references for several pages', () => {
  const { Pdf } = require('../server/pdf');
  const pdf = new Pdf();
  pdf.text(50, 60, 'First page → done ≈ ok', { size: 12 });
  pdf.addPage();
  pdf.text(50, 60, 'Second page', { font: 'mono' });
  const out = pdf.toBuffer().toString('latin1');
  assert.match(out, /\/Count 2/);
  assert.ok(out.includes('(First page -> done ~ ok)'), 'symbols map to ASCII');
  const xref = out.slice(out.indexOf('\nxref\n'));
  const offsets = [...xref.matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
  assert.equal(offsets.length, 2 + 3 + 2 * 2, 'catalog, page tree, three fonts, then a page and a content stream per page');
  offsets.forEach((o, i) => assert.ok(out.startsWith(`${i + 1} 0 obj`, o), `object ${i + 1} offset`));
});
