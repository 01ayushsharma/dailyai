// Renders the 1200x630 social-share image (public/og-image.png) with headless Chromium.
// Usage: npm run og-image   (needs `npx playwright install chromium` once)
const path = require('node:path');
const { chromium } = require('@playwright/test');

const brand = process.env.BRAND_NAME || 'DailyAI';
const page = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;overflow:hidden;font-family:Segoe UI,Inter,Arial,sans-serif;color:#e9edff;
  background:radial-gradient(900px 500px at 90% -10%,rgba(108,123,255,.45),transparent 60%),radial-gradient(700px 400px at -5% 110%,rgba(34,211,238,.28),transparent 60%),#0a0f1f">
  <div style="padding:70px 80px;display:flex;flex-direction:column;height:100%;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:16px;font-size:38px;font-weight:800">
      <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#6c7bff,#22d3ee);display:grid;place-items:center;color:#04101f;font-size:32px">&#10022;</div>${brand}</div>
    <div style="margin-top:auto;font-size:74px;line-height:1.05;font-weight:800;letter-spacing:-2px">Become a <span style="background:linear-gradient(135deg,#6c7bff,#22d3ee);-webkit-background-clip:text;color:transparent">GenAI Engineer</span>.<br>Crack the interview.</div>
    <div style="margin-top:28px;font-size:30px;color:#9fabd3">Free cheat sheets &middot; Handbooks &middot; Projects &middot; 1:1 mock interviews</div>
  </div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(page);
  const out = path.join(__dirname, '..', 'public', 'og-image.png');
  await p.screenshot({ path: out });
  await browser.close();
  console.log(`Wrote ${out}`);
})();
