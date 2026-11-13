// A free cheat sheet as a printable A4 PDF, laid out from its markdown with server/pdf.js (no dependencies).
// Supports headings, paragraphs (bold and code runs), nested lists, code blocks, tables, quotes and rules;
// inline diagrams are replaced by a pointer to the online version.
const { marked } = require('marked');
const config = require('./config');
const { Pdf } = require('./pdf');

const M = { left: 50, right: 545, top: 58, bottom: 788 };
const INK = [0.07, 0.09, 0.16];
const GREY = [0.38, 0.4, 0.48];
const ACCENT = [0.32, 0.36, 0.86];

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// Inline markdown -> [{ text, style: 'normal' | 'bold' | 'mono' }]. Links keep their URL in brackets.
function runs(md, base = 'normal') {
  const text = decode(String(md)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\((\S+?)(?:\s+"[^"]*")?\)/g, '$1 ($2)')
    .replace(/<\/?[a-z][^>]*>/gi, ''));
  const out = [];
  const re = /\*\*(.+?)\*\*|__(.+?)__|`([^`]+)`/g;
  let last = 0;
  for (let m; (m = re.exec(text)); last = re.lastIndex) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), style: base });
    out.push(m[3] !== undefined ? { text: m[3], style: 'mono' } : { text: m[1] ?? m[2], style: 'bold' });
  }
  if (last < text.length) out.push({ text: text.slice(last), style: base });
  return out;
}

class Layout {
  constructor(pdf) {
    this.pdf = pdf;
    this.y = M.top;
  }

  ensure(h) {
    if (this.y + h > M.bottom) { this.pdf.addPage(); this.y = M.top; }
  }

  gap(h) { this.y += h; }

  // Greedy word wrap of runs into lines that fit `width`; words wider than a line are split.
  wrap(list, width, size) {
    const lines = [[]];
    let lineW = 0;
    const push = (word) => {
      if (word.text === ' ' && !lines.at(-1).length) return;
      if (lineW + word.w > width && lines.at(-1).length) {
        lines.push([]);
        lineW = 0;
        if (word.text === ' ') return;
      }
      lines.at(-1).push(word);
      lineW += word.w;
    };
    for (const r of list) {
      for (const part of r.text.split(/(\s+)/)) {
        if (!part) continue;
        const text = /^\s+$/.test(part) ? ' ' : part;
        let w = this.pdf.measure(text, size, r.style);
        if (w <= width) { push({ text, style: r.style, w }); continue; }
        let chunk = '';
        for (const ch of text) {
          if (this.pdf.measure(chunk + ch, size, r.style) > width) { push({ text: chunk, style: r.style, w: this.pdf.measure(chunk, size, r.style) }); chunk = ''; }
          chunk += ch;
        }
        w = this.pdf.measure(chunk, size, r.style);
        if (chunk) push({ text: chunk, style: r.style, w });
      }
    }
    return lines.map((l) => { while (l.length && l.at(-1).text === ' ') l.pop(); return l; }).filter((l) => l.length);
  }

  // Consecutive words in the same style are drawn as one string, so the PDF text stays searchable and copyable.
  drawLine(words, x, y, size, color) {
    let cx = x;
    let i = 0;
    while (i < words.length) {
      const style = words[i].style;
      let text = '';
      let w = 0;
      for (; i < words.length && words[i].style === style; i++) { text += words[i].text; w += words[i].w; }
      if (text.trim()) this.pdf.text(cx, y, text, { size, font: style, color });
      cx += w;
    }
  }

  para(list, { x = M.left, width = M.right - x, size = 10, lead = 1.42, color = INK } = {}) {
    for (const line of this.wrap(list, width, size)) {
      this.ensure(size * lead);
      this.drawLine(line, x, this.y + size, size, color);
      this.y += size * lead;
    }
  }

  code(text, { x = M.left, width = M.right - x } = {}) {
    const size = 8.4;
    const lineH = 11.2;
    const max = Math.max(20, Math.floor((width - 12) / (0.6 * size)));
    const lines = [];
    for (const raw of text.replace(/\t/g, '    ').split('\n')) {
      let rest = raw;
      do { lines.push(rest.slice(0, max)); rest = rest.length > max ? '  ' + rest.slice(max) : ''; } while (rest);
    }
    this.gap(2);
    for (const line of lines) {
      this.ensure(lineH);
      this.pdf.rect(x, this.y, width, lineH, { fill: [0.95, 0.96, 0.98] });
      this.pdf.text(x + 6, this.y + 8.4, line, { size, font: 'mono', color: [0.12, 0.14, 0.22] });
      this.y += lineH;
    }
    this.gap(2);
  }

  table(t, { x = M.left, width = M.right - x } = {}) {
    const size = 8.8;
    const lineH = size * 1.35;
    const rows = [t.header, ...t.rows];
    const n = t.header.length;
    const style = (ri) => (ri === 0 ? 'bold' : 'normal');
    // Each column first gets room for its longest single word (up to 35%), then the rest is shared by amount of text.
    const weight = Array.from({ length: n }, (_, c) => Math.max(...rows.map((r) => (r[c]?.text || '').length), 4));
    const longest = Array.from({ length: n }, (_, c) => Math.max(...rows.map((r, ri) =>
      Math.max(0, ...String(r[c]?.text || '').replace(/[*`]/g, '').split(/\s+/).map((w) => this.pdf.measure(w, size, style(ri)))))));
    const total = weight.reduce((a, b) => a + b, 0);
    const minW = longest.map((l) => Math.min(width * 0.35, l + 12));
    const spare = width - minW.reduce((a, b) => a + b, 0);
    const widths = spare >= 0 ? minW.map((m, c) => m + (spare * weight[c]) / total) : minW.map((m) => (m * width) / (width - spare));
    const laid = rows.map((row, ri) => {
      const cells = row.map((cell, c) => this.wrap(runs(cell.text, style(ri)), widths[c] - 10, size));
      return { cells, h: Math.max(...cells.map((l) => l.length), 1) * lineH + 8 };
    });
    laid.forEach(({ cells, h }, ri) => {
      this.ensure(ri === 0 && laid[1] ? h + laid[1].h : h); // keep the header row with the first data row
      if (ri === 0) this.pdf.rect(x, this.y, width, h, { fill: [0.93, 0.94, 0.99] });
      let cx = x;
      cells.forEach((lines, c) => {
        lines.forEach((line, li) => this.drawLine(line, cx + 5, this.y + 4 + size + li * lineH, size, INK));
        cx += widths[c];
      });
      this.y += h;
      this.pdf.line(x, this.y, x + width, this.y, { color: [0.8, 0.82, 0.88] });
    });
  }

  blocks(tokens, indent = 0, color = INK) {
    const x = M.left + indent;
    const width = M.right - x;
    for (const t of tokens) {
      switch (t.type) {
        case 'heading': {
          const size = t.depth === 1 ? 15 : t.depth === 2 ? 12.5 : 11;
          this.gap(t.depth <= 2 ? 10 : 6);
          this.ensure(size * 1.5 + 70); // keep a heading with the first lines that follow it
          this.para(runs(t.text, 'bold').map((r) => ({ ...r, style: r.style === 'mono' ? 'mono' : 'bold' })), { x, width, size, color: t.depth <= 2 ? ACCENT : INK });
          this.gap(3);
          break;
        }
        case 'paragraph':
        case 'text':
          this.para(runs(t.text), { x, width, color });
          this.gap(t.type === 'paragraph' ? 5 : 1);
          break;
        case 'list':
          t.items.forEach((item, i) => {
            const label = t.ordered ? `${(Number(t.start) || 1) + i}.` : '-';
            this.ensure(14);
            this.pdf.text(x, this.y + 10, label, { size: 10, color: GREY });
            this.blocks(item.tokens, indent + (t.ordered ? 18 : 12), color);
          });
          this.gap(4);
          break;
        case 'code':
          this.code(t.text, { x, width });
          this.gap(6);
          break;
        case 'table':
          this.table(t, { x, width });
          this.gap(8);
          break;
        case 'blockquote':
          this.blocks(t.tokens, indent + 12, GREY);
          break;
        case 'hr':
          this.ensure(12);
          this.pdf.line(x, this.y + 5, M.right, this.y + 5, { color: [0.82, 0.84, 0.9] });
          this.gap(12);
          break;
        case 'html':
          if (/<(figure|svg)\b/i.test(t.text)) {
            this.para([{ text: '[Diagram: see the online version of this cheat sheet]', style: 'normal' }], { x, width, size: 9, color: GREY });
            this.gap(4);
          }
          break;
        default:
          break;
      }
    }
  }
}

