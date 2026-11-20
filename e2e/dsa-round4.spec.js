const { test, expect } = require('@playwright/test');

// Round 4: DSA companies, roles and patterns. The e2e servers read playwright.config.js's DSA fixture: two fake companies
// (Acme, Globex) with a few tags, and the "sliding-window" pattern on two problems. The judge sites are never contacted.
test.beforeEach(async ({ context }) => {
  await context.route(/^https:\/\/(leetcode\.com|www\.google\.com)\//, (route) => route.fulfill({ contentType: 'text/html', body: '<title>stub</title>' }));
});

async function signIn(page, email, name = 'DSA Learner') {
  await page.getByRole('button', { name: 'Log in' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Email', exact: true }).click();
  await dialog.getByLabel('Email address').fill(email);
  await dialog.getByRole('button', { name: 'Send code' }).click();
  await dialog.getByRole('button', { name: 'fill it' }).click();
  await dialog.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill(name);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Profile menu' })).toBeVisible();
}
async function buy(page, skus) {
  const o = await (await page.request.post('/api/orders', { data: { skus } })).json();
  expect((await page.request.post(`/api/orders/${o.orderId}/pay-mock`, { data: {} })).ok()).toBeTruthy();
}
const visibleIds = (page) => page.locator('[data-q]:visible').evaluateAll((els) => els.map((el) => el.dataset.q));

test('company and role filters: counts, chips with sources, and the filters live in the address', async ({ page }) => {
  await page.goto('/#/dsa');
  const company = page.locator('[data-multi]');
  await expect(company.locator('summary')).toContainText('Company');
  await company.locator('summary').click();
  await expect(company.getByLabel(/Acme/)).toBeVisible();
  await expect(company.locator('.multi-opt', { hasText: 'Acme' })).toContainText('3');
  await expect(company.locator('.multi-opt', { hasText: 'Globex' })).toContainText('2');

  await company.getByLabel(/Acme/).check();
  expect(await visibleIds(page)).toEqual(expect.arrayContaining(['two-sum', 'valid-parentheses', 'number-of-islands']));
  expect(await page.locator('[data-q]:visible').count()).toBe(3);
  await expect(page).toHaveURL(/#\/dsa\?company=acme$/);
  await page.reload(); // survives a reload
  await expect(page.locator('[data-multi] input[value="acme"]')).toBeChecked();
  expect(await page.locator('[data-q]:visible').count()).toBe(3);

  // chips: "Asked at Acme (2025), Globex (2024)", the source on hover and on tap
  const chips = page.locator('[data-q="two-sum"] .asked');
  await expect(chips).toHaveText('Asked at Acme (2025), Globex (2024)');
  await expect(chips.locator('.co-chip').first()).toHaveAttribute('title', 'Source: Fixture note A');
  await chips.locator('.co-chip').first().click();
  await expect(page.locator('.toast')).toContainText('Acme: Fixture note A');
  await expect(page.locator('[data-q="number-of-islands"] .asked')).toHaveText('Asked at Acme (2024, 2025)');
  await expect(page.locator('[data-q="valid-parentheses"] .asked')).toHaveText('Asked at Acme (2023)');

  // role (single select) narrows further; a shared link restores both
  await page.getByLabel('Filter by role').selectOption('data-scientist');
  await expect(page).toHaveURL(/role=data-scientist/);
  await expect(page.locator('[data-role-note]')).toContainText('Data Scientist');
  expect(await visibleIds(page)).toEqual(['two-sum']); // Arrays & Hashing is a data-scientist topic; the others are not
  await page.goto('/#/dsa?company=globex&role=ai-engineer&topic=Arrays%20%26%20Hashing');
  expect((await visibleIds(page)).sort()).toEqual(['group-anagrams', 'two-sum']);
  await expect(page.getByLabel('Filter by topic')).toHaveValue('Arrays & Hashing');
  await expect(page.getByLabel('Filter by role')).toHaveValue('ai-engineer');
  await page.getByLabel('Filter by role').selectOption('');
  await expect(page).toHaveURL(/#\/dsa\?(?!.*role=)/);
});

test('company pages: a list, then each company sorted by how often it is reported, with solved progress', async ({ page }) => {
  await page.goto('/#/dsa');
  await signIn(page, 'dsa-company@e2e.local');
  await buy(page, ['item:pj-pdf-rag']);
  await page.goto('/#/dsa/companies');
  await expect(page.getByRole('navigation', { name: 'DSA views' }).getByRole('link', { name: 'By company' })).toHaveAttribute('aria-current', 'page');
  const acme = page.locator('.hub-card', { hasText: 'Acme' });
  await expect(acme).toContainText('3 problems');
  await expect(acme).toContainText('0/3 solved');
  await acme.click();
  await expect(page).toHaveURL(/#\/dsa\/companies\/acme$/);
  expect(await page.locator('[data-q]').evaluateAll((els) => els.map((el) => el.dataset.q))).toEqual(['number-of-islands', 'two-sum', 'valid-parentheses']);
  await expect(page.getByText('0/3 solved on this device')).toBeVisible();
  await page.getByLabel('Mark Two Sum as solved').check();
  await expect(page.getByText('1/3 solved on this device')).toBeVisible();
  await page.goto('/#/dsa/companies');
  await expect(page.locator('.hub-card', { hasText: 'Acme' })).toContainText('1/3 solved');
  await page.goto('/#/dsa/companies/nope');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('the access rules still apply on the new pages: guests see titles, companies and roles but no links or hints', async ({ page }) => {
  for (const route of ['/#/dsa/companies/acme', '/#/dsa/roles/ai-engineer', '/#/dsa/patterns/sliding-window']) {
    await page.goto(route);
    await expect(page.getByText('Unlock DSA practice with Pro or any purchase')).toBeVisible();
    await expect(page.locator('[data-q]').first()).toBeVisible();
    await expect(page.locator('[data-q] a[href*="leetcode"]')).toHaveCount(0);
    await expect(page.locator('[data-q] a[href^="#/dsa/"]')).toHaveCount(0);
  }
  await page.goto('/#/dsa/two-sum');
  await expect(page.locator('.asked')).toHaveText('Asked at Acme (2025), Globex (2024)');
  await expect(page.getByRole('link', { name: /Solve on LeetCode/ })).toHaveCount(0);
});

test('role lists: every role, then its problems grouped by topic with progress, linked from the roadmap', async ({ page }) => {
  await page.goto('/#/dsa/roles');
  await expect(page.locator('.hub-card')).toHaveCount(6);
  await page.locator('.hub-card', { hasText: 'AI Engineer' }).click();
  await expect(page.locator('main h1')).toHaveText('DSA practice for AI Engineer');
  const groups = await page.locator('.dsa-group-h').allInnerTexts();
  expect(groups[0]).toMatch(/^Arrays & Hashing\s+0\/\d+ solved$/);
  expect(groups.some((g) => g.startsWith('Graphs'))).toBeTruthy();
  expect(groups.some((g) => g.startsWith('Dynamic Programming'))).toBeFalsy(); // not an AI Engineer topic
  // a problem that lists the role explicitly is included even when its topic is not on the role's list
  await page.goto('/#/dsa/roles/data-scientist');
  await expect(page.locator('[data-q="minimum-window-substring"]')).toBeVisible();

  await page.goto('/#/roadmaps/fixture-path');
  await page.locator('.rmx-group', { hasText: 'Core ideas' }).locator('summary').click();
  await page.getByRole('link', { name: 'Practice problems for AI Engineer roles →' }).click();
  await expect(page).toHaveURL(/#\/dsa\/roles\/ai-engineer$/);
  await page.goto('/#/roadmaps/fixture-path/t-project');
  await expect(page.getByRole('link', { name: 'All practice problems for this role →' })).toHaveAttribute('href', '#/dsa/roles/ai-engineer');
  await page.goto('/#/dsa?topic=Arrays%20%26%20Hashing');
  await expect(page.getByLabel('Filter by topic')).toHaveValue('Arrays & Hashing'); // the roadmap's DSA topic link
});

test('pattern view: grouped by pattern when problems have patterns', async ({ page }) => {
  await page.goto('/#/dsa');
  await page.getByRole('navigation', { name: 'DSA views' }).getByRole('link', { name: 'By pattern' }).click();
  await expect(page.locator('.dsa-group-h')).toContainText('Sliding Window');
  expect(await visibleIds(page)).toEqual(['longest-substring-without-repeating-characters', 'minimum-window-substring']);
  await page.goto('/#/dsa/patterns/nope');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('with no company data there is nothing about companies: no filter, no tab, no chips, no placeholders', async ({ page }) => {
  await page.route('**/api/dsa', async (route) => {
    const res = await route.fetch();
    const data = await res.json();
    data.companies = [];
    data.questions.forEach((q) => { q.companies = []; q.patterns = []; });
    await route.fulfill({ response: res, json: data });
  });
  await page.goto('/#/dsa');
  await expect(page.getByLabel('Filter by role')).toBeVisible();
  await expect(page.locator('[data-multi]')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'DSA views' }).getByRole('link')).toHaveText(['All problems', 'By role']);
  await expect(page.locator('.asked')).toHaveCount(0);
  await expect(page.getByText(/Asked at/)).toHaveCount(0);
  await page.goto('/#/dsa/companies');
  await expect(page.getByText('Company data has not been added yet.')).toBeVisible();
});

test('admin "DSA data" tab: counts and the last import result, read-only', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'admin3@e2e.local', 'Admin Three');
  await page.goto('/#/admin/dsa');
  await expect(page.getByRole('link', { name: 'DSA data' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.stat', { hasText: 'Companies with data' }).locator('b')).toHaveText('2');
  await expect(page.locator('.stat', { hasText: 'Problems without company data' }).locator('b')).not.toHaveText('0');
  await expect(page.getByRole('heading', { name: 'Last company import' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'By role' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Arrays & Hashing' })).toBeVisible();
});

for (const width of [360, 390]) {
  test(`the DSA pages fit ${width}px, including the open company filter`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ['/#/dsa', '/#/dsa/roles', '/#/dsa/roles/ai-engineer', '/#/dsa/companies', '/#/dsa/companies/acme', '/#/dsa/patterns']) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
      if (route === '/#/dsa') await page.locator('[data-multi] summary').click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), route).toBeLessThanOrEqual(0);
    }
  });
}
