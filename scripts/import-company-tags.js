// Imports company tags for DSA problems from a CSV that the owner fills in.
//   node scripts/import-company-tags.js [file.csv]      (default content/dsa/company-tags.csv)
// Columns: question_id,company,year,role,source. `company` is an id from content/dsa/companies.json, `role` an id from
// roles.json (may be empty), `year` may be empty, and `source` is required (where you learned the company asked it).
// Rows whose source starts with EXAMPLE are skipped. Valid input is merged into content/dsa/tags.json; any error leaves
// that file untouched. The result is written to content/dsa/_import-report.json, which the admin "DSA data" tab shows.
const fs = require('node:fs');
const path = require('node:path');
const { DEFAULT_DIR, loadDsaData } = require('../server/dsa-data');

const COLUMNS = ['question_id', 'company', 'year', 'role', 'source'];

// Minimal RFC 4180 parser: quoted fields, "" escapes and CRLF or LF line ends.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

// Pure function (also used by the tests): returns { tags, imported, skipped, errors } without touching any file.
function buildTags(csv, { companies, questions, roles }) {
  const errors = [];
  const rows = parseCsv(csv.replace(/^\uFEFF/, ''));
  if (!rows.length) return { tags: [], imported: 0, skipped: 0, errors: ['The CSV is empty. It needs the header line question_id,company,year,role,source.'] };
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const missing = COLUMNS.filter((c) => !header.includes(c));
  if (missing.length) return { tags: [], imported: 0, skipped: 0, errors: [`The header is missing: ${missing.join(', ')}.`] };
  const col = Object.fromEntries(COLUMNS.map((c) => [c, header.indexOf(c)]));
  const questionIds = new Set(questions.map((q) => q.id));
  const companyByKey = new Map(companies.flatMap((c) => [[c.id, c], [c.name.toLowerCase(), c]]));
  const roleIds = new Set(roles.map((r) => r.id));
  const byQuestion = new Map();
  const seen = new Set();
  let imported = 0;
  let skipped = 0;
  rows.slice(1).forEach((r, i) => {
    const line = i + 2;
    const get = (name) => String(r[col[name]] ?? '').trim();
    const source = get('source');
    if (source.startsWith('EXAMPLE')) { skipped++; return; }
    const problems = [];
    const qid = get('question_id');
    const company = companyByKey.get(get('company')) || companyByKey.get(get('company').toLowerCase());
    if (!questionIds.has(qid)) problems.push(`unknown question id "${qid}"`);
    if (!company) problems.push(`unknown company "${get('company')}" (add it to companies.json first)`);
    if (!source) problems.push('missing source');
    const year = get('year');
    if (year && !(/^\d{4}$/.test(year) && Number(year) >= 1990 && Number(year) <= 2100)) problems.push(`bad year "${year}"`);
    const role = get('role');
    if (role && !roleIds.has(role)) problems.push(`unknown role "${role}"`);
    if (problems.length) { errors.push(`Line ${line}: ${problems.join('; ')}.`); return; }
    const key = `${qid}|${company.id}|${year}|${role}`;
    if (seen.has(key)) { errors.push(`Line ${line}: duplicate of an earlier row.`); return; }
    seen.add(key);
    (byQuestion.get(qid) || byQuestion.set(qid, []).get(qid)).push({ company: company.id, ...(year ? { year: Number(year) } : {}), source, ...(role ? { role } : {}) });
    imported++;
  });
  const tags = [...byQuestion].map(([id, list]) => ({ id, companies: list }));
  return { tags, imported, skipped, errors };
}

function run(csvFile = path.join(DEFAULT_DIR, 'company-tags.csv'), dir = DEFAULT_DIR) {
  const data = loadDsaData(dir, { skip: ['tags.json'] });
  const result = buildTags(fs.readFileSync(csvFile, 'utf8'), data);
  const report = { importedAt: new Date().toISOString(), file: path.basename(csvFile), imported: result.imported, skippedExamples: result.skipped, errors: result.errors, ok: !result.errors.length };
  fs.writeFileSync(path.join(dir, '_import-report.json'), JSON.stringify(report, null, 2) + '\n');
  if (!result.errors.length) fs.writeFileSync(path.join(dir, 'tags.json'), JSON.stringify(result.tags, null, 2) + '\n');
  return { ...result, report };
}

if (require.main === module) {
  try {
    const r = run(process.argv[2] ? path.resolve(process.argv[2]) : undefined);
    if (r.errors.length) {
      console.error(`Nothing was imported. ${r.errors.length} problem(s):\n- ${r.errors.join('\n- ')}`);
      process.exit(1);
    }
    console.log(`Imported ${r.imported} company tag(s) onto ${r.tags.length} problem(s); skipped ${r.skipped} example row(s). Wrote content/dsa/tags.json.`);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

module.exports = { parseCsv, buildTags, run };
