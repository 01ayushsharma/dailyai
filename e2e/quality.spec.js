const { test, expect } = require('@playwright/test');

const PUBLIC_ROUTES = ['/', '/#/section/courses', '/#/section/cheatsheets', '/#/section/calls', '/#/item/hb-rag', '/#/read/hb-rag',
  '/#/search/rag', '/#/practice', '/#/dsa', '/#/dsa/two-sum', '/#/contact', '/#/legal/privacy', '/#/explore', '/#/programs', '/#/pricing'];

test('with analytics off the site makes no third-party requests and logs no errors', async ({ page }) => {
  const outside = [];
  const errors = [];
  page.on('request', (r) => { const host = new URL(r.url()).hostname; if (!['localhost', '127.0.0.1'].includes(host) && !r.url().startsWith('data:')) outside.push(r.url()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  for (const route of PUBLIC_ROUTES) {
    await page.goto(route);
    await expect(page.locator('main h1').first()).toBeVisible();
  }
  expect(outside).toEqual([]);
  expect(errors).toEqual([]);
});

test('errors from our own code show a recoverable notice; third-party script errors are ignored', async ({ page }) => {
  await page.goto('/#/section/courses');
  await expect(page.getByRole('heading', { name: /📘 Courses/ })).toBeVisible();
  // a cross-origin script failing arrives as an anonymous "Script error." and must not disturb the page
  await page.evaluate(() => window.dispatchEvent(new ErrorEvent('error', { message: 'Script error.', filename: '' })));
  await expect(page.locator('#app-error')).toBeHidden();

  await page.evaluate(() => { Promise.reject(Object.assign(new Error('Simulated failure in the app'), { status: 500 })); });
  const notice = page.locator('#app-error');
  await expect(notice).toBeVisible();
  await expect(notice).toContainText('Simulated failure in the app');
  await notice.getByRole('button', { name: 'Reload this page' }).click();
  await expect(notice).toBeHidden();
  await expect(page.getByRole('heading', { name: /📘 Courses/ })).toBeVisible();
});

for (const width of [360, 390]) {
  test(`no horizontal scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of PUBLIC_ROUTES) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, route).toBeLessThanOrEqual(0);
    }
  });
}

test('keyboard: bookmarking a chapter keeps focus on the button', async ({ page }) => {
  await page.goto('/#/read/cs-rag');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Email', exact: true }).click();
  await dialog.getByLabel('Email address').fill('keys@e2e.local');
  await dialog.getByRole('button', { name: 'Send code' }).click();
  await dialog.getByRole('button', { name: 'fill it' }).click();
  await dialog.getByRole('button', { name: /Verify/ }).click();
  await page.getByRole('button', { name: 'Skip for now' }).click();

  const bookmark = page.getByRole('button', { name: /Bookmark/ });
  await bookmark.focus();
  await page.keyboard.press('Enter');
  await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
  await expect(bookmark).toBeFocused();
});
