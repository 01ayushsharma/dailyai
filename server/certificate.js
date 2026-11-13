const config = require('./config');
const { Pdf } = require('./pdf');

// Landscape A4 completion certificate. `id` is a stable reference printed on the page.
function buildCertificate({ name, courseTitle, completedAt, id }) {
  const pdf = new Pdf(842, 595);
  const date = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).format(completedAt);
  pdf.rect(24, 24, 794, 547, { stroke: [0.42, 0.48, 1], lineWidth: 3 });
  pdf.rect(34, 34, 774, 527, { stroke: [0.8, 0.82, 0.95], lineWidth: 0.8 });
  pdf.text(421, 110, config.brand.toUpperCase(), { size: 16, bold: true, align: 'center', color: [0.42, 0.48, 1] });
  pdf.text(421, 170, 'Certificate of Completion', { size: 34, bold: true, align: 'center' });
  pdf.text(421, 225, 'This certifies that', { size: 14, align: 'center', color: [0.4, 0.4, 0.4] });
  pdf.text(421, 280, name, { size: 30, bold: true, align: 'center' });
  pdf.line(231, 292, 611, 292, { color: [0.6, 0.6, 0.6] });
  pdf.text(421, 335, 'has successfully completed every chapter of', { size: 14, align: 'center', color: [0.4, 0.4, 0.4] });
  pdf.text(421, 380, courseTitle, { size: 22, bold: true, align: 'center' });
  pdf.text(421, 440, `Completed on ${date}`, { size: 12, align: 'center' });
  pdf.text(421, 535, `Certificate ID: ${id}  |  ${config.siteUrl}`, { size: 9, align: 'center', color: [0.5, 0.5, 0.5] });
  return pdf.toBuffer();
}

module.exports = { buildCertificate };
