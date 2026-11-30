const { test, expect } = require('@playwright/test');
const path = require('node:path');

// Round 4, step 4: review fixes. The main e2e server (port 3100) still has the placeholder contact details; the second one
// (3101, Razorpay mode) has real-looking ones. Courses come from test/fixtures/courses.
const REAL = 'http://localhost:3101';

async function signIn(page, email, name = 'E2E Learner', { open = true } = {}) {
  if (open) await page.getByRole('button', { name: 'Log in' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Email', exact: true }).click();
  await dialog.getByLabel('Email address').fill(email);
  await dialog.getByRole('button', { name: 'Send code' }).click();
  await dialog.getByRole('button', { name: 'fill it' }).click();
  await dialog.getByRole('button', { name: /Verify/ }).click();
  // a first sign-in asks for a name; a returning account goes straight in
  await page.getByPlaceholder('Your name').or(page.getByRole('button', { name: 'Profile menu' })).first().waitFor();
  if (await page.getByPlaceholder('Your name').isVisible()) {
    await page.getByPlaceholder('Your name').fill(name);
    await page.getByRole('button', { name: 'Continue' }).click();
  }
  await expect(page.getByRole('button', { name: 'Profile menu' })).toBeVisible();
}

test('placeholder contact details are not shown: no footer links, no WhatsApp button, no contact cards, no notice', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toBeVisible();
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.locator('.wa-float')).toHaveCount(0);
  await expect(page.locator('footer')).not.toContainText('99999');
  await expect(page.locator('footer')).not.toContainText('dailyai.example');
  await page.goto('/#/contact');
  await expect(page.getByRole('heading', { name: 'Contact us' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('99999');
  await expect(page.locator('main')).not.toContainText('placeholders');
  await expect(page.getByRole('heading', { name: 'WhatsApp' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Send us a message' })).toBeVisible(); // the form is the way in
  await page.goto('/');
  await page.locator('.faq summary', { hasText: 'How do I contact you?' }).click();
  await expect(page.getByText('Fill in the contact form on the Contact page.')).toBeVisible();
});

test('the admin overview lists the placeholder contact settings', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'admin5@e2e.local', 'Admin Five');
  await page.goto('/#/admin/overview');
  await expect(page.getByText('Placeholder contact details.')).toBeVisible();
  await expect(page.locator('.notice', { hasText: 'Placeholder contact details.' })).toContainText('CONTACT_EMAIL, CONTACT_WHATSAPP, CONTACT_WHATSAPP_DISPLAY');
});

test('real contact details show up: footer links, contact cards and the WhatsApp button', async ({ page }) => {
  await page.goto(`${REAL}/`);
  await expect(page.locator('footer a[href^="https://wa.me/919812345678"]')).toContainText('+91 98123 45678');
  await expect(page.locator('footer a[href="mailto:support@acme-learning.in"]')).toBeVisible();
  await expect(page.locator('.wa-float')).toBeVisible();
  await page.goto(`${REAL}/#/contact`);
  await expect(page.getByRole('heading', { name: 'WhatsApp' })).toBeVisible();
  await expect(page.locator('main')).toContainText('support@acme-learning.in');
});

test('the WhatsApp button stays out of the way: hidden while reading, on a DSA problem, in a quiz and in a dialog', async ({ page }) => {
  await page.goto(`${REAL}/`);
  await expect(page.locator('.wa-float')).toBeVisible();
  for (const route of ['/#/read/cs-rag', '/#/read/fx-free/free-hello', '/#/dsa/two-sum', '/#/quiz/hb-rag']) {
    await page.goto(`${REAL}${route}`);
    await expect(page.locator('#main')).toBeVisible();
    await expect(page.locator('.wa-float'), route).toBeHidden();
  }
  await page.goto(`${REAL}/#/dsa`);
  await expect(page.locator('.wa-float')).toBeVisible(); // the DSA list is fine
  await page.getByRole('button', { name: /Open cart/ }).click();
  await expect(page.locator('.wa-float')).toBeHidden(); // a cart or checkout dialog is open
});

test('on a phone the WhatsApp button is small and sits above the bottom bar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 });
  await page.goto(`${REAL}/#/courses`);
  const wa = await page.locator('.wa-float').boundingBox();
  const bar = await page.locator('.bottom-bar').boundingBox();
  expect(wa.width).toBeLessThanOrEqual(44);
  expect(wa.y + wa.height).toBeLessThanOrEqual(bar.y);
});

test('search: results are grouped by type, in order, across courses, lessons, cheat sheets, projects, roadmap topics and DSA problems', async ({ page }) => {
  await page.goto('/#/search/rag');
  const headings = async () => (await page.locator('.search-group h2').allInnerTexts()).map((h) => h.replace(/\s*\(\d+\)$/, ''));
  const h = await headings();
  expect(h).toContain('Cheat sheets');
  expect(h.indexOf('Courses')).toBeGreaterThanOrEqual(0);
  expect(h.indexOf('Courses')).toBeLessThan(h.indexOf('Cheat sheets'));

  await page.goto('/#/search/welcome');
  expect(await headings()).toEqual(['Courses', 'Lessons', 'Roadmap topics']); // a course also matches through its lesson titles
  await expect(page.locator('#sg-lessons').getByRole('link', { name: 'Welcome' })).toHaveAttribute('href', '#/read/fx-course/welcome');
  await expect(page.locator('#sg-topics').getByRole('link', { name: 'Welcome to the course' })).toHaveAttribute('href', '#/roadmaps/fixture-path/t-welcome');
  await page.goto('/#/search/two%20sum');
  expect(await headings()).toEqual(['DSA problems']);
  await expect(page.locator('#sg-problems').getByRole('link', { name: 'Two Sum', exact: true })).toHaveAttribute('href', '#/dsa/two-sum');
  await page.goto('/#/search/pdf');
  expect(await headings()).toContain('Projects');
  await page.goto('/#/search/zzzzqq');
  await expect(page.getByText('No matches for')).toBeVisible();
  // typing updates the results and the address
  await page.getByRole('searchbox', { name: 'Search everything' }).fill('first principles');
  await expect(page.locator('#sg-topics')).toBeVisible();
  await expect(page).toHaveURL(/#\/search\/first%20principles$/);
});

test('a course page shows hours, what you will build, the roadmaps it is on, and coming-soon states with Notify me', async ({ page }) => {
  await page.goto('/#/item/fx-course');
  await expect(page.locator('.stat-tiles')).toContainText(/\d+\s*modules?/);
  await expect(page.locator('.stat-tiles')).toContainText(/\d+ min\s*of lessons/);
  await expect(page.getByText('On the roadmaps:')).toContainText('Fixture path');
  await expect(page.getByText('On the roadmaps:')).toContainText('Second path');

  await page.goto('/#/item/fx-soon');
  await expect(page.locator('.buy-card')).toContainText('Coming soon');
  await expect(page.locator('.stat-tiles')).not.toContainText('of lessons'); // nothing is written, so no hours
  const build = page.locator('.card', { hasText: 'What you will build' });
  await expect(build).toContainText('Mini project, not written');
  await expect(build).toContainText('coming soon');
  const planned = page.locator('details.module', { hasText: 'Planned module one' });
  await expect(planned).toContainText('No lessons are written yet.');
  await expect(planned.getByRole('button', { name: 'Notify me' })).toBeVisible();
  await page.locator('.buy-card').getByRole('button', { name: 'Notify me' }).click();
  await signIn(page, 'soon-e2e@e2e.local', 'E2E Learner', { open: false });
  await expect(page.locator('.buy-card').getByRole('button', { name: /We will notify you/ })).toBeVisible();
  await planned.getByRole('button', { name: 'Notify me' }).click();
  await expect(planned.getByRole('button', { name: /We will notify you/ })).toBeVisible();
});

test('nothing is presented as "0 lessons": course lists and course pages say Coming soon instead', async ({ page }) => {
  for (const route of ['/#/courses', '/#/item/fx-soon', '/#/']) {
    await page.goto(route);
    await expect(page.locator('main h1').first()).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/\b0 (lessons?|chapters?|quizzes|modules?)\b/);
  }
  await page.goto('/#/courses');
  await expect(page.locator('[data-item]', { hasText: 'Coming Soon Demo' })).toContainText('Coming soon');
});

test('keyboard: tick boxes, collapsible groups and the company filter work without a mouse and show a focus ring', async ({ page }) => {
  await page.goto('/#/roadmaps/fixture-path');
  await signIn(page, 'keys-roadmap@e2e.local');
  await page.goto('/#/roadmaps/fixture-path');
  const summary = page.locator('.rmx-group', { hasText: 'Starting out' }).locator('summary');
  await summary.focus();
  await expect(summary).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.rmx-group', { hasText: 'Starting out' })).toHaveAttribute('open', '');
  const box = page.locator('.rmx-topic', { hasText: 'Setting up' }).getByRole('checkbox');
  await box.focus();
  await expect(page.locator('.rmx-topic', { hasText: 'Setting up' }).locator('.rmx-check span')).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(page.locator('.rmx-group', { hasText: 'Starting out' }).locator('.rmx-count')).toHaveText('1/3');

  await page.goto('/#/dsa');
  const company = page.locator('[data-multi] summary');
  await company.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-multi] input').first()).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page).toHaveURL(/company=acme/);
  await page.keyboard.press('Escape'); // never traps the keyboard: Tab leaves the panel
  await page.keyboard.press('Tab');
});

// Every main page, at the narrowest phone widths, must fit without sideways scrolling.
// One admin sign-in is shared by the signed-in checks (codes are limited per address, and the header's Log in button is hidden on phones).
const ADMIN_STATE = path.join(__dirname, '..', '.tmp', 'e2e-admin-state.json');
const PUBLIC_ROUTES = ['/', '/#/courses', '/#/pricing', '/#/section/cheatsheets', '/#/section/projects', '/#/section/calls', '/#/item/fx-course', '/#/item/fx-soon', '/#/item/fx-free',
  '/#/item/pj-pdf-rag', '/#/item/cs-rag', '/#/read/hb-rag', '/#/roadmaps', '/#/roadmaps/fixture-path', '/#/roadmaps/fixture-path/t-project', '/#/search/rag', '/#/dsa', '/#/dsa/roles',
  '/#/dsa/two-sum', '/#/contact', '/#/legal/terms', '/#/practice'];
const SIGNED_IN_ROUTES = ['/#/', '/#/dashboard', '/#/profile', '/#/bookmarks', '/#/notes', '/#/practice', '/#/read/fx-free/free-hello', '/#/quiz/hb-rag', '/#/admin/overview', '/#/admin/orders', '/#/admin/users', '/#/admin/dsa', '/#/admin/audit'];
for (const width of [320, 360, 390]) {
  test(`no sideways scrolling at ${width}px on public pages`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of PUBLIC_ROUTES) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
      await page.evaluate(() => document.querySelectorAll('details.rmx-group').forEach((d) => { d.open = true; }));
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: route, timeout: 4000 }).toBeLessThanOrEqual(0);
    }
  });
}

test.describe('signed in', () => {
  test.beforeAll(async ({ browser }) => {
    const ctx = await browser.newContext({ baseURL: 'http://localhost:3100' });
    const email = 'admin6@e2e.local';
    const { devOtp } = await (await ctx.request.post('/api/auth/request', { data: { identifier: email } })).json();
    const res = await ctx.request.post('/api/auth/verify', { data: { identifier: email, code: devOtp, name: 'Admin Six' } });
    expect(res.ok(), await res.text()).toBeTruthy();
    await ctx.storageState({ path: ADMIN_STATE });
    await ctx.close();
  });
  for (const width of [320, 360, 390]) {
    test(`no sideways scrolling at ${width}px when signed in (and on the admin pages)`, async ({ browser }) => {
      const ctx = await browser.newContext({ baseURL: 'http://localhost:3100', storageState: ADMIN_STATE, viewport: { width, height: 800 } });
      const page = await ctx.newPage();
      try {
        for (const route of SIGNED_IN_ROUTES) {
          await page.goto(route);
          await expect(page.locator('main h1, main h2').first()).toBeVisible();
          await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: route, timeout: 4000 }).toBeLessThanOrEqual(0);
        }
      } finally { await ctx.close(); }
    });
  }
});
