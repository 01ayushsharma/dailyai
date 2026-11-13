// Minimal PDF writer (standard Type1 fonts only, no dependencies). Enough for invoices, certificates and
// multi-page cheat sheets: Helvetica (regular/bold) for text and Courier for code.
const W = {
  ' ': 278, '!': 278, '"': 355, '#': 556, $: 556, '%': 889, '&': 667, "'": 191, '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500, K: 667,
  L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, '[': 278, '\\': 278, ']': 278, '^': 469,
  _: 556, '`': 333, a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333,
  s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500, '{': 334, '|': 260, '}': 334, '~': 584,
};
for (let d = 0; d <= 9; d++) W[String(d)] = 556;

// WinAnsi has no rupee sign; map to "Rs.", map common symbols to ASCII and drop anything else outside Latin-1.
const SYMBOLS = {
  '\u20b9': 'Rs. ', '\u2018': "'", '\u2019': "'", '\u201c': '"', '\u201d': '"', '\u2013': '-', '\u2014': '-', '\u2026': '...', '\u2022': '-',
  '\u2192': '->', '\u2190': '<-', '\u21d2': '=>', '\u2248': '~', '\u2264': '<=', '\u2265': '>=', '\u2260': '!=', '\u2713': 'v', '\u2717': 'x',
  '\u2500': '-', '\u2502': '|', '\u2514': '+', '\u251c': '+', '\u250c': '+', '\u2510': '+', '\u2518': '+', '\u00a0': ' ',
};
const clean = (s) => String(s).replace(/[^\x20-\x7e\xa1-\xff]/g, (c) => SYMBOLS[c] ?? (c === '\t' ? '    ' : '?'));
const esc = (s) => s.replace(/[\\()]/g, (c) => '\\' + c);
const FONTS = { normal: 'F1', bold: 'F2', mono: 'F3' };

class Pdf {
  constructor(width = 595, height = 842) {
    this.width = width;
    this.height = height;
    this.pages = [[]];
    this.current = 0;
  }

  // Drawing calls go to the current page; usePage() can return to an earlier one (e.g. for "page N of M" footers).
  get ops() { return this.pages[this.current]; }

  addPage() { this.pages.push([]); this.current = this.pages.length - 1; }

  usePage(i) { this.current = i; }

  // Approximate rendered width in points. `bold` may also be a font style: 'normal' | 'bold' | 'mono'.
  measure(text, size = 11, bold = false) {
    const style = typeof bold === 'string' ? bold : bold ? 'bold' : 'normal';
    const t = clean(text);
    if (style === 'mono') return (t.length * 600 * size) / 1000;
    let units = 0;
    for (const ch of t) units += W[ch] ?? 556;
    return (units * size * (style === 'bold' ? 1.05 : 1)) / 1000;
  }

  // (x, y) from the top-left corner; align 'left' | 'right' | 'center' relative to x.
  text(x, y, str, { size = 11, bold = false, font, align = 'left', color = [0, 0, 0] } = {}) {
    const style = font || (bold ? 'bold' : 'normal');
    const t = clean(str);
    const w = this.measure(t, size, style);
    const px = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    this.ops.push(`BT /${FONTS[style]} ${size} Tf ${color.join(' ')} rg ${px.toFixed(2)} ${(this.height - y).toFixed(2)} Td (${esc(t)}) Tj ET`);
  }

  line(x1, y1, x2, y2, { width = 0.5, color = [0.7, 0.7, 0.7] } = {}) {
    this.ops.push(`${width} w ${color.join(' ')} RG ${x1} ${this.height - y1} m ${x2} ${this.height - y2} l S`);
  }

  rect(x, y, w, h, { fill, stroke, lineWidth = 1 } = {}) {
    const ops = [];
    if (fill) ops.push(`${fill.join(' ')} rg`);
    if (stroke) ops.push(`${lineWidth} w ${stroke.join(' ')} RG`);
    ops.push(`${x} ${this.height - y - h} ${w} ${h} re ${fill && stroke ? 'B' : fill ? 'f' : 'S'}`);
    this.ops.push(ops.join(' '));
  }

  toBuffer() {
    // 1 catalog, 2 page tree, 3-5 fonts, then a page object and a content stream for every page.
    const fonts = ['Helvetica', 'Helvetica-Bold', 'Courier'];
    const pageRefs = this.pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ');
    const objs = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      `<< /Type /Pages /Kids [${pageRefs}] /Count ${this.pages.length} >>`,
      ...fonts.map((f) => `<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`),
    ];
    this.pages.forEach((ops, i) => {
      const content = ops.join('\n');
      objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${this.width} ${this.height}] /Contents ${7 + i * 2} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> >>`);
      objs.push(`<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`);
    });
    let out = '%PDF-1.4\n';
    const offsets = [];
    objs.forEach((o, i) => {
      offsets.push(Buffer.byteLength(out, 'latin1'));
      out += `${i + 1} 0 obj\n${o}\nendobj\n`;
    });
    const xref = Buffer.byteLength(out, 'latin1');
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}`;
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return Buffer.from(out, 'latin1');
  }
}

module.exports = { Pdf };