function buildCheatSheetPdf(item, chapters) {
  const pdf = new Pdf();
  const layout = new Layout(pdf);
  pdf.text(M.left, layout.y, `${config.brand.toUpperCase()} · FREE CHEAT SHEET`, { size: 8.5, bold: true, color: ACCENT });
  layout.gap(14);
  layout.para([{ text: item.title, style: 'bold' }], { size: 20, color: INK });
  layout.para([{ text: item.tagline, style: 'normal' }], { size: 10, color: GREY });
  layout.gap(4);
  pdf.line(M.left, layout.y, M.right, layout.y, { width: 1, color: ACCENT });
  layout.gap(10);
  for (const ch of chapters) {
    if (chapters.length > 1) layout.blocks([{ type: 'heading', depth: 1, text: ch.title }]);
    layout.blocks(marked.lexer(ch.md, { gfm: true }));
  }
  const total = pdf.pages.length;
  for (let i = 0; i < total; i++) {
    pdf.usePage(i);
    pdf.line(M.left, 804, M.right, 804, { color: [0.85, 0.86, 0.9] });
    pdf.text(M.left, 818, `${item.title} · ${config.siteUrl}/item/${item.id}`, { size: 7.5, color: GREY });
    pdf.text(M.right, 818, `Page ${i + 1} of ${total}`, { size: 7.5, color: GREY, align: 'right' });
  }
  return pdf.toBuffer();
}

module.exports = { buildCheatSheetPdf, runs };
