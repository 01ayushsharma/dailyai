const config = require('./config');
const { Pdf } = require('./pdf');

const istParts = (ts) => {
  const d = new Date(ts + 5.5 * 3600_000);
  return { year: d.getUTCFullYear(), text: new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).format(ts) };
};
const inr = (n) => (n < 0 ? '-' : '') + '\u20b9' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

// Prices are GST-inclusive: taxable value = total / (1 + rate).
function gstBreakdown(total, ratePercent) {
  const taxable = Math.round((total / (1 + ratePercent / 100)) * 100) / 100;
  return { taxable, tax: Math.round((total - taxable) * 100) / 100 };
}

const invoiceNumber = (order) => `INV-${istParts(order.paid_at || order.created_at).year}-${String(order.id).padStart(6, '0')}`;

function buildInvoice({ order, items, user }) {
  const biz = config.business;
  const pdf = new Pdf();
  const L = 50, R = 545;
  const grey = [0.4, 0.4, 0.4];
  let y = 60;

  pdf.text(L, y, biz.name || config.brand, { size: 18, bold: true });
  pdf.text(R, y, biz.gstin ? 'TAX INVOICE' : 'INVOICE', { size: 14, bold: true, align: 'right' });
  y += 18;
  for (const line of (biz.address || '').split(/\r?\n|,\s*/).filter(Boolean).slice(0, 4)) { pdf.text(L, y, line, { size: 9, color: grey }); y += 12; }
  if (biz.gstin) { pdf.text(L, y, `GSTIN: ${biz.gstin}`, { size: 9, color: grey }); y += 12; }
  pdf.text(L, y, `${config.contact.email}`, { size: 9, color: grey });

  const meta = [['Invoice no.', invoiceNumber(order)], ['Date', istParts(order.paid_at || order.created_at).text], ['Order', `#${order.id}`], ['Payment', order.provider_ref || order.provider]];
  let my = 78;
  for (const [k, v] of meta) { pdf.text(R - 130, my, k, { size: 9, color: grey }); pdf.text(R, my, v, { size: 9, align: 'right' }); my += 13; }

  y = Math.max(y, my) + 26;
  pdf.text(L, y, 'BILLED TO', { size: 8, bold: true, color: grey });
  y += 14;
  pdf.text(L, y, user.name || 'Customer', { size: 11, bold: true });
  y += 14;
  pdf.text(L, y, user.email || user.phone || '', { size: 10 });
  y += 34;

  pdf.rect(L, y - 14, R - L, 22, { fill: [0.94, 0.95, 0.98] });
  pdf.text(L + 8, y, 'Description', { size: 9, bold: true });
  pdf.text(R - 8, y, 'Amount', { size: 9, bold: true, align: 'right' });
  y += 24;
  for (const it of items) {
    pdf.text(L + 8, y, it.title.slice(0, 80), { size: 10 });
    pdf.text(R - 8, y, inr(it.price), { size: 10, align: 'right' });
    y += 18;
    pdf.line(L, y - 10, R, y - 10, { color: [0.9, 0.9, 0.9] });
  }

  y += 8;
  const row = (label, value, bold = false) => { pdf.text(R - 150, y, label, { size: 10, bold }); pdf.text(R - 8, y, value, { size: 10, bold, align: 'right' }); y += 16; };
  if (order.discount) row(`Discount${order.coupon ? ` (${order.coupon})` : ''}`, '-' + inr(order.discount));
  pdf.line(R - 160, y - 10, R, y - 10, { color: [0.5, 0.5, 0.5] });
  row('Total paid (INR)', inr(order.total), true);
  if (biz.gstin && order.total > 0) {
    const g = gstBreakdown(order.total, biz.gstRate);
    y += 4;
    row('Taxable value', inr(g.taxable));
    row(`GST @ ${biz.gstRate}% (included)`, inr(g.tax));
  }

  if (order.status === 'refunded') pdf.text(L, y + 20, 'This order has been REFUNDED.', { size: 12, bold: true, color: [0.7, 0.1, 0.1] });
  pdf.text(L, 790, 'All prices are in INR and inclusive of applicable taxes. This is a computer-generated invoice and needs no signature.', { size: 8, color: grey });
  return pdf.toBuffer();
}

module.exports = { buildInvoice, gstBreakdown, invoiceNumber };
