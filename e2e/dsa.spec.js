const { test, expect } = require('@playwright/test');

// The judge sites are never contacted: their URLs are answered with a stub page.
test.beforeEach(async ({ context }) => {
  await context.route(/^https:\/\/(leetcode\.com|www\.google\.com)\//, (route) => route.fulfill({ contentType: 'text/html', body: `<title>stub</title><p>${route.request().url()}</p>` }));
});

async function signIn(page, email) {
  await page.getByRole('button', { name: 'Sign in' }).first().click();
  await page.getByRole('button', { name: 'Email' }).click();
  await page.getByLabel('Email address').fill(email);
  await page.getByRole('button', { name: 'Send code' }).click();
  await page.getByRole('button', { name: 'fill it' }).click();
  await page.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill('DSA Learner');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Account menu' })).toBeVisible();
}

async function buy(page, skus) {
  const o = await (await page.request.post('/api/orders', { data: { skus } })).json();
  expect((await page.request.post(`/api/orders/${o.orderId}/pay-mock`, { data: {} })).ok()).toBeTruthy();
}

const rowTitles = (page) => page.locator('[data-q]:visible .dsa-main .title').allInnerTexts();

test('locked for guests: titles, importance and sorting are visible, links and hints are not', async ({ page }) => {
  await page.goto('/#/dsa');
  await expect(page.getByRole('heading', { name: 'DSA practice' })).toBeVisible();
  await expect(page.getByText('Unlock DSA practice with Pro or any purchase')).toBeVisible();
  expect(await page.locator('[data-q]').count()).toBeGreaterThanOrEqual(150);
  await expect(page.locator('[data-q] a[href*="leetcode"]')).toHaveCount(0);

  // most important first by default: the first rows are all "Must know"
  const firstPills = await page.locator('[data-q]').evaluateAll((els) => els.slice(0, 10).map((el) => el.querySelector('.pill').textContent));
  expect(new Set(firstPills)).toEqual(new Set(['Must know']));
  await page.getByLabel('Sort problems').selectOption('name');
  const names = await rowTitles(page);
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  await page.getByLabel('Filter by importance').selectOption('3');
  expect(await page.locator('[data-q]:visible .pill', { hasText: 'Must know' }).count()).toBe(0);

  await page.goto('/#/dsa/two-sum');
  await expect(page.getByRole('heading', { name: 'Two Sum' })).toBeVisible();
  await expect(page.getByText('Unlock DSA practice with Pro or any purchase')).toBeVisible();
  await expect(page.getByRole('link', { name: /Solve on LeetCode/ })).toHaveCount(0);
});

test('a purchase unlocks it: clicking a problem opens LeetCode, the page has hints and Python solutions', async ({ page }) => {
  await page.goto('/#/dsa');
  await signIn(page, 'dsa-e2e@e2e.local');
  await expect(page.getByText('Unlock DSA practice with Pro or any purchase')).toBeVisible(); // signed in, nothing bought
  await buy(page, ['item:pj-pdf-rag']);
  await page.reload();
  await expect(page.getByText('Unlock DSA practice with Pro or any purchase')).toHaveCount(0);

  await page.getByLabel('Filter by topic').selectOption('Graphs');
  await expect(page.locator('[data-q]:visible').first()).toBeVisible();
  await page.getByLabel('Search problems').fill('zzzz-nothing');
  await expect(page.getByText('Nothing matches your filters')).toBeVisible();
  await page.getByLabel('Search problems').fill('');
  await page.getByLabel('Filter by topic').selectOption('');

  const row = page.locator('[data-q="two-sum"]');
  const [lc] = await Promise.all([page.waitForEvent('popup'), row.locator('a.title').click()]);
  await lc.waitForLoadState();
  expect(lc.url()).toBe('https://leetcode.com/problems/two-sum/');
  await lc.close();
  const [gfg] = await Promise.all([page.waitForEvent('popup'), row.getByRole('link', { name: /GFG/ }).click()]);
  await gfg.waitForLoadState();
  expect(decodeURIComponent(gfg.url())).toContain('site:geeksforgeeks.org Two Sum');
  await gfg.close();

  await row.getByRole('link', { name: /Hints/ }).click();
  await expect(page).toHaveURL(/#\/dsa\/two-sum$/);
  await expect(page.getByText('Must know').first()).toBeVisible();
  const solve = page.getByRole('link', { name: /Solve on LeetCode/ });
  await expect(solve).toHaveAttribute('href', 'https://leetcode.com/problems/two-sum/');
  await expect(solve).toHaveAttribute('rel', /noopener/);
  await page.getByText('Hint 1').click();
  await expect(page.getByText(/seen already/)).toBeVisible();
  await page.getByText('One-pass hash map').click();
  await expect(page.getByText('index_of = {}')).toBeVisible();

  await page.getByLabel('I solved this one').check();
  await page.goto('/#/dsa');
  await expect(page.getByLabel('Mark Two Sum as solved')).toBeChecked();
  await expect(page.getByText(/1 of \d+ marked solved/)).toBeVisible();
});

test('an unknown DSA question shows the not-found page', async ({ page }) => {
  await page.goto('/#/dsa/not-a-question');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
